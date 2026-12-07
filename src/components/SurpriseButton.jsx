import { useNavigate } from "react-router";

export default function SurpriseButton({ blogs, read }) {
  const navigate = useNavigate();
  const unread = blogs.filter((b) => !read.includes(b.id));
  const open = () => {
    const pick = unread[Math.floor(Math.random() * unread.length)];
    navigate(`/blog/${pick.id}`);
  };
  return (
    <button className="btn btn-secondary mt-4" onClick={open} disabled={!unread.length}>
      {unread.length ? "Surprise me" : "You read everything"}
    </button>
  );
}