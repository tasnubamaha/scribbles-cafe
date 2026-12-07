import { useState } from "react";
import BlogCard from "../components/BlogCard";

export default function Home({ blogs, ...actions }) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("all");
  const tags = ["all", ...new Set(blogs.map((b) => b.tags[0]))];
  const shown = blogs.filter((b) =>
    (tag === "all" || b.tags[0] === tag) &&
    b.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <>
      <input className="input w-full" placeholder="Search by title" aria-label="Search by title"
        value={query} onChange={(e) => setQuery(e.target.value)} />
      <div className="flex flex-wrap gap-2">
        {tags.map((t) => (
          <button key={t} onClick={() => setTag(t)}
            className={`btn btn-sm ${tag === t ? "btn-primary" : ""}`}>{t}</button>
        ))}
      </div>
      {shown.map((b) => <BlogCard key={b.id} blog={b} {...actions} />)}
      {!shown.length && <p>No blogs match. Try another word or tag.</p>}
    </>
  );
}