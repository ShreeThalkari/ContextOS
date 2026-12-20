
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    Plus,
    Lightbulb,
    Tag,
    Link as LinkIcon,
    FileText,
    FolderOpen,
} from "lucide-react";

import knowledgeService from "../services/knowledgeService";

const initialFormData = {
    title: "",
    content: "",
    category: "",
    sourceType: "",
    sourceUrl: "",
    tags: "",
};

const inputClass =
    "w-full rounded-xl border border-zinc-200 bg-zinc-100 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-500 transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20";

const labelClass =
    "mb-2 block text-sm font-medium text-zinc-800";

function CreateEntry() {
    const [formData, setFormData] = useState(initialFormData);
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState("");

    const navigate = useNavigate();

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        setErrors((prev) => ({
            ...prev,
            [name]: "",
        }));

        setSubmitError("");
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.title.trim()) {
            newErrors.title = "Please give this entry a title.";
        }

        if (!formData.content.trim()) {
            newErrors.content = "Please add some information to remember.";
        }

        if (!formData.sourceType) {
            newErrors.sourceType = "Please select an entry type.";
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
                "Unable to save your entry. Please try again."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="mx-auto max-w-3xl">

            {/* Back navigation */}
            <Link
                to="/knowledge"
                className="mb-6 inline-flex items-center gap-2 text-sm text-zinc-500 transition hover:text-indigo-500"
            >
                <ArrowLeft size={16} />
                Back to My Space
            </Link>

            {/* Page heading */}
            <div className="mb-8">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-500">
                    <Lightbulb size={24} />
                </div>

                <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
                    Capture something
                </h1>

                <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-500">
                    An idea, an experience, something you learned or anything
                    worth remembering. Give it a place in your personal space.
                </p>
            </div>

            {/* Form */}
            <form
                onSubmit={handleSubmit}
                className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"
            >

                <div className="space-y-7 p-5 sm:p-8">

                    {/* Basic information */}
                    <section>
                        <div className="mb-5 flex items-center gap-2">
                            <FileText size={18} className="text-indigo-500" />
                            <h2 className="text-sm font-semibold text-zinc-900">
                                What would you like to remember?
                            </h2>
                        </div>

                        {/* Title */}
                        <div className="mb-5">
                            <label htmlFor="title" className={labelClass}>
                                Title <span className="text-red-400">*</span>
                            </label>

                            <input
                                id="title"
                                name="title"
                                type="text"
                                value={formData.title}
                                onChange={handleChange}
                                placeholder="e.g. A wonderful dinner at a new restaurant"
                                className={inputClass}
                                aria-invalid={Boolean(errors.title)}
                            />

                            {errors.title && (
                                <p className="mt-2 text-xs text-red-400">
                                    {errors.title}
                                </p>
                            )}
                        </div>

                        {/* Content */}
                        <div>
                            <label htmlFor="content" className={labelClass}>
                                Your notes <span className="text-red-400">*</span>
                            </label>

                            <textarea
                                id="content"
                                name="content"
                                rows={8}
                                value={formData.content}
                                onChange={handleChange}
                                placeholder="Write down your experience, thoughts, observations, ideas or anything you don't want to forget..."
                                className={`${inputClass} resize-y leading-7`}
                                aria-invalid={Boolean(errors.content)}
                            />

                            <p className="mt-2 text-xs text-zinc-500">
                                Add as much detail as you need. This is your personal space.
                            </p>

                            {errors.content && (
                                <p className="mt-2 text-xs text-red-400">
                                    {errors.content}
                                </p>
                            )}
                        </div>
                    </section>

                    <div className="border-t border-zinc-200" />

                    {/* Organisation */}
                    <section>
                        <div className="mb-5 flex items-center gap-2">
                            <FolderOpen size={18} className="text-indigo-500" />
                            <h2 className="text-sm font-semibold text-zinc-900">
                                Organise your entry
                            </h2>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">

                            {/* Category */}
                            <div>
                                <label htmlFor="category" className={labelClass}>
                                    Category
                                </label>

                                <input
                                    id="category"
                                    name="category"
                                    type="text"
                                    value={formData.category}
                                    onChange={handleChange}
                                    placeholder="e.g. Food, Travel, Ideas"
                                    className={inputClass}
                                />

                                <p className="mt-2 text-xs text-zinc-500">
                                    Group similar entries together.
                                </p>
                            </div>

                            {/* Entry type */}
                            <div>
                                <label htmlFor="sourceType" className={labelClass}>
                                    Entry type <span className="text-red-400">*</span>
                                </label>

                                <select
                                    id="sourceType"
                                    name="sourceType"
                                    value={formData.sourceType}
                                    onChange={handleChange}
                                    className={inputClass}
                                    aria-invalid={Boolean(errors.sourceType)}
                                >
                                    <option value="">Choose an entry type</option>
                                    <option value="note">Personal Note</option>
                                    <option value="idea">Idea</option>
                                    <option value="article">Article</option>
                                    <option value="video">Video</option>
                                    <option value="book">Book</option>
                                    <option value="website">Website</option>
                                    <option value="other">Other</option>
                                </select>

                                {errors.sourceType && (
                                    <p className="mt-2 text-xs text-red-400">
                                        {errors.sourceType}
                                    </p>
                                )}
                            </div>
                        </div>
                    </section>

                    <div className="border-t border-zinc-200" />

                    {/* Additional information */}
                    <section>
                        <div className="mb-5 flex items-center gap-2">
                            <Tag size={18} className="text-indigo-500" />
                            <h2 className="text-sm font-semibold text-zinc-900">
                                Additional details
                            </h2>
                        </div>

                        {/* Source URL */}
                        <div className="mb-5">
                            <label htmlFor="sourceUrl" className={labelClass}>
                                <span className="inline-flex items-center gap-2">
                                    <LinkIcon size={15} />
                                    Reference link
                                </span>
                                <span className="ml-2 text-xs font-normal text-zinc-500">
                                    Optional
                                </span>
                            </label>

                            <input
                                id="sourceUrl"
                                name="sourceUrl"
                                type="url"
                                value={formData.sourceUrl}
                                onChange={handleChange}
                                placeholder="https://example.com"
                                className={inputClass}
                                aria-invalid={Boolean(errors.sourceUrl)}
                            />

                            {errors.sourceUrl && (
                                <p className="mt-2 text-xs text-red-400">
                                    {errors.sourceUrl}
                                </p>
                            )}
                        </div>

                        {/* Tags */}
                        <div>
                            <label htmlFor="tags" className={labelClass}>
                                Tags
                                <span className="ml-2 text-xs font-normal text-zinc-500">
                                    Optional
                                </span>
                            </label>

                            <input
                                id="tags"
                                name="tags"
                                type="text"
                                value={formData.tags}
                                onChange={handleChange}
                                placeholder="e.g. Pune, Weekend, Food, Friends"
                                className={inputClass}
                            />

                            <p className="mt-2 text-xs text-zinc-500">
                                Separate multiple tags with commas.
                            </p>
                        </div>
                    </section>

                    {/* Submission error */}
                    {submitError && (
                        <div
                            role="alert"
                            className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400"
                        >
                            {submitError}
                        </div>
                    )}

                </div>

                {/* Form actions */}
                <div className="flex flex-col-reverse justify-end gap-3 border-t border-zinc-200 bg-zinc-100 px-5 py-4 sm:flex-row sm:px-8">

                    <Link
                        to="/knowledge"
                        className="rounded-xl border border-zinc-300 px-5 py-3 text-center text-sm font-medium text-zinc-600 transition hover:bg-zinc-200 hover:text-zinc-900"
                    >
                        Cancel
                    </Link>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        <Plus size={17} />
                        {isSubmitting ? "Saving..." : "Save to My Space"}
                    </button>

                </div>
            </form>
        </div>
    );
}

export default CreateEntry;
