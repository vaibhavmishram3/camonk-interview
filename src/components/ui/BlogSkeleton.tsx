export default function BlogSkeleton() {
  return (
    <div className="flex flex-col bg-white">
      {[...Array(6)].map((_, i) => (
        <div 
          key={i} 
          className="p-5 border-b border-slate-100 animate-pulse flex flex-col gap-3"
        >
          {/* Header row: Categories and Date */}
          <div className="flex justify-between items-center">
            <div className="flex gap-2">
              <div className="h-4 w-14 bg-slate-100" /> {/* Square Category */}
              <div className="h-4 w-14 bg-slate-100" /> {/* Square Category */}
            </div>
            <div className="h-3 w-10 bg-slate-50" /> {/* Date placeholder */}
          </div>

          {/* Title placeholder */}
          <div className="space-y-2">
            <div className="h-4 w-[85%] bg-slate-200" />
          </div>

          {/* Description placeholder lines */}
          <div className="space-y-1.5">
            <div className="h-3 w-full bg-slate-100" />
            <div className="h-3 w-2/3 bg-slate-100" />
          </div>
        </div>
      ))}
    </div>
  );
}