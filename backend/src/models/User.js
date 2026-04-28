import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import validator from "validator";

const kycSchema = new mongoose.Schema({
  pan: String,
  gstin: String,
  businessName: String,
  businessType: String,
  address: String,
  verified: { type: Boolean, default: false }
}, { _id: false });

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    validate: [validator.isEmail, "Invalid email"]
  },
  phone: String,
  password: { type: String, required: true, minlength: 8, select: false },
  role: { type: String, enum: ["client", "admin", "accountant"], default: "client" },
  status: { type: String, enum: ["active", "inactive"], default: "active" },
  assignedAccountant: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  kyc: kycSchema
}, { timestamps: true });

userSchema.pre("save", async function hashPassword(next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = function comparePassword(password) {
  return bcrypt.compare(password, this.password);
};

export const User = mongoose.model("User", userSchema);
