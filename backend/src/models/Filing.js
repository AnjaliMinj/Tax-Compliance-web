import mongoose from "mongoose";

const filingSchema = new mongoose.Schema({
  client: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  type: { type: String, enum: ["GSTR-1", "GSTR-3B", "ITR", "TDS", "MSME", "FSSAI", "TRADEMARK"], required: true },
  period: { type: String, required: true },
  dueDate: { type: Date, required: true },
  status: { type: String, enum: ["pending", "in_process", "filed", "delayed"], default: "pending" },
  workflow: { type: String, enum: ["documents_pending", "under_review", "preparing", "submitted", "completed"], default: "documents_pending" },
  acknowledgementUrl: String,
  complianceScoreImpact: { type: Number, default: 0 }
}, { timestamps: true });

export const Filing = mongoose.model("Filing", filingSchema);
