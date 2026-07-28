import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  Search, 
  Menu, 
  X, 
  ChevronDown, 
  Zap, 
  BookOpen,
  Scale,
  Receipt,
  Building,
  PieChart,
  Users,
  GraduationCap,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { categories } from '../../../data';

// Map each real category from data.ts to an icon
const categoryMeta: Record<string, { icon: React.ElementType; color: string }> = {
  'Dispute Resolution & Litigation':    { icon: Scale,         color: 'text-blue-600 bg-blue-50 dark:bg-blue-900/30' },
  'Tax & VAT Management':               { icon: Receipt,       color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30' },
  'Corporate Structuring & Licensing':  { icon: Building,      color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-900/30' },
  'Finance & Accounting':               { icon: PieChart,      color: 'text-amber-600 bg-amber-50 dark:bg-amber-900/30' },
  'HR & Payroll Management':            { icon: Users,         color: 'text-rose-600 bg-rose-50 dark:bg-rose-900/30' },
  'Training & Academy':                 { icon: GraduationCap, color: 'text-cyan-600 bg-cyan-50 dark:bg-cyan-900/30' },
};

// Filtered list: all categories except "All"
const menuCategories = categories.filter(c => c !== 'All');

interface BlogHeaderProps {
  selectedCategory?: string;
}

const BlogHeader: React.FC<BlogHeaderProps> = ({ selectedCategory }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCatDropdownOpen, setIsCatDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
  }, [location.pathname, location.search]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/blog?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  const handleCategoryClick = (cat: string) => {
    navigate(`/blog?category=${encodeURIComponent(cat)}`);
    setIsCatDropdownOpen(false);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 w-full z-[100] transition-all duration-500 ${
          isScrolled
            ? 'bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-b border-slate-200/60 dark:border-slate-800/60 py-3 shadow-lg shadow-slate-900/5'
            : 'bg-white/70 dark:bg-slate-900/70 backdrop-blur-md py-4 border-b border-white/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">

            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group/logo flex-shrink-0">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-lg blur opacity-20 group-hover/logo:opacity-50 transition duration-700" />
                <img
                  src="https://elawyersbd.com/wp-content/uploads/2026/03/Profile-1.jpg"
                  alt="E-Lawyers"
                  className="relative h-9 w-9 md:h-11 md:w-11 rounded-lg object-cover border border-slate-200/60 dark:border-slate-700/60 shadow-sm"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-black tracking-tighter text-xl text-slate-900 dark:text-white">
                  E-LAWYERS
                </span>
                <span className="text-[9px] text-blue-600 dark:text-blue-400 font-bold uppercase tracking-widest mt-0.5">
                  Insights Portal
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1 flex-1 justify-center">
              {/* Back to main site */}
              <Link
                to="/"
                className="px-4 py-2 rounded-xl text-sm font-bold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/60 dark:hover:bg-slate-800/60 transition-all"
              >
                Main Site
              </Link>

              {/* All Guides */}
              <Link
                to="/blog"
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                  location.pathname === '/blog' && !location.search
                    ? 'text-blue-600 bg-blue-50/60 dark:bg-blue-900/20'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/60 dark:hover:bg-slate-800/60'
                }`}
              >
                All Guides
              </Link>

              {/* Categories Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setIsCatDropdownOpen(true)}
                onMouseLeave={() => setIsCatDropdownOpen(false)}
              >
                <button
                  className={`px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-1.5 ${
                    selectedCategory
                      ? 'text-blue-600 bg-blue-50/60 dark:bg-blue-900/20'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/60 dark:hover:bg-slate-800/60'
                  }`}
                >
                  {selectedCategory ? selectedCategory.split(' ')[0] + '…' : 'Categories'}
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${isCatDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {isCatDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[520px] bg-white dark:bg-slate-900 rounded-[2rem] shadow-2xl border border-slate-200/60 dark:border-slate-800/60 p-6 z-[110]"
                    >
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">
                        Browse by Practice Area
                      </p>
                      <div className="grid grid-cols-2 gap-3">
                        {menuCategories.map((cat) => {
                          const meta = categoryMeta[cat];
                          const Icon = meta?.icon ?? BookOpen;
                          const color = meta?.color ?? 'text-slate-600 bg-slate-100';
                          const isActive = selectedCategory === cat;
                          return (
                            <button
                              key={cat}
                              onClick={() => handleCategoryClick(cat)}
                              className={`flex items-center gap-3 p-3 rounded-2xl text-left transition-all group/item ${
                                isActive
                                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                                  : 'hover:bg-slate-50 dark:hover:bg-slate-800/60'
                              }`}
                            >
                              <div className={`p-2 rounded-xl flex-shrink-0 transition-colors ${isActive ? 'bg-white/20' : color}`}>
                                <Icon className="h-4 w-4" />
                              </div>
                              <span className={`text-sm font-bold leading-tight ${isActive ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                                {cat}
                              </span>
                              {isActive && <ArrowRight className="h-3.5 w-3.5 ml-auto flex-shrink-0" />}
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-5 pt-5 border-t border-slate-100 dark:border-slate-800">
                        <Link
                          to="/blog"
                          onClick={() => setIsCatDropdownOpen(false)}
                          className="w-full flex items-center justify-center gap-2 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-[1.02] transition-transform"
                        >
                          <BookOpen className="h-4 w-4" /> Explore All Guides
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Our Team */}
              <Link
                to="/our-team"
                className="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/60 dark:hover:bg-slate-800/60 transition-all"
              >
                Consultants
              </Link>
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2 flex-shrink-0">
              {/* Search toggle */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-2.5 rounded-xl bg-slate-100/70 dark:bg-slate-800/70 text-slate-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all border border-transparent hover:border-blue-100 dark:hover:border-blue-900/50"
                aria-label="Search"
              >
                <Search className="h-5 w-5" />
              </button>

              <a
                href="https://elawyersbd.web.app"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-black text-xs uppercase tracking-widest transition-all shadow-xl shadow-blue-600/20 hover:-translate-y-0.5"
              >
                Client Portal <Zap className="h-3.5 w-3.5 fill-white" />
              </a>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2.5 rounded-xl bg-slate-100/70 dark:bg-slate-800/70 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-all"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 overflow-hidden"
            >
              <div className="px-4 pt-4 pb-6 space-y-1">
                <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center px-4 py-3 rounded-xl text-base font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800">
                  Main Site
                </Link>
                <Link to="/blog" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center px-4 py-3 rounded-xl text-base font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800">
                  All Guides
                </Link>

                <div className="px-4 pt-4 pb-2">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Practice Areas</p>
                </div>

                <div className="grid grid-cols-1 gap-1">
                  {menuCategories.map((cat) => {
                    const meta = categoryMeta[cat];
                    const Icon = meta?.icon ?? BookOpen;
                    const color = meta?.color ?? 'text-slate-600 bg-slate-100';
                    const isActive = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        onClick={() => handleCategoryClick(cat)}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl text-left w-full transition-all ${
                          isActive
                            ? 'bg-blue-600 text-white'
                            : 'hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        <div className={`p-1.5 rounded-lg flex-shrink-0 ${isActive ? 'bg-white/20' : color}`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <span className={`text-sm font-bold ${isActive ? 'text-white' : 'text-slate-700 dark:text-slate-300'}`}>
                          {cat}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-4">
                  <Link
                    to="/our-team"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-2 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-black text-xs uppercase tracking-widest"
                  >
                    Our Consultants
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Search Modal */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-slate-950/60 backdrop-blur-md flex items-start justify-center pt-24 px-4"
            onClick={() => setIsSearchOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: -20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: -20 }}
              transition={{ duration: 0.15 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-[2rem] shadow-2xl border border-slate-200/60 dark:border-slate-800/60 overflow-hidden"
            >
              <form onSubmit={handleSearch} className="flex items-center gap-4 p-4 md:p-6">
                <Search className="h-5 w-5 text-slate-400 flex-shrink-0" />
                <input
                  autoFocus
                  type="text"
                  placeholder="Search legal guides, tax, corporate law…"
                  className="flex-1 bg-transparent text-slate-900 dark:text-white text-lg font-medium outline-none placeholder:text-slate-400"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <X className="h-5 w-5 text-slate-400" />
                </button>
              </form>

              {/* Quick category links */}
              <div className="px-4 md:px-6 pb-6 border-t border-slate-100 dark:border-slate-800 pt-4">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Quick Browse</p>
                <div className="flex flex-wrap gap-2">
                  {menuCategories.map((cat) => {
                    const meta = categoryMeta[cat];
                    const Icon = meta?.icon ?? BookOpen;
                    return (
                      <button
                        key={cat}
                        onClick={() => { handleCategoryClick(cat); setIsSearchOpen(false); }}
                        className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-blue-600 hover:text-white text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold transition-all"
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {cat.split(' ')[0]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default BlogHeader;
