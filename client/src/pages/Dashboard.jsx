
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    BookOpen,
    Pin,
    FolderOpen,
    Layers,
    Plus,
    ArrowRight,
} from "lucide-react";

import dashboardService from "../services/dashboardService";

import StatCard from "../components/dashboard/StatCard";
import RecentEntries from "../components/dashboard/RecentEntries";
import CategoryOverview from "../components/dashboard/CategoryOverview";

import { useAuth } from "../context/AuthContext";

function Dashboard() {
    const { user } = useAuth();

    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                setError("");

                const data = await dashboardService.getDashboardStats();

                setDashboard(data);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load dashboard data."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <div className="text-center">
                    <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />

                    <p className="mt-4 text-sm text-zinc-500">
                        Loading your dashboard...
                    </p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="rounded-xl border border-red-200 bg-red-50 p-6">
                <p className="font-medium text-red-700">
                    {error}
                </p>

                <button
                    onClick={() => window.location.reload()}
                    className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                >
                    Try again
                </button>
            </div>
        );
    }

    const {
        totalEntries = 0,
        pinnedEntries = 0,
        totalCategories = 0,
        categoryStats = [],
        recentEntries = [],
    } = dashboard || {};

    return (
        <div className="space-y-8">
            {/* Page heading */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <p className="text-sm text-zinc-500">
                        Your personal knowledge vault
                    </p>

                    <h1 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
                        Welcome back, {user?.name || "there"}
                    </h1>

                    <p className="mt-2 text-sm text-zinc-500">
                        Here's an overview of everything you've saved.
                    </p>
                </div>

                <Link
                    to="/knowledge/new"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-indigo-700"
                >
                    <Plus size={18} />
                    Add knowledge
                </Link>
            </div>

            {/* Statistics */}
            <section>
                <div className="mb-4">
                    <h2 className="text-base font-semibold text-zinc-900">
                        Overview
                    </h2>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <StatCard
                        title="Total entries"
                        value={totalEntries}
                        description="All saved knowledge"
                        icon={BookOpen}
                    />

                    <StatCard
                        title="Pinned entries"
                        value={pinnedEntries}
                        description="Your important information"
                        icon={Pin}
                    />

                    <StatCard
                        title="Categories"
                        value={totalCategories}
                        description="Categories in your vault"
                        icon={FolderOpen}
                    />

                    <StatCard
                        title="Other entries"
                        value={Math.max(totalEntries - pinnedEntries, 0)}
                        description="Entries not pinned"
                        icon={Layers}
                    />
                </div>
            </section>

            {/* Recent entries and category overview */}
            <section className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
                <RecentEntries entries={recentEntries} />

                <CategoryOverview categories={categoryStats} />
            </section>

            {/* Quick navigation */}
            <section className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
                <h2 className="font-semibold text-zinc-900">
                    Keep building your knowledge
                </h2>

                <p className="mt-2 text-sm text-zinc-500">
                    Capture useful information and make it easier to find later.
                </p>

                <Link
                    to="/knowledge"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700"
                >
                    Explore your knowledge library
                    <ArrowRight size={16} />
                </Link>
            </section>
        </div>
    );
}

export default Dashboard;
