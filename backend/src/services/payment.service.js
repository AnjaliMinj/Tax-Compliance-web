export async function createMockPayment(invoice) {
  return {
    provider: "mock-razorpay",
    paymentReference: `pay_mock_${Date.now()}`,
    amount: invoice.total,
    status: "captured"
  };
}
