
import { FolderOpen } from "lucide-react";

function CategoryOverview({ categories = [] }) {
    const totalEntries = categories.reduce(
        (total, category) => total + category.count,
        0
    );

    return (
        <div className="rounded-xl border border-stone-200 bg-white shadow-sm">
            <div className="border-b border-stone-200 px-5 py-4">
                <h2 className="font-semibold text-zinc-900">
                    Categories
                </h2>

                <p className="mt-1 text-xs text-zinc-500">
                    Distribution of your saved knowledge
                </p>
            </div>

            <div className="p-5">
                {categories.length === 0 ? (
                    <div className="py-8 text-center">
                        <FolderOpen
                            size={28}
                            className="mx-auto text-zinc-300"
                        />

                        <p className="mt-3 text-sm text-zinc-500">
                            No categories available yet.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-5">
                        {categories.map((category) => {
                            const percentage =
                                totalEntries > 0
                                    ? (category.count / totalEntries) * 100
                                    : 0;

                            return (
                                <div key={category._id}>
                                    <div className="mb-2 flex items-center justify-between gap-3">
                                        <span className="truncate text-sm font-medium text-zinc-700">
                                            {category._id}
                                        </span>

                                        <span className="shrink-0 text-xs text-zinc-500">
                                            {category.count}
                                        </span>
                                    </div>

                                    <div className="h-2 overflow-hidden rounded-full bg-stone-100">
                                        <div
                                            className="h-full rounded-full bg-indigo-500 transition-all"
                                            style={{ width: `${percentage}%` }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}

export default CategoryOverview;
