import { Filing } from "../models/Filing.js";

export async function listFilings(req, res) {
  const filter = req.user.role === "client" ? { client: req.user._id } : {};
  if (req.user.role === "accountant") filter.assignedTo = req.user._id;
  const filings = await Filing.find(filter).populate("client assignedTo", "name email").sort("dueDate");
  res.json(filings);
}

export async function createFiling(req, res) {
  const filing = await Filing.create(req.body);
  res.status(201).json(filing);
}

export async function updateWorkflow(req, res) {
  const filing = await Filing.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(filing);
}

export async function uploadAcknowledgement(req, res) {
  const acknowledgementUrl = req.file ? `/uploads/${req.file.filename}` : req.body.acknowledgementUrl;
  const filing = await Filing.findByIdAndUpdate(
    req.params.id,
    { acknowledgementUrl, status: "filed", workflow: "completed" },
    { new: true }
  );
  res.json(filing);
}
