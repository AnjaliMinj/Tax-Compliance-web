import { Invoice } from "../models/Invoice.js";
import { createMockPayment } from "../services/payment.service.js";

function calculateTotals(items) {
  const subtotal = items.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const tax = Math.round(subtotal * 0.18);
  return { subtotal, tax, total: subtotal + tax };
}

export async function listInvoices(req, res) {
  const filter = req.user.role === "client" ? { client: req.user._id } : {};
  const invoices = await Invoice.find(filter).populate("client", "name email").sort("-createdAt");
  res.json(invoices);
}

export async function createInvoice(req, res) {
  const totals = calculateTotals(req.body.items || []);
  const invoice = await Invoice.create({
    ...req.body,
    ...totals,
    invoiceNumber: `INV-${Date.now()}`
  });
  res.status(201).json(invoice);
}

export async function payInvoice(req, res) {
  const invoice = await Invoice.findById(req.params.id);
  const payment = await createMockPayment(invoice);
  invoice.status = "paid";
  invoice.paymentReference = payment.paymentReference;
  await invoice.save();
  res.json({ invoice, payment });
}
