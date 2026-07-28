import React from 'react';

export const GoogleAd: React.FC = () => {
  return (
    <div className="my-8 p-4 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-center">
      <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Advertisement</div>
      <div className="h-24 md:h-32 flex items-center justify-center border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg">
        <p className="text-sm text-slate-500 font-medium italic">Legal & Corporate Consultancy Insights</p>
      </div>
    </div>
  );
};
