
import Event from "../models/Event.js";
import generateSlug from "../utils/generateSlug.js";
// @desc    Create a new event
// @route   POST /api/events
// @access  Private
export const createEvent = async (req, res) => {
  try {
    const {
      title,
      description,
      startDate,
      endDate,
      location,
      capacity,
      coverImage,
    } = req.body;

    if (
      !title ||
      !description ||
      !startDate ||
      !endDate ||
      !location ||
      !capacity
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
      });
    }

    if (new Date(endDate) <= new Date(startDate)) {
      return res.status(400).json({
        success: false,
        message: "End date must be after start date",
      });
    }

    if (
      !Number.isInteger(Number(capacity)) ||
      Number(capacity) < 1
    ) {
      return res.status(400).json({
        success: false,
        message: "Capacity must be a positive whole number",
      });
    }

    const event = await Event.create({
      title,
      description,
      startDate,
      endDate,
      location,
      capacity: Number(capacity),
      coverImage,

      // Automatically add one free ticket category
      ticketCategories: [
        {
          name: "General Admission",
          description: "Free entry for all participants.",
          capacity: Number(capacity),
        },
      ],

      organization: req.organization._id,
    });

    return res.status(201).json({
      success: true,
      message: "Event created successfully",
      event,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get events of logged-in organization
// @route   GET /api/events
// @access  Private
export const getOrganizationEvents = async (req, res) => {
  try {
    const events = await Event.find({
      organization: req.organization._id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: events.length,
      events,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

import mongoose from "mongoose";


export const updateEvent = async (req, res) => {
  try {
    const {
      title,
      description,
      startDate,
      endDate,
      location,
      capacity,
      coverImage,
    } = req.body;

    // Only allow these fields to be updated
    const updates = {};

    if (title !== undefined) updates.title = title;
    if (description !== undefined) updates.description = description;
    if (startDate !== undefined) updates.startDate = startDate;
    if (endDate !== undefined) updates.endDate = endDate;
    if (location !== undefined) updates.location = location;
    if (capacity !== undefined) updates.capacity = capacity;
    if (coverImage !== undefined) updates.coverImage = coverImage;

    // Find the event belonging to this organization
    const event = await Event.findOne({
      _id: req.params.id,
      organization: req.organization._id,
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    // Validate the final dates, including unchanged values
    const finalStartDate = updates.startDate ?? event.startDate;
    const finalEndDate = updates.endDate ?? event.endDate;

    if (new Date(finalEndDate) <= new Date(finalStartDate)) {
      return res.status(400).json({
        success: false,
        message: "End date must be after start date",
      });
    }

    // Validate capacity if supplied
    if (
      updates.capacity !== undefined &&
      (!Number.isInteger(Number(updates.capacity)) ||
        Number(updates.capacity) < 1)
    ) {
      return res.status(400).json({
        success: false,
        message: "Capacity must be a positive whole number",
      });
    }

    // Apply the allowed changes
    Object.assign(event, updates);

    await event.save();

    return res.status(200).json({
      success: true,
      message: "Event updated successfully",
      event,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Delete an event
// @route   DELETE /api/events/:id
// @access  Private
export const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findOneAndDelete({
      _id: req.params.id,
      organization: req.organization._id,
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Event deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// Publish or unpublish an event
export const updateEventStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["draft", "published"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be draft or published",
      });
    }

    const event = await Event.findOne({
      _id: req.params.id,
      organization: req.organization._id,
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    if (status === "published") {
      // Create a URL-friendly slug from the event title
      const baseSlug = event.title
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

      // Add the event ID suffix to keep slugs unique
      event.slug = `${baseSlug}-${event._id.toString().slice(-6)}`;
    }

    event.status = status;
    await event.save();

    return res.status(200).json({
      success: true,
      message: `Event ${status} successfully`,
      event,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// Publish or unpublish an event
export const togglePublishEvent = async (req, res) => {
  try {
    const event = await Event.findOne({
      _id: req.params.id,
      organization: req.organization._id,
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    // If already published, change it to draft
    if (event.status === "published") {
      event.status = "draft";

      await event.save();

      return res.status(200).json({
        success: true,
        message: "Event unpublished successfully",
        event,
      });
    }

    // Generate a URL-friendly slug
    const baseSlug = generateSlug(event.title);

    if (!baseSlug) {
      return res.status(400).json({
        success: false,
        message: "Event title cannot generate a valid URL",
      });
    }

    // Make sure the slug is unique
    let slug = baseSlug;
    let counter = 1;

    while (
      await Event.findOne({
        slug,
        _id: { $ne: event._id },
      })
    ) {
      slug = `${baseSlug}-${counter}`;
      counter++;
    }

    event.slug = slug;
    event.status = "published";

    await event.save();

    return res.status(200).json({
      success: true,
      message: "Event published successfully",
      event,
      publicUrl: `/events/${slug}`,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Could not generate a unique event URL. Please try again.",
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get a published event using its public slug
export const getPublicEvent = async (req, res) => {
  try {
    const event = await Event.findOne({
      slug: req.params.slug,
      status: "published",
    }).select(
      "title description startDate endDate location coverImage capacity slug registrationFields ticketCategories"
    );

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found or no longer available",
      });
    }

    return res.status(200).json({
      success: true,
      event,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const updateRegistrationFields = async (req, res) => {
  try {
    const { registrationFields } = req.body;

    if (!Array.isArray(registrationFields)) {
      return res.status(400).json({
        success: false,
        message: "Registration fields must be an array",
      });
    }

    // Find the event belonging to the logged-in organization
    const event = await Event.findOne({
      _id: req.params.id,
      organization: req.organization._id,
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    // Validate each custom field
    const allowedTypes = [
      "text",
      "email",
      "number",
      "select",
      "checkbox",
      "textarea",
    ];

    for (const field of registrationFields) {
      if (!field.label?.trim()) {
        return res.status(400).json({
          success: false,
          message: "Every field must have a label",
        });
      }

      if (!allowedTypes.includes(field.fieldType)) {
        return res.status(400).json({
          success: false,
          message: "Invalid field type",
        });
      }

      if (
        field.fieldType === "select" &&
        (!Array.isArray(field.options) || field.options.length === 0)
      ) {
        return res.status(400).json({
          success: false,
          message: "Dropdown fields must have options",
        });
      }
    }

    event.registrationFields = registrationFields;
    await event.save();

    return res.status(200).json({
      success: true,
      message: "Registration form updated successfully",
      registrationFields: event.registrationFields,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateTicketCategories = async (req, res) => {
  try {
    const { ticketCategories } = req.body;

    if (!Array.isArray(ticketCategories) || ticketCategories.length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one ticket category is required",
      });
    }

    // Find only an event owned by the logged-in organization
    const event = await Event.findOne({
      _id: req.params.id,
      organization: req.organization._id,
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    for (const category of ticketCategories) {
      if (!category.name?.trim()) {
        return res.status(400).json({
          success: false,
          message: "Every category must have a name",
        });
      }

      if (
        !Number.isInteger(Number(category.capacity)) ||
        Number(category.capacity) < 1
      ) {
        return res.status(400).json({
          success: false,
          message: "Category capacity must be a positive integer",
        });
      }
    }

    const totalCapacity = ticketCategories.reduce(
      (sum, category) => sum + Number(category.capacity),
      0
    );

    if (totalCapacity > event.capacity) {
      return res.status(400).json({
        success: false,
        message: `Total ticket capacity cannot exceed event capacity (${event.capacity})`,
      });
    }

    event.ticketCategories = ticketCategories.map((category) => ({
      name: category.name.trim(),
      description: category.description || "",
      capacity: Number(category.capacity),
    }));

    await event.save();

    return res.status(200).json({
      success: true,
      message: "Ticket categories updated successfully",
      ticketCategories: event.ticketCategories,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
