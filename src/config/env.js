import dotenv from "dotenv";

dotenv.config();

function readPort(value, fallback) {
  const port = Number(value);
  if (!Number.isInteger(port) || port <= 0 || port > 65535) {
    return fallback;
  }
  return port;
}

export const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: readPort(process.env.PORT, 3000),
  corsOrigin: process.env.CORS_ORIGIN || "*",
};
