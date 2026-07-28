import React from 'react';
import { motion } from 'motion/react';

const BlogSkeleton: React.FC<{ count?: number }> = ({ count = 3 }) => {
  return (
    <div className="space-y-6">
      {[...Array(count)].map((_, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.05 }}
          className="bg-white dark:bg-slate-900 rounded-[2rem] shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden hover:shadow-2xl hover:shadow-blue-500/5 transition-all duration-500 flex flex-col group cursor-pointer btn-focus"
        >
          <div className="h-48 w-full overflow-hidden border-b border-slate-100 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 transition-colors relative group/img">
            <div className="animate-pulse absolute inset-0 bg-gradient-to-r from-slate-200 via-slate-300 to-slate-200 bg-[length:200%_100%] to-right" />
          </div>

          <div className="p-6 md:p-8 flex-grow flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="flex flex-wrap gap-2">
                <div className="h-4 w-16 animate-pulse bg-slate-200 rounded" />
              </div>
              <div className="h-4 w-20 animate-pulse bg-slate-200 rounded" />
            </div>
            <h3 className="h-10 w-full animate-pulse bg-slate-200 rounded mb-4" />
            <p className="h-6 w-full animate-pulse bg-slate-200 rounded mb-8" />
            <p className="h-6 w-3/4 animate-pulse bg-slate-200 rounded mb-4" />
            
            <div className="mt-auto pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-slate-200 flex items-center justify-center animate-pulse" />
                <div className="flex flex-col">
                  <div className="h-4 w-24 animate-pulse bg-slate-200 rounded" />
                  <div className="h-4 w-16 animate-pulse bg-slate-200 rounded mt-1" />
                </div>
              </div>
              <div className="flex items-center gap-1 text-blue-600 dark:text-blue-400 font-black text-xs uppercase tracking-widest group-hover:gap-2 transition-all">
                <span className="h-4 w-4 animate-pulse bg-blue-600" />
                Read Guide <span className="h-4 w-4 animate-pulse bg-blue-600" />
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default BlogSkeleton;