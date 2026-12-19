import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Plus } from "lucide-react";
import knowledgeService from "../services/knowledgeService";

const initialFormData = {
    title: "",
    content: "",
    category: "",
    sourceType: "",
    sourceUrl: "",
    tags: "",
};

function CreateEntry() {
    const [formData, setFormData] = useState(initialFormData);
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState("");

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };
    const validateForm = () => {
        const newErrors = {};

        if (!formData.title.trim()) {
            newErrors.title = "Title is required.";
        }

        if (!formData.content.trim()) {
            newErrors.content = "Content is required.";
        }

        if (!formData.sourceType) {
            newErrors.sourceType = "Please select a source type.";
        }

        if (formData.sourceUrl.trim()) {
            try {
                const url = new URL(formData.sourceUrl);

                if (!["http:", "https:"].includes(url.protocol)) {
                    newErrors.sourceUrl = "Only HTTP and HTTPS URLs are allowed.";
                }
            } catch {
                newErrors.sourceUrl = "Please enter a valid URL.";
            }
        }

        return newErrors;
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        const validationErrors = validateForm();

        setErrors(validationErrors);
        setSubmitError("");

        if (Object.keys(validationErrors).length > 0) {
            return;
        }

        const payload = {
            title: formData.title.trim(),
            content: formData.content.trim(),
            category: formData.category.trim() || undefined,
            sourceType: formData.sourceType,
            sourceUrl: formData.sourceUrl.trim() || undefined,
            tags: formData.tags
                .split(",")
                .map((tag) => tag.trim())
                .filter((tag) => tag.length > 0),
        };

        try {
            setIsSubmitting(true);

            await knowledgeService.createEntry(payload);

            navigate("/knowledge");
        } catch (error) {
            setSubmitError(
                error.response?.data?.message ||
                "Unable to create your knowledge entry. Please try again."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="mx-auto max-w-3xl">
            {/* Page heading */}
            <div className="mb-8">
                <Link
                    to="/knowledge"
                    className="mb-5 inline-flex items-center gap-2 text-sm text-zinc-500 transition hover:text-zinc-900"
                >
                    <ArrowLeft size={16} />
                    Back to Knowledge Library
                </Link>

                <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
                    Create Knowledge Entry
                </h1>

                <p className="mt-2 text-sm text-zinc-500">
                    Save useful information, ideas, and resources in your personal
                    knowledge library.
                </p>
            </div>

            {/* Entry form */}
            <form
                onSubmit={handleSubmit}
                className="space-y-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8"
            >
                {/* Title */}
                <div>
                    <label
                        htmlFor="title"
                        className="mb-2 block text-sm font-medium text-zinc-700"
                    >
                        Title
                    </label>

                    <input
                        id="title"
                        name="title"
                        type="text"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="e.g. Understanding Node.js Event Loop"
                        className="w-full rounded-lg border border-zinc-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    />
                    {errors.title && (
                        <p className="mt-1 text-xs text-red-600">{errors.title}</p>
                    )}
                </div>

                {/* Content */}
                <div>
                    <label
                        htmlFor="content"
                        className="mb-2 block text-sm font-medium text-zinc-700"
                    >
                        Content
                    </label>

                    <textarea
                        id="content"
                        name="content"
                        rows={7}
                        value={formData.content}
                        onChange={handleChange}
                        placeholder="Write your notes or important information here..."
                        className="w-full resize-y rounded-lg border border-zinc-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    />
                    {errors.content && (
                        <p className="mt-1 text-xs text-red-600">{errors.content}</p>
                    )}
                </div>

                {/* Category and Source Type */}
                <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                        <label
                            htmlFor="category"
                            className="mb-2 block text-sm font-medium text-zinc-700"
                        >
                            Category
                        </label>

                        <input
                            id="category"
                            name="category"
                            type="text"
                            value={formData.category}
                            onChange={handleChange}
                            placeholder="e.g. Backend Development"
                            className="w-full rounded-lg border border-zinc-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="sourceType"
                            className="mb-2 block text-sm font-medium text-zinc-700"
                        >
                            Source Type
                        </label>

                        <select
                            id="sourceType"
                            name="sourceType"
                            value={formData.sourceType}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-zinc-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                        >
                            <option value="">Select source type</option>
                            <option value="article">Article</option>
                            <option value="video">Video</option>
                            <option value="book">Book</option>
                            <option value="podcast">Podcast</option>
                            <option value="website">Website</option>
                            <option value="note">Note</option>
                            <option value="idea">Idea</option>
                            <option value="other">Other</option>
                        </select>
                        {errors.sourceType && (
                            <p className="mt-1 text-xs text-red-600">{errors.sourceType}</p>
                        )}
                    </div>
                </div>

                {/* Source URL */}
                <div>
                    <label
                        htmlFor="sourceUrl"
                        className="mb-2 block text-sm font-medium text-zinc-700"
                    >
                        Source URL
                        <span className="ml-1 font-normal text-zinc-400">
                            (Optional)
                        </span>
                    </label>

                    <input
                        id="sourceUrl"
                        name="sourceUrl"
                        type="url"
                        value={formData.sourceUrl}
                        onChange={handleChange}
                        placeholder="https://example.com/resource"
                        className="w-full rounded-lg border border-zinc-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    />
                    {errors.sourceUrl && (
                        <p className="mt-1 text-xs text-red-600">{errors.sourceUrl}</p>
                    )}
                </div>

                {/* Tags */}
                <div>
                    <label
                        htmlFor="tags"
                        className="mb-2 block text-sm font-medium text-zinc-700"
                    >
                        Tags
                        <span className="ml-1 font-normal text-zinc-400">
                            (Separate multiple tags with commas)
                        </span>
                    </label>

                    <input
                        id="tags"
                        name="tags"
                        type="text"
                        value={formData.tags}
                        onChange={handleChange}
                        placeholder="nodejs, backend, javascript"
                        className="w-full rounded-lg border border-zinc-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    />
                </div>

                {/* Submission error */}
                {submitError && (
                    <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                        {submitError}
                    </p>
                )}

                {/* Submit button */}
                <div className="flex justify-end border-t border-zinc-100 pt-5">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        <Plus size={16} />
                        {isSubmitting ? "Creating Entry..." : "Create Entry"}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default CreateEntry;
