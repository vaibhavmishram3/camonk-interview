import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useParams, useNavigate } from "react-router-dom";
import { useBlog, useBlogs } from "@/hooks/useBlogs";
import { ChevronLeft, Calendar } from "lucide-react"; // Optional: lucide-react icons
export default function BlogDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { data: blogs } = useBlogs();
    const firstBlogId = blogs?.[0]?.id;
    const blogId = id || String(firstBlogId);
    const { data, isLoading, error } = useBlog(blogId);
    // Loading Skeleton
    if (isLoading)
        return _jsx(BlogSkeleton, {});
    // Error or Not Found State
    if (error || !data) {
        return (_jsxs("div", { className: "flex flex-col items-center justify-center h-96 text-gray-500", children: [_jsx("p", { className: "text-lg font-medium", children: "Article not found" }), _jsx("button", { onClick: () => navigate(-1), className: "mt-4 text-blue-600 hover:underline", children: "Go back to list" })] }));
    }
    return (_jsxs("article", { className: "max-w-4xl mx-auto px-4 py-8 md:py-12 animate-in fade-in duration-500", children: [_jsxs("button", { onClick: () => navigate(-1), className: "flex items-center text-sm text-gray-500 hover:text-black mb-8 transition-colors", children: [_jsx(ChevronLeft, { className: "w-4 h-4 mr-1" }), " Back to feed"] }), _jsxs("header", { className: "mb-8", children: [_jsx("div", { className: "flex flex-wrap gap-2 mb-4", children: data.category?.map((cat) => (_jsx("span", { className: "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-100 uppercase tracking-wider", children: cat }, cat))) }), _jsx("h1", { className: "text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4", children: data.title }), _jsxs("div", { className: "flex items-center text-sm text-gray-500 gap-4", children: [_jsxs("div", { className: "flex items-center", children: [_jsx(Calendar, { className: "w-4 h-4 mr-1.5" }), new Date(data.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })] }), _jsx("span", { className: "text-gray-300", children: "\u2022" }), _jsx("span", { children: "5 min read" })] })] }), _jsx("div", { className: "relative aspect-video mb-10 overflow-hidden rounded-2xl shadow-xl", children: _jsx("img", { src: data.coverImage, alt: data.title, className: "object-cover w-full h-full hover:scale-105 transition-transform duration-700" }) }), _jsx("div", { className: "prose prose-lg max-w-none", children: _jsx("p", { className: "text-xl text-gray-700 leading-relaxed font-serif whitespace-pre-line", children: data.content }) }), _jsx("footer", { className: "mt-16 pt-8 border-t border-gray-100 text-center", children: _jsx("p", { className: "text-gray-400 italic", children: "End of article" }) })] }));
}
// Separate Skeleton Component for cleaner code
function BlogSkeleton() {
    return (_jsxs("div", { className: "max-w-4xl mx-auto p-6 animate-pulse", children: [_jsx("div", { className: "h-4 w-24 bg-gray-200 rounded mb-8" }), _jsx("div", { className: "h-12 w-3/4 bg-gray-200 rounded mb-6" }), _jsx("div", { className: "h-4 w-1/4 bg-gray-200 rounded mb-10" }), _jsx("div", { className: "h-[400px] bg-gray-200 rounded-2xl mb-10" }), _jsxs("div", { className: "space-y-4", children: [_jsx("div", { className: "h-4 w-full bg-gray-200 rounded" }), _jsx("div", { className: "h-4 w-full bg-gray-200 rounded" }), _jsx("div", { className: "h-4 w-2/3 bg-gray-200 rounded" })] })] }));
}
