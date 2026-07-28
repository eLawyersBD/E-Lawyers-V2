import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

type ServiceCardProps = {
  item: {
    id: string;
    title: { en: string; bn: string };
    desc: { en: string; bn: string };
    filter: string;
  };
  cat: {
    title: { en: string; bn: string };
    filters: { id: string; label: { en: string; bn: string } }[];
    colorClass: string;
    icon: React.ComponentType<{ className?: string }>;
  };
  lang: 'en' | 'bn';
  index?: number;
};

const colorTokens: Record<string, { dot: string; badge: string; glow: string; icon: string; link: string }> = {
  blue:    { dot: 'bg-blue-500',    badge: 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',    glow: 'group-hover:shadow-blue-500/10',    icon: 'text-blue-600 bg-blue-100 dark:bg-blue-900/40', link: 'text-blue-600 dark:text-blue-400' },
  emerald: { dot: 'bg-emerald-500', badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300', glow: 'group-hover:shadow-emerald-500/10', icon: 'text-emerald-600 bg-emerald-100 dark:bg-emerald-900/40', link: 'text-emerald-600 dark:text-emerald-400' },
  purple:  { dot: 'bg-purple-500',  badge: 'bg-purple-50 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',  glow: 'group-hover:shadow-purple-500/10',  icon: 'text-purple-600 bg-purple-100 dark:bg-purple-900/40', link: 'text-purple-600 dark:text-purple-400' },
  indigo:  { dot: 'bg-indigo-500',  badge: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300',  glow: 'group-hover:shadow-indigo-500/10',  icon: 'text-indigo-600 bg-indigo-100 dark:bg-indigo-900/40', link: 'text-indigo-600 dark:text-indigo-400' },
  amber:   { dot: 'bg-amber-500',   badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',   glow: 'group-hover:shadow-amber-500/10',   icon: 'text-amber-600 bg-amber-100 dark:bg-amber-900/40', link: 'text-amber-600 dark:text-amber-400' },
  rose:    { dot: 'bg-rose-500',    badge: 'bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300',    glow: 'group-hover:shadow-rose-500/10',    icon: 'text-rose-600 bg-rose-100 dark:bg-rose-900/40', link: 'text-rose-600 dark:text-rose-400' },
  cyan:    { dot: 'bg-cyan-500',    badge: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-300',    glow: 'group-hover:shadow-cyan-500/10',    icon: 'text-cyan-600 bg-cyan-100 dark:bg-cyan-900/40', link: 'text-cyan-600 dark:text-cyan-400' },
};

const ServiceCard: React.FC<ServiceCardProps> = ({ item, cat, lang, index = 0 }) => {
  const navigate = useNavigate();
  const tokens = colorTokens[cat.colorClass] ?? colorTokens.blue;
  const filterLabel = cat.filters.find(f => f.id === item.filter)?.label[lang];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, delay: index * 0.04, ease: 'easeOut' }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`group relative bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl ${tokens.glow} hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300 flex flex-col h-full overflow-hidden`}
    >
      {/* Subtle top-left glow accent */}
      <div className="absolute -top-12 -left-12 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl bg-current" style={{ color: 'inherit' }} aria-hidden />

      {/* Header row */}
      <div className="flex items-start justify-between mb-4">
        <div className={`p-2.5 rounded-xl ${tokens.icon} transition-transform duration-300 group-hover:scale-110`}>
          <cat.icon className="h-5 w-5" />
        </div>
        {filterLabel && (
          <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-lg ${tokens.badge}`}>
            {filterLabel}
          </span>
        )}
      </div>

      {/* Title */}
      <h3 className="text-base font-extrabold text-slate-900 dark:text-white leading-snug mb-2 flex-grow-0">
        {item.title[lang]}
      </h3>

      {/* Divider */}
      <div className={`h-0.5 w-8 ${tokens.dot} rounded-full mb-3 transition-all duration-300 group-hover:w-14`} />

      {/* Description */}
      <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed flex-1">
        {item.desc[lang]}
      </p>

      {/* CTA */}
      <button
        onClick={() => navigate('/contact')}
        className={`mt-5 inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest ${tokens.link} opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-1 group-hover:translate-y-0`}
      >
        {lang === 'en' ? 'Get Expert Advice' : 'পরামর্শ নিন'}
        <ArrowUpRight className="h-3.5 w-3.5" />
      </button>
    </motion.div>
  );
};

export default React.memo(ServiceCard);