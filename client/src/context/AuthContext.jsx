import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

import authService from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(
        () => localStorage.getItem("contextos_token")
    );
    const [loading, setLoading] = useState(true);

    // Restore the user's session when the application loads.
    useEffect(() => {
        const restoreSession = async () => {
            const storedToken = localStorage.getItem("contextos_token");

            if (!storedToken) {
                setLoading(false);
                return;
            }

            try {
                const data = await authService.getCurrentUser();

                setUser(data.user);
                setToken(storedToken);
            } catch (error) {
                localStorage.removeItem("contextos_token");
                setUser(null);
                setToken(null);
            } finally {
                setLoading(false);
            }
        };

        restoreSession();
    }, []);

    // Login
    const login = async (credentials) => {
        const data = await authService.login(credentials);

        localStorage.setItem("contextos_token", data.token);

        setToken(data.token);
        setUser(data.user);

        return data.user;
    };

    // Register
    const register = async (userData) => {
        const data = await authService.register(userData);

        localStorage.setItem("contextos_token", data.token);

        setToken(data.token);
        setUser(data.user);

        return data.user;
    };

    // Logout
    const logout = () => {
        localStorage.removeItem("contextos_token");

        setUser(null);
        setToken(null);
    };

    const value = {
        user,
        token,
        loading,
        isAuthenticated: Boolean(token && user),
        login,
        register,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

// Custom hook for accessing authentication state.
export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used inside an AuthProvider");
    }

    return context;
}
