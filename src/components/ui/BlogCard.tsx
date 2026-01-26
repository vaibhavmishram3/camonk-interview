import { Card } from "@/components/ui/card";
import { Link, useParams } from "react-router-dom";
import { Blog } from "@/api/blogs";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Helper for cleaner tailwind classes
function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

type BlogCardProps = {
  blog: Blog;
  onClick?: () => void; // optional
};

export default function BlogCard({ blog, onClick }: BlogCardProps) {
  const { id } = useParams();
  const isActive = id === String(blog.id);

  return (
    <Link to={`/blogs/${blog.id}`} className="block group outline-none" onClick={onClick}>
      <Card
        className={cn(
          "relative p-5 transition-all duration-300 ease-in-out border-0 border-b border-slate-100",
          "rounded-none shadow-none cursor-pointer overflow-hidden",
          isActive 
            ? "bg-white" 
            : "bg-transparent hover:bg-slate-50/80"
        )}
      >
        {/* Active Indicator Pillar */}
        <div 
          className={cn(
            "absolute left-0 top-0 bottom-0 w-1 transition-all duration-300",
            isActive ? "bg-black scale-y-100" : "bg-transparent scale-y-0"
          )} 
        />

        <div className="flex justify-between items-center mb-3">
          <div className="flex flex-wrap gap-1.5">
            {blog.category?.map((cat) => (
              <span
                key={cat}
                className={cn(
                  "text-[9px] uppercase tracking-[0.1em] font-bold px-2 py-0.5 transition-colors",
                  isActive ? "bg-black text-white" : "bg-slate-100 text-slate-600 group-hover:bg-slate-200"
                )}
              >
                {cat}
              </span>
            ))}
          </div>
          <time className="text-[10px] font-semibold text-slate-400 tabular-nums uppercase tracking-tighter">
             {new Date(blog.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </time>
        </div>

        <h2 className={cn(
          "text-[15px] font-semibold leading-[1.3] transition-colors mb-1.5",
          isActive ? "text-black" : "text-slate-600 group-hover:text-black"
        )}>
          {blog.title}
        </h2>
        
        <p className={cn(
          "text-[13px] line-clamp-2 leading-snug transition-colors",
          isActive ? "text-slate-600" : "text-slate-400 group-hover:text-slate-500"
        )}>
          {blog.description}
        </p>

        {/* Read More hint - Only visible on hover/active */}
        <div className={cn(
          "mt-3 flex items-center text-[11px] font-bold uppercase tracking-widest transition-opacity duration-300",
          isActive ? "opacity-100 text-black" : "opacity-0 group-hover:opacity-100 text-slate-400"
        )}>
          Read Entry →
        </div>
      </Card>
    </Link>
  );
}