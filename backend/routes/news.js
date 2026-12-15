
import express from "express";
import { fetchNews } from "../services/newsService.js";
import {
  summarizeArticle,
  askNewsAssistant,
  generateBriefing
} from "../services/summaryService.js";

const router = express.Router();

// Fetch news.
router.get("/", async (req, res) => {
  try {
    const category = req.query.category || "all";
    const page = Math.max(1, Number(req.query.page) || 1);

    const articles = await fetchNews(category, page);

    res.json({
      articles,
      page,
      hasMore: articles.length === 10
    });
  } catch (error) {
    console.error("News API error:", error.response?.data || error.message);

    res.status(502).json({
      message: "Unable to fetch news. Check the API key or try again."
    });
  }
});

// Summarize an article.
router.post("/summarize", (req, res) => {
  const { content } = req.body;

  if (typeof content !== "string") {
    return res.status(400).json({
      message: "Article content is required."
    });
  }

  res.json({
    summary: summarizeArticle(content)
  });
});

// Chatbot.
router.post("/chat", (req, res) => {
  const { question, content } = req.body;

  if (!question?.trim()) {
    return res.status(400).json({
      message: "Question is required."
    });
  }

  res.json({
    answer: askNewsAssistant(question, content)
  });
});

// Daily briefing.
router.post("/briefing", (req, res) => {
  const { articles } = req.body;

  if (!Array.isArray(articles)) {
    return res.status(400).json({
      message: "Articles must be an array."
    });
  }

  res.json({
    briefing: generateBriefing(articles)
  });
});

export default router;
