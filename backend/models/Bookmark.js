
import mongoose from "mongoose";

const bookmarkSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    default: "demo-user"
  },
  articleId: {
    type: String,
    required: true
  },
  title: String,
  description: String,
  imageUrl: String,
  source: String,
  url: String,
  publishedAt: String,
  savedAt: {
    type: Date,
    default: Date.now
  }
});

// Prevent duplicate bookmarks for the same user.
bookmarkSchema.index(
  { userId: 1, articleId: 1 },
  { unique: true }
);

export default mongoose.model("Bookmark", bookmarkSchema);
