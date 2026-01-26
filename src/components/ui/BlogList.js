import { jsx as _jsx } from "react/jsx-runtime";
import { useQuery } from "@tanstack/react-query";
import { getBlogs } from "@/api/blogs";
import BlogCard from "./BlogCard";
export default function BlogList({ onSelect }) {
    const { data, isLoading, error } = useQuery({
        queryKey: ["blogs"],
        queryFn: getBlogs,
    });
    if (isLoading)
        return _jsx("p", { children: "Loading blogs..." });
    if (error)
        return _jsx("p", { children: "Error loading blogs" });
    return (_jsx("div", { className: "space-y-4", children: data?.map((blog) => (_jsx(BlogCard, { blog: blog, onClick: () => onSelect(blog.id) }, blog.id))) }));
}
