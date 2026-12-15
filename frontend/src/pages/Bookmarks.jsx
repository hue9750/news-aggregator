
import { useEffect, useState } from "react";
import axios from "axios";

export default function Bookmarks() {
  const [bookmarks, setBookmarks] = useState([]);

  async function loadBookmarks() {
    try {
      const response = await axios.get("/api/bookmarks");
      setBookmarks(response.data);
    } catch (error) {
      console.error(error);
    }
  }

  async function removeBookmark(id) {
    try {
      await axios.delete(`/api/bookmarks/${id}`);
      setBookmarks(prev =>
        prev.filter(item => item.articleId !== id)
      );
    } catch (error) {
      alert("Unable to remove bookmark.");
    }
  }

  useEffect(() => {
    loadBookmarks();
  }, []);

  return (
    <main className="main-container">
      <h1>Saved Articles</h1>
      <p className="page-subtitle">
        Your collection of interesting stories.
      </p>

      <div className="news-grid">
        {bookmarks.map(item => (
          <article className="news-card" key={item.articleId}>
            {item.imageUrl && (
              <img
                src={item.imageUrl}
                alt=""
                className="card-image"
              />
            )}

            <div className="card-content">
              <span className="source-tag">{item.source}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>

              <div className="card-actions">
                <a href={item.url} target="_blank" rel="noreferrer">
                  Read Article
                </a>

                <button
                  onClick={() => removeBookmark(item.articleId)}
                >
                  Remove
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {bookmarks.length === 0 && (
        <p className="empty-state">No saved articles yet.</p>
      )}
    </main>
  );
}
