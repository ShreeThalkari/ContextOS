
import { getDashboardStats } from "../services/dashboardService.js";

export const getDashboard = async (req, res) => {
    const stats = await getDashboardStats(req.user.id);

    res.status(200).json({
        success: true,
        data: {
            dashboard: stats,
        },
    });
};
