import { ApiError } from "../utils/ApiErrors.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { Blog } from "../models/blog.model.js";
import { Category } from "../models/category.model.js";
import { Project } from "../models/project.model.js";
import { Service } from "../models/service.model.js";
import { Testimonial } from "../models/testimonial.model.js";

const slugify = (value = "") =>
  String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const TYPE_CONFIG = {
  services: {
    fallbackName: "Development",
    relatedUpdates: [
      { model: Service, field: "category" },
      { model: Testimonial, field: "service" },
    ],
  },
  projects: {
    fallbackName: "Web",
    relatedUpdates: [{ model: Project, field: "category" }],
  },
  blogs: {
    fallbackName: "Development",
    relatedUpdates: [{ model: Blog, field: "category" }],
  },
};

const normalizeType = (type = "") => String(type).trim().toLowerCase();

const getTypeConfig = (type) => TYPE_CONFIG[normalizeType(type)] || null;

const getUniqueSlug = async (type, candidate, ignoreId = null) => {
  const baseSlug = slugify(candidate);
  let nextSlug = baseSlug;
  let counter = 2;

  while (await Category.exists({ _id: ignoreId ? { $ne: ignoreId } : { $exists: true }, type: normalizeType(type), slug: nextSlug })) {
    nextSlug = `${baseSlug}-${counter}`;
    counter += 1;
  }

  return nextSlug;
};

const updateRelatedContent = async (type, fromValues, toValue) => {
  const config = getTypeConfig(type);
  if (!config) return;

  const uniqueValues = [...new Set(fromValues.map((value) => String(value || "").trim()).filter(Boolean))];
  if (!uniqueValues.length) return;

  await Promise.all(
    config.relatedUpdates.map(({ model, field }) =>
      model.updateMany(
        { [field]: { $in: uniqueValues } },
        { $set: { [field]: toValue } }
      )
    )
  );
};

const listCategories = (type) =>
  asyncHandler(async (_req, res) => {
    const config = getTypeConfig(type);
    if (!config) throw new ApiError(400, "Invalid category type");

    const docs = await Category.find({ type: normalizeType(type) }).sort({ isDefault: -1, order: 1, updatedAt: -1 });
    res.status(200).json(new ApiResponse(200, docs));
  });

const getCategoryById = (type) =>
  asyncHandler(async (req, res) => {
    const config = getTypeConfig(type);
    if (!config) throw new ApiError(400, "Invalid category type");

    const doc = await Category.findOne({ _id: req.params.id, type: normalizeType(type) });
    if (!doc) throw new ApiError(404, "Item not found");
    res.status(200).json(new ApiResponse(200, doc));
  });

const createCategory = (type) =>
  asyncHandler(async (req, res) => {
    const config = getTypeConfig(type);
    if (!config) throw new ApiError(400, "Invalid category type");

    const payload = {
      ...req.body,
      type: normalizeType(type),
      isDefault: Boolean(req.body?.isDefault),
      visible: req.body?.visible !== false,
    };

    const doc = await Category.create(payload);
    res.status(201).json(new ApiResponse(201, doc, "Created successfully"));
  });

const updateCategory = (type) =>
  asyncHandler(async (req, res) => {
    const config = getTypeConfig(type);
    if (!config) throw new ApiError(400, "Invalid category type");

    const existing = await Category.findOne({ _id: req.params.id, type: normalizeType(type) });
    if (!existing) throw new ApiError(404, "Item not found");

    const nextName = typeof req.body?.name === "string" ? req.body.name.trim() : existing.name;
    const requestedSlug = typeof req.body?.slug === "string" ? req.body.slug.trim() : existing.slug;
    const nextSlug = await getUniqueSlug(type, requestedSlug || nextName, existing._id);
    const previousValues = [existing.name, existing.slug];
    const nextPayload = {
      ...req.body,
      type: normalizeType(type),
      name: nextName,
      slug: nextSlug,
    };

    if (Object.prototype.hasOwnProperty.call(req.body || {}, "visible")) {
      nextPayload.visible = Boolean(req.body.visible);
    } else {
      delete nextPayload.visible;
    }

    const doc = await Category.findByIdAndUpdate(
      existing._id,
      {
        $set: nextPayload,
      },
      { new: true, runValidators: true }
    );

    if (!doc) throw new ApiError(404, "Item not found");

    if (nextName && nextName !== existing.name) {
      await updateRelatedContent(type, previousValues, doc.name);
    }

    res.status(200).json(new ApiResponse(200, doc, "Updated successfully"));
  });

const removeCategory = (type) =>
  asyncHandler(async (req, res) => {
    const config = getTypeConfig(type);
    if (!config) throw new ApiError(400, "Invalid category type");

    const doc = await Category.findOne({ _id: req.params.id, type: normalizeType(type) });
    if (!doc) throw new ApiError(404, "Item not found");

    if (doc.isDefault) {
      throw new ApiError(400, "Default category cannot be deleted");
    }

    const fallback = await Category.findOne({ type: normalizeType(type), isDefault: true });
    if (!fallback) {
      throw new ApiError(400, `A fallback ${type.slice(0, -1)} category is required`);
    }

    await updateRelatedContent(type, [doc.name, doc.slug], fallback.name);
    await doc.deleteOne();

    res.status(200).json(new ApiResponse(200, doc, "Deleted successfully"));
  });

export { createCategory, getCategoryById, listCategories, removeCategory, updateCategory };
