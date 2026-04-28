export async function sendMockNotification({ to, channel, subject, message }) {
  console.log(`[${channel.toUpperCase()} MOCK] To: ${to} | ${subject} | ${message}`);
  return { provider: "mock", channel, status: "queued" };
}
