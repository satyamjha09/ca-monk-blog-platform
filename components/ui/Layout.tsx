
import React from 'react';
import { Plus, BookOpen } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  onCreateClick: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, onCreateClick }) => {
  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <header className="flex items-center justify-between px-6 py-4 bg-white border-b border-slate-200 shrink-0">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">CA Monk Blog</h1>
        </div>
        <button
          onClick={onCreateClick}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        >
          <Plus className="w-4 h-4" />
          New Blog
        </button>
      </header>
      <main className="flex flex-1 overflow-hidden bg-slate-50">
        {children}
      </main>
    </div>
  );
};

export default Layout;
