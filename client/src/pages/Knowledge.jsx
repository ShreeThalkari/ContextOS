
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
    Plus,
    Search,
    BookOpen,
    SlidersHorizontal,
    X,
    Bookmark,
    Layers3,
    ChevronLeft,
    ChevronRight,
    RefreshCw,
    Inbox,
    FileSearch,
    AlertCircle,
    CheckCircle2,
} from "lucide-react";

import knowledgeService from "../services/knowledgeService";
import KnowledgeCard from "../components/knowledge/KnowledgeCard";

const KnowledgeSkeleton = () => (
    <div className="animate-pulse rounded-2xl border border-zinc-200 bg-white p-5">
        <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-zinc-100" />
                <div className="h-3 w-16 rounded bg-zinc-100" />
            </div>
            <div className="h-6 w-14 rounded-full bg-zinc-100" />
        </div>
        <div className="mb-3 h-5 w-4/5 rounded bg-zinc-100" />
        <div className="mb-5 h-3 w-2/5 rounded bg-zinc-100" />
        <div className="space-y-2">
            <div className="h-3 w-full rounded bg-zinc-100" />
            <div className="h-3 w-3/4 rounded bg-zinc-100" />
        </div>
        <div className="mt-6 flex justify-between border-t border-zinc-100 pt-4">
            <div className="h-3 w-20 rounded bg-zinc-100" />
            <div className="h-3 w-24 rounded bg-zinc-100" />
        </div>
    </div>
);

const Knowledge = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const [entries, setEntries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [refreshKey, setRefreshKey] = useState(0);

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [sourceType, setSourceType] = useState("");

    const [currentPage, setCurrentPage] = useState(1);
    const [pagination, setPagination] = useState(null);

    const [notice, setNotice] = useState(location.state?.message || "");

    const hasActiveFilters =
        search.trim() !== "" ||
        category.trim() !== "" ||
        sourceType !== "";

    useEffect(() => {
        if (!location.state?.message) return;

        const timer = setTimeout(() => setNotice(""), 4000);

        navigate(location.pathname, {
            replace: true,
            state: null,
        });

        return () => clearTimeout(timer);
    }, [location.pathname, location.state, navigate]);

    useEffect(() => {
        let ignore = false;

        const fetchEntries = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await knowledgeService.getEntries({
                    page: currentPage,
                    limit: 12,
                    q: search.trim(),
                    category: category.trim() || undefined,
                    sourceType: sourceType || undefined,
                });

                if (ignore) return;

                const sortedEntries = [...(response.entries || [])].sort(
                    (a, b) => Number(b.isPinned) - Number(a.isPinned)
                );

                setEntries(sortedEntries);
                setPagination(response.pagination);
            } catch (err) {
                if (ignore) return;

                setError(
                    err.response?.data?.message ||
                    "Unable to load your saved entries."
                );
            } finally {
                if (!ignore) setLoading(false);
            }
        };

        const timer = setTimeout(fetchEntries, 400);

        return () => {
            ignore = true;
            clearTimeout(timer);
        };
    }, [search, category, sourceType, currentPage, refreshKey]);

    useEffect(() => {
        setCurrentPage(1);
    }, [search, category, sourceType]);

    const handleClearFilters = () => {
        setSearch("");
        setCategory("");
        setSourceType("");
        setCurrentPage(1);
    };

    const handleRetry = () => {
        setRefreshKey((prev) => prev + 1);
    };

    const handleEntryDeleted = (deletedId) => {
        setEntries((prev) =>
            prev.filter((entry) => entry._id !== deletedId)
        );

        setPagination((prev) => {
            if (!prev) return prev;

            const totalEntries = Math.max(0, prev.totalEntries - 1);
            const totalPages = Math.ceil(totalEntries / prev.limit);

            return {
                ...prev,
                totalEntries,
                totalPages,
                hasNextPage: currentPage < totalPages,
                hasPreviousPage: currentPage > 1,
            };
        });

        if (entries.length === 1 && currentPage > 1) {
            setCurrentPage((prev) => prev - 1);
        }

        setNotice("Entry deleted successfully.");
    };

    const handleEntryUpdated = (updatedId, updatedIsPinned) => {
        setEntries((prev) => {
            const updatedEntries = prev.map((entry) =>
                entry._id === updatedId
                    ? { ...entry, isPinned: updatedIsPinned }
                    : entry
            );

            return updatedEntries.sort(
                (a, b) => Number(b.isPinned) - Number(a.isPinned)
            );
        });
    };

    const totalEntries = pagination?.totalEntries ?? entries.length;
    const totalPages = pagination?.totalPages ?? 1;
    const pinnedCount = entries.filter((entry) => entry.isPinned).length;

    return (
        <div className="mx-auto max-w-7xl space-y-7">

            {/* Page introduction */}
            <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                <div>
                    <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-600">
                        <BookOpen size={14} />
                        Your personal space
                    </div>

                    <h1 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
                        My Space
                    </h1>

                    <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-500">
                        A place for everything you want to keep close —
                        ideas, experiences, discoveries, notes and useful
                        things you come across.
                    </p>
                </div>

                <Link
                    to="/knowledge/new"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                >
                    <Plus size={18} />
                    Capture something
                </Link>
            </section>

            {/* Collection overview */}
            <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-4">
                    <div className="rounded-lg bg-indigo-50 p-2.5 text-indigo-600">
                        <BookOpen size={19} />
                    </div>
                    <div>
                        <p className="text-xs font-medium text-zinc-500">
                            Everything saved
                        </p>
                        <p className="mt-0.5 text-xl font-bold text-zinc-900">
                            {pagination ? totalEntries : "—"}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-4">
                    <div className="rounded-lg bg-amber-50 p-2.5 text-amber-600">
                        <Bookmark size={19} />
                    </div>
                    <div>
                        <p className="text-xs font-medium text-zinc-500">
                            Pinned entries
                        </p>
                        <p className="mt-0.5 text-xl font-bold text-zinc-900">
                            {loading ? "—" : pinnedCount}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-4">
                    <div className="rounded-lg bg-emerald-50 p-2.5 text-emerald-600">
                        <Layers3 size={19} />
                    </div>
                    <div>
                        <p className="text-xs font-medium text-zinc-500">
                            Browsing page
                        </p>
                        <p className="mt-0.5 text-xl font-bold text-zinc-900">
                            {pagination
                                ? `${currentPage} / ${Math.max(totalPages, 1)}`
                                : "—"}
                        </p>
                    </div>
                </div>
            </section>

            {/* Success notification */}
            {notice && (
                <div
                    role="status"
                    aria-live="polite"
                    className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3"
                >
                    <div className="flex items-center gap-2 text-sm font-medium text-emerald-800">
                        <CheckCircle2 size={18} />
                        {notice}
                    </div>

                    <button
                        type="button"
                        onClick={() => setNotice("")}
                        aria-label="Dismiss notification"
                        className="rounded-md p-1 text-emerald-700 transition hover:bg-emerald-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                    >
                        <X size={16} />
                    </button>
                </div>
            )}

            {/* Search and filters */}
            <section className="rounded-2xl border border-zinc-200 bg-white p-4 sm:p-5">
                <div className="mb-4 flex items-center gap-2">
                    <SlidersHorizontal size={17} className="text-zinc-500" />
                    <h2 className="text-sm font-semibold text-zinc-800">
                        Find something
                    </h2>
                </div>

                <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)]">
                    <div className="relative">
                        <Search
                            size={18}
                            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
                        />

                        <input
                            type="search"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search your saved entries..."
                            aria-label="Search saved entries"
                            className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-3 pl-10 pr-10 text-sm text-zinc-800 outline-none transition placeholder:text-zinc-400 hover:border-zinc-300 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                        />

                        {search && (
                            <button
                                type="button"
                                onClick={() => setSearch("")}
                                aria-label="Clear search"
                                className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
                            >
                                <X size={15} />
                            </button>
                        )}
                    </div>

                    <input
                        type="text"
                        value={category}
                        onChange={(event) => setCategory(event.target.value)}
                        placeholder="Filter by category..."
                        aria-label="Filter by category"
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-800 outline-none transition placeholder:text-zinc-400 hover:border-zinc-300 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                    />

                    <select
                        value={sourceType}
                        onChange={(event) => setSourceType(event.target.value)}
                        aria-label="Filter by entry type"
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-700 outline-none transition hover:border-zinc-300 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                    >
                        <option value="">All entry types</option>
                        <option value="article">Article</option>
                        <option value="video">Video</option>
                        <option value="book">Book</option>
                        <option value="website">Website</option>
                        <option value="note">Personal note</option>
                        <option value="idea">Idea</option>
                        <option value="other">Other</option>
                    </select>
                </div>

                {hasActiveFilters && (
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-3">
                        <p className="text-xs text-zinc-500">
                            Showing results based on your search and filters.
                        </p>

                        <button
                            type="button"
                            onClick={handleClearFilters}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 transition hover:text-indigo-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                        >
                            <X size={14} />
                            Clear all filters
                        </button>
                    </div>
                )}
            </section>

            {/* Saved entries */}
            <section>
                <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-2">
                        <BookOpen size={18} className="text-zinc-500" />

                        <h2 className="text-base font-semibold text-zinc-900">
                            Your collection
                        </h2>

                        <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-semibold text-zinc-600">
                            {loading ? "..." : totalEntries}
                        </span>
                    </div>

                    {!loading && !error && totalEntries > 0 && (
                        <p className="text-xs text-zinc-500">
                            Showing {entries.length} entries on this page
                        </p>
                    )}
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {Array.from({ length: 6 }).map((_, index) => (
                            <KnowledgeSkeleton key={index} />
                        ))}
                    </div>
                ) : error ? (
                    <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-12 text-center">
                        <AlertCircle
                            size={30}
                            className="mx-auto mb-3 text-red-500"
                        />

                        <h3 className="font-semibold text-red-800">
                            Something went wrong
                        </h3>

                        <p className="mt-2 text-sm text-red-700">
                            {error}
                        </p>

                        <button
                            type="button"
                            onClick={handleRetry}
                            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
                        >
                            <RefreshCw size={15} />
                            Try again
                        </button>
                    </div>
                ) : entries.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-zinc-300 bg-white px-6 py-16 text-center">
                        {hasActiveFilters ? (
                            <>
                                <FileSearch
                                    size={34}
                                    className="mx-auto mb-4 text-zinc-400"
                                />

                                <h3 className="font-semibold text-zinc-900">
                                    Nothing found this time
                                </h3>

                                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-500">
                                    We couldn't find anything matching your
                                    search. Try different words or clear
                                    your filters.
                                </p>

                                <button
                                    type="button"
                                    onClick={handleClearFilters}
                                    className="mt-5 inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-50"
                                >
                                    <X size={15} />
                                    Clear filters
                                </button>
                            </>
                        ) : (
                            <>
                                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                                    <Inbox size={27} />
                                </div>

                                <h3 className="font-semibold text-zinc-900">
                                    Make this space yours
                                </h3>

                                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-500">
                                    Save an idea, a place you enjoyed, something
                                    you learned or anything you don't want
                                    to forget.
                                </p>

                                <Link
                                    to="/knowledge/new"
                                    className="mt-5 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                                >
                                    <Plus size={16} />
                                    Capture your first entry
                                </Link>
                            </>
                        )}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {entries.map((entry) => (
                            <KnowledgeCard
                                key={entry._id}
                                entry={entry}
                                onDelete={handleEntryDeleted}
                                onUpdate={handleEntryUpdated}
                            />
                        ))}
                    </div>
                )}

                {/* Pagination */}
                {!loading && !error && pagination && pagination.totalPages > 1 && (
                    <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-zinc-200 pt-5 sm:flex-row">
                        <p className="text-sm text-zinc-500">
                            Page{" "}
                            <span className="font-semibold text-zinc-800">
                                {pagination.currentPage}
                            </span>
                            {" "}of{" "}
                            <span className="font-semibold text-zinc-800">
                                {pagination.totalPages}
                            </span>
                            <span className="ml-1">
                                · {pagination.totalEntries} saved entries
                            </span>
                        </p>

                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() =>
                                    setCurrentPage((prev) => Math.max(1, prev - 1))
                                }
                                disabled={!pagination.hasPreviousPage}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <ChevronLeft size={16} />
                                Previous
                            </button>

                            <button
                                type="button"
                                onClick={() =>
                                    setCurrentPage((prev) => prev + 1)
                                }
                                disabled={!pagination.hasNextPage}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                Next
                                <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>
                )}
            </section>
        </div>
    );
};

export default Knowledge;
