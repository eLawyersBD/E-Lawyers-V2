import React from 'react';
import { Search, Loader2, Filter, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SearchBarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  showSuggestions: boolean;
  setShowSuggestions: (show: boolean) => void;
  suggestions: any[];
  isSemanticSearching: boolean;
  queryEmbedding: number[] | null;
  isFilterOpen: boolean;
  setIsFilterOpen: (open: boolean) => void;
  handleReadMore: (post: any) => void;
  suggestionRef: React.RefObject<HTMLDivElement | null>;
  searchInputRef: React.RefObject<HTMLInputElement | null>;
}

const highlightMatch = (text: string, query: string) => {
  if (!query.trim()) return <>{text}</>;
  const regex = new RegExp(`(${query.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')})`, 'gi');
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, i) => 
        regex.test(part) ? (
          <mark key={i} className="bg-yellow-100 dark:bg-yellow-900/50 text-slate-900 dark:text-yellow-100 rounded px-0.5 font-bold">
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </>
  );
};

export const SearchBar: React.FC<SearchBarProps> = ({
  searchQuery,
  setSearchQuery,
  showSuggestions,
  setShowSuggestions,
  suggestions,
  isSemanticSearching,
  queryEmbedding,
  isFilterOpen,
  setIsFilterOpen,
  handleReadMore,
  suggestionRef,
  searchInputRef
}) => {
  return (
    <div className="relative focus-within:w-60 w-36 transition-all duration-300 ease-out" ref={suggestionRef as any}>
      <div className="relative w-full group/search">
        <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
          {isSemanticSearching ? (
            <Loader2 className="h-3.5 w-3.5 text-blue-500 animate-spin" />
          ) : (
            <Search className="h-3.5 w-3.5 text-slate-400 group-focus-within/search:text-blue-500 transition-colors" />
          )}
        </div>
        <input
          ref={searchInputRef as any}
          type="text"
          className="block w-full pl-8 pr-10 py-1.5 border border-slate-200/70 dark:border-slate-700/70 rounded-xl bg-slate-50/80 dark:bg-slate-800/80 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white dark:focus:bg-slate-800 text-xs transition-all shadow-sm"
          placeholder="Search legal guides..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setShowSuggestions(true);
          }}
          onFocus={() => setShowSuggestions(true)}
        />
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
          {queryEmbedding && (
            <div className="flex items-center gap-0.5 px-1 bg-blue-50 dark:bg-blue-900/30 rounded text-[7px] font-black text-blue-600 uppercase">
              AI
            </div>
          )}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsFilterOpen(!isFilterOpen);
            }}
            className={`p-1 rounded transition-all ${isFilterOpen ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-blue-600 hover:bg-slate-100 dark:hover:bg-slate-750'}`}
            title="Filters"
          >
            <Filter className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Suggestions Dropdown */}
      <AnimatePresence>
        {showSuggestions && suggestions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full right-0 mt-2 w-80 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl rounded-xl shadow-2xl border border-slate-200/60 dark:border-slate-800/60 py-1.5 z-50 overflow-hidden"
          >
            {suggestions.map((post) => (
              <button
                key={post.id}
                onClick={() => {
                  handleReadMore(post);
                  setShowSuggestions(false);
                  setSearchQuery("");
                }}
                className="w-full text-left px-3 py-2 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors flex items-start gap-2 group"
              >
                <div className="w-8 h-8 rounded-lg overflow-hidden flex-shrink-0 border border-slate-100 dark:border-slate-700">
                  <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" referrerPolicy="no-referrer" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-slate-900 dark:text-white truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {highlightMatch(post.title, searchQuery)}
                  </div>
                  <p className="text-[9px] text-slate-500 line-clamp-1 m-0 mb-0.5">
                    {highlightMatch(post.intro, searchQuery)}
                  </p>
                  <div className="flex items-center gap-1.5">
                    <div className="text-[9px] text-blue-600 font-bold uppercase tracking-wider">{post.category}</div>
                    {post.searchType === 'semantic' && (
                      <span className="flex items-center gap-0.5 text-[7px] font-black text-indigo-500 uppercase tracking-tighter bg-indigo-50 dark:bg-indigo-950/30 px-1 rounded-sm">
                        <Sparkles className="h-1.5 w-1.5" /> {post.relevanceScore}% Match
                      </span>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
