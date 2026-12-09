
import express from "express";


import {
  registerOrganization,
  loginOrganization,
  getOrganizationProfile
} from "../controllers/authController.js";

import protect from "../middleware/authMiddleware.js";
const authRouter = express.Router();

// Register organization
authRouter.post("/register", registerOrganization);

// Login organization
authRouter.post("/login", loginOrganization);
authRouter.get("/me", protect, getOrganizationProfile);
export default authRouter;
