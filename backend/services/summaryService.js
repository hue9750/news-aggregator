
export function summarizeArticle(content) {
  if (!content || !content.trim()) {
    return [
      "Article content is unavailable.",
      "Visit the original source for more information.",
      "A detailed summary cannot be generated."
    ];
  }

  const sentences = content
    .replace(/\[\+\d+ chars\]/gi, "")
    .match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [];

  const cleaned = sentences
    .map(s => s.trim())
    .filter(s => s.length > 15);

  const summary = cleaned.slice(0, 3);

  while (summary.length < 3) {
    summary.push(
      summary.length === 0
        ? "No additional information is available."
        : "Refer to the original article for further details."
    );
  }

  return summary;
}

// Simulated contextual news assistant.
export function askNewsAssistant(question, content) {
  if (!content || !content.trim()) {
    return "I don't have enough article content to answer that question. Please visit the original source.";
  }

  const q = question.toLowerCase();

  if (q.includes("summar")) {
    return summarizeArticle(content).join("\n• ");
  }

  if (q.includes("simple") || q.includes("explain")) {
    return "In simple terms: " + content.slice(0, 450);
  }

  if (q.includes("important") || q.includes("why")) {
    return "This article discusses: " + content.slice(0, 350);
  }

  return "Based on the available article: " + content.slice(0, 350);
}

// Simulated daily briefing.
export function generateBriefing(articles) {
  if (!articles || articles.length === 0) {
    return ["No news articles are available for today's briefing."];
  }

  return articles.slice(0, 5).map((article) => ({
    category: article.category,
    title: article.title,
    insight: article.description ||
      "Read the original article for more information."
  }));
}
