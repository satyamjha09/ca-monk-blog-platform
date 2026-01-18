
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchBlogById } from '../services/api';
import { format } from 'date-fns';
// Added AlertCircle to imports
import { Calendar, User, Tag, BookOpen, Share2, MoreHorizontal, AlertCircle } from 'lucide-react';

interface BlogDetailProps {
  blogId: string | number | null;
}

const BlogDetail: React.FC<BlogDetailProps> = ({ blogId }) => {
  const { data: blog, isLoading, error } = useQuery({
    queryKey: ['blog', blogId],
    queryFn: () => fetchBlogById(blogId!),
    enabled: !!blogId,
  });

  if (!blogId) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-12 text-center">
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-indigo-500/10 blur-3xl rounded-full scale-150 animate-pulse"></div>
          <div className="relative bg-white p-8 rounded-[2.5rem] shadow-2xl shadow-indigo-100 ring-1 ring-slate-100">
            <BookOpen className="w-16 h-16 text-indigo-600" />
          </div>
        </div>
        <h3 className="text-2xl font-black text-slate-900 mb-3">Ready to read?</h3>
        <p className="max-w-xs text-slate-500 leading-relaxed font-medium">
          Select an article from the left panel to explore deep insights and market trends.
        </p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto p-10 animate-pulse space-y-8">
        <div className="h-4 w-32 bg-slate-100 rounded-full"></div>
        <div className="space-y-3">
          <div className="h-10 w-3/4 bg-slate-100 rounded-xl"></div>
          <div className="h-10 w-1/2 bg-slate-100 rounded-xl"></div>
        </div>
        <div className="h-64 bg-slate-100 rounded-[2rem]"></div>
        <div className="space-y-4">
          <div className="h-4 bg-slate-100 rounded w-full"></div>
          <div className="h-4 bg-slate-100 rounded w-full"></div>
          <div className="h-4 bg-slate-100 rounded w-5/6"></div>
        </div>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-12 text-center text-red-500">
        <div className="bg-red-50 p-6 rounded-3xl mb-4">
          <AlertCircle className="w-12 h-12" />
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-1">Content Unavailable</h3>
        <p className="text-sm text-slate-500">We couldn't load this specific article. Please try again later.</p>
      </div>
    );
  }

  return (
    <article className="max-w-4xl mx-auto p-6 md:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="mb-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap gap-2">
            {blog.category.map(cat => (
              <span key={cat} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-black text-indigo-700 bg-indigo-50 rounded-lg border border-indigo-100 uppercase tracking-widest">
                <Tag className="w-3 h-3" />
                {cat}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-slate-100 rounded-full text-slate-400 transition-colors"><Share2 className="w-4 h-4" /></button>
            <button className="p-2 hover:bg-slate-100 rounded-full text-slate-400 transition-colors"><MoreHorizontal className="w-4 h-4" /></button>
          </div>
        </div>

        <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 leading-[1.15] tracking-tight">
          {blog.title}
        </h1>

        <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500 bg-white p-5 rounded-2xl border border-slate-100 shadow-sm shadow-slate-100/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-100">
              <User className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-bold text-slate-900 leading-none mb-1">Editorial Team</p>
              <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Chief Content Strategist</p>
            </div>
          </div>
          <div className="h-8 w-px bg-slate-100 hidden sm:block" />
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-0.5">Published On</span>
            <div className="flex items-center gap-2 font-bold text-slate-700">
              <Calendar className="w-4 h-4 text-indigo-500" />
              {format(new Date(blog.date), 'MMMM d, yyyy')}
            </div>
          </div>
        </div>
      </header>

      {blog.coverImage && (
        <div className="relative mb-12 group">
          <div className="absolute inset-0 bg-indigo-600/10 rounded-[2.5rem] blur-2xl group-hover:blur-3xl transition-all duration-500"></div>
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[2rem] shadow-2xl shadow-slate-200 ring-1 ring-slate-200">
            <img
              src={blog.coverImage}
              alt={blog.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </div>
      )}

      <div className="prose prose-slate prose-lg max-w-none">
        <div className="bg-slate-50 p-8 rounded-3xl border-l-4 border-indigo-500 mb-10 shadow-inner">
          <p className="text-xl text-slate-700 font-bold leading-relaxed m-0 italic">
            "{blog.description}"
          </p>
        </div>
        <div className="text-slate-800 whitespace-pre-wrap leading-[1.8] text-lg font-medium tracking-normal">
          {blog.content}
        </div>
      </div>
      
      <footer className="mt-16 pt-10 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
           <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
             CM
           </div>
           <div className="text-sm">
             <p className="font-bold text-slate-900">CA Monk</p>
             <p className="text-slate-500 font-medium">Empowering financial professionals through knowledge.</p>
           </div>
        </div>
        <button className="px-6 py-2.5 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all text-sm">
          Follow Channel
        </button>
      </footer>
    </article>
  );
};

export default BlogDetail;
