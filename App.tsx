import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchBlogs } from './services/api';
import Layout from './components/ui/Layout';
import BlogCard from './components/BlogCard';
import BlogDetail from './components/BlogDetail';
import CreateBlogForm from './components/CreateBlogForm';
import { Search, SlidersHorizontal, AlertCircle, Wifi, WifiOff, RefreshCw } from 'lucide-react';

const App = () => {
  const [selectedBlogId, setSelectedBlogId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isServerUp, setIsServerUp] = useState(true);

  const { data: blogs, isLoading, isError, refetch, isFetching } = useQuery({
    queryKey: ['blogs'],
    queryFn: fetchBlogs,
  });

  // Check if server is actually up to provide visual feedback
  useEffect(() => {
    fetch('http://localhost:3001/blogs', { method: 'HEAD' })
      .then(() => setIsServerUp(true))
      .catch(() => setIsServerUp(false));
  }, [blogs]);

  const filteredBlogs = blogs?.filter(blog => 
    blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    blog.category.some(c => c.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <Layout onCreateClick={() => setIsModalOpen(true)}>
      {/* Left Panel: Blog List */}
      <aside className="w-full md:w-[400px] flex flex-col border-r border-slate-200 bg-white shadow-xl shadow-slate-200/20 z-10">
        <div className="p-5 border-b border-slate-100 bg-white/80 backdrop-blur-md sticky top-0 z-20">
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by title or category..."
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
                {filteredBlogs?.length || 0} Articles
              </span>
              {isFetching && <RefreshCw className="w-3 h-3 text-indigo-500 animate-spin" />}
            </div>
            
            <div className={`flex items-center gap-1.5 px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
              isServerUp ? 'text-emerald-600 bg-emerald-50' : 'text-amber-600 bg-amber-50'
            }`}>
              {isServerUp ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
              {isServerUp ? 'Live Server' : 'Local Cache'}
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-slate-50">
          {isLoading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="p-6 space-y-4 animate-pulse">
                <div className="flex gap-2">
                  <div className="h-4 w-12 bg-slate-100 rounded-full"></div>
                  <div className="h-4 w-12 bg-slate-100 rounded-full"></div>
                </div>
                <div className="h-5 w-full bg-slate-100 rounded"></div>
                <div className="h-4 w-3/4 bg-slate-100 rounded"></div>
                <div className="h-3 w-1/4 bg-slate-100 rounded"></div>
              </div>
            ))
          ) : isError && !blogs ? (
            <div className="p-10 text-center">
              <div className="inline-flex items-center justify-center p-4 mb-5 rounded-2xl bg-red-50 text-red-500 shadow-sm">
                <AlertCircle className="w-8 h-8" />
              </div>
              <h4 className="text-base font-bold text-slate-900 mb-2">Critical Connection Error</h4>
              <p className="text-sm text-slate-500 mb-6 leading-relaxed">
                We couldn't reach the server or find local data.
              </p>
              <button 
                onClick={() => refetch()}
                className="w-full px-4 py-2.5 text-sm font-bold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
              >
                Try Again
              </button>
            </div>
          ) : filteredBlogs?.length === 0 ? (
            <div className="p-12 text-center">
              <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-6 h-6 text-slate-300" />
              </div>
              <p className="text-sm font-medium text-slate-600">No results found</p>
              <p className="text-xs text-slate-400 mt-1">Try a different search term</p>
            </div>
          ) : (
            filteredBlogs?.map((blog) => (
              <BlogCard
                key={blog.id}
                blog={blog}
                isSelected={selectedBlogId === blog.id}
                onClick={() => setSelectedBlogId(blog.id)}
              />
            ))
          )}
        </div>
      </aside>

      {/* Right Panel: Content View */}
      <section className="hidden md:block flex-1 overflow-y-auto bg-white/50 relative scroll-smooth">
        <BlogDetail blogId={selectedBlogId} />
      </section>

      {/* Mobile Selected View */}
      {selectedBlogId && (
        <div className="md:hidden fixed inset-0 z-50 bg-white overflow-y-auto animate-in slide-in-from-right duration-300">
          <div className="sticky top-0 bg-white/90 backdrop-blur-md border-b p-4 z-50 flex items-center">
            <button 
              onClick={() => setSelectedBlogId(null)}
              className="text-indigo-600 font-bold text-sm flex items-center gap-2 hover:bg-indigo-50 px-3 py-1.5 rounded-lg transition-colors"
            >
              ← Back to Articles
            </button>
          </div>
          <BlogDetail blogId={selectedBlogId} />
        </div>
      )}

      {/* Create Modal */}
      {isModalOpen && (
        <CreateBlogForm onClose={() => setIsModalOpen(false)} />
      )}
    </Layout>
  );
};

export default App;