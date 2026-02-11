import mongoose from "mongoose";
export interface INewsArchive {
  summary: string;
  bullets: string;
  concise: string;
}
const newsSchema = new mongoose.Schema(
  {
    link: { type: String, unique: true, index: true },
    position: Number,
    title: String,
    thumbnail: String,
    date: String,
    iso_date: String,

    source: {
      name: String,
      icon: String,
      authors: [String],
    },

    // AI fields
    summary: { type: String, default: "" }, // paragraph
    bullets: { type: String, default: "" }, // markdown bullet list
    concise: { type: String, default: "" }, // ultra-short version
  },
  { timestamps: true }
);

export default mongoose.model("newsArchive", newsSchema);
