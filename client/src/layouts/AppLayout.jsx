
import { NavLink, Outlet } from "react-router-dom";
import {
    LayoutDashboard,
    Library,
    Plus,
    Settings,
    Brain,
} from "lucide-react";

const navigationItems = [
    {
        name: "Dashboard",
        path: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        name: "Knowledge",
        path: "/knowledge",
        icon: Library,
    },
];

function AppLayout() {
    return (
        <div className="min-h-screen bg-stone-50 text-zinc-900 md:flex">
            {/* Sidebar */}
            <aside className="flex w-full flex-col border-b border-stone-200 bg-white md:min-h-screen md:w-64 md:border-b-0 md:border-r">
                <div className="flex items-center gap-3 border-b border-stone-200 px-6 py-5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
                        <Brain size={21} />
                    </div>

                    <span className="text-lg font-semibold tracking-tight">
                        ContextOS
                    </span>
                </div>

                <nav className="flex flex-row gap-2 overflow-x-auto p-4 md:flex-1 md:flex-col">
                    {navigationItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) =>
                                    `flex shrink-0 items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${isActive
                                        ? "bg-indigo-50 text-indigo-700"
                                        : "text-zinc-600 hover:bg-stone-100 hover:text-zinc-900"
                                    }`
                                }
                            >
                                <Icon size={18} />
                                {item.name}
                            </NavLink>
                        );
                    })}

                    <NavLink
                        to="/knowledge/new"
                        className="mt-2 flex shrink-0 items-center gap-3 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-indigo-700"
                    >
                        <Plus size={18} />
                        Add knowledge
                    </NavLink>
                </nav>

                <div className="hidden border-t border-stone-200 p-4 md:block">
                    <button
                        type="button"
                        className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm text-zinc-600 transition hover:bg-stone-100"
                    >
                        <Settings size={18} />
                        Settings
                    </button>
                </div>
            </aside>

            {/* Main page content */}
            <main className="min-w-0 flex-1">
                <div className="mx-auto w-full max-w-7xl px-5 py-6 md:px-8 md:py-10">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}

export default AppLayout;
