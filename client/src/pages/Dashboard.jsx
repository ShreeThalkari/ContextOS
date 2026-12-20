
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
    const [refreshKey, setRefreshKey] = useState(0);

    useEffect(() => {
        let ignore = false;

        const fetchDashboard = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await dashboardService.getDashboardStats();

                if (!ignore) {
                    setDashboard(data);
                }
            } catch (err) {
                if (!ignore) {
                    setError(
                        err.response?.data?.message ||
                        "Unable to load dashboard data."
                    );
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        fetchDashboard();

        return () => {
            ignore = true;
        };
    }, [refreshKey]);

    const handleRetry = () => {
        setRefreshKey((previous) => previous + 1);
    };

    // Loading state
    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <div className="text-center">
                    <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-[#D6A84B] border-t-transparent" />

                    <p className="mt-4 text-sm text-[#A1A2AA]">
                        Preparing your space...
                    </p>
                </div>
            </div>
        );
    }

    // Error state
    if (error) {
        return (
            <div className="rounded-2xl border border-red-900/50 bg-[#18191D] p-6">
                <h2 className="font-semibold text-red-400">
                    Unable to load your dashboard
                </h2>

                <p className="mt-2 text-sm text-[#A1A2AA]">
                    {error}
                </p>

                <button
                    type="button"
                    onClick={handleRetry}
                    className="mt-5 rounded-xl bg-[#D6A84B] px-4 py-2.5 text-sm font-semibold text-[#171717] transition hover:bg-[#E8BE68]"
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
                    <p className="text-sm font-medium text-[#D6A84B]">
                        Your personal space
                    </p>

                    <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#F4F0E7] sm:text-3xl">
                        Welcome back, {user?.name || "there"}
                    </h1>

                    <p className="mt-2 text-sm leading-6 text-[#A1A2AA]">
                        Here's a look at everything you've collected and kept close.
                    </p>
                </div>

                <Link
                    to="/knowledge/new"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#D6A84B] px-4 py-3 text-sm font-semibold text-[#171717] transition hover:bg-[#E8BE68]"
                >
                    <Plus size={18} />
                    Capture something
                </Link>
            </div>

            {/* Statistics */}
            <section>
                <div className="mb-4">
                    <h2 className="text-base font-semibold text-[#F4F0E7]">
                        Your overview
                    </h2>

                    <p className="mt-1 text-sm text-[#A1A2AA]">
                        A quick look at what you've saved.
                    </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <StatCard
                        title="Everything saved"
                        value={totalEntries}
                        description="All your collected entries"
                        icon={BookOpen}
                    />

                    <StatCard
                        title="Pinned entries"
                        value={pinnedEntries}
                        description="Things kept close"
                        icon={Pin}
                    />

                    <StatCard
                        title="Categories"
                        value={totalCategories}
                        description="Ways you've organised things"
                        icon={FolderOpen}
                    />

                    <StatCard
                        title="Unpinned entries"
                        value={Math.max(totalEntries - pinnedEntries, 0)}
                        description="The rest of your collection"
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
            <section className="rounded-2xl border border-[#34353D] bg-[#18191D] p-5 sm:p-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h2 className="font-semibold text-[#F4F0E7]">
                            Everything worth remembering, in one place.
                        </h2>

                        <p className="mt-2 text-sm leading-6 text-[#A1A2AA]">
                            Revisit your ideas, experiences, discoveries and useful information whenever you need them.
                        </p>
                    </div>

                    <Link
                        to="/knowledge"
                        className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#D6A84B] transition hover:text-[#E8BE68]"
                    >
                        Explore My Space
                        <ArrowRight size={16} />
                    </Link>
                </div>
            </section>

        </div>
    );
}

export default Dashboard;
