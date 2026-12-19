
import KnowledgeEntry from "../models/KnowledgeEntry.js";

export const getDashboardStats = async (userId) => {
    const [
        totalEntries,
        pinnedEntries,
        categoryStats,
        recentEntries,
    ] = await Promise.all([
        // Total knowledge entries
        KnowledgeEntry.countDocuments({
            user: userId,
        }),

        // Total pinned entries
        KnowledgeEntry.countDocuments({
            user: userId,
            isPinned: true,
        }),

        // Count entries grouped by category
        KnowledgeEntry.aggregate([
            {
                $match: {
                    user: userId,
                },
            },
            {
                $group: {
                    _id: "$category",
                    count: { $sum: 1 },
                },
            },
            {
                $sort: {
                    count: -1,
                },
            },
        ]),

        // Get five most recently created entries
        KnowledgeEntry.find({
            user: userId,
        })
            .sort({ createdAt: -1 })
            .limit(5)
            .select("title category sourceType isPinned createdAt"),
    ]);

    return {
        totalEntries,
        pinnedEntries,
        totalCategories: categoryStats.length,
        categoryStats: categoryStats.map((category) => ({
            category: category._id,
            count: category.count,
        })),
        recentEntries,
    };
};
