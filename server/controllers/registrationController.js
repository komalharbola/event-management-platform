
import Event from "../models/Event.js";
import Registration from "../models/Registration.js";
import sendEmail from "../utils/sendEmail.js";
import crypto from "crypto";

export const createRegistration = async (req, res) => {
  try {
    const { answers, ticketCategoryId } = req.body;

    if (!Array.isArray(answers) || !ticketCategoryId) {
      return res.status(400).json({
        success: false,
        message: "Please provide answers and select a ticket",
      });
    }

    // Only published events can receive registrations
    const event = await Event.findOne({
      slug: req.params.slug,
      status: "published",
    });

    if (
  !Array.isArray(event.ticketCategories) ||
  event.ticketCategories.length === 0
) {
  return res.status(400).json({
    success: false,
    message: "This event has no ticket categories configured",
  });
}

if (!Array.isArray(event.registrationFields)) {
  return res.status(400).json({
    success: false,
    message: "Registration form is not configured",
  });
}

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found or unavailable",
      });
    }

    // Find the selected ticket category
    const category = event.ticketCategories.find(
      (item) => item._id.toString() === ticketCategoryId
    );

    if (!category) {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket category",
      });
    }

    // Match submitted answers with configured fields
    const submittedLabels = answers.map((answer) => answer.fieldLabel);

    if (new Set(submittedLabels).size !== submittedLabels.length) {
      return res.status(400).json({
        success: false,
        message: "Duplicate answers are not allowed",
      });
    }

    const validatedAnswers = [];

    for (const field of event.registrationFields) {
      const answer = answers.find(
        (item) => item.fieldLabel === field.label
      );

      const value = answer?.value;

      if (
        field.required &&
        (value === undefined ||
          value === null ||
          (typeof value === "string" && !value.trim()))
      ) {
        return res.status(400).json({
          success: false,
          message: `${field.label} is required`,
        });
      }

      if (value === undefined || value === null || value === "") {
        continue;
      }

      if (
        field.fieldType === "text" ||
        field.fieldType === "textarea"
      ) {
        if (typeof value !== "string") {
          return res.status(400).json({
            success: false,
            message: `Invalid answer for ${field.label}`,
          });
        }
      }

      if (field.fieldType === "email") {
        if (
          typeof value !== "string" ||
          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
        ) {
          return res.status(400).json({
            success: false,
            message: `Invalid email for ${field.label}`,
          });
        }
      }

      if (field.fieldType === "number") {
        if (value === "" || !Number.isFinite(Number(value))) {
          return res.status(400).json({
            success: false,
            message: `Invalid number for ${field.label}`,
          });
        }
      }

      if (field.fieldType === "select") {
        if (!field.options.includes(value)) {
          return res.status(400).json({
            success: false,
            message: `Invalid option for ${field.label}`,
          });
        }
      }

      if (
        field.fieldType === "checkbox" &&
        typeof value !== "boolean"
      ) {
        return res.status(400).json({
          success: false,
          message: `Invalid checkbox value for ${field.label}`,
        });
      }

      validatedAnswers.push({
        fieldLabel: field.label,
        value,
      });
    }

    // Reject answers for questions that do not belong to this event
    const allowedLabels = event.registrationFields.map(
      (field) => field.label
    );

    const hasUnknownAnswer = answers.some(
      (answer) => !allowedLabels.includes(answer.fieldLabel)
    );

    if (hasUnknownAnswer) {
      return res.status(400).json({
        success: false,
        message: "Unknown registration question",
      });
    }

    // Find participant email and name from configured fields
    const emailField = event.registrationFields.find(
      (field) => field.fieldType === "email"
    );

    const nameField = event.registrationFields.find(
      (field) => field.label.toLowerCase().includes("name")
    );

    const participantEmail = emailField
      ? answers.find((a) => a.fieldLabel === emailField.label)?.value
      : null;

    const participantName = nameField
      ? answers.find((a) => a.fieldLabel === nameField.label)?.value || ""
      : "";

    if (!participantEmail) {
      return res.status(400).json({
        success: false,
        message: "An email field is required for registration",
      });
    }

    // Check overall event capacity
    const totalRegistrations = await Registration.countDocuments({
      event: event._id,
    });

    if (totalRegistrations >= event.capacity) {
      return res.status(400).json({
        success: false,
        message: "Event is fully booked",
      });
    }

    // Check selected ticket capacity
    const categoryRegistrations = await Registration.countDocuments({
      event: event._id,
      ticketCategoryId: category._id,
    });

    if (categoryRegistrations >= category.capacity) {
      return res.status(400).json({
        success: false,
        message: "Selected ticket category is fully booked",
      });
    }

    // Generate a unique registration ID
    const registrationId = `REG-${crypto.randomUUID()
      .split("-")[0]
      .toUpperCase()}`;

    const registration = await Registration.create({
      registrationId,
      event: event._id,
      organization: event.organization,
      ticketCategoryId: category._id,
      ticketCategoryName: category.name,
      participantName,
      participantEmail,
      answers: validatedAnswers,
    });
await sendEmail({
  to: participantEmail,
  subject: `Registration Confirmed - ${event.title}`,
  html: `
    <h2>Registration Successful!</h2>
    <p>Hello ${participantName || "Participant"},</p>

    <p>You have successfully registered for
    <strong>${event.title}</strong>.</p>

    <h3>Registration Details</h3>
    <p><strong>Registration ID:</strong> ${registration.registrationId}</p>
    <p><strong>Event:</strong> ${event.title}</p>
    <p><strong>Ticket:</strong> ${registration.ticketCategoryName}</p>
    <p><strong>Location:</strong> ${event.location}</p>

    <p>Please keep your registration ID for future reference.</p>
    <p>Thank you for registering!</p>
  `,
});
    return res.status(201).json({
      success: true,
      message: "Registration successful",
      registration: {
        registrationId: registration.registrationId,
        participantName: registration.participantName,
        participantEmail: registration.participantEmail,
        ticketCategoryName: registration.ticketCategoryName,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Registration ID conflict. Please try again.",
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
