
import {
    createKnowledgeEntry,
    getKnowledgeEntries,
    getKnowledgeEntryById,
    updateKnowledgeEntry,
    deleteKnowledgeEntry,
} from "../services/knowledgeEntryService.js";

// POST: Create a knowledge entry
export const createEntry = async (req, res) => {
    const entry = await createKnowledgeEntry(
        req.body,
        req.user.id
    );

    res.status(201).json({
        success: true,
        message: "Knowledge entry created successfully",
        data: { entry },
    });
};

// GET: Get all knowledge entries
export const getEntries = async (req, res) => {
    const result = await getKnowledgeEntries(
        req.user.id,
        req.validatedQuery
    );

    res.status(200).json({
        success: true,
        data: result,
    });
};


// GET: Get a single knowledge entry
export const getEntry = async (req, res) => {
    const entry = await getKnowledgeEntryById(
        req.params.id,
        req.user.id
    );

    res.status(200).json({
        success: true,
        data: { entry },
    });
};

// PATCH: Update a knowledge entry
export const updateEntry = async (req, res) => {
    const entry = await updateKnowledgeEntry(
        req.params.id,
        req.user.id,
        req.body
    );

    res.status(200).json({
        success: true,
        message: "Knowledge entry updated successfully",
        data: { entry },
    });
};

// DELETE: Delete a knowledge entry
export const deleteEntry = async (req, res) => {
    await deleteKnowledgeEntry(
        req.params.id,
        req.user.id
    );

    res.status(200).json({
        success: true,
        message: "Knowledge entry deleted successfully",
    });
};
