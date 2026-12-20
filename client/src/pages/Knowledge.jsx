
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Search, BookOpen } from "lucide-react";

import knowledgeService from "../services/knowledgeService";
import KnowledgeCard from "../components/knowledge/KnowledgeCard";

const Knowledge = () => {
    const [entries, setEntries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [sourceType, setSourceType] = useState("");

    const [currentPage, setCurrentPage] = useState(1);
    const [pagination, setPagination] = useState(null);

    // Fetch knowledge entries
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

                // Sort pinned entries before unpinned entries
                const sortedEntries = [...(response.entries || [])].sort(
                    (a, b) => Number(b.isPinned) - Number(a.isPinned)
                );

                setEntries(sortedEntries);
                setPagination(response.pagination);

            } catch (err) {
                if (ignore) return;

                setError(
                    err.response?.data?.message ||
                    "Unable to load your knowledge entries."
                );
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        // Debounce API requests
        const timer = setTimeout(fetchEntries, 400);

        return () => {
            ignore = true;
            clearTimeout(timer);
        };
    }, [search, category, sourceType, currentPage]);

    // Reset pagination when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [search, category, sourceType]);

    // Handle successful deletion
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

        // If the last entry on a page is deleted,
        // move to the previous page.
        if (entries.length === 1 && currentPage > 1) {
            setCurrentPage((prev) => prev - 1);
        }
    };

    // Handle successful pin/unpin update
    const handleEntryUpdated = (updatedId, updatedIsPinned) => {
        setEntries((prev) => {
            const updatedEntries = prev.map((entry) =>
                entry._id === updatedId
                    ? { ...entry, isPinned: updatedIsPinned }
                    : entry
            );

            // Keep pinned entries at the top
            return updatedEntries.sort(
                (a, b) => Number(b.isPinned) - Number(a.isPinned)
            );
        });
    };

    return (
        <div className="mx-auto max-w-7xl space-y-8">

            {/* Page Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
                        Knowledge Library
                    </h1>

                    <p className="mt-1 text-sm text-zinc-500">
                        Organize and access everything you've saved.
                    </p>
                </div>

                <Link
                    to="/knowledge/new"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700"
                >
                    <Plus size={18} />
                    Add Knowledge
                </Link>
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col gap-3 lg:flex-row">

                {/* Search */}
                <div className="relative max-w-xl flex-1">
                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
                    />

                    <input
                        type="text"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search by title or content..."
                        className="w-full rounded-lg border border-zinc-200 bg-white py-3 pl-10 pr-4 text-sm text-zinc-700 outline-none transition placeholder:text-zinc-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                    />
                </div>

                {/* Category Filter */}
                <input
                    type="text"
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                    placeholder="Filter by category..."
                    className="rounded-lg border border-zinc-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />

                {/* Source Type Filter */}
                <select
                    value={sourceType}
                    onChange={(event) => setSourceType(event.target.value)}
                    className="rounded-lg border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-700 outline-none focus:border-indigo-400"
                >
                    <option value="">All Source Types</option>
                    <option value="article">Article</option>
                    <option value="video">Video</option>
                    <option value="book">Book</option>
                    <option value="website">Website</option>
                    <option value="note">Note</option>
                    <option value="idea">Idea</option>
                    <option value="other">Other</option>
                </select>
            </div>

            {/* Knowledge Entries */}
            <section>

                {/* Section Heading */}
                <div className="mb-4 flex items-center gap-2">
                    <BookOpen size={18} className="text-zinc-500" />

                    <h2 className="text-base font-semibold text-zinc-800">
                        All Entries
                    </h2>

                    <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-600">
                        {pagination?.totalEntries ?? entries.length}
                    </span>
                </div>

                {/* Loading State */}
                {loading ? (
                    <div className="py-16 text-center text-sm text-zinc-500">
                        Loading your knowledge library...
                    </div>

                ) : error ? (

                    /* Error State */
                    <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
                        <p className="text-sm text-red-600">
                            {error}
                        </p>
                    </div>

                ) : entries.length === 0 ? (

                    /* Empty State */
                    <div className="rounded-xl border border-dashed border-zinc-300 bg-white px-6 py-16 text-center">

                        <BookOpen
                            size={32}
                            className="mx-auto mb-3 text-zinc-400"
                        />

                        <h3 className="font-semibold text-zinc-800">
                            Your library is empty
                        </h3>

                        <p className="mt-1 text-sm text-zinc-500">
                            Start saving useful knowledge to build your personal library.
                        </p>

                        <Link
                            to="/knowledge/new"
                            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
                        >
                            <Plus size={16} />
                            Add your first entry
                        </Link>
                    </div>

                ) : (

                    /* Knowledge Cards */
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

                {/* Pagination Controls */}
                {!loading && pagination && pagination.totalPages > 1 && (
                    <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-zinc-200 pt-5 sm:flex-row">

                        {/* Page Information */}
                        <p className="text-sm text-zinc-500">
                            Showing page{" "}
                            <span className="font-medium text-zinc-800">
                                {pagination.currentPage}
                            </span>{" "}
                            of{" "}
                            <span className="font-medium text-zinc-800">
                                {pagination.totalPages}
                            </span>
                            {" "}({pagination.totalEntries} entries)
                        </p>

                        {/* Navigation Buttons */}
                        <div className="flex items-center gap-3">

                            <button
                                type="button"
                                onClick={() =>
                                    setCurrentPage((prev) => Math.max(1, prev - 1))
                                }
                                disabled={!pagination.hasPreviousPage}
                                className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                Previous
                            </button>

                            <button
                                type="button"
                                onClick={() =>
                                    setCurrentPage((prev) => prev + 1)
                                }
                                disabled={!pagination.hasNextPage}
                                className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                Next
                            </button>

                        </div>
                    </div>
                )}

            </section>
        </div>
    );
};

export default Knowledge;
