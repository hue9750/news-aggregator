
import {
  Bookmark, Sparkles, ExternalLink
} from "lucide-react";

export default function NewsCard({
  article,
  bookmarked,
  onBookmark,
  onOpen,
  onSummarize,
  summary,
  loading
}) {
  const date = article.publishedAt
    ? new Date(article.publishedAt).toLocaleDateString()
    : "Date unavailable";

  return (
    <article className="news-card">
      <div
        className="article-image"
        onClick={onOpen}
        role="button"
        tabIndex={0}
        onKeyDown={e => {
          if (e.key === "Enter") onOpen();
        }}
      >
        {article.imageUrl ? (
          <img
            src={article.imageUrl}
            alt=""
            onError={e => {
              e.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <div className="image-placeholder">PULSE NEWS</div>
        )}
      </div>

      <div className="card-content">
        <div className="article-meta">
          <span>{article.source}</span>
          <span>{date}</span>
        </div>

        <h3 onClick={onOpen}>{article.title}</h3>

        <p className="article-description">
          {article.description || "Read the original article for details."}
        </p>

        {summary && (
          <div className="summary-box">
            <strong>AI-style summary</strong>
            <ul>
              {summary.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="card-actions">
          <button
            onClick={onBookmark}
            className={bookmarked ? "saved-button" : ""}
            title="Bookmark article"
          >
            <Bookmark size={16} fill={bookmarked ? "currentColor" : "none"} />
            {bookmarked ? "Saved" : "Save"}
          </button>

          <button
            onClick={onSummarize}
            disabled={loading}
          >
            <Sparkles size={16} />
            {loading ? "Summarizing..." : "Summarize"}
          </button>

          <button onClick={onOpen}>
            Read <ExternalLink size={14} />
          </button>
        </div>
      </div>
    </article>
  );
}
