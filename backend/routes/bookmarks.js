
import express from "express";
import Bookmark from "../models/Bookmark.js";

const router = express.Router();

const USER_ID = "demo-user";

// Get all bookmarks.
router.get("/", async (req, res) => {
  try {
    const bookmarks = await Bookmark.find({
      userId: USER_ID
    }).sort({ savedAt: -1 });

    res.json(bookmarks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add bookmark.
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

    const bookmark = await Bookmark.findOneAndUpdate(
      { userId: USER_ID, articleId: id },
      {
        $setOnInsert: {
          userId: USER_ID,
          articleId: id,
          title,
          description,
          imageUrl,
          source,
          url,
          publishedAt
        }
      },
      { upsert: true, new: true, runValidators: true }
    );

    res.status(200).json(bookmark);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete bookmark.
router.delete("/:id", async (req, res) => {
  try {
    await Bookmark.findOneAndDelete({
      userId: USER_ID,
      articleId: req.params.id
    });

    res.json({ message: "Bookmark removed." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;

