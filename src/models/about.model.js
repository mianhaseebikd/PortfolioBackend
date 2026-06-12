import mongoose from "mongoose";

const statSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    value: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const aboutSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      unique: true,
      default: "main",
    },
    eyebrow: { type: String, default: "Hello, I'm Developer" },
    title: { type: String, default: "I Can Design Anything You Want" },
    description: {
      type: String,
      default:
        "I am a web designer and developer who enjoys turning ideas into clean, useful, and engaging websites.",
    },
    image: { type: String, default: "/images/about-image.png" },
    stats: { type: [statSchema], default: () => [{ label: "Projects", value: "100+" }, { label: "Years of Experience", value: "2+" }] },
  },
  { timestamps: true }
);

const About = mongoose.model("About", aboutSchema);

export { About };
