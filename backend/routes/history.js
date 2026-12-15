
import express from "express";
import History from "../models/History.js";

const router = express.Router();

const USER_ID = "demo-user";

// Get reading history.
router.get("/", async (req, res) => {
  try {
    const history = await History.find({
      userId: USER_ID
    }).sort({ readAt: -1 });

    res.json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add article to history.
router.post("/", async (req, res) => {
  try {
    const {
      id, title, description, imageUrl,
      source, url, publishedAt
    } = req.body;

    if (!id || !title || !url) {
      return res.status(400).json({
        message: "Article ID, title and URL are required."
      });
    }

    const history = await History.findOneAndUpdate(
      { userId: USER_ID, articleId: id },
      {
        $set: {
          title,
          description,
          imageUrl,
          source,
          url,
          publishedAt,
          readAt: new Date()
        },
        $setOnInsert: {
          userId: USER_ID,
          articleId: id
        }
      },
      { upsert: true, new: true, runValidators: true }
    );

    res.json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
