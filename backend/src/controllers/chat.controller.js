import { Message } from "../models/Message.js";

export async function listThreads(req, res) {
  const messages = await Message.find({
    $or: [{ sender: req.user._id }, { receiver: req.user._id }, ...(req.user.role === "admin" ? [{}] : [])]
  }).populate("sender receiver", "name role").sort("-createdAt");

  const threads = [...new Map(messages.map((message) => [message.threadId, {
    threadId: message.threadId,
    lastMessage: message.body,
    updatedAt: message.createdAt,
    sender: message.sender,
    receiver: message.receiver
  }])).values()];

  res.json(threads);
}

export async function listMessages(req, res) {
  const messages = await Message.find({ threadId: req.params.threadId })
    .populate("sender receiver", "name role")
    .sort("createdAt");
  res.json(messages);
}

export async function createMessage(req, res) {
  const message = await Message.create({
    threadId: req.params.threadId,
    sender: req.user._id,
    receiver: req.body.receiver,
    body: req.body.body,
    messageType: req.body.messageType || "query"
  });
  res.status(201).json(await message.populate("sender receiver", "name role"));
}
