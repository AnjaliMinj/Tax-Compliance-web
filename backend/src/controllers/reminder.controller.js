import { Reminder } from "../models/Reminder.js";
import { User } from "../models/User.js";
import { sendMockNotification } from "../services/notification.service.js";

export async function listReminders(req, res) {
  const filter = req.user.role === "client" ? { client: req.user._id } : {};
  const reminders = await Reminder.find(filter).populate("client", "name email phone").sort("dueDate");
  res.json(reminders);
}

export async function generateReminders(_req, res) {
  const clients = await User.find({ role: "client" });
  const year = new Date().getFullYear();
  const templates = [
    { title: "GSTR-1 filing due", type: "GST", dueDate: new Date(year, new Date().getMonth(), 11) },
    { title: "GSTR-3B filing due", type: "GST", dueDate: new Date(year, new Date().getMonth(), 20) },
    { title: "ITR filing due", type: "ITR", dueDate: new Date(year, 6, 31) },
    { title: "TDS quarterly return due", type: "TDS", dueDate: new Date(year, 4, 31) }
  ];

  const docs = [];
  for (const client of clients) {
    for (const item of templates) docs.push({ ...item, client: client._id });
  }
  const reminders = await Reminder.insertMany(docs);
  res.status(201).json(reminders);
}

export async function updateReminder(req, res) {
  const reminder = await Reminder.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate("client");
  if (req.body.status === "sent") {
    await sendMockNotification({
      to: reminder.client.email,
      channel: "email",
      subject: reminder.title,
      message: `Due on ${reminder.dueDate.toDateString()}`
    });
  }
  res.json(reminder);
}
