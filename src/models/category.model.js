import mongoose from "mongoose";

const CATEGORY_TYPES = ["services", "projects", "blogs"];

const slugify = (value = "") =>
  String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const categorySchema = new mongoose.Schema(
  {
    type: {
      type: String,
      required: true,
      enum: CATEGORY_TYPES,
      index: true,
    },
    name: { type: String, required: true, trim: true },
    slug: { type: String, trim: true },
    description: { type: String, default: "" },
    isDefault: { type: Boolean, default: false },
    visible: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

categorySchema.index({ type: 1, slug: 1 }, { unique: true });

categorySchema.pre("validate", async function () {
  if (this.name && !this.slug) {
    this.slug = slugify(this.name);
  }

  if (this.slug) {
    const baseSlug = slugify(this.slug);
    let nextSlug = baseSlug;
    let counter = 2;

    while (await this.constructor.exists({ _id: { $ne: this._id }, type: this.type, slug: nextSlug })) {
      nextSlug = `${baseSlug}-${counter}`;
      counter += 1;
    }

    this.slug = nextSlug;
  }
});

const Category = mongoose.model("Category", categorySchema);

export { Category, CATEGORY_TYPES };
