import { User } from "../models/User.js";

export async function listClients(req, res) {
  const filter = req.user.role === "accountant" ? { role: "client", assignedAccountant: req.user._id } : { role: "client" };
  const clients = await User.find(filter).populate("assignedAccountant", "name email");
  res.json(clients);
}

export async function getClient(req, res) {
  const client = await User.findById(req.params.id).populate("assignedAccountant", "name email");
  res.json(client);
}

export async function updateKyc(req, res) {
  const targetId = req.user.role === "client" ? req.user._id : req.params.id;
  const client = await User.findByIdAndUpdate(targetId, { kyc: req.body }, { new: true });
  res.json(client);
}

export async function assignAccountant(req, res) {
  const client = await User.findByIdAndUpdate(
    req.params.id,
    { assignedAccountant: req.body.accountantId },
    { new: true }
  ).populate("assignedAccountant", "name email");
  res.json(client);
}
