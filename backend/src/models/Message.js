import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  threadId: { type: String, required: true, index: true },
  sender: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  receiver: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  body: { type: String, required: true },
  messageType: { type: String, enum: ["query", "status", "support"], default: "query" },
  readAt: Date
}, { timestamps: true });

export const Message = mongoose.model("Message", messageSchema);
