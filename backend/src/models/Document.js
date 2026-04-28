import mongoose from "mongoose";

const documentSchema = new mongoose.Schema({
  client: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  category: { type: String, enum: ["GST", "ITR", "TDS", "KYC", "REGISTRATION", "OTHER"], required: true },
  filingMonth: String,
  notes: String,
  status: { type: String, enum: ["received", "reviewing", "accepted", "rejected"], default: "received" },
  files: [{
    originalName: String,
    fileName: String,
    path: String,
    mimeType: String,
    size: Number
  }]
}, { timestamps: true });

export const Document = mongoose.model("Document", documentSchema);
