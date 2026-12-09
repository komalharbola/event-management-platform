
import Organization from "../models/Organization.js";
import bcrypt from "bcryptjs";
import generateToken from "../utils/generateToken.js";

export const registerOrganization = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      password,
      logo,
      description
    } = req.body;

    // 1. Check required fields
    if (!name || !email || !phone || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields"
      });
    }

    // 2. Validate password length
    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters"
      });
    }

    // 3. Normalize email
    const normalizedEmail = email.trim().toLowerCase();

    // 4. Check whether organization already exists
    const existingOrganization = await Organization.findOne({
      email: normalizedEmail
    });

    if (existingOrganization) {
      return res.status(409).json({
        success: false,
        message: "Organization already registered"
      });
    }

    // 5. Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 6. Create organization
    const organization = await Organization.create({
      name,
      email: normalizedEmail,
      phone,
      password: hashedPassword,
      logo,
      description
    });

    // 7. Generate JWT
    const token = generateToken(organization._id);

    // 8. Remove password from response
    const organizationData = organization.toObject();
    delete organizationData.password;

    // 9. Send response
    return res.status(201).json({
      success: true,
      message: "Organization registered successfully",
      token,
      organization: organizationData
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Email is already registered"
      });
    }

    console.error("Registration error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const loginOrganization = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Check required fields
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required"
      });
    }

    // 2. Find organization by email
    const organization = await Organization.findOne({
      email: email.trim().toLowerCase()
    }).select("+password");

    if (!organization) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    // 3. Compare entered password with stored hash
    const isPasswordCorrect = await bcrypt.compare(
      password,
      organization.password
    );

    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    // 4. Generate JWT
    const token = generateToken(organization._id);

    // 5. Remove password from response
    const organizationData = organization.toObject();
    delete organizationData.password;

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      organization: organizationData
    });

  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const getOrganizationProfile = async (req, res) => {
  return res.status(200).json({
    success: true,
    organization: req.organization
  });
};
