
import { z } from "zod";

export const createKnowledgeEntrySchema = z.object({
    title: z.string().trim().min(1, "Title is required").max(150),

    content: z.string().trim().min(1, "Content is required"),

    sourceUrl: z
        .string()
        .trim()
        .url("Please provide a valid URL")
        .or(z.literal(""))
        .optional(),

    category: z.string().trim().min(1).max(50).optional(),

    tags: z
        .array(z.string().trim().min(1).max(30))
        .max(20)
        .optional(),

    sourceType: z
        .enum(["note", "article", "video", "website", "book", "idea", "other"])
        .optional(),
});

export const updateKnowledgeEntrySchema = z.object({
    title: z.string().trim().min(1).max(150).optional(),

    content: z.string().trim().min(1).optional(),

    sourceUrl: z
        .string()
        .trim()
        .url("Please provide a valid URL")
        .or(z.literal(""))
        .optional(),

    category: z.string().trim().min(1).max(50).optional(),

    tags: z
        .array(z.string().trim().min(1).max(30))
        .max(20)
        .optional(),

    sourceType: z
        .enum(["note", "article", "video", "website", "book", "idea", "other"])
        .optional(),

    isPinned: z.boolean().optional(),
}).refine(
    (data) => Object.keys(data).length > 0,
    "At least one field must be provided"
);
