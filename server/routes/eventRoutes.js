
import express from "express";

import {
  createEvent,
  getOrganizationEvents,
  updateEvent,
  deleteEvent,
  togglePublishEvent,
  getPublicEvent,
  updateRegistrationFields, updateTicketCategories
} from "../controllers/eventController.js";
import protect from "../middleware/authMiddleware.js";

const eventRouter = express.Router();

// Both routes require authentication
eventRouter.post("/", protect, createEvent);
eventRouter.get("/", protect, getOrganizationEvents);
// Update event details
eventRouter.put("/:id", protect, updateEvent);

// Delete an event
eventRouter.delete("/:id", protect, deleteEvent);


// Organization routes
eventRouter.patch("/:id/publish", protect, togglePublishEvent);

// Public route — no login required
eventRouter.get("/public/:slug", getPublicEvent);
eventRouter.put("/:id/registration-fields", protect, updateRegistrationFields);
eventRouter.put("/:id/ticket-categories", protect, updateTicketCategories);
export default eventRouter;
