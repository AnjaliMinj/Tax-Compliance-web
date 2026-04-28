export const services = [
  "GST Filing", "ITR Filing", "TDS Filing", "Company Registration", "MSME", "FSSAI", "Trademark", "Accounting", "Audit", "Payroll"
];

export const plans = [
  { name: "Starter", price: "₹999/mo", features: ["GST reminders", "Document vault", "Email support"] },
  { name: "Growth", price: "₹2,999/mo", features: ["GST + TDS filing", "Accountant chat", "Payment invoices"] },
  { name: "Enterprise", price: "Custom", features: ["Multi-branch compliance", "Audit dashboard", "Dedicated manager"] }
];

export const faqs = [
  ["Can I upload GST documents monthly?", "Yes. Select month, category, notes, and upload multiple files."],
  ["Are reminders automatic?", "The backend generates statutory reminders and can connect to real providers later."],
  ["Is payment real?", "This demo uses a mock Razorpay-style capture flow."],
  ["Can staff access every client?", "Admin can access all clients. Accountants see assigned work."]
];
