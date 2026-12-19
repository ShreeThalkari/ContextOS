import { Link } from "react-router-dom";

function NotFound() {
    return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
            <h1 className="text-6xl font-bold text-indigo-600">404</h1>

            <h2 className="mt-4 text-xl font-semibold">
                Page not found
            </h2>

            <p className="mt-2 text-sm text-zinc-500">
                The page you're looking for doesn't exist.
            </p>

            <Link
                to="/dashboard"
                className="mt-6 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
            >
                Back to dashboard
            </Link>
        </div>
    );
}

export default NotFound;
