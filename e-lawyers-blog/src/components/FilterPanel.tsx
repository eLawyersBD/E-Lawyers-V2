import React, { useState } from 'react';
import { Filter, Sparkles, ChevronRight } from 'lucide-react';

interface FilterPanelProps {
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  startDate: string;
  setStartDate: (d: string) => void;
  endDate: string;
  setEndDate: (d: string) => void;
  selectedTags: string[];
  toggleTag: (tag: string) => void;
  isSemanticOnly: boolean;
  setIsSemanticOnly: (v: boolean) => void;
  allTags: string[];
  categories: string[];
  clearAll: () => void;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({
  selectedCategory,
  setSelectedCategory,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  selectedTags,
  toggleTag,
  isSemanticOnly,
  setIsSemanticOnly,
  allTags,
  categories,
  clearAll
}) => {
  const [showAllTags, setShowAllTags] = useState(false);
  const visibleTags = showAllTags ? allTags : allTags.slice(0, 8);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest flex items-center gap-2">
          <Filter className="h-4 w-4" /> Filters
        </h3>
        <button onClick={clearAll} className="text-[10px] font-bold text-blue-600 hover:underline transition-colors uppercase tracking-widest">Clear All</button>
      </div>

      <div className="p-4 bg-blue-50/50 dark:bg-blue-900/10 rounded-xl border border-blue-100 dark:border-blue-900/30">
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-[10px] font-bold text-blue-900 dark:text-blue-300 flex items-center gap-2 m-0 uppercase tracking-widest">
            <Sparkles className="h-3 w-3" /> AI Discovery
          </h4>
          <button 
            onClick={() => setIsSemanticOnly(!isSemanticOnly)}
            className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none ${isSemanticOnly ? 'bg-blue-600' : 'bg-slate-200 dark:bg-slate-700'}`}
          >
            <span className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${isSemanticOnly ? 'translate-x-5' : 'translate-x-1'}`} />
          </button>
        </div>
        <p className="text-[8px] text-blue-700/70 dark:text-blue-400/70 m-0 leading-tight">Meaning-based discovery for related legal & business topics.</p>
      </div>

      <div>
        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Category</label>
        <div className="flex flex-col gap-1">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedCategory(cat)}
              className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-all ${selectedCategory === cat ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
            >
              {cat}
              {selectedCategory === cat && <ChevronRight className="h-3 w-3" />}
            </button>
          ))}
        </div>
      </div>

      {selectedCategory === 'Corporate Structuring & Licensing' && (
        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Entity Type</label>
          <div className="space-y-1">
            {['Sole Proprietorship', 'Partnership', 'LLC', 'One Person Company (OPC)', 'Foreign Branch', 'Liaison Office'].map(subCat => (
              <label
                key={subCat}
                className={`flex items-center gap-2 w-full px-3 py-2 rounded-lg text-xs cursor-pointer ${selectedTags.includes(subCat) ? 'text-blue-600 font-bold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
              >
                <input type="checkbox" checked={selectedTags.includes(subCat)} onChange={() => toggleTag(subCat)} />
                {subCat}
              </label>
            ))}
          </div>
        </div>
      )}

      <div>
        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Date Range</label>
        <div className="grid grid-cols-2 gap-2">
            <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="bg-slate-50 dark:bg-slate-800 p-2 rounded-lg text-xs" />
            <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="bg-slate-50 dark:bg-slate-800 p-2 rounded-lg text-xs" />
        </div>
      </div>

      <div>
        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Popular Tags</label>
        <div className="flex flex-wrap gap-1.5">
          {visibleTags.map((tag, idx) => (
            <label
              key={idx}
              className={`px-2 py-1 rounded text-[10px] font-bold cursor-pointer transition-all ${selectedTags.includes(tag) ? 'bg-blue-600 text-white active-tag-pulse' : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-blue-400'}`}
            >
              <input type="checkbox" className="hidden" checked={selectedTags.includes(tag)} onChange={() => toggleTag(tag)} />
              {tag}
            </label>
          ))}
        </div>
        {allTags.length > 8 && (
          <button 
            onClick={() => setShowAllTags(!showAllTags)}
            className="mt-3 text-[10px] font-extrabold text-blue-500 hover:text-blue-600 transition-colors uppercase tracking-widest"
          >
            {showAllTags ? "Show Less" : `Show All (${allTags.length})`}
          </button>
        )}
      </div>
    </div>
  );
};
