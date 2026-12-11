import { env } from "../config/env.js";

export function errorHandler(err, _req, res, _next) {
  if (err.type === "entity.parse.failed") {
    res.status(400).json({ error: "Invalid JSON" });
    return;
  }

  const status = Number(err.status || err.statusCode) || 500;
  const isServerError = status >= 500;
  const message =
    isServerError && env.nodeEnv === "production"
      ? "Internal server error"
      : err.message || "Internal server error";

  if (isServerError) {
    console.error(err);
  }

  const body = { error: message };
  if (env.nodeEnv !== "production" && isServerError && err.stack) {
    body.stack = err.stack;
  }

  res.status(status).json(body);
}
