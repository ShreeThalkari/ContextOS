
import api from "./api";

const knowledgeService = {
    // Create a new knowledge entry
    createEntry: async (entryData) => {
        const response = await api.post("/knowledge", entryData);

        return response.data.data;
    },

    // Fetch knowledge entries with optional filters
    getEntries: async (params = {}) => {
        const response = await api.get("/knowledge", {
            params,
        });

        return response.data.data;
    },

    // Fetch a single knowledge entry
    getEntryById: async (id) => {
        const response = await api.get(`/knowledge/${id}`);

        return response.data.data;
    },

    // Update an existing knowledge entry
    updateEntry: async (id, updatedData) => {
        const response = await api.patch(`/knowledge/${id}`, updatedData);

        return response.data.data;
    },

    // Delete a knowledge entry
    deleteEntry: async (id) => {
        const response = await api.delete(`/knowledge/${id}`);

        return response.data;
    },
};

export default knowledgeService;
