
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import AppError from "../utils/AppError.js";
import { generateToken } from "../utils/tokenUtils.js";

const SALT_ROUNDS = 12;

const formatUser = (user) => ({
    id: user._id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt,
});

export const registerUser = async ({ name, email, password }) => {
    const normalizedEmail = email.toLowerCase().trim();

    const existingUser = await User.findOne({
        email: normalizedEmail,
    });

    if (existingUser) {
        throw new AppError(
            "An account with this email already exists",
            409,
            "EMAIL_ALREADY_EXISTS"
        );
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    let user;

    try {
        user = await User.create({
            name,
            email: normalizedEmail,
            password: hashedPassword,
        });
    } catch (error) {
        // Handles duplicate-email requests that happen simultaneously.
        if (error.code === 11000) {
            throw new AppError(
                "An account with this email already exists",
                409,
                "EMAIL_ALREADY_EXISTS"
            );
        }

        throw error;
    }

    const token = generateToken(user._id);

    return {
        user: formatUser(user),
        token,
    };
};

export const loginUser = async ({ email, password }) => {
    const normalizedEmail = email.toLowerCase().trim();

    const user = await User.findOne({
        email: normalizedEmail,
    }).select("+password");

    if (!user) {
        throw new AppError(
            "Invalid email or password",
            401,
            "INVALID_CREDENTIALS"
        );
    }

    const isPasswordValid = await bcrypt.compare(
        password,
        user.password
    );

    if (!isPasswordValid) {
        throw new AppError(
            "Invalid email or password",
            401,
            "INVALID_CREDENTIALS"
        );
    }

    const token = generateToken(user._id);

    return {
        user: formatUser(user),
        token,
    };
};

export const getCurrentUser = async (userId) => {
    const user = await User.findById(userId);

    if (!user) {
        throw new AppError(
            "User not found",
            404,
            "USER_NOT_FOUND"
        );
    }

    return formatUser(user);
};
