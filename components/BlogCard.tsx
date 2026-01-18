
import React from 'react';
import { Blog } from '../types';
import { format } from 'date-fns';
import { Calendar, ChevronRight } from 'lucide-react';

interface BlogCardProps {
  blog: Blog;
  isSelected: boolean;
  onClick: () => void;
}

const BlogCard: React.FC<BlogCardProps> = ({ blog, isSelected, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`group p-6 cursor-pointer transition-all duration-300 relative ${
        isSelected 
          ? 'bg-indigo-50/40 ring-1 ring-inset ring-indigo-100' 
          : 'bg-transparent hover:bg-slate-50'
      }`}
    >
      {isSelected && (
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-600 rounded-r-full" />
      )}
      
      <div className="flex flex-wrap gap-1.5 mb-3">
        {blog.category.slice(0, 3).map((cat) => (
          <span
            key={cat}
            className={`px-2 py-0.5 text-[9px] font-black tracking-[0.05em] uppercase rounded-md transition-colors ${
              isSelected 
                ? 'bg-indigo-100 text-indigo-700' 
                : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200'
            }`}
          >
            {cat}
          </span>
        ))}
      </div>
      
      <h3 className={`text-base font-bold mb-2 line-clamp-2 transition-colors ${
        isSelected ? 'text-indigo-950' : 'text-slate-800'
      }`}>
        {blog.title}
      </h3>
      
      <p className={`text-sm mb-4 line-clamp-2 leading-relaxed transition-colors ${
        isSelected ? 'text-indigo-700/80' : 'text-slate-500'
      }`}>
        {blog.description}
      </p>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-[11px] text-slate-400 font-bold uppercase tracking-wider">
          <Calendar className="w-3.5 h-3.5" />
          {format(new Date(blog.date), 'MMM dd, yyyy')}
        </div>
        <ChevronRight className={`w-4 h-4 transition-all ${
          isSelected ? 'text-indigo-600 translate-x-0' : 'text-slate-300 -translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0'
        }`} />
      </div>
    </div>
  );
};

export default BlogCard;
