import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Card } from "@/components/ui/card";
import { Link, useParams } from "react-router-dom";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
// Helper for cleaner tailwind classes
function cn(...inputs) {
    return twMerge(clsx(inputs));
}
export default function BlogCard({ blog, onClick }) {
    const { id } = useParams();
    const isActive = id === String(blog.id);
    return (_jsx(Link, { to: `/blogs/${blog.id}`, className: "block group outline-none", onClick: onClick, children: _jsxs(Card, { className: cn("relative p-5 transition-all duration-300 ease-in-out border-0 border-b border-slate-100", "rounded-none shadow-none cursor-pointer overflow-hidden", isActive
                ? "bg-white"
                : "bg-transparent hover:bg-slate-50/80"), children: [_jsx("div", { className: cn("absolute left-0 top-0 bottom-0 w-1 transition-all duration-300", isActive ? "bg-black scale-y-100" : "bg-transparent scale-y-0") }), _jsxs("div", { className: "flex justify-between items-center mb-3", children: [_jsx("div", { className: "flex flex-wrap gap-1.5", children: blog.category?.map((cat) => (_jsx("span", { className: cn("text-[9px] uppercase tracking-[0.1em] font-bold px-2 py-0.5 transition-colors", isActive ? "bg-black text-white" : "bg-slate-100 text-slate-600 group-hover:bg-slate-200"), children: cat }, cat))) }), _jsx("time", { className: "text-[10px] font-semibold text-slate-400 tabular-nums uppercase tracking-tighter", children: new Date(blog.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) })] }), _jsx("h2", { className: cn("text-[15px] font-semibold leading-[1.3] transition-colors mb-1.5", isActive ? "text-black" : "text-slate-600 group-hover:text-black"), children: blog.title }), _jsx("p", { className: cn("text-[13px] line-clamp-2 leading-snug transition-colors", isActive ? "text-slate-600" : "text-slate-400 group-hover:text-slate-500"), children: blog.description }), _jsx("div", { className: cn("mt-3 flex items-center text-[11px] font-bold uppercase tracking-widest transition-opacity duration-300", isActive ? "opacity-100 text-black" : "opacity-0 group-hover:opacity-100 text-slate-400"), children: "Read Entry \u2192" })] }) }));
}
