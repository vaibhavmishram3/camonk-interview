import { useBlogs } from "@/hooks/useBlogs";
import BlogCard from "@/components/ui/BlogCard";
import BlogSkeleton from "@/components/ui/BlogSkeleton";

export default function Blogs() {
  const { data, isLoading, error } = useBlogs();

  if (isLoading) return <BlogSkeleton />;
  if (error) return <p className="p-4 text-red-500">Failed to load blogs</p>;

  return (
    <>
      <div className="transition-opacity duration-500 ease-in opacity-100">
        {isLoading ? (
          <BlogSkeleton />
        ) : (
          data.map((blog) => <BlogCard key={blog.id} blog={blog} />)
        )}
      </div>
    </>
  );
}
