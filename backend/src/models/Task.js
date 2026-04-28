import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  client: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  accountant: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  filing: { type: mongoose.Schema.Types.ObjectId, ref: "Filing" },
  title: { type: String, required: true },
  priority: { type: String, enum: ["low", "medium", "high"], default: "medium" },
  status: { type: String, enum: ["todo", "in_progress", "blocked", "done"], default: "todo" }
}, { timestamps: true });

export const Task = mongoose.model("Task", taskSchema);
