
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
} from "lucide-react";
import knowledgeService from "../../services/knowledgeService";

const KnowledgeCard = ({ entry, onDelete, onUpdate }) => {
    const [showConfirm, setShowConfirm] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [deleteError, setDeleteError] = useState("");

    const [isPinning, setIsPinning] = useState(false);
    const [pinError, setPinError] = useState("");

    const formattedDate = new Date(entry.createdAt).toLocaleDateString(
        "en-IN",
        {
            day: "numeric",
            month: "short",
            year: "numeric",
        }
    );

    // Toggle the pinned status of this entry
    const handleTogglePin = async () => {
        try {
            setIsPinning(true);
            setPinError("");

            const updatedIsPinned = !entry.isPinned;

            await knowledgeService.updateEntry(entry._id, {
                isPinned: updatedIsPinned,
            });

            onUpdate(entry._id, updatedIsPinned);
        } catch (error) {
            setPinError(
                error.response?.data?.message ||
                "Unable to update pin status. Please try again."
            );
        } finally {
            setIsPinning(false);
        }
    };

    // Delete the knowledge entry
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
        <article className="group rounded-xl border border-zinc-200 bg-white p-5 transition hover:border-indigo-200 hover:shadow-sm">

            {/* Card header */}
            <div className="mb-4 flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                    <span className="rounded-md bg-indigo-50 p-2 text-indigo-600">
                        <FileText size={18} />
                    </span>

                    <span className="text-xs font-medium capitalize text-zinc-500">
                        {entry.sourceType}
                    </span>
                </div>

                <button
                    type="button"
                    onClick={handleTogglePin}
                    disabled={isPinning}
                    className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${entry.isPinned
                            ? "bg-amber-50 text-amber-700 hover:bg-amber-100"
                            : "bg-zinc-100 text-zinc-500 hover:bg-amber-50 hover:text-amber-700"
                        }`}
                    aria-label={
                        entry.isPinned
                            ? `Unpin ${entry.title}`
                            : `Pin ${entry.title}`
                    }
                >
                    <Pin size={12} />
                    {isPinning
                        ? "Updating..."
                        : entry.isPinned
                            ? "Pinned"
                            : "Pin"}
                </button>
            </div>

            {/* Pin error */}
            {pinError && (
                <p className="mb-3 text-xs text-red-600">
                    {pinError}
                </p>
            )}

            {/* Entry title */}
            <Link to={`/knowledge/${entry._id}/edit`}>
                <h3 className="mb-2 line-clamp-2 text-base font-semibold text-zinc-900 transition group-hover:text-indigo-600">
                    {entry.title}
                </h3>
            </Link>

            {/* Category */}
            <p className="mb-4 text-sm text-zinc-500">
                {entry.category || "Uncategorized"}
            </p>

            {/* Card footer */}
            <div className="flex items-center justify-between border-t border-zinc-100 pt-3 text-xs text-zinc-400">

                <span className="flex items-center gap-1.5">
                    <CalendarDays size={14} />
                    {formattedDate}
                </span>

                <div className="flex items-center gap-3">

                    <Link
                        to={`/knowledge/${entry._id}/edit`}
                        className="flex items-center gap-1 font-medium text-indigo-600 hover:text-indigo-700"
                    >
                        View <ExternalLink size={13} />
                    </Link>

                    <button
                        type="button"
                        onClick={() => setShowConfirm(true)}
                        disabled={isDeleting}
                        className="flex items-center gap-1 font-medium text-red-500 transition hover:text-red-700 disabled:opacity-50"
                        aria-label={`Delete ${entry.title}`}
                    >
                        <Trash2 size={14} />
                        Delete
                    </button>

                </div>
            </div>

            {/* Delete confirmation */}
            {showConfirm && (
                <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-4">

                    <div className="flex items-start gap-2">
                        <AlertTriangle
                            size={18}
                            className="mt-0.5 shrink-0 text-red-600"
                        />

                        <div>
                            <p className="text-sm font-semibold text-red-800">
                                Delete this knowledge entry?
                            </p>

                            <p className="mt-1 text-xs text-red-700">
                                This action cannot be undone.
                            </p>
                        </div>
                    </div>

                    {deleteError && (
                        <p className="mt-3 text-xs text-red-700">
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
                            className="flex items-center gap-1 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-100 disabled:opacity-50"
                        >
                            <X size={13} />
                            Cancel
                        </button>

                        <button
                            type="button"
                            onClick={handleDelete}
                            disabled={isDeleting}
                            className="rounded-lg bg-red-600 px-3 py-2 text-xs font-medium text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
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
