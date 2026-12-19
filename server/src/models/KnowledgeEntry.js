
import mongoose from "mongoose";

const knowledgeEntrySchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Title is required"],
            trim: true,
            maxlength: 150,
        },

        content: {
            type: String,
            required: [true, "Content is required"],
            trim: true,
        },

        sourceUrl: {
            type: String,
            trim: true,
            default: "",
        },

        category: {
            type: String,
            trim: true,
            default: "Uncategorized",
        },

        tags: {
            type: [String],
            default: [],
        },

        sourceType: {
            type: String,
            enum: ["note", "article", "video", "website", "book", "idea", "other"],
            default: "note",
        },

        isPinned: {
            type: Boolean,
            default: false,
        },

        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

// Supports fetching a user's entries in chronological order.
knowledgeEntrySchema.index({ user: 1, createdAt: -1 });

// Supports fetching pinned entries for a particular user.
knowledgeEntrySchema.index({ user: 1, isPinned: 1 });

const KnowledgeEntry = mongoose.model(
    "KnowledgeEntry",
    knowledgeEntrySchema
);

export default KnowledgeEntry;
