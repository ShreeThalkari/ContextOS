
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/env.js";

export const generateToken = (userId) => {
    return jwt.sign(
        { sub: userId.toString() },
        JWT_SECRET,
        { expiresIn: "7d" }
    );
};
