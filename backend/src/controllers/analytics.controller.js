import { Filing } from "../models/Filing.js";
import { Document } from "../models/Document.js";
import { User } from "../models/User.js";
import { Invoice } from "../models/Invoice.js";

export async function overview(req, res) {
  const clientFilter = req.user.role === "client" ? { client: req.user._id } : {};
  const [
    clients,
    pendingFilings,
    filedCount,
    delayedFilings,
    documentCount,
    unpaidInvoices
  ] = await Promise.all([
    req.user.role === "client" ? 1 : User.countDocuments({ role: "client" }),
    Filing.countDocuments({ ...clientFilter, status: { $in: ["pending", "in_process"] } }),
    Filing.countDocuments({ ...clientFilter, status: "filed" }),
    Filing.countDocuments({ ...clientFilter, status: "delayed" }),
    Document.countDocuments(clientFilter),
    Invoice.countDocuments({ ...clientFilter, status: "unpaid" })
  ]);

  const complianceScore = Math.max(55, 100 - delayedFilings * 8 - pendingFilings * 2);

  res.json({
    clients,
    pendingFilings,
    filedCount,
    delayedFilings,
    documentCount,
    unpaidInvoices,
    complianceScore,
    riskAlerts: delayedFilings + unpaidInvoices
  });
}
