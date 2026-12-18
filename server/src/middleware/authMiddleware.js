
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/env.js";
import AppError from "../utils/AppError.js";

export const requireAuth = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return next(
            new AppError(
                "Authentication required",
                401,
                "UNAUTHORIZED"
            )
        );
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, JWT_SECRET);

        if (!decoded.sub) {
            throw new Error("Invalid token payload");
        }

        req.user = {
            id: decoded.sub,
        };

        next();
    } catch {
        next(
            new AppError(
                "Invalid or expired token",
                401,
                "INVALID_TOKEN"
            )
        );
    }
};
