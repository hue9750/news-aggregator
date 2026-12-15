
import { useState, useEffect, useCallback, useRef } from "react";
import axios from "axios";

import CategoryTabs from "../components/CategoryTabs";
import NewsCard from "../components/NewsCard";
import ArticleModal from "../components/ArticleModal";

import { Sparkles, RefreshCw } from "lucide-react";

export default function Home({ onArticleSelect }) {
  const [category, setCategory] = useState("all");
  const [articles, setArticles] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [summaries, setSummaries] = useState({});
  const [loadingSummary, setLoadingSummary] = useState({});
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState("");
  const [briefing, setBriefing] = useState([]);
  const [briefingLoading, setBriefingLoading] = useState(false);

  const observer = useRef(null);

  // Fetch articles.
  const loadNews = useCallback(async (nextPage, selectedCategory) => {
    if (loading || (nextPage > 1 && !hasMore)) return;

    setLoading(true);
    setError("");

    try {
      const response = await axios.get("/api/news", {
        params: {
          category: selectedCategory,
          page: nextPage
        }
      });

      const newArticles = response.data.articles || [];

      setArticles(prev => {
        if (nextPage === 1) return newArticles;

        const existingIds = new Set(prev.map(a => a.id));

        return [
          ...prev,
          ...newArticles.filter(a => !existingIds.has(a.id))
        ];
      });

      setHasMore(response.data.hasMore);
      setPage(nextPage);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load news.");
    } finally {
      setLoading(false);
    }
  }, [loading, hasMore]);

  useEffect(() => {
    setArticles([]);
    setPage(1);
    setHasMore(true);
    setSummaries({});
    setBriefing([]);

    // Initial fetch.
    async function initialLoad() {
      setLoading(true);
      setError("");

      try {
        const response = await axios.get("/api/news", {
          params: { category, page: 1 }
        });

        setArticles(response.data.articles || []);
        setHasMore(response.data.hasMore);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load news.");
      } finally {
        setLoading(false);
      }
    }

    initialLoad();

    // Load existing bookmarks.
    axios.get("/api/bookmarks")
      .then(res => setBookmarks(res.data))
      .catch(console.error);
  }, [category]);

  // Infinite scrolling.
  const lastArticleRef = useCallback(node => {
    if (loading || !hasMore) return;

    if (observer.current) {
      observer.current.disconnect();
    }

    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        loadNews(page + 1, category);
      }
    }, { threshold: 0.2 });

    if (node) observer.current.observe(node);
  }, [loading, hasMore, page, category, loadNews]);

  // Bookmark toggle.
  async function toggleBookmark(article) {
    const exists = bookmarks.some(
      item => item.articleId === article.id
    );

    try {
      if (exists) {
        await axios.delete(`/api/bookmarks/${article.id}`);

        setBookmarks(prev =>
          prev.filter(item => item.articleId !== article.id)
        );
      } else {
        const response = await axios.post("/api/bookmarks", article);

        setBookmarks(prev => [response.data, ...prev]);
      }
    } catch (err) {
      alert(err.response?.data?.message || "Bookmark operation failed.");
    }
  }

  // Summarize article.
  async function summarize(article) {
    setLoadingSummary(prev => ({
      ...prev,
      [article.id]: true
    }));

    try {
      const response = await axios.post("/api/news/summarize", {
        content: article.content || article.description
      });

      setSummaries(prev => ({
        ...prev,
        [article.id]: response.data.summary
      }));
    } catch {
      alert("Unable to generate summary.");
    } finally {
      setLoadingSummary(prev => ({
        ...prev,
        [article.id]: false
      }));
    }
  }

  // Generate daily briefing.
  async function generateBriefing() {
    setBriefingLoading(true);

    try {
      const response = await axios.post("/api/news/briefing", {
        articles
      });

      setBriefing(response.data.briefing);
    } catch {
      alert("Unable to generate briefing.");
    } finally {
      setBriefingLoading(false);
    }
  }

  return (
    <main className="main-container">

      <section className="welcome-section">
        <div>
          <span className="eyebrow">YOUR PERSONAL NEWS SPACE</span>
          <h1>Stay informed.<br />
            <span>Stay ahead.</span>
          </h1>
          <p>Everything happening around you, in one place.</p>
        </div>

        <button
          className="briefing-button"
          onClick={generateBriefing}
          disabled={briefingLoading || articles.length === 0}
        >
          <Sparkles size={17} />
          {briefingLoading ? "Generating..." : "Daily Briefing"}
        </button>
      </section>

      {briefing.length > 0 && (
        <section className="briefing-panel">
          <h2><Sparkles size={19} /> Your Daily Briefing</h2>

          {briefing.map((item, index) => (
            <div key={index} className="briefing-item">
              <strong>{typeof item === "string" ? "News" : item.category}</strong>
              <p>{typeof item === "string" ? item : item.title}</p>
              {item.insight && <p>{item.insight}</p>}
            </div>
          ))}
        </section>
      )}

      <CategoryTabs
        selected={category}
        onSelect={setCategory}
      />

      <div className="section-heading">
        <h2>Latest Stories</h2>
        <span>{articles.length} articles loaded</span>
      </div>

      {error && (
        <div className="error-box">
          {error}
          <button onClick={() => loadNews(1, category)}>
            <RefreshCw size={15} /> Retry
          </button>
        </div>
      )}

      <section className="news-grid">
        {articles.map((article, index) => (
          <div
            key={article.id}
            ref={index === articles.length - 1 ? lastArticleRef : null}
          >
            <NewsCard
              article={article}
              bookmarked={bookmarks.some(
                item => item.articleId === article.id
              )}
              onBookmark={() => toggleBookmark(article)}
              onOpen={() => {
                setSelectedArticle(article);
                onArticleSelect(article);
              }}
              onSummarize={() => summarize(article)}
              summary={summaries[article.id]}
              loading={loadingSummary[article.id]}
            />
          </div>
        ))}
      </section>

      {loading && <p className="loading-text">Loading news...</p>}

      {!loading && articles.length === 0 && !error && (
        <p className="empty-state">No articles found in this category.</p>
      )}

      {!hasMore && articles.length > 0 && (
        <p className="loading-text">You've reached the end of the feed.</p>
      )}

      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onBookmark={toggleBookmark}
        bookmarked={bookmarks.some(
          item => item.articleId === selectedArticle?.id
        )}
      />

    </main>
  );
}
