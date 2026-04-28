import mongoose from "mongoose";

const invoiceSchema = new mongoose.Schema({
  client: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  invoiceNumber: { type: String, required: true, unique: true },
  items: [{
    description: String,
    amount: Number
  }],
  subtotal: Number,
  tax: Number,
  total: Number,
  status: { type: String, enum: ["unpaid", "paid", "overdue"], default: "unpaid" },
  paymentReference: String,
  dueDate: Date
}, { timestamps: true });

export const Invoice = mongoose.model("Invoice", invoiceSchema);
