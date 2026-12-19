
import api from "./api";

const dashboardService = {
    getDashboardStats: async () => {
        const response = await api.get("/dashboard");

        return response.data.data.dashboard;
    },
};

export default dashboardService;
