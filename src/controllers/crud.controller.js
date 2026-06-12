import { ApiError } from "../utils/ApiErrors.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const createCrudController = (Model, options = {}) => {
  const sort = options.sort || { order: 1, updatedAt: -1 };
  const listFilter = options.listFilter || (() => ({}));

  return {
    list: asyncHandler(async (req, res) => {
      const docs = await Model.find(listFilter(req)).sort(sort);
      res.status(200).json(new ApiResponse(200, docs));
    }),

    getOne: asyncHandler(async (req, res) => {
      const doc = await Model.findById(req.params.id);
      if (!doc) throw new ApiError(404, "Item not found");
      res.status(200).json(new ApiResponse(200, doc));
    }),

    create: asyncHandler(async (req, res) => {
      const doc = await Model.create(req.body);
      res.status(201).json(new ApiResponse(201, doc, "Created successfully"));
    }),

    update: asyncHandler(async (req, res) => {
      const doc = await Model.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });
      if (!doc) throw new ApiError(404, "Item not found");
      res.status(200).json(new ApiResponse(200, doc, "Updated successfully"));
    }),

    remove: asyncHandler(async (req, res) => {
      const doc = await Model.findByIdAndDelete(req.params.id);
      if (!doc) throw new ApiError(404, "Item not found");
      res.status(200).json(new ApiResponse(200, doc, "Deleted successfully"));
    }),
  };
};

export { createCrudController };
