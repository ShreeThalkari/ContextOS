
import KnowledgeEntry from "../models/KnowledgeEntry.js";
import AppError from "../utils/AppError.js";

// Create a new knowledge entry
export const createKnowledgeEntry = async (data, userId) => {
    const entry = await KnowledgeEntry.create({
        ...data,
        user: userId,
    });

    return entry;
};

// Get all entries belonging to a user

export const getKnowledgeEntries = async (userId, filters) => {
    const {
        q,
        category,
        tags,
        sourceType,
        isPinned,
        page,
        limit,
    } = filters;

    // Always restrict results to the authenticated user.
    const query = {
        user: userId,
    };

    // Search in title and content.
    if (q) {
        const escapedSearch = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

        query.$or = [
            { title: { $regex: escapedSearch, $options: "i" } },
            { content: { $regex: escapedSearch, $options: "i" } },
        ];
    }

    // Filter by category (case-insensitive exact match).
    if (category) {
        const escapedCategory = category.replace(
            /[.*+?^${}()|[\]\\]/g,
            "\\$&"
        );

        query.category = {
            $regex: `^${escapedCategory}$`,
            $options: "i",
        };
    }

    // Filter by one or more tags.
    if (tags) {
        const tagList = tags
            .split(",")
            .map((tag) => tag.trim())
            .filter(Boolean);

        if (tagList.length > 0) {
            query.tags = {
                $in: tagList.map(
                    (tag) =>
                        new RegExp(
                            `^${tag.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`,
                            "i"
                        )
                ),
            };
        }
    }

    // Filter by source type.
    if (sourceType) {
        query.sourceType = sourceType;
    }

    // Filter by pinned status.
    if (isPinned !== undefined) {
        query.isPinned = isPinned;
    }

    // Calculate how many records to skip.
    const skip = (page - 1) * limit;

    // Fetch entries and total matching count simultaneously.
    const [entries, totalEntries] = await Promise.all([
        KnowledgeEntry.find(query)
            .sort({ createdAt: -1, _id: -1 })
            .skip(skip)
            .limit(limit),

        KnowledgeEntry.countDocuments(query),
    ]);

    return {
        entries,
        pagination: {
            currentPage: page,
            totalPages: Math.ceil(totalEntries / limit),
            totalEntries,
            limit,
            hasNextPage: page * limit < totalEntries,
            hasPreviousPage: page > 1,
        },
    };
};


// Get a single entry belonging to a user
export const getKnowledgeEntryById = async (entryId, userId) => {
    const entry = await KnowledgeEntry.findOne({
        _id: entryId,
        user: userId,
    });

    if (!entry) {
        throw new AppError(
            "Knowledge entry not found",
            404,
            "ENTRY_NOT_FOUND"
        );
    }

    return entry;
};

// Update an existing entry
export const updateKnowledgeEntry = async (
    entryId,
    userId,
    updates
) => {
    const entry = await KnowledgeEntry.findOneAndUpdate(
        {
            _id: entryId,
            user: userId,
        },
        updates,
        {
            new: true,
            runValidators: true,
        }
    );

    if (!entry) {
        throw new AppError(
            "Knowledge entry not found",
            404,
            "ENTRY_NOT_FOUND"
        );
    }

    return entry;
};

// Delete an existing entry
export const deleteKnowledgeEntry = async (entryId, userId) => {
    const entry = await KnowledgeEntry.findOneAndDelete({
        _id: entryId,
        user: userId,
    });

    if (!entry) {
        throw new AppError(
            "Knowledge entry not found",
            404,
            "ENTRY_NOT_FOUND"
        );
    }

    return entry;
};
