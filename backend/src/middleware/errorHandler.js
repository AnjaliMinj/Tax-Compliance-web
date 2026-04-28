export function errorHandler(err, _req, res, _next) {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Something went wrong. Please try again.";

  if (err.code === 11000) {
    statusCode = 409;
    const field = Object.keys(err.keyPattern || {})[0] || "value";
    message = field === "email"
      ? "An account with this email already exists. Please login instead."
      : `This ${field} is already used. Please enter a different value.`;
  }

  if (err.name === "ValidationError") {
    statusCode = 400;
    const firstError = Object.values(err.errors || {})[0];
    message = firstError?.message || "Please check the form details and try again.";
  }

  if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid request details. Please refresh and try again.";
  }

  res.status(statusCode).json({
    message,
    statusCode
  });
}
