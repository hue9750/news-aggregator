
import mongoose from "mongoose";

const historySchema = new mongoose.Schema({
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
  readAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("History", historySchema);
