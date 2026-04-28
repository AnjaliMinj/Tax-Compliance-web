const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function api(path, options = {}) {
  const token = localStorage.getItem("taxpilot_token");
  const headers = options.body instanceof FormData ? {} : { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_URL}${path}`, { ...options, headers: { ...headers, ...options.headers } });
  const data = await response.json().catch(() => null);
  if (!response.ok) throw new Error(toFriendlyMessage(data?.message));
  return data;
}

function toFriendlyMessage(message) {
  if (!message) return "Something went wrong. Please try again.";

  if (message.includes("E11000") && message.includes("email")) {
    return "An account with this email already exists. Please login instead.";
  }

  if (message.includes("ValidationError")) {
    return "Please check the form details and try again.";
  }

  return message;
}

export { API_URL };
