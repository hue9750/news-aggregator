
import { useEffect } from "react";
import { X, Bookmark, ExternalLink } from "lucide-react";
import axios from "axios";

export default function ArticleModal({
  article,
  onClose,
  onBookmark,
  bookmarked
}) {
  useEffect(() => {
    if (!article) return;

    axios.post("/api/history", article)
      .catch(error => console.error("History error:", error));

    // Escape key closes modal.
    const handleKey = e => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  }, [article?.id]);

  if (!article) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="article-modal"
        onClick={e => e.stopPropagation()}
      >
        <button className="close-modal" onClick={onClose}>
          <X />
        </button>

        {article.imageUrl && (
          <img
            src={article.imageUrl}
            alt=""
            className="modal-image"
          />
        )}

        <span className="source-tag">{article.source}</span>

        <h1>{article.title}</h1>

        <p className="modal-date">
          {article.publishedAt
            ? new Date(article.publishedAt).toLocaleString()
            : ""}
        </p>

        <p className="modal-content">
          {article.content || article.description ||
            "Full article content is not available through this provider."}
        </p>

        <div className="modal-actions">
          <button onClick={() => onBookmark(article)}>
            <Bookmark size={17} />
            {bookmarked ? "Saved" : "Bookmark"}
          </button>

          <a href={article.url} target="_blank" rel="noreferrer">
            Read Original Article <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}
