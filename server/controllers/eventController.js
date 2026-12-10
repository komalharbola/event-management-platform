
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

    // Check required fields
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

    // Validate event dates
    if (new Date(endDate) <= new Date(startDate)) {
      return res.status(400).json({
        success: false,
        message: "End date must be after start date",
      });
    }

    // Create event and link it to the logged-in organization
    const event = await Event.create({
      title,
      description,
      startDate,
      endDate,
      location,
      capacity,
      coverImage,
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
      "title description startDate endDate location coverImage capacity slug"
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
