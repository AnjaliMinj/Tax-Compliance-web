import { Document } from "../models/Document.js";

export async function createDocument(req, res) {
  const client = req.user.role === "client" ? req.user._id : req.body.client;
  const files = (req.files || []).map((file) => ({
    originalName: file.originalname,
    fileName: file.filename,
    path: `/uploads/${file.filename}`,
    mimeType: file.mimetype,
    size: file.size
  }));

  const document = await Document.create({
    client,
    uploadedBy: req.user._id,
    category: req.body.category,
    filingMonth: req.body.filingMonth,
    notes: req.body.notes,
    files
  });
  res.status(201).json(document);
}

export async function listDocuments(req, res) {
  const filter = req.user.role === "client" ? { client: req.user._id } : {};
  if (req.query.client) filter.client = req.query.client;
  const documents = await Document.find(filter).populate("client uploadedBy", "name email role").sort("-createdAt");
  res.json(documents);
}

export async function updateDocumentStatus(req, res) {
  const document = await Document.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  res.json(document);
}
