
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
} from "react-router-dom";

import AppLayout from "../layouts/AppLayout";
import AuthLayout from "../layouts/AuthLayout";

import ProtectedRoute from "./ProtectedRoute";
import GuestRoute from "./GuestRoute";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import Dashboard from "../pages/Dashboard";
import Knowledge from "../pages/Knowledge";
import CreateEntry from "../pages/CreateEntry";
import EditEntry from "../pages/EditEntry";
import NotFound from "../pages/NotFound";
import KnowledgeDetail from "../pages/KnowledgeDetail";

function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Routes for unauthenticated users */}
                <Route element={<GuestRoute />}>
                    <Route element={<AuthLayout />}>
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                    </Route>
                </Route>

                {/* Routes for authenticated users */}
                <Route element={<ProtectedRoute />}>
                    <Route element={<AppLayout />}>
                        <Route
                            path="/"
                            element={<Navigate to="/dashboard" replace />}
                        />

                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/knowledge" element={<Knowledge />} />
                        <Route path="/knowledge/new" element={<CreateEntry />} />
                        <Route path="/knowledge/:id/edit" element={<EditEntry />} />
                        <Route path="/knowledge/:id" element={<KnowledgeDetail />} />
                    </Route>
                </Route>

                {/* Fallback */}
                <Route path="*" element={<NotFound />} />
            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;
