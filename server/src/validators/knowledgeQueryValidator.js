
import { z } from "zod";

export const knowledgeQuerySchema = z.object({
    q: z.string().trim().max(100).optional(),

    category: z.string().trim().max(50).optional(),

    tags: z.string().trim().optional(),

    sourceType: z
        .enum(["note", "idea", "article", "video", "website", "book", "other"])
        .optional(),

    isPinned: z
        .enum(["true", "false"])
        .transform((value) => value === "true")
        .optional(),

    page: z.coerce.number().int().min(1).default(1),

    limit: z.coerce.number().int().min(1).max(50).default(10),
});
