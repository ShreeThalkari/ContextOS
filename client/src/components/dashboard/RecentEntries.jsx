
import { Link } from "react-router-dom";
import {
    ArrowRight,
    FileText,
    Pin,
} from "lucide-react";

function RecentEntries({ entries = [] }) {
    return (
        <div className="rounded-xl border border-stone-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-stone-200 px-5 py-4">
                <div>
                    <h2 className="font-semibold text-zinc-900">
                        Recent knowledge
                    </h2>

                    <p className="mt-1 text-xs text-zinc-500">
                        Your recently saved information
                    </p>
                </div>

                <Link
                    to="/knowledge"
                    className="flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700"
                >
                    View all
                    <ArrowRight size={15} />
                </Link>
            </div>

            <div className="divide-y divide-stone-100">
                {entries.length === 0 ? (
                    <div className="px-5 py-12 text-center">
                        <FileText
                            size={28}
                            className="mx-auto text-zinc-300"
                        />

                        <p className="mt-3 text-sm font-medium text-zinc-700">
                            No knowledge entries yet
                        </p>

                        <p className="mt-1 text-xs text-zinc-500">
                            Start saving information to build your knowledge vault.
                        </p>

                        <Link
                            to="/knowledge/new"
                            className="mt-4 inline-flex rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
                        >
                            Add your first entry
                        </Link>
                    </div>
                ) : (
                    entries.map((entry) => (
                        <Link
                            key={entry._id}
                            to={`/knowledge/${entry._id}/edit`}
                            className="flex items-start gap-3 px-5 py-4 transition hover:bg-stone-50"
                        >
                            <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-stone-100 text-zinc-600">
                                <FileText size={17} />
                            </div>

                            <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2">
                                    <h3 className="truncate text-sm font-medium text-zinc-800">
                                        {entry.title}
                                    </h3>

                                    {entry.isPinned && (
                                        <Pin
                                            size={14}
                                            className="shrink-0 text-indigo-600"
                                        />
                                    )}
                                </div>

                                <p className="mt-1 truncate text-xs text-zinc-500">
                                    {entry.category || "Uncategorized"}
                                    {entry.sourceType && ` · ${entry.sourceType}`}
                                </p>
                            </div>
                        </Link>
                    ))
                )}
            </div>
        </div>
    );
}

export default RecentEntries;
