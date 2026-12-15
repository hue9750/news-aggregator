
import { useEffect, useState } from "react";
import axios from "axios";

export default function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    axios.get("/api/history")
      .then(response => setHistory(response.data))
      .catch(console.error);
  }, []);

  return (
    <main className="main-container">
      <h1>Reading History</h1>
      <p className="page-subtitle">
        Revisit the articles you've opened.
      </p>

      <div className="history-list">
        {history.map(item => (
          <div className="history-item" key={item.articleId}>
            <div>
              <span className="source-tag">{item.source}</span>
              <h3>{item.title}</h3>
              <small>
                Read on {new Date(item.readAt).toLocaleString()}
              </small>
            </div>

            <a href={item.url} target="_blank" rel="noreferrer">
              Read again ↗
            </a>
          </div>
        ))}
      </div>

      {history.length === 0 && (
        <p className="empty-state">Your reading history is empty.</p>
      )}
    </main>
  );
}
