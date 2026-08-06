import React from 'react';
import { Bookmark, Clock, Sparkles, Loader2, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export const optimizeUnsplashUrl = (url: string, width: number) => {
  if (!url || !url.includes("unsplash.com")) return url;
  try {
    const urlObj = new URL(url);
    urlObj.searchParams.set("w", String(width));
    urlObj.searchParams.set("auto", "format");
    urlObj.searchParams.set("fit", "crop");
    urlObj.searchParams.set("q", "75");
    return urlObj.toString();
  } catch (e) {
    return url;
  }
};

export const BlogCardSkeleton = () => (
  <div className="bg-white dark:bg-slate-900 rounded-[2rem] shadow-sm border border-slate-200 dark:border-slate-800 p-6 flex flex-col gap-4 overflow-hidden h-[420px]">
    {/* Image Skeleton */}
    <div className="w-full h-48 bg-slate-200 dark:bg-slate-850 rounded-[1.5rem] animate-pulse" />
    
    {/* Category & Badge Skeleton */}
    <div className="flex gap-2 items-center">
      <div className="w-24 h-4 bg-slate-200 dark:bg-slate-850 rounded animate-pulse" />
      <div className="w-12 h-4 bg-slate-200 dark:bg-slate-850 rounded animate-pulse" />
    </div>

    {/* Title Skeleton */}
    <div className="space-y-2">
      <div className="w-full h-6 bg-slate-200 dark:bg-slate-850 rounded animate-pulse" />
      <div className="w-3/4 h-6 bg-slate-200 dark:bg-slate-850 rounded animate-pulse" />
    </div>

    {/* Intro/Snippet Skeleton */}
    <div className="space-y-1">
      <div className="w-full h-4 bg-slate-100 dark:bg-slate-800/40 rounded animate-pulse" />
      <div className="w-5/6 h-4 bg-slate-100 dark:bg-slate-800/40 rounded animate-pulse" />
    </div>

    {/* Footer Info Skeleton */}
    <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-850 animate-pulse" />
        <div className="w-16 h-3 bg-slate-100 dark:bg-slate-800/40 rounded animate-pulse" />
      </div>
      <div className="w-16 h-3 bg-slate-100 dark:bg-slate-800/40 rounded animate-pulse" />
    </div>
  </div>
);

interface BlogCardProps {
  post: any;
  idx: number;
  aiImages: Record<number, string[]>;
  generatingIds: Set<string>;
  readingList: number[];
  toggleReadingList: (id: number) => void;
  onClick: () => void;
}

const categoryColorMap: Record<string, { border: string; badge: string; dot: string }> = {
  'Dispute Resolution & Litigation':    { border: 'card-accent-blue',    badge: 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',    dot: 'bg-blue-500' },
  'Tax & VAT Management':               { border: 'card-accent-emerald', badge: 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400', dot: 'bg-emerald-500' },
  'Corporate Structuring & Licensing':  { border: 'card-accent-indigo',  badge: 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400',  dot: 'bg-indigo-500' },
  'Finance & Accounting':               { border: 'card-accent-amber',   badge: 'bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400',   dot: 'bg-amber-500' },
  'HR & Payroll Management':            { border: 'card-accent-rose',    badge: 'bg-rose-50 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400',    dot: 'bg-rose-500' },
  'Training & Academy':                 { border: 'card-accent-cyan',    badge: 'bg-cyan-50 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-400',    dot: 'bg-cyan-500' },
};

const getColor = (cat: string) => categoryColorMap[cat] || { border: 'card-accent-violet', badge: 'bg-violet-50 dark:bg-violet-900/30 text-violet-700 dark:text-violet-400', dot: 'bg-violet-500' };

export const BlogCard: React.FC<BlogCardProps> = ({
  post,
  idx,
  aiImages,
  generatingIds,
  readingList,
  toggleReadingList,
  onClick
}) => {
  const colors = getColor(post.category);
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.05, type: 'spring', stiffness: 200, damping: 22 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      onClick={onClick}
      className={`bg-white dark:bg-slate-900 rounded-[2rem] shadow-sm border border-slate-200 dark:border-slate-800 hover:border-blue-500/20 hover:shadow-2xl hover:shadow-blue-500/8 transition-all duration-400 flex flex-col group cursor-pointer overflow-hidden ${colors.border}`}
    >
      <div className="h-52 w-full overflow-hidden bg-slate-100 dark:bg-slate-800 relative group/img">
        <img
          src={optimizeUnsplashUrl(aiImages[post.id]?.[0] || post.images[0], 400)}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            if (post.images?.[1] && target.src !== post.images[1]) {
              target.src = post.images[1];
            } else {
              target.src = 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800';
            }
          }}
        />
        {/* Shimmer overlay on hover */}
        <div className="absolute inset-0 opacity-0 group-hover/img:opacity-100 transition-opacity duration-500 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/img:translate-x-full transition-transform duration-700" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 pointer-events-none" />
        {generatingIds.has(`${post.id}-0`) && (
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-white" />
          </div>
        )}
        <button
          onClick={(e) => { e.stopPropagation(); toggleReadingList(post.id); }}
          className={`absolute top-4 right-4 p-2.5 rounded-2xl backdrop-blur-md transition-all duration-300 z-10 shadow-lg ${readingList.includes(post.id) ? 'bg-blue-600 text-white scale-110' : 'bg-white/80 dark:bg-slate-900/80 text-slate-500 dark:text-slate-400 hover:bg-white hover:scale-110 hover:text-blue-600'}`}
          title={readingList.includes(post.id) ? "Remove from Reading List" : "Save to Reading List"}
        >
          <Bookmark className={`h-4 w-4 ${readingList.includes(post.id) ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="p-6 md:p-7 flex-grow flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <div className="flex flex-wrap gap-2">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-lg transition-colors ${colors.badge}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${colors.dot}`} />
              {post.category}
            </span>
            {(post as any).searchType === 'semantic' && (
              <span className="flex items-center gap-1.5 text-[9px] font-black text-indigo-500 uppercase tracking-widest bg-indigo-50 dark:bg-indigo-950/30 px-3 py-1 rounded-lg border border-indigo-100 dark:border-indigo-900/30 shadow-sm">
                <Sparkles className="h-3 w-3" /> {(post as any).relevanceScore}% Match
              </span>
            )}
          </div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <Clock className="h-3 w-3" /> {post.readTime}
          </span>
        </div>

        <h3 className="text-lg md:text-xl font-black text-slate-900 dark:text-white mb-3 line-clamp-2 leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
          {post.title}
        </h3>
        <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 line-clamp-3 leading-relaxed flex-grow">
          {post.intro}
        </p>

        <div className="mt-auto pt-5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="relative flex-shrink-0">
              <img
                src={`https://picsum.photos/seed/${post.id * 7}/80/80`}
                alt={post.author}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl object-cover border-2 border-slate-100 dark:border-slate-700"
                referrerPolicy="no-referrer"
              />
              <span className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-white dark:border-slate-900 ${colors.dot}`} />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[11px] font-black text-slate-800 dark:text-slate-200 leading-none truncate">{post.author}</span>
              <span className="text-[10px] text-slate-400 font-medium mt-0.5 truncate">{post.date}</span>
            </div>
          </div>
          <motion.div
            whileHover={{ x: 3 }}
            className="flex items-center gap-1 text-blue-600 dark:text-blue-400 font-black text-xs uppercase tracking-widest flex-shrink-0"
          >
            <span>Details</span>
            <ChevronRight className="h-4 w-4" />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};
