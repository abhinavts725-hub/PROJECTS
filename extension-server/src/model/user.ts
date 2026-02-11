import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, default: "" },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    streak: { type: Number, default: 1 },
    notificationFreq: { type: String, default: "" },
    regions: { type: [String], default: [] },
    sources: { type: String, default: "" },
    topics: { type: [String], default: [] },
    requestedToday: { type: Boolean, default: false },
    news: [
      {
        position: Number,
        title: String,
        link: String,
        thumbnail: String,
        date: String,
        iso_date: String,
        source: {
          name: String,
          icon: String,
          authors: [String],
        },
      },
    ],
    newsHistory: [
      {
        news: { type: mongoose.Schema.Types.ObjectId, ref: "newsArchive" },
        viewedAt: { type: Date, default: Date.now },
      },
    ],

    bookmarks: [
      {
        news: { type: mongoose.Schema.Types.ObjectId, ref: "newsArchive" },
        savedAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
