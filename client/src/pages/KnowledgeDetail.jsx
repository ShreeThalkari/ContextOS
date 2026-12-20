
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
    ArrowLeft,
    AlertTriangle,
    CalendarDays,
    ExternalLink,
    FileText,
    Pencil,
    Pin,
    Tag,
    Trash2,
    X,
} from "lucide-react";

import knowledgeService from "../services/knowledgeService";

const sourceTypeLabels = {
    note: "Personal note",
    idea: "Idea",
    article: "Article",
    video: "Video",
    website: "Website",
    book: "Book",
    other: "Other",
};

function KnowledgeDetail() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [entry, setEntry] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [showConfirm, setShowConfirm] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [deleteError, setDeleteError] = useState("");

    // Fetch the selected entry
    useEffect(() => {
        let ignore = false;

        const fetchEntry = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await knowledgeService.getEntryById(id);

                if (ignore) return;

                setEntry(response.entry);
            } catch (err) {
                if (ignore) return;

                setError(
                    err.response?.data?.message ||
                    "Unable to load this entry."
                );
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        fetchEntry();

        return () => {
            ignore = true;
        };
    }, [id]);

    // Delete the current entry
    const handleDelete = async () => {
        try {
            setIsDeleting(true);
            setDeleteError("");

            await knowledgeService.deleteEntry(entry._id);

            navigate("/knowledge", {
                replace: true,
                state: { message: "Entry deleted successfully." },
            });
        } catch (err) {
            setDeleteError(
                err.response?.data?.message ||
                "Unable to delete this entry. Please try again."
            );

            setIsDeleting(false);
        }
    };

    // Format creation date
    const formattedDate = entry?.createdAt
        ? new Date(entry.createdAt).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric",
        })
        : "";

    // Loading state
    if (loading) {
        return (
            <div className="mx-auto max-w-4xl">
                <div className="rounded-2xl border border-[#34353D] bg-[#18191D] p-10 text-center">
                    <p className="text-sm text-[#A1A2AA]">
                        Opening your entry...
                    </p>
                </div>
            </div>
        );
    }

    // Error state
    if (error || !entry) {
        return (
            <div className="mx-auto max-w-4xl">
                <div className="rounded-2xl border border-red-900/50 bg-[#18191D] p-6">
                    <h2 className="font-semibold text-red-400">
                        Unable to open this entry
                    </h2>

                    <p className="mt-2 text-sm text-[#A1A2AA]">
                        {error || "This entry could not be found."}
                    </p>

                    <Link
                        to="/knowledge"
                        className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#D6A84B] transition hover:text-[#E8BE68]"
                    >
                        <ArrowLeft size={16} />
                        Back to My Space
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-4xl space-y-6">

            {/* Navigation and actions */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                <Link
                    to="/knowledge"
                    className="inline-flex items-center gap-2 text-sm text-[#A1A2AA] transition hover:text-[#F4F0E7]"
                >
                    <ArrowLeft size={16} />
                    Back to My Space
                </Link>

                <div className="flex flex-wrap items-center gap-3">

                    <Link
                        to={`/knowledge/${entry._id}/edit`}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#D6A84B] px-4 py-2.5 text-sm font-semibold text-[#171717] transition hover:bg-[#E8BE68]"
                    >
                        <Pencil size={16} />
                        Edit entry
                    </Link>

                    <button
                        type="button"
                        onClick={() => {
                            setShowConfirm(true);
                            setDeleteError("");
                        }}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-900/60 bg-[#18191D] px-4 py-2.5 text-sm font-medium text-red-400 transition hover:border-red-700 hover:bg-red-950/30"
                    >
                        <Trash2 size={16} />
                        Delete entry
                    </button>

                </div>
            </div>

            {/* Main entry content */}
            <article className="overflow-hidden rounded-2xl border border-[#34353D] bg-[#18191D] shadow-sm">

                {/* Entry header */}
                <div className="border-b border-[#34353D] p-6 sm:p-8">

                    <div className="mb-5 flex flex-wrap items-center gap-3">

                        <span className="inline-flex items-center gap-2 rounded-lg border border-[#D6A84B]/20 bg-[#D6A84B]/10 px-3 py-1.5 text-xs font-medium text-[#E8BE68]">
                            <FileText size={14} />
                            {sourceTypeLabels[entry.sourceType] || "Other"}
                        </span>

                        {entry.isPinned && (
                            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#D6A84B]/20 bg-[#D6A84B]/10 px-3 py-1.5 text-xs font-medium text-[#E8BE68]">
                                <Pin size={13} />
                                Pinned
                            </span>
                        )}
                    </div>

                    <h1 className="text-2xl font-bold leading-tight tracking-tight text-[#F4F0E7] sm:text-3xl">
                        {entry.title}
                    </h1>

                    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-[#A1A2AA]">

                        <span className="inline-flex items-center gap-2">
                            <Tag size={15} className="shrink-0 text-[#D6A84B]" />
                            {entry.category || "Personal collection"}
                        </span>

                        {formattedDate && (
                            <span className="inline-flex items-center gap-2">
                                <CalendarDays size={15} className="shrink-0 text-[#D6A84B]" />
                                {formattedDate}
                            </span>
                        )}

                    </div>
                </div>

                {/* Entry content */}
                <div className="p-6 sm:p-8">

                    <h2 className="mb-5 text-xs font-semibold uppercase tracking-[0.15em] text-[#A1A2AA]">
                        Your notes
                    </h2>

                    <div className="whitespace-pre-wrap break-words text-sm leading-8 text-[#E1DED6] sm:text-base">
                        {entry.content}
                    </div>

                </div>

                {/* Tags */}
                {entry.tags?.length > 0 && (
                    <div className="border-t border-[#34353D] px-6 py-6 sm:px-8">

                        <h2 className="mb-4 text-sm font-semibold text-[#F4F0E7]">
                            Topics and tags
                        </h2>

                        <div className="flex flex-wrap gap-2">
                            {entry.tags.map((tag, index) => (
                                <span
                                    key={`${tag}-${index}`}
                                    className="rounded-lg border border-[#34353D] bg-[#1F2025] px-3 py-1.5 text-xs font-medium text-[#C4C0B8]"
                                >
                                    #{tag}
                                </span>
                            ))}
                        </div>

                    </div>
                )}

                {/* Reference link */}
                {entry.sourceUrl && (
                    <div className="border-t border-[#34353D] px-6 py-6 sm:px-8">

                        <h2 className="mb-3 text-sm font-semibold text-[#F4F0E7]">
                            Reference link
                        </h2>

                        <a
                            href={entry.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex max-w-full items-center gap-2 break-all text-sm font-medium text-[#D6A84B] transition hover:text-[#E8BE68]"
                        >
                            <ExternalLink size={15} className="shrink-0" />
                            {entry.sourceUrl}
                        </a>

                    </div>
                )}

            </article>

            {/* Delete confirmation */}
            {showConfirm && (
                <div className="rounded-2xl border border-red-900/50 bg-[#18191D] p-5 sm:p-6">

                    <div className="flex items-start gap-3">

                        <AlertTriangle
                            size={20}
                            className="mt-0.5 shrink-0 text-red-400"
                        />

                        <div>
                            <h2 className="font-semibold text-[#F4F0E7]">
                                Delete this entry?
                            </h2>

                            <p className="mt-1 text-sm leading-6 text-[#A1A2AA]">
                                This action cannot be undone. This entry will
                                be permanently removed from your collection.
                            </p>
                        </div>

                    </div>

                    {deleteError && (
                        <p className="mt-4 text-sm text-red-400">
                            {deleteError}
                        </p>
                    )}

                    <div className="mt-5 flex justify-end gap-3">

                        <button
                            type="button"
                            onClick={() => {
                                setShowConfirm(false);
                                setDeleteError("");
                            }}
                            disabled={isDeleting}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-[#34353D] bg-[#1F2025] px-4 py-2.5 text-sm font-medium text-[#C4C0B8] transition hover:bg-[#292A30] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <X size={15} />
                            Cancel
                        </button>

                        <button
                            type="button"
                            onClick={handleDelete}
                            disabled={isDeleting}
                            className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isDeleting ? "Deleting..." : "Confirm delete"}
                        </button>

                    </div>

                </div>
            )}

        </div>
    );
}

export default KnowledgeDetail;
