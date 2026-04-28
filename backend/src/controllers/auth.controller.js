import jwt from "jsonwebtoken";
import { User } from "../models/User.js";
import { ApiError } from "../utils/apiError.js";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[6-9]\d{9}$/;
const panPattern = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
const gstinPattern = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;

function signToken(user) {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET || "dev_secret", {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d"
  });
}

function publicUser(user) {
  const plain = user.toObject ? user.toObject() : user;
  delete plain.password;
  return plain;
}

function normalizeEmail(email = "") {
  return String(email).trim().toLowerCase();
}

function validateLoginInput({ email, password }) {
  if (!email) throw new ApiError(400, "Please enter your email address.");
  if (!emailPattern.test(email)) throw new ApiError(400, "Please enter a valid email address, for example name@example.com.");
  if (!password) throw new ApiError(400, "Please enter your password.");
}

function validateRegisterInput(body) {
  const errors = [];
  const kyc = body.kyc || {};

  if (!body.name?.trim()) errors.push("Full name is required.");
  if (!body.email) errors.push("Email address is required.");
  else if (!emailPattern.test(body.email)) errors.push("Enter a valid email address, for example name@example.com.");
  if (!body.phone) errors.push("Mobile number is required.");
  else if (!phonePattern.test(body.phone)) errors.push("Enter a valid 10-digit Indian mobile number.");
  if (!body.password) errors.push("Password is required.");
  else if (body.password.length < 8) errors.push("Password must be at least 8 characters long.");
  if (kyc.pan && !panPattern.test(String(kyc.pan).toUpperCase())) errors.push("PAN must be in this format: ABCDE1234F.");
  if (kyc.gstin && !gstinPattern.test(String(kyc.gstin).toUpperCase())) errors.push("GSTIN must be a valid 15-character GST number.");

  if (errors.length) throw new ApiError(400, errors[0]);
}

export async function register(req, res, next) {
  try {
    const payload = {
      ...req.body,
      email: normalizeEmail(req.body.email),
      name: req.body.name?.trim(),
      phone: req.body.phone?.trim(),
      role: req.body.role || "client",
      kyc: {
        ...req.body.kyc,
        pan: req.body.kyc?.pan?.trim().toUpperCase(),
        gstin: req.body.kyc?.gstin?.trim().toUpperCase()
      }
    };

    validateRegisterInput(payload);

    const existingUser = await User.findOne({ email: payload.email });
    if (existingUser) {
      throw new ApiError(409, "An account with this email already exists. Please login instead.");
    }

    const user = await User.create(payload);
    res.status(201).json({ token: signToken(user), user: publicUser(user) });
  } catch (error) {
    next(error);
  }
}

export async function login(req, res, next) {
  try {
    const email = normalizeEmail(req.body.email);
    const { password } = req.body;
    validateLoginInput({ email, password });

    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      throw new ApiError(404, "No account found with this email. Please sign up first.");
    }

    const passwordMatches = await user.comparePassword(password);
    if (!passwordMatches) {
      throw new ApiError(401, "Incorrect password. Please check your password and try again.");
    }

    res.json({ token: signToken(user), user: publicUser(user) });
  } catch (error) {
    next(error);
  }
}

export async function me(req, res) {
  res.json({ user: req.user });
}
