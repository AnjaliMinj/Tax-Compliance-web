import mongoose from "mongoose";

const reminderSchema = new mongoose.Schema({
  client: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  type: { type: String, enum: ["GST", "ITR", "TDS", "REGISTRATION"], required: true },
  dueDate: { type: Date, required: true },
  channels: {
    email: { type: Boolean, default: true },
    sms: { type: Boolean, default: true },
    whatsapp: { type: Boolean, default: true }
  },
  status: { type: String, enum: ["scheduled", "sent", "dismissed"], default: "scheduled" }
}, { timestamps: true });

export const Reminder = mongoose.model("Reminder", reminderSchema);
