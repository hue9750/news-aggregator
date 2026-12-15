
import axios from "axios";
import crypto from "crypto";

const categoryQueries = {
  all: "latest news",
  technology: "technology artificial intelligence",
  finance: "finance business economy",
  global: "world international news",
  sports: "sports"
};

export async function fetchNews(category = "all", page = 1) {
  const query = categoryQueries[category] || categoryQueries.all;

  const response = await axios.get(
    "https://gnews.io/api/v4/search",
    {
      params: {
        q: query,
        lang: "en",
        max: 10,
        page,
        apikey: process.env.GNEWS_API_KEY
      },
      timeout: 10000
    }
  );

  const articles = response.data.articles || [];

  // Normalize GNews response.
  return articles.map((article) => ({
    id: crypto
      .createHash("sha256")
      .update(article.url)
      .digest("hex"),

    title: article.title || "Untitled article",
    description: article.description || "",
    content: article.content || article.description || "",
    imageUrl: article.image || "",
    source: article.source?.name || "Unknown source",
    publishedAt: article.publishedAt || "",
    url: article.url || "",
    category
  }));
}
