import React, { useState } from 'react';
import { FileText, Save, Edit3 } from 'lucide-react';

export const CMS: React.FC = () => {
  const [activePage, setActivePage] = useState<'privacy' | 'terms' | 'about'>('privacy');
  const [content, setContent] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      console.log(`Saved ${activePage} page content.`);
    }, 1000);
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <FileText className="w-6 h-6 text-[#1B6B4F]" />
            Content Management (CMS)
          </h2>
          <p className="text-sm text-zinc-500">Edit static pages like Privacy Policy and Terms dynamically.</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center gap-2 px-6 py-2.5 bg-[#1B6B4F] text-white rounded-xl text-sm font-bold shadow-sm hover:bg-[#15543e] transition-colors disabled:opacity-50"
        >
          {isSaving ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <Save className="w-4 h-4" />}
          {isSaving ? 'Saving...' : 'Publish Changes'}
        </button>
      </div>

      <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col md:flex-row min-h-[600px]">
        
        {/* Sidebar */}
        <div className="w-full md:w-64 bg-zinc-50 dark:bg-zinc-900/30 border-b md:border-b-0 md:border-r border-zinc-200 dark:border-zinc-800 p-4 shrink-0">
          <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-4 px-2">Pages</h3>
          <nav className="space-y-1">
            <button
              onClick={() => { setActivePage('privacy'); setContent(''); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                activePage === 'privacy'
                  ? 'bg-white dark:bg-black text-[#1B6B4F] dark:text-emerald-400 shadow-sm border border-zinc-200 dark:border-zinc-800'
                  : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50'
              }`}
            >
              <FileText className="w-4 h-4" /> Privacy Policy
            </button>
            <button
              onClick={() => { setActivePage('terms'); setContent(''); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                activePage === 'terms'
                  ? 'bg-white dark:bg-black text-[#1B6B4F] dark:text-emerald-400 shadow-sm border border-zinc-200 dark:border-zinc-800'
                  : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50'
              }`}
            >
              <FileText className="w-4 h-4" /> Terms of Service
            </button>
            <button
              onClick={() => { setActivePage('about'); setContent(''); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                activePage === 'about'
                  ? 'bg-white dark:bg-black text-[#1B6B4F] dark:text-emerald-400 shadow-sm border border-zinc-200 dark:border-zinc-800'
                  : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50'
              }`}
            >
              <FileText className="w-4 h-4" /> About Us
            </button>
          </nav>
        </div>

        {/* Editor Area */}
        <div className="flex-1 p-6 flex flex-col bg-white dark:bg-black">
          <div className="flex items-center gap-2 mb-4 text-zinc-500">
            <Edit3 className="w-5 h-5" />
            <span className="font-bold text-sm">Editing: {activePage === 'privacy' ? 'Privacy Policy' : activePage === 'terms' ? 'Terms of Service' : 'About Us'}</span>
          </div>
          
          <div className="flex-1 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-[#1B6B4F] transition-shadow">
            <div className="bg-zinc-50 dark:bg-zinc-900/80 border-b border-zinc-200 dark:border-zinc-800 p-2 flex gap-2">
              <button className="px-3 py-1 font-bold text-sm hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded">B</button>
              <button className="px-3 py-1 italic font-serif text-sm hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded">I</button>
              <button className="px-3 py-1 underline text-sm hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded">U</button>
              <div className="w-px bg-zinc-300 dark:bg-zinc-700 mx-1 my-1"></div>
              <button className="px-3 py-1 text-sm font-bold hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded">H1</button>
              <button className="px-3 py-1 text-sm font-bold hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded">H2</button>
            </div>
            <textarea 
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your HTML or Markdown content here..."
              className="w-full h-full p-4 resize-none bg-white dark:bg-black text-zinc-900 dark:text-white focus:outline-none text-sm font-mono leading-relaxed"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
