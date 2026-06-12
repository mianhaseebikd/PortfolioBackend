import mongoose from "mongoose";

const processSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    text: {
      type: String,
      required: true,
      trim: true,
    },
    bgImage: {
      type: String,
      default: "",
      trim: true,
    },
    iconImage: {
      type: String,
      default: "",
      trim: true,
    },
    visible: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

const ProcessBlock = mongoose.model("ProcessBlock", processSchema);

export { ProcessBlock };
