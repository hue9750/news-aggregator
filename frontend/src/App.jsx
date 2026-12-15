
import { useState } from "react";

import Navbar from "./components/Navbar";
import Chatbot from "./components/Chatbot";

import Home from "./pages/Home";
import Bookmarks from "./pages/Bookmarks";
import History from "./pages/History";

export default function App() {
  const [page, setPage] = useState("home");
  const [activeArticle, setActiveArticle] = useState(null);

  return (
    <>
      <Navbar page={page} setPage={setPage} />

      {page === "home" && (
        <Home onArticleSelect={setActiveArticle} />
      )}

      {page === "bookmarks" && <Bookmarks />}

      {page === "history" && <History />}

      <Chatbot article={activeArticle} />
    </>
  );
}
