import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Routes, Route, Link, Outlet } from "react-router-dom";
import Blogs from "./pages/Blogs";
import BlogDetails from "./pages/BlogDetail";
import CreateBlog from "./pages/CreateBlog";
import { Button } from "@/components/ui/button";
// A Layout component to handle the split-screen view
const BlogLayout = () => (_jsxs("div", { className: "grid grid-cols-1 md:grid-cols-12 h-[calc(100vh-65px)] overflow-hidden", children: [_jsx("aside", { className: "md:col-span-4 lg:col-span-3 border-r bg-slate-50/50 overflow-y-auto", children: _jsx(Blogs, {}) }), _jsx("main", { className: "md:col-span-8 lg:col-span-9 overflow-y-auto bg-white", children: _jsx(Outlet, {}) })] }));
export default function App() {
    return (_jsxs("div", { className: "min-h-screen bg-background font-sans antialiased", children: [_jsxs("nav", { className: "sticky top-0 z-50 flex justify-between items-center px-8 py-3 bg-white/80 backdrop-blur-md border-b", children: [_jsxs(Link, { to: "/", className: "text-2xl font-extrabold tracking-tight text-primary", children: ["CA ", _jsx("span", { className: "text-blue-600", children: "Monk" })] }), _jsx("div", { className: "flex gap-4", children: _jsx(Link, { to: "/create", children: _jsx(Button, { variant: "default", className: "rounded-full px-6", children: "+ Create Blog" }) }) })] }), _jsxs(Routes, { children: [_jsxs(Route, { path: "/", element: _jsx(BlogLayout, {}), children: [_jsx(Route, { index: true, element: _jsx("div", { className: "flex flex-col items-center justify-center h-full text-muted-foreground", children: _jsx("p", { className: "text-lg", children: "Select a blog to read the details" }) }) }), _jsx(Route, { path: "blogs/:id", element: _jsx(BlogDetails, {}) })] }), _jsx(Route, { path: "/create", element: _jsx(CreateBlog, {}) })] })] }));
}
