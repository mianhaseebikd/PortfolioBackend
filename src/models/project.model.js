import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, index: true },
    category: { type: String, default: "Web" },
    description: { type: String, default: "" },
    image: { type: String, default: "" },
    liveDemo: { type: String, default: "" },
    sourceCode: { type: String, default: "" },
    featured: { type: Boolean, default: false },
    visible: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

projectSchema.pre("validate", function () {
  if (!this.slug && this.title) {
    this.slug = this.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }
});

const Project = mongoose.model("Project", projectSchema);

export { Project };
