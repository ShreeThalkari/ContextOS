
import { Link } from "react-router-dom";
import {
    Bookmark,
    CalendarDays,
    ExternalLink,
    FileText,
    Pin,
} from "lucide-react";

const KnowledgeCard = ({ entry }) => {
    const formattedDate = new Date(entry.createdAt).toLocaleDateString(
        "en-IN",
        {
            day: "numeric",
            month: "short",
            year: "numeric",
        }
    );

    return (
        <article className="group rounded-xl border border-zinc-200 bg-white p-5 transition hover:border-indigo-200 hover:shadow-sm">
            <div className="mb-4 flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                    <span className="rounded-md bg-indigo-50 p-2 text-indigo-600">
                        <FileText size={18} />
                    </span>

                    <span className="text-xs font-medium capitalize text-zinc-500">
                        {entry.sourceType}
                    </span>
                </div>

                {entry.isPinned && (
                    <span className="flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700">
                        <Pin size={12} />
                        Pinned
                    </span>
                )}
            </div>

            <Link to={`/knowledge/${entry._id}/edit`}>
                <h3 className="mb-2 line-clamp-2 text-base font-semibold text-zinc-900 transition group-hover:text-indigo-600">
                    {entry.title}
                </h3>
            </Link>

            <p className="mb-4 text-sm text-zinc-500">
                {entry.category || "Uncategorized"}
            </p>

            <div className="flex items-center justify-between border-t border-zinc-100 pt-3 text-xs text-zinc-400">
                <span className="flex items-center gap-1.5">
                    <CalendarDays size={14} />
                    {formattedDate}
                </span>

                <Link
                    to={`/knowledge/${entry._id}/edit`}
                    className="flex items-center gap-1 font-medium text-indigo-600 hover:text-indigo-700"
                >
                    View <ExternalLink size={13} />
                </Link>
            </div>
        </article>
    );
};

export default KnowledgeCard;
