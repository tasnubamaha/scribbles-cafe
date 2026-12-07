import { Link } from "react-router";

export default function BlogCard({ blog, bookmarks, read, toggleBookmark, markRead, full }) {
  const saved = bookmarks.includes(blog.id);
  const done = read.includes(blog.id);
  return (
    <article className="card bg-base-100 border border-base-300 overflow-hidden">
      <div className={`cover-${blog.tags[0]} px-6 ${full ? "py-14" : "py-8"}`}>
        <h2 className={`font-extrabold ${full ? "text-4xl" : "text-2xl"}`}>
          <Link to={`/blog/${blog.id}`}>{blog.title}</Link>
        </h2>
      </div>
      <div className="card-body">
        <p className="grow-0 text-sm">By {blog.author} on {blog.date}, {blog.readingTime} min read</p>
        <span className="badge badge-outline">#{blog.tags[0]}</span>
        {full
          ? blog.content.map((p) => <p key={p} className="text-lg leading-8">{p}</p>)
          : <p>{blog.content[0]}</p>}
        <div className="card-actions mt-2">
          <button className="btn btn-secondary btn-sm" onClick={() => toggleBookmark(blog.id)}>
            {saved ? "Remove bookmark" : "Bookmark"}
          </button>
          <button className="btn btn-primary btn-sm" onClick={() => markRead(blog.id)}>
  {done ? "Mark as unread" : "Mark as read"}
</button>
          {!full && <Link className="btn btn-ghost btn-sm" to={`/blog/${blog.id}`}>Open article</Link>}
        </div>
      </div>
    </article>
  );
}