
import { useState } from "react";
import { Link } from "react-router-dom";
import {
    CalendarDays,
    ExternalLink,
    FileText,
    Pin,
    Trash2,
    X,
    AlertTriangle,
    CheckCircle2,
} from "lucide-react";

import knowledgeService from "../../services/knowledgeService";

const sourceTypeLabels = {
    note: "Personal note",
    idea: "Idea",
    article: "Article",
    video: "Video",
    book: "Book",
    website: "Website",
    other: "Other",
};

const KnowledgeCard = ({ entry, onDelete, onUpdate }) => {
    const [showConfirm, setShowConfirm] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [deleteError, setDeleteError] = useState("");

    const [isPinning, setIsPinning] = useState(false);
    const [pinError, setPinError] = useState("");
    const [pinMessage, setPinMessage] = useState("");

    const formattedDate = new Date(entry.createdAt).toLocaleDateString(
        "en-IN",
        {
            day: "numeric",
            month: "short",
            year: "numeric",
        }
    );

    const handleTogglePin = async () => {
        try {
            setIsPinning(true);
            setPinError("");
            setPinMessage("");

            const updatedIsPinned = !entry.isPinned;

            await knowledgeService.updateEntry(entry._id, {
                isPinned: updatedIsPinned,
            });

            onUpdate(entry._id, updatedIsPinned);

            setPinMessage(
                updatedIsPinned ? "Added to pinned entries." : "Removed from pinned entries."
            );
        } catch (error) {
            setPinError(
                error.response?.data?.message ||
                "Unable to update pin status. Please try again."
            );
        } finally {
            setIsPinning(false);
        }
    };

    const handleDelete = async () => {
        try {
            setIsDeleting(true);
            setDeleteError("");

            await knowledgeService.deleteEntry(entry._id);

            onDelete(entry._id);
        } catch (error) {
            setDeleteError(
                error.response?.data?.message ||
                "Unable to delete this entry. Please try again."
            );

            setIsDeleting(false);
        }
    };

    return (
        <article className="group flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-5 transition duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-lg">

            {/* Entry type and pin control */}
            <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                        <FileText size={17} />
                    </div>

                    <span className="truncate text-xs font-semibold tracking-wide text-zinc-500">
                        {sourceTypeLabels[entry.sourceType] || "Entry"}
                    </span>
                </div>

                <button
                    type="button"
                    onClick={handleTogglePin}
                    disabled={isPinning}
                    aria-label={
                        entry.isPinned
                            ? `Unpin ${entry.title}`
                            : `Pin ${entry.title}`
                    }
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${entry.isPinned
                            ? "bg-amber-50 text-amber-700 hover:bg-amber-100"
                            : "bg-zinc-100 text-zinc-500 hover:bg-amber-50 hover:text-amber-700"
                        }`}
                >
                    <Pin size={12} />
                    {isPinning
                        ? "Updating"
                        : entry.isPinned
                            ? "Pinned"
                            : "Pin"}
                </button>
            </div>

            {/* Pin feedback */}
            {pinError && (
                <p role="alert" className="mb-3 text-xs text-red-600">
                    {pinError}
                </p>
            )}

            {pinMessage && (
                <p
                    role="status"
                    className="mb-3 flex items-center gap-1.5 text-xs text-emerald-700"
                >
                    <CheckCircle2 size={13} />
                    {pinMessage}
                </p>
            )}

            {/* Entry title */}
            <Link
                to={`/knowledge/${entry._id}`}
                className="mb-2 block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
                <h3 className="line-clamp-2 text-base font-bold leading-6 text-zinc-900 transition group-hover:text-indigo-600">
                    {entry.title}
                </h3>
            </Link>

            {/* Category */}
            <p className="mb-3 text-xs font-medium text-indigo-600">
                {entry.category || "Personal collection"}
            </p>

            {/* Entry preview */}
            <p className="mb-5 line-clamp-3 flex-1 text-sm leading-6 text-zinc-500">
                {entry.content}
            </p>

            {/* Card footer */}
            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-4">
                <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
                    <CalendarDays size={14} />
                    {formattedDate}
                </span>

                <div className="flex items-center gap-3">
                    <Link
                        to={`/knowledge/${entry._id}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 transition hover:text-indigo-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                    >
                        View entry
                        <ExternalLink size={13} />
                    </Link>

                    <button
                        type="button"
                        onClick={() => {
                            setShowConfirm(true);
                            setDeleteError("");
                        }}
                        disabled={isDeleting}
                        aria-label={`Delete ${entry.title}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-red-500 transition hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 disabled:opacity-50"
                    >
                        <Trash2 size={13} />
                        Delete
                    </button>
                </div>
            </div>

            {/* Delete confirmation */}
            {showConfirm && (
                <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4">
                    <div className="flex items-start gap-2.5">
                        <AlertTriangle
                            size={18}
                            className="mt-0.5 shrink-0 text-red-600"
                        />

                        <div>
                            <p className="text-sm font-semibold text-red-800">
                                Delete this entry?
                            </p>

                            <p className="mt-1 text-xs leading-5 text-red-700">
                                This entry will be permanently removed.
                                This action cannot be undone.
                            </p>
                        </div>
                    </div>

                    {deleteError && (
                        <p role="alert" className="mt-3 text-xs text-red-700">
                            {deleteError}
                        </p>
                    )}

                    <div className="mt-4 flex justify-end gap-2">
                        <button
                            type="button"
                            onClick={() => {
                                setShowConfirm(false);
                                setDeleteError("");
                            }}
                            disabled={isDeleting}
                            className="inline-flex items-center gap-1 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-100 disabled:opacity-50"
                        >
                            <X size={13} />
                            Cancel
                        </button>

                        <button
                            type="button"
                            onClick={handleDelete}
                            disabled={isDeleting}
                            className="rounded-lg bg-red-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isDeleting ? "Deleting..." : "Confirm Delete"}
                        </button>
                    </div>
                </div>
            )}
        </article>
    );
};

export default KnowledgeCard;
