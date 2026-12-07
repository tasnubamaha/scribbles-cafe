import { useParams } from "react-router";
import BlogCard from "../components/BlogCard";

export default function BlogDetails({ blogs, ...actions }) {
  const { id } = useParams();
  const blog = blogs.find((b) => b.id === Number(id));
  return blog ? <BlogCard blog={blog} full {...actions} /> : <p>Blog not found.</p>;
}
