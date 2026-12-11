import express from "express";
import {
  createRegistration,
} from "../controllers/registrationController.js";

import {
  getOrganizationRegistrations,
} from "../controllers/registrationManagementController.js";

import protect from "../middleware/authMiddleware.js";

const registrationRouter = express.Router();

// Public participant registration
registrationRouter.post("/:slug", createRegistration);

// Organization-only participant management
registrationRouter.get("/", protect, getOrganizationRegistrations);

export default registrationRouter;