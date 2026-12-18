import dotenv from "dotenv";

dotenv.config();

const required = ["PORT", "MONGO_URI", "CLIENT_URL", "JWT_SECRET"];
for (const key of required) {
  if (!process.env[key]) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
}

export const PORT = parseInt(process.env.PORT, 10) || 5000;
export const MONGO_URI = process.env.MONGO_URI;
export const CLIENT_URL = process.env.CLIENT_URL;
export const JWT_SECRET = process.env.JWT_SECRET;
