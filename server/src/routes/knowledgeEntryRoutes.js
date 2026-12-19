
import express from "express";

import {
    createEntry,
    getEntries,
    getEntry,
    updateEntry,
    deleteEntry,
} from "../controller/knowledgeEntryController.js";

import { validate } from "../middleware/validate.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { validateQuery } from "../middleware/validateQuery.js";
import { knowledgeQuerySchema } from "../validators/knowledgeQueryValidator.js";

import {
    createKnowledgeEntrySchema,
    updateKnowledgeEntrySchema,
} from "../validators/knowledgeEntryValidator.js";

const router = express.Router();

// All knowledge entry routes require authentication
router.use(requireAuth);

// Create an entry
router.post(
    "/",
    validate(createKnowledgeEntrySchema),
    createEntry
);

// Get all entries
router.get(
    "/",
    validateQuery(knowledgeQuerySchema),
    getEntries
);

// Get a single entry
router.get("/:id", getEntry);

// Update an entry
router.patch(
    "/:id",
    validate(updateKnowledgeEntrySchema),
    updateEntry
);

// Delete an entry
router.delete("/:id", deleteEntry);

export default router;
