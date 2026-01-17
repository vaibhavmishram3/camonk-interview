import { useParams, useNavigate } from "react-router-dom";
import { useBlog, useBlogs } from "@/hooks/useBlogs";
import { ChevronLeft, Calendar, Tag } from "lucide-react"; // Optional: lucide-react icons

export default function BlogDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: blogs } = useBlogs();

  const firstBlogId = blogs?.[0]?.id;
  const blogId = id || String(firstBlogId);

  const { data, isLoading, error } = useBlog(blogId);

  // Loading Skeleton
  if (isLoading) return <BlogSkeleton />;

  // Error or Not Found State
  if (error || !data) {
    return (
      <div className="flex flex-col items-center justify-center h-96 text-gray-500">
        <p className="text-lg font-medium">Article not found</p>
        <button onClick={() => navigate(-1)} className="mt-4 text-blue-600 hover:underline">
          Go back to list
        </button>
      </div>
    );
  }

  return (
    <article className="max-w-4xl mx-auto px-4 py-8 md:py-12 animate-in fade-in duration-500">
      {/* Navigation */}
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center text-sm text-gray-500 hover:text-black mb-8 transition-colors"
      >
        <ChevronLeft className="w-4 h-4 mr-1" /> Back to feed
      </button>

      {/* Header Section */}
      <header className="mb-8">
        <div className="flex flex-wrap gap-2 mb-4">
          {data.category?.map((cat) => (
            <span key={cat} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-100 uppercase tracking-wider">
              {cat}
            </span>
          ))}
        </div>
        
        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
          {data.title}
        </h1>

        <div className="flex items-center text-sm text-gray-500 gap-4">
          <div className="flex items-center">
            <Calendar className="w-4 h-4 mr-1.5" />
            {new Date(data.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </div>
          <span className="text-gray-300">•</span>
          <span>5 min read</span>
        </div>
      </header>

      {/* Hero Image */}
      <div className="relative aspect-video mb-10 overflow-hidden rounded-2xl shadow-xl">
        <img
          src={data.coverImage}
          alt={data.title}
          className="object-cover w-full h-full hover:scale-105 transition-transform duration-700"
        />
      </div>

      {/* Content Section */}
      <div className="prose prose-lg max-w-none">
        <p className="text-xl text-gray-700 leading-relaxed font-serif whitespace-pre-line">
          {data.content}
        </p>
      </div>
      
      {/* Footer */}
      <footer className="mt-16 pt-8 border-t border-gray-100 text-center">
         <p className="text-gray-400 italic">End of article</p>
      </footer>
    </article>
  );
}

// Separate Skeleton Component for cleaner code
function BlogSkeleton() {
  return (
    <div className="max-w-4xl mx-auto p-6 animate-pulse">
      <div className="h-4 w-24 bg-gray-200 rounded mb-8" />
      <div className="h-12 w-3/4 bg-gray-200 rounded mb-6" />
      <div className="h-4 w-1/4 bg-gray-200 rounded mb-10" />
      <div className="h-[400px] bg-gray-200 rounded-2xl mb-10" />
      <div className="space-y-4">
        <div className="h-4 w-full bg-gray-200 rounded" />
        <div className="h-4 w-full bg-gray-200 rounded" />
        <div className="h-4 w-2/3 bg-gray-200 rounded" />
      </div>
    </div>
  );
}