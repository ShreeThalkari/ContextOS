import express from "express";
import cors from "cors";
import helmet from "helmet";
import healthRoutes from "./routes/health.js";
import { notFound } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { CLIENT_URL } from "./config/env.js";

const app = express();

app.use(express.json());
app.use(cors({ origin: CLIENT_URL, credentials: true }));
app.use(helmet());

app.use("/api/health", healthRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
