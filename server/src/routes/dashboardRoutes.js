
import express from "express";

import { getDashboard } from "../controller/dashboardController.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", requireAuth, getDashboard);

export default router;
