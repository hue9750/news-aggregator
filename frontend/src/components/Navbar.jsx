
import { Newspaper, Bookmark, History, Home } from "lucide-react";

export default function Navbar({ page, setPage }) {
  const links = [
    { id: "home", label: "Discover", icon: Home },
    { id: "bookmarks", label: "Bookmarks", icon: Bookmark },
    { id: "history", label: "History", icon: History }
  ];

  return (
    <nav className="navbar">
      <div className="brand">
        <Newspaper size={25} />
        <span>Pulse<span className="brand-dot">.</span></span>
      </div>

      <div className="nav-links">
        {links.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            className={page === id ? "nav-active" : ""}
            onClick={() => setPage(id)}
          >
            <Icon size={17} />
            {label}
          </button>
        ))}
      </div>

      <span className="demo-user">Demo User</span>
    </nav>
  );
}
