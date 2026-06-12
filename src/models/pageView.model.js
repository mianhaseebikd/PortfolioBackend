import mongoose from "mongoose";

const pageViewSchema = new mongoose.Schema(
  {
    pageKey: { type: String, required: true, trim: true, index: true },
    pageTitle: { type: String, default: "", trim: true },
    path: { type: String, default: "/", trim: true },
    visitorId: { type: String, required: true, trim: true, index: true },
    referrer: { type: String, default: "", trim: true },
    userAgent: { type: String, default: "", trim: true },
    meta: { type: Object, default: {} },
  },
  { timestamps: true }
);

const PageView = mongoose.model("PageView", pageViewSchema);

export { PageView };
