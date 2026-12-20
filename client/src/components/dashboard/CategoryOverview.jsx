
import { FolderOpen } from "lucide-react";

function CategoryOverview({ categories = [] }) {
    const totalEntries = categories.reduce(
        (total, category) => total + category.count,
        0
    );

    return (
        <div className="overflow-hidden rounded-2xl border border-[#34353D] bg-[#18191D]">

            {/* Header */}
            <div className="border-b border-[#34353D] px-5 py-4">
                <h2 className="font-semibold text-[#F4F0E7]">
                    Your categories
                </h2>

                <p className="mt-1 text-xs text-[#A1A2AA]">
                    How your collection is organised
                </p>
            </div>

            {/* Category distribution */}
            <div className="p-5">
                {categories.length === 0 ? (
                    <div className="py-8 text-center">
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#34353D] bg-[#1F2025] text-[#A1A2AA]">
                            <FolderOpen size={23} />
                        </div>

                        <p className="mt-4 text-sm font-medium text-[#F4F0E7]">
                            No categories yet
                        </p>

                        <p className="mt-1 text-xs text-[#A1A2AA]">
                            Categories will appear as you organise your entries.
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
                                        <span className="truncate text-sm font-medium text-[#E1DED6]">
                                            {category._id}
                                        </span>

                                        <span className="shrink-0 text-xs font-medium tabular-nums text-[#A1A2AA]">
                                            {category.count}
                                        </span>
                                    </div>

                                    <div className="h-2 overflow-hidden rounded-full bg-[#292A30]">
                                        <div
                                            className="h-full rounded-full bg-[#D6A84B] transition-all duration-500"
                                            style={{
                                                width: `${percentage}%`,
                                            }}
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
