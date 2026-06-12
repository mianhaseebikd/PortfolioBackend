import mongoose from "mongoose";

const timelineSchema = new mongoose.Schema(
  {
    section: {
      type: String,
      enum: ["education", "experience"],
      required: true,
    },
    year: { type: String, required: true, trim: true },
    college: { type: String, required: true, trim: true },
    degree: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    visible: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const TimelineItem = mongoose.model("TimelineItem", timelineSchema);

export { TimelineItem };
