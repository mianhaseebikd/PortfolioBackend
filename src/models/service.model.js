import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, index: true },
    category: { type: String, default: "Development" },
    shortDescription: { type: String, default: "" },
    description: { type: String, default: "" },
    heading: { type: String, default: "" },
    image: { type: String, default: "" },
    icon: { type: String, default: "" },
    iconBg: { type: String, default: "" },
    priceFrom: { type: String, default: "$99" },
    packages: [
      {
        name: { type: String, default: "" },
        price: { type: String, default: "" },
        note: { type: String, default: "" },
        features: [{ type: String, default: "" }],
      },
    ],
    featured: { type: Boolean, default: false },
    visible: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

serviceSchema.pre("validate", function () {
  if (!this.slug && this.title) {
    this.slug = this.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }
});

const Service = mongoose.model("Service", serviceSchema);

export { Service };
