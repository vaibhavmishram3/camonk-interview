import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCreateBlog } from "@/hooks/useBlogs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import BlogCard from "@/components/ui/BlogCard";
import { cn } from "@/lib/utils"; // shadcn utility for conditional classes
const CATEGORIES = ["General", "Finance", "Tech", "Tax", "Strategy", "Audit"];
export default function CreateBlog() {
    const { mutate, isPending } = useCreateBlog();
    const navigate = useNavigate();
    const { register, handleSubmit, watch, setValue } = useForm({
        defaultValues: {
            title: "",
            description: "",
            content: "",
            coverImage: "",
            date: new Date().toISOString(),
            category: ["General"] // Array to match your schema
        }
    });
    const formData = watch();
    const selectedCategories = watch("category");
    const toggleCategory = (cat) => {
        // Logic for single selection, or change to array logic if multiple allowed
        setValue("category", [cat]);
    };
    const onSubmit = (data) => {
        mutate(data, {
            onSuccess: () => navigate("/"),
        });
    };
    return (_jsxs("div", { className: "h-[calc(100vh-65px)] w-full overflow-hidden bg-white", children: [_jsxs("div", { className: "flex h-full flex-col lg:flex-row", children: [_jsxs("div", { className: "flex-1 h-full overflow-y-auto border-r border-slate-100 px-6 py-8 md:px-12 md:py-10 custom-scrollbar", children: [_jsx("header", { className: "mb-8", children: _jsxs("h1", { className: "text-2xl font-black tracking-tighter uppercase italic text-slate-900", children: ["Draft ", _jsx("span", { className: "text-slate-400", children: "Post" })] }) }), _jsxs("form", { onSubmit: handleSubmit(onSubmit), className: "space-y-6 max-w-xl", children: [_jsxs("div", { className: "space-y-6", children: [_jsxs("div", { className: "group", children: [_jsx("label", { className: "text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 block mb-3", children: "Select Category" }), _jsx("div", { className: "flex flex-wrap gap-2", children: CATEGORIES.map((cat) => (_jsx("button", { type: "button", onClick: () => toggleCategory(cat), className: cn("px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider border transition-all", selectedCategories.includes(cat)
                                                                ? "bg-black border-black text-white"
                                                                : "bg-transparent border-slate-200 text-slate-400 hover:border-black hover:text-black"), children: cat }, cat))) })] }), _jsxs("div", { className: "group", children: [_jsx("label", { className: "text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 group-focus-within:text-black transition-colors", children: "Title" }), _jsx(Input, { ...register("title", { required: true }), placeholder: "The Future of CA Practice", className: "rounded-none border-0 border-b border-slate-200 px-0 focus-visible:ring-0 focus-visible:border-black transition-all text-xl font-semibold bg-transparent" })] }), _jsxs("div", { className: "group", children: [_jsx("label", { className: "text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 group-focus-within:text-black transition-colors", children: "Description" }), _jsx(Input, { ...register("description", { required: true }), placeholder: "Brief summary for the feed...", className: "rounded-none border-0 border-b border-slate-200 px-0 focus-visible:ring-0 focus-visible:border-black transition-all bg-transparent" })] }), _jsxs("div", { className: "group", children: [_jsx("label", { className: "text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 group-focus-within:text-black transition-colors", children: "Cover Image URL" }), _jsx(Input, { ...register("coverImage"), placeholder: "https://images.unsplash.com/...", className: "rounded-none border-0 border-b border-slate-200 px-0 focus-visible:ring-0 focus-visible:border-black transition-all font-mono text-xs bg-transparent" })] }), _jsxs("div", { className: "group pt-2", children: [_jsx("label", { className: "text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 group-focus-within:text-black transition-colors block mb-2", children: "Body Content" }), _jsx(Textarea, { ...register("content", { required: true }), placeholder: "Start writing your story...", className: "rounded-none border-slate-200 focus-visible:ring-1 focus-visible:ring-black min-h-[200px] lg:min-h-[250px] resize-none leading-relaxed shadow-none bg-transparent" })] })] }), _jsxs("div", { className: "flex items-center gap-6 pt-4 pb-10", children: [_jsx(Button, { type: "submit", className: "px-10 rounded-none bg-black text-white hover:bg-slate-800 transition-all flex-1 h-12", disabled: isPending, children: isPending ? "PUBLISHING..." : "PUBLISH POST" }), _jsx("button", { type: "button", onClick: () => navigate(-1), className: "text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-red-500 transition-colors", children: "Discard" })] })] })] }), _jsxs("div", { className: "hidden lg:flex flex-col items-center justify-center w-[450px] bg-slate-50/50 p-12 relative h-full", children: [_jsx("div", { className: "absolute top-10 left-10", children: _jsx("span", { className: "text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300", children: "Live Preview" }) }), _jsx("div", { className: "w-full scale-110 origin-center drop-shadow-2xl", children: _jsx(BlogCard, { blog: { ...formData, id: "preview" } }) }), _jsx("div", { className: "absolute bottom-10 px-10", children: _jsxs("p", { className: "text-[11px] text-slate-400 text-center leading-relaxed", children: ["Real-time preview of your post card. ", _jsx("br", {}), " Changes are reflected as you type."] }) })] })] }), _jsx("style", { dangerouslySetInnerHTML: { __html: `
        .custom-scrollbar::-webkit-scrollbar { width: 0px; }
        .custom-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      ` } })] }));
}
