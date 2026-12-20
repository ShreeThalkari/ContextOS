
import { Link } from "react-router-dom";
import {
    ArrowRight,
    FileText,
    Pin,
} from "lucide-react";

const sourceTypeLabels = {
    note: "Personal note",
    idea: "Idea",
    article: "Article",
    video: "Video",
    website: "Website",
    book: "Book",
    other: "Other",
};

function RecentEntries({ entries = [] }) {
    return (
        <div className="overflow-hidden rounded-2xl border border-[#34353D] bg-[#18191D]">

            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-[#34353D] px-5 py-4">
                <div>
                    <h2 className="font-semibold text-[#F4F0E7]">
                        Recently saved
                    </h2>

                    <p className="mt-1 text-xs text-[#A1A2AA]">
                        Things you've added to your space
                    </p>
                </div>

                <Link
                    to="/knowledge"
                    className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-[#D6A84B] transition hover:text-[#E8BE68]"
                >
                    View all
                    <ArrowRight size={15} />
                </Link>
            </div>

            {/* Entries */}
            <div className="divide-y divide-[#34353D]">
                {entries.length === 0 ? (
                    <div className="px-5 py-12 text-center">
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#34353D] bg-[#1F2025] text-[#A1A2AA]">
                            <FileText size={23} />
                        </div>

                        <p className="mt-4 text-sm font-medium text-[#F4F0E7]">
                            Nothing saved yet
                        </p>

                        <p className="mx-auto mt-2 max-w-xs text-xs leading-5 text-[#A1A2AA]">
                            Start collecting ideas, experiences and useful information in your space.
                        </p>

                        <Link
                            to="/knowledge/new"
                            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#D6A84B] px-4 py-2.5 text-sm font-semibold text-[#171717] transition hover:bg-[#E8BE68]"
                        >
                            Capture your first entry
                        </Link>
                    </div>
                ) : (
                    entries.map((entry) => (
                        <Link
                            key={entry._id}
                            to={`/knowledge/${entry._id}`}
                            className="group flex items-start gap-3 px-5 py-4 transition hover:bg-[#1F2025]"
                        >
                            <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#34353D] bg-[#1F2025] text-[#D6A84B] transition group-hover:border-[#D6A84B]/30">
                                <FileText size={17} />
                            </div>

                            <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2">
                                    <h3 className="truncate text-sm font-medium text-[#F4F0E7] transition group-hover:text-[#E8BE68]">
                                        {entry.title}
                                    </h3>

                                    {entry.isPinned && (
                                        <Pin
                                            size={14}
                                            className="shrink-0 text-[#D6A84B]"
                                        />
                                    )}
                                </div>

                                <p className="mt-1 truncate text-xs text-[#A1A2AA]">
                                    {entry.category || "Personal collection"}
                                    {entry.sourceType &&
                                        ` · ${sourceTypeLabels[entry.sourceType] || "Other"}`}
                                </p>
                            </div>

                            <ArrowRight
                                size={16}
                                className="mt-2 shrink-0 text-[#85868F] opacity-0 transition group-hover:translate-x-0.5 group-hover:text-[#D6A84B] group-hover:opacity-100"
                            />
                        </Link>
                    ))
                )}
            </div>
        </div>
    );
}

export default RecentEntries;
