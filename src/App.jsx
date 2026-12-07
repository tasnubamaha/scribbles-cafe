import { useEffect, useState } from "react";
import { Routes, Route, NavLink } from "react-router";
import useStoredList from "./useStoredList";
import Sidebar from "./components/Sidebar";
import BlogCard from "./components/BlogCard";
import BlogDetails from "./pages/BlogDetails";
import Home from "./pages/Home";
import SurpriseButton from "./components/SurpriseButton";

export default function App() {
  const [blogs, setBlogs] = useState([]);
  const [status, setStatus] = useState("loading");
  const [bookmarks, setBookmarks] = useStoredList("bookmarks");
  const [read, setRead] = useStoredList("read");

  useEffect(() => {
    fetch("/blogs.json")
      .then((res) => { if (!res.ok) throw new Error(); return res.json(); })
      .then((data) => { setBlogs(data); setStatus("ready"); })
      .catch(() => setStatus("error"));
  }, []);

  const toggleBookmark = (id) =>
    setBookmarks((old) => old.includes(id) ? old.filter((x) => x !== id) : [...old, id]);
  const markRead = (id) =>
  setRead((old) => old.includes(id) ? old.filter((x) => x !== id) : [...old, id]);

  const totalTime = blogs
    .filter((b) => read.includes(b.id))
    .reduce((sum, b) => sum + b.readingTime, 0);

  const actions = { bookmarks, read, toggleBookmark, markRead };
  const showList = (items, emptyText) =>
    items.length ? items.map((b) => <BlogCard key={b.id} blog={b} {...actions} />)
      : <p>{emptyText}</p>;

  return (
    <div className="min-h-screen bg-base-200">
      <nav className="navbar bg-primary text-primary-content px-4 gap-4">
        <h1 className="text-2xl flex-1">Scribbles Cafe</h1>
        <NavLink to="/" className="link link-hover">Blogs</NavLink>
        <NavLink to="/bookmarks" className="link link-hover">Bookmarks</NavLink>
      </nav>
      <header className="bg-primary text-primary-content">
          <div className="max-w-5xl mx-auto px-4 py-16">
            <h2 className="text-4xl md:text-6xl font-extrabold max-w-2xl">Read slowly. Learn something with every cup.</h2>
            <p className="mt-4 text-lg max-w-xl">Short articles on web development and study habits. Bookmark what you like and track your reading time.</p>
            <p className="mt-4 text-secondary">{blogs.length} articles, {read.length} read by you</p>
{/*A "Surprise me" button that opens a random unread article. */}
            <SurpriseButton blogs={blogs} read={read} />
          </div>
      </header>
      <div className="max-w-5xl mx-auto p-4 grid gap-6 md:grid-cols-[1fr_18rem]">
        <main className="space-y-4">
          {status === "loading" && <span className="loading loading-dots" />}
          {status === "error" && <p>Blogs did not load. Check blogs.json and refresh.</p>}
          {status === "ready" && (
            <Routes>
              <Route path="/" element={<Home blogs={blogs} {...actions} />} />
              <Route path="/bookmarks" element={showList(
                blogs.filter((b) => bookmarks.includes(b.id)),
                "No bookmarks yet. Save a blog from the Blogs page.")} />
              <Route path="/blog/:id" element={<BlogDetails blogs={blogs} {...actions} />} />
              <Route path="*" element={<p>Page not found.</p>} />
            </Routes>
          )}
        </main>
        <Sidebar totalTime={totalTime} saved={blogs.filter((b) => bookmarks.includes(b.id))} />
      </div>
      <footer className="footer footer-center bg-base-content text-base-100 p-8">
  <p>Scribbles Cafe, a React practice project</p>
</footer>
    </div>
  );
}
