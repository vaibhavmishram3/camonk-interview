import { Routes, Route, Link, Outlet } from "react-router-dom";
import Blogs from "./pages/Blogs";
import BlogDetails from "./pages/BlogDetail";
import CreateBlog from "./pages/CreateBlog";
import { Button } from "@/components/ui/button";

// A Layout component to handle the split-screen view
const BlogLayout = () => (
  <div className="grid grid-cols-1 md:grid-cols-12 h-[calc(100vh-65px)] overflow-hidden">
    {/* Sidebar: List of Blogs */}
    <aside className="md:col-span-4 lg:col-span-3 border-r bg-slate-50/50 overflow-y-auto">
      <Blogs />
    </aside>
    
    {/* Main Content: Blog Detail or Placeholder */}
    <main className="md:col-span-8 lg:col-span-9 overflow-y-auto bg-white">
      <Outlet /> 
    </main>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <nav className="sticky top-0 z-50 flex justify-between items-center px-8 py-3 bg-white/80 backdrop-blur-md border-b">
        <Link to="/" className="text-2xl font-extrabold tracking-tight text-primary">
          CA <span className="text-blue-600">Monk</span>
        </Link>
        <div className="flex gap-4">
          <Link to="/create">
            <Button variant="default" className="rounded-full px-6">
              + Create Blog
            </Button>
          </Link>
        </div>
      </nav>

      <Routes>
        {/* All blog-related routes go inside the layout */}
        <Route path="/" element={<BlogLayout />}>
          <Route index element={
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
              <p className="text-lg">Select a blog to read the details</p>
            </div>
          } />
          <Route path="blogs/:id" element={<BlogDetails />} />
        </Route>
        
        <Route path="/create" element={<CreateBlog />} />
      </Routes>
    </div>
  );
}