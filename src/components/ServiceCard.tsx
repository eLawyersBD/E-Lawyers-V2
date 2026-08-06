import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

type ServiceCardProps = {
  item: {
    id: string;
    title: { en: string; bn: string };
    desc: { en: string; bn: string };
    filter: string;
    icon?: React.ComponentType<{ className?: string }>;
    iconColor?: string;
  };
  cat: {
    title: { en: string; bn: string };
    filters: { id: string; label: { en: string; bn: string } }[];
    colorClass: string;
    icon: React.ComponentType<{ className?: string }>;
  };
  lang: 'en' | 'bn';
  index?: number;
  onClick?: () => void;
};

export const colorTokens: Record<string, {
  dot: string;
  badge: string;
  glow: string;
  icon: string;
  link: string;
  topBar: string;
  orb: string;
  shimmer: string;
}> = {
  blue:    {
    dot: 'bg-blue-500',
    badge: 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300 border-blue-200/55 dark:border-blue-800/40',
    glow: 'group-hover:shadow-blue-500/15 group-hover:border-blue-300/70 dark:group-hover:border-blue-700/60',
    icon: 'text-blue-600 bg-blue-100 dark:bg-blue-900/40',
    link: 'text-blue-600 dark:text-blue-400',
    topBar: 'from-blue-500 to-indigo-500',
    orb: 'bg-blue-400/20',
    shimmer: 'from-blue-500/0 via-blue-400/10 to-blue-500/0',
  },
  emerald: {
    dot: 'bg-emerald-500',
    badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 border-emerald-200/55 dark:border-emerald-800/40',
    glow: 'group-hover:shadow-emerald-500/15 group-hover:border-emerald-300/70 dark:group-hover:border-emerald-700/60',
    icon: 'text-emerald-600 bg-emerald-100 dark:bg-emerald-900/40',
    link: 'text-emerald-600 dark:text-emerald-400',
    topBar: 'from-emerald-500 to-teal-500',
    orb: 'bg-emerald-400/20',
    shimmer: 'from-emerald-500/0 via-emerald-400/10 to-emerald-500/0',
  },
  purple:  {
    dot: 'bg-purple-500',
    badge: 'bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300 border-purple-200/55 dark:border-purple-800/40',
    glow: 'group-hover:shadow-purple-500/15 group-hover:border-purple-300/70 dark:group-hover:border-purple-700/60',
    icon: 'text-purple-600 bg-purple-100 dark:bg-purple-900/40',
    link: 'text-purple-600 dark:text-purple-400',
    topBar: 'from-purple-500 to-fuchsia-500',
    orb: 'bg-purple-400/20',
    shimmer: 'from-purple-500/0 via-purple-400/10 to-purple-500/0',
  },
  indigo:  {
    dot: 'bg-indigo-500',
    badge: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300 border-indigo-200/55 dark:border-indigo-800/40',
    glow: 'group-hover:shadow-indigo-500/15 group-hover:border-indigo-300/70 dark:group-hover:border-indigo-700/60',
    icon: 'text-indigo-600 bg-indigo-100 dark:bg-indigo-900/40',
    link: 'text-indigo-600 dark:text-indigo-400',
    topBar: 'from-indigo-500 to-violet-500',
    orb: 'bg-indigo-400/20',
    shimmer: 'from-indigo-500/0 via-indigo-400/10 to-indigo-500/0',
  },
  amber:   {
    dot: 'bg-amber-500',
    badge: 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 border-amber-200/55 dark:border-amber-800/40',
    glow: 'group-hover:shadow-amber-500/15 group-hover:border-amber-300/70 dark:group-hover:border-amber-700/60',
    icon: 'text-amber-600 bg-amber-100 dark:bg-amber-900/40',
    link: 'text-amber-600 dark:text-amber-400',
    topBar: 'from-amber-400 to-orange-500',
    orb: 'bg-amber-400/20',
    shimmer: 'from-amber-500/0 via-amber-400/10 to-amber-500/0',
  },
  rose:    {
    dot: 'bg-rose-500',
    badge: 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300 border-rose-200/55 dark:border-rose-800/40',
    glow: 'group-hover:shadow-rose-500/15 group-hover:border-rose-300/70 dark:group-hover:border-rose-700/60',
    icon: 'text-rose-600 bg-rose-100 dark:bg-rose-900/40',
    link: 'text-rose-600 dark:text-rose-400',
    topBar: 'from-rose-500 to-pink-500',
    orb: 'bg-rose-400/20',
    shimmer: 'from-rose-500/0 via-rose-400/10 to-rose-500/0',
  },
  cyan:    {
    dot: 'bg-cyan-500',
    badge: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/40 dark:text-cyan-300 border-cyan-200/55 dark:border-cyan-800/40',
    glow: 'group-hover:shadow-cyan-500/15 group-hover:border-cyan-300/70 dark:group-hover:border-cyan-700/60',
    icon: 'text-cyan-600 bg-cyan-100 dark:bg-cyan-900/40',
    link: 'text-cyan-600 dark:text-cyan-400',
    topBar: 'from-cyan-500 to-sky-500',
    orb: 'bg-cyan-400/20',
    shimmer: 'from-cyan-500/0 via-cyan-400/10 to-cyan-500/0',
  },
  red:     {
    dot: 'bg-red-500',
    badge: 'bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300 border-red-200/55 dark:border-red-800/40',
    glow: 'group-hover:shadow-red-500/15 group-hover:border-red-300/70 dark:group-hover:border-red-700/60',
    icon: 'text-red-600 bg-red-50 dark:bg-red-900/40',
    link: 'text-red-600 dark:text-red-400',
    topBar: 'from-red-500 to-rose-500',
    orb: 'bg-red-400/20',
    shimmer: 'from-red-500/0 via-red-400/10 to-red-500/0',
  },
  orange:  {
    dot: 'bg-orange-500',
    badge: 'bg-orange-50 text-orange-700 dark:bg-orange-950/40 dark:text-orange-300 border-orange-200/55 dark:border-orange-800/40',
    glow: 'group-hover:shadow-orange-500/15 group-hover:border-orange-300/70 dark:group-hover:border-orange-700/60',
    icon: 'text-orange-600 bg-orange-50 dark:bg-orange-900/40',
    link: 'text-orange-600 dark:text-orange-400',
    topBar: 'from-orange-500 to-amber-500',
    orb: 'bg-orange-400/20',
    shimmer: 'from-orange-500/0 via-orange-400/10 to-orange-500/0',
  },
  teal:    {
    dot: 'bg-teal-500',
    badge: 'bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-300 border-teal-200/55 dark:border-teal-800/40',
    glow: 'group-hover:shadow-teal-500/15 group-hover:border-teal-300/70 dark:group-hover:border-teal-700/60',
    icon: 'text-teal-600 bg-teal-50 dark:bg-teal-900/40',
    link: 'text-teal-600 dark:text-teal-400',
    topBar: 'from-teal-500 to-emerald-500',
    orb: 'bg-teal-400/20',
    shimmer: 'from-teal-500/0 via-teal-400/10 to-teal-500/0',
  },
  pink:    {
    dot: 'bg-pink-500',
    badge: 'bg-pink-50 text-pink-700 dark:bg-pink-950/40 dark:text-pink-300 border-pink-200/55 dark:border-pink-800/40',
    glow: 'group-hover:shadow-pink-500/15 group-hover:border-pink-300/70 dark:group-hover:border-pink-700/60',
    icon: 'text-pink-600 bg-pink-50 dark:bg-pink-900/40',
    link: 'text-pink-600 dark:text-pink-400',
    topBar: 'from-pink-500 to-rose-500',
    orb: 'bg-pink-400/20',
    shimmer: 'from-pink-500/0 via-pink-400/10 to-pink-500/0',
  },
  violet:  {
    dot: 'bg-violet-500',
    badge: 'bg-violet-50 text-violet-700 dark:bg-violet-950/40 dark:text-violet-300 border-violet-200/55 dark:border-violet-800/40',
    glow: 'group-hover:shadow-violet-500/15 group-hover:border-violet-300/70 dark:group-hover:border-violet-700/60',
    icon: 'text-violet-600 bg-violet-50 dark:bg-violet-900/40',
    link: 'text-violet-600 dark:text-violet-400',
    topBar: 'from-violet-500 to-purple-500',
    orb: 'bg-violet-400/20',
    shimmer: 'from-violet-500/0 via-violet-400/10 to-violet-500/0',
  },
  yellow:  {
    dot: 'bg-yellow-500',
    badge: 'bg-yellow-50 text-yellow-700 dark:bg-yellow-950/40 dark:text-yellow-300 border-yellow-200/55 dark:border-yellow-800/40',
    glow: 'group-hover:shadow-yellow-500/15 group-hover:border-yellow-300/70 dark:group-hover:border-yellow-700/60',
    icon: 'text-yellow-600 bg-yellow-50 dark:bg-yellow-900/40',
    link: 'text-yellow-600 dark:text-yellow-400',
    topBar: 'from-yellow-400 to-amber-500',
    orb: 'bg-yellow-400/20',
    shimmer: 'from-yellow-500/0 via-yellow-400/10 to-yellow-500/0',
  },
};

const ServiceCard: React.FC<ServiceCardProps> = ({ item, cat, lang, index = 0, onClick }) => {
  const tokens = colorTokens[item.iconColor || cat.colorClass] ?? colorTokens.blue;
  const filterLabel = cat.filters.find(f => f.id === item.filter)?.label[lang];
  const displayIndex = (index + 1).toString().padStart(2, '0');
  const hoverTitleColor = tokens.link.split(' ').map(c => c.startsWith('dark:') ? c.replace('dark:', 'dark:group-hover:') : `group-hover:${c}`).join(' ');

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, y: -8 }}
      transition={{ duration: 0.35, delay: index * 0.045, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      onClick={onClick}
      className="group relative bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col h-full overflow-hidden select-none cursor-pointer"
    >
      <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${tokens.topBar} opacity-40 group-hover:opacity-100 transition-opacity duration-300`} />
      
      {/* Subtle hover gradient background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${tokens.topBar} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500 pointer-events-none`} />

      <div className="absolute top-4 right-4 text-5xl font-black text-slate-100 dark:text-slate-800/50 select-none">
        {displayIndex}
      </div>

      <div className="p-6 flex flex-col h-full z-10">
        <div className="flex items-center gap-3 mb-6">
          <div className={`relative p-3 rounded-2xl ${tokens.icon}`}>
            {item.icon ? <item.icon className="h-6 w-6" /> : <cat.icon className="h-6 w-6" />}
            <div className={`absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white dark:border-slate-900 ${tokens.dot}`} />
          </div>
        </div>

        <h3 className={`text-xl font-bold text-slate-900 dark:text-white mb-2 leading-tight transition-colors duration-300 ${hoverTitleColor}`}>
          {item.title[lang]}
        </h3>
        
        <div className={`h-1 w-12 bg-gradient-to-r ${tokens.topBar} rounded-full mb-4 group-hover:w-20 transition-all duration-500`} />

        <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed flex-grow">
          {item.desc[lang]}
        </p>

        <div className="flex items-end justify-between mt-auto">
          <span className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${tokens.badge}`}>
            {filterLabel}
          </span>
          
          <button 
            className={`flex items-center gap-1 text-sm font-semibold ${tokens.link} opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300`}
          >
            {lang === 'en' ? 'View Details' : 'বিস্তারিত'}
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default React.memo(ServiceCard);