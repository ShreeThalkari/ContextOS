
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    Library,
    Plus,
    Brain,
    LogOut,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const navigationItems = [
    {
        name: "Dashboard",
        path: "/dashboard",
        icon: LayoutDashboard,
        end: true,
    },
    {
        name: "My Space",
        path: "/knowledge",
        icon: Library,
        end: false,
    },
];

function AppLayout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login", { replace: true });
    };

    return (
        <div className="min-h-screen bg-[#101114] text-[#F4F0E7] md:flex">

            {/* Sidebar */}
            <aside className="flex w-full flex-col border-b border-[#34353D] bg-[#18191D] md:min-h-screen md:w-64 md:shrink-0 md:border-b-0 md:border-r">

                {/* Brand */}
                <div className="flex items-center gap-3 border-b border-[#34353D] px-6 py-5">

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D6A84B] text-[#171717] shadow-sm">
                        <Brain size={21} />
                    </div>

                    <div>
                        <span className="text-lg font-semibold tracking-tight text-[#F4F0E7]">
                            ContextOS
                        </span>

                        <p className="text-[10px] font-medium tracking-[0.16em] text-[#A1A2AA]">
                            YOUR PERSONAL SPACE
                        </p>
                    </div>

                </div>

                {/* Navigation */}
                <nav className="flex flex-row gap-2 overflow-x-auto p-4 md:flex-1 md:flex-col">

                    {navigationItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.end}
                                className={({ isActive }) =>
                                    `flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${isActive
                                        ? "border border-[#D6A84B]/20 bg-[#D6A84B]/10 text-[#E8BE68]"
                                        : "text-[#A1A2AA] hover:bg-[#1F2025] hover:text-[#F4F0E7]"
                                    }`
                                }
                            >
                                <Icon size={18} />
                                {item.name}
                            </NavLink>
                        );
                    })}

                    {/* Capture entry */}
                    <NavLink
                        to="/knowledge/new"
                        className={({ isActive }) =>
                            `mt-2 flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${isActive
                                ? "bg-[#E8BE68] text-[#171717]"
                                : "bg-[#D6A84B] text-[#171717] hover:bg-[#E8BE68]"
                            }`
                        }
                    >
                        <Plus size={18} />
                        Capture something
                    </NavLink>

                </nav>

                {/* User profile and logout */}
                <div className="flex items-center justify-between gap-3 border-t border-[#34353D] p-4">

                    <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#F4F0E7]">
                            {user?.name || "ContextOS User"}
                        </p>

                        <p className="truncate text-xs text-[#A1A2AA]">
                            {user?.email || ""}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={handleLogout}
                        title="Logout"
                        aria-label="Logout"
                        className="flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm text-[#A1A2AA] transition hover:bg-red-500/10 hover:text-red-400"
                    >
                        <LogOut size={18} />

                        <span className="hidden sm:inline">
                            Logout
                        </span>
                    </button>

                </div>

            </aside>

            {/* Main content */}
            <main className="min-h-screen min-w-0 flex-1 bg-[#101114]">

                <div className="mx-auto w-full max-w-7xl px-5 py-6 md:px-8 md:py-10">
                    <Outlet />
                </div>

            </main>

        </div>
    );
}

export default AppLayout;
