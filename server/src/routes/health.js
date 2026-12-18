import express from "express";
import mongoose from "mongoose";

const router = express.Router();

const DB_STATE = {
  0: "disconnected",
  1: "connected",
  2: "connecting",
  3: "disconnecting",
};

router.get("/", async (_req, res) => {
  const database = DB_STATE[mongoose.connection.readyState] ?? "unknown";

  res.json({
    success: true,
    data: {
      server: "running",
      database,
      timestamp: new Date().toISOString(),
    },
  });
});

export default router;
