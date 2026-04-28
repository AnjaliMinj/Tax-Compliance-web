import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDatabase } from "./config/database.js";
import { User } from "./models/User.js";
import { Filing } from "./models/Filing.js";
import { Reminder } from "./models/Reminder.js";
import { Invoice } from "./models/Invoice.js";
import { Message } from "./models/Message.js";
import { Document } from "./models/Document.js";
import { Task } from "./models/Task.js";

dotenv.config();

async function seed() {
  await connectDatabase();
  await Promise.all([
    User.deleteMany({}),
    Filing.deleteMany({}),
    Reminder.deleteMany({}),
    Invoice.deleteMany({}),
    Message.deleteMany({}),
    Document.deleteMany({}),
    Task.deleteMany({})
  ]);

  const [admin, accountant, client] = await User.create([
    { name: "Admin Manager", email: "admin@taxpilot.in", phone: "9000000001", password: "Password@123", role: "admin" },
    { name: "Aarav Accountant", email: "accountant@taxpilot.in", phone: "9000000002", password: "Password@123", role: "accountant" },
    {
      name: "Priya Client",
      email: "client@taxpilot.in",
      phone: "9000000003",
      password: "Password@123",
      role: "client",
      assignedAccountant: undefined,
      kyc: {
        pan: "ABCDE1234F",
        gstin: "27ABCDE1234F1Z5",
        businessName: "Priya Retail LLP",
        businessType: "LLP",
        address: "Mumbai, Maharashtra",
        verified: true
      }
    }
  ]);

  client.assignedAccountant = accountant._id;
  await client.save();

  await Filing.create([
    { client: client._id, assignedTo: accountant._id, type: "GSTR-1", period: "April 2026", dueDate: new Date("2026-05-11"), status: "in_process", workflow: "preparing" },
    { client: client._id, assignedTo: accountant._id, type: "GSTR-3B", period: "April 2026", dueDate: new Date("2026-05-20"), status: "pending", workflow: "documents_pending" },
    { client: client._id, assignedTo: accountant._id, type: "ITR", period: "FY 2025-26", dueDate: new Date("2026-07-31"), status: "pending", workflow: "under_review" }
  ]);

  await Reminder.create([
    { client: client._id, title: "GSTR-1 filing due", type: "GST", dueDate: new Date("2026-05-11") },
    { client: client._id, title: "GSTR-3B filing due", type: "GST", dueDate: new Date("2026-05-20") },
    { client: client._id, title: "ITR filing due", type: "ITR", dueDate: new Date("2026-07-31") }
  ]);

  await Invoice.create({
    client: client._id,
    invoiceNumber: "INV-DEMO-001",
    items: [{ description: "GST monthly filing package", amount: 2999 }],
    subtotal: 2999,
    tax: 540,
    total: 3539,
    status: "unpaid",
    dueDate: new Date("2026-05-05")
  });

  await Message.create({
    threadId: `client-${client._id}`,
    sender: accountant._id,
    receiver: client._id,
    body: "Please upload April sales and purchase invoices for GSTR-1.",
    messageType: "status"
  });

  await Task.create({
    client: client._id,
    accountant: accountant._id,
    title: "Prepare April GSTR-1",
    priority: "high",
    status: "in_progress"
  });

  console.log("Seed complete");
  await mongoose.disconnect();
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
