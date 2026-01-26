import { jsx as _jsx, Fragment as _Fragment } from "react/jsx-runtime";
import { useBlogs } from "@/hooks/useBlogs";
import BlogCard from "@/components/ui/BlogCard";
import BlogSkeleton from "@/components/ui/BlogSkeleton";
export default function Blogs() {
    const { data, isLoading, error } = useBlogs();
    if (isLoading)
        return _jsx(BlogSkeleton, {});
    if (error)
        return _jsx("p", { className: "p-4 text-red-500", children: "Failed to load blogs" });
    return (_jsx(_Fragment, { children: _jsx("div", { className: "transition-opacity duration-500 ease-in opacity-100", children: isLoading ? (_jsx(BlogSkeleton, {})) : (data.map((blog) => _jsx(BlogCard, { blog: blog }, blog.id))) }) }));
}
