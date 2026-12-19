
import { Brain } from "lucide-react";
import { Outlet } from "react-router-dom";

function AuthLayout() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-stone-50 px-4 py-10">
            <div className="w-full max-w-md">
                <div className="mb-8 flex items-center justify-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
                        <Brain size={22} />
                    </div>

                    <span className="text-xl font-semibold tracking-tight">
                        ContextOS
                    </span>
                </div>

                <Outlet />
            </div>
        </div>
    );
}

export default AuthLayout;
