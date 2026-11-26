import React, { useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Helmet } from 'react-helmet-async';
import {
  Search,
  MapPin,
  RotateCcw,
  CheckCircle2,
  ArrowRight,
  X,
  Building,
  ChevronRight,
  ChevronLeft,
  Sparkles,
} from 'lucide-react';
import {
  companiesData,
  CATEGORY_THEMES,
  AREA_COVERS,
  CompanyEntity,
} from '../data/companyDirectoryData';

const PAGE_SIZE_OPTIONS = [9, 18, 36];

const Clients: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedArea, setSelectedArea] = useState('');
  const [selectedCompany, setSelectedCompany] = useState<CompanyEntity | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);

  // Extract unique sorted categories and areas
  const categories = useMemo(() => {
    return Array.from(new Set(companiesData.map(c => c.category))).sort();
  }, []);

  const areas = useMemo(() => {
    return Array.from(new Set(companiesData.map(c => c.area))).sort();
  }, []);

  // Filtered companies based on search, category, and area
  const filteredCompanies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return companiesData.filter(c => {
      const matchQ = !q ||
        c.name.toLowerCase().includes(q) ||
        (c.info && c.info.toLowerCase().includes(q)) ||
        (c.area && c.area.toLowerCase().includes(q)) ||
        (c.category && c.category.toLowerCase().includes(q)) ||
        (c.address && c.address.toLowerCase().includes(q));

      const matchCat = !selectedCategory || c.category === selectedCategory;
      const matchArea = !selectedArea || c.area === selectedArea;

      return matchQ && matchCat && matchArea;
    });
  }, [searchQuery, selectedCategory, selectedArea]);

  const totalPages = Math.max(1, Math.ceil(filteredCompanies.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedCompanies = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredCompanies.slice(start, start + pageSize);
  }, [filteredCompanies, safePage, pageSize]);

  const isFiltered = Boolean(searchQuery || selectedCategory || selectedArea);

  const resetFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedArea('');
    setCurrentPage(1);
  }, []);

  const goToPage = useCallback((p: number) => {
    setCurrentPage(Math.max(1, Math.min(p, totalPages)));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [totalPages]);

  // Generate compact page number array
  const pageNumbers = useMemo(() => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    const pages: (number | '\u2026')[] = [1];
    if (safePage > 3) pages.push('\u2026');
    for (let i = Math.max(2, safePage - 1); i <= Math.min(totalPages - 1, safePage + 1); i++)
      pages.push(i);
    if (safePage < totalPages - 2) pages.push('\u2026');
    pages.push(totalPages);
    return pages;
  }, [safePage, totalPages]);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Helmet>
        <title>Company Directory & Corporate Portfolio | E-Lawyers Bangladesh</title>
        <meta 
          name="description" 
          content="Explore verified corporate entities, industrial directories, and commercial clients registered and supported by E-Lawyers in Bangladesh." 
        />
        <meta property="og:title" content="Company Directory & Corporate Clients | E-Lawyers Bangladesh" />
        <meta property="og:description" content="Discover registered corporate entities across IT, textiles, engineering, agro, and heavy industry." />
      </Helmet>

      {/* ── Premium Hero Section ── */}
      <section className="relative py-28 md:py-36 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img
            initial={{ scale: 1.08 }}
            animate={{ scale: 1.03 }}
            transition={{ duration: 1.6, ease: 'easeOut' }}
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000"
            alt="Corporate skyline"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/92 via-blue-950/75 to-slate-900/85" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.2s' }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-6 px-5 py-2 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-black tracking-[0.2em] uppercase"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            E-Lawyers
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="text-5xl md:text-8xl font-black text-white mb-6 tracking-tighter leading-[0.92] drop-shadow-lg"
          >
            Our{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-indigo-300">
              Clients
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="text-xl md:text-2xl text-slate-200 max-w-3xl mx-auto font-bold opacity-90 mb-10 tracking-tight leading-relaxed"
          >
            Verified Corporate Directory &amp; Industrial Profiles Across Bangladesh
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="flex items-center justify-center gap-3 flex-wrap"
          >
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 border border-white/20 text-white font-bold text-xs backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
              {filteredCompanies.length} Registered Entities
            </span>
            {totalPages > 1 && (
              <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 border border-white/20 text-white font-bold text-xs backdrop-blur-sm">
                Page {safePage} of {totalPages}
              </span>
            )}
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-24">

        {/* Toolbar & Filter Bar */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-3 sm:p-4 shadow-md max-w-4xl mx-auto mb-10">
          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
            
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                placeholder="Search company name, business keyword, location..."
                className="w-full pl-11 pr-4 py-2.5 rounded-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 text-sm outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all"
              />
            </div>

            {/* Select Dropdowns */}
            <div className="flex flex-wrap items-center gap-2">
              {/* Category Filter */}
              <div className="relative flex-1 sm:flex-initial">
                <select
                  value={selectedCategory}
                  onChange={(e) => { setSelectedCategory(e.target.value); setCurrentPage(1); }}
                  className="w-full sm:w-auto appearance-none pl-3.5 pr-8 py-2.5 rounded-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold outline-none focus:border-blue-500 cursor-pointer transition-colors"
                >
                  <option value="">All Categories ({categories.length})</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-[10px]">▼</div>
              </div>

              {/* Area Filter */}
              <div className="relative flex-1 sm:flex-initial">
                <select
                  value={selectedArea}
                  onChange={(e) => { setSelectedArea(e.target.value); setCurrentPage(1); }}
                  className="w-full sm:w-auto appearance-none pl-3.5 pr-8 py-2.5 rounded-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold outline-none focus:border-blue-500 cursor-pointer transition-colors"
                >
                  <option value="">All Locations ({areas.length})</option>
                  {areas.map((ar) => (
                    <option key={ar} value={ar}>{ar}</option>
                  ))}
                </select>
                <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-[10px]">▼</div>
              </div>

              {/* Per-page selector */}
              <div className="relative flex-1 sm:flex-initial">
                <select
                  value={pageSize}
                  onChange={(e) => { setPageSize(Number(e.target.value)); setCurrentPage(1); }}
                  className="w-full sm:w-auto appearance-none pl-3.5 pr-8 py-2.5 rounded-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold outline-none focus:border-blue-500 cursor-pointer transition-colors"
                >
                  {PAGE_SIZE_OPTIONS.map((n) => (
                    <option key={n} value={n}>{n} per page</option>
                  ))}
                </select>
                <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-[10px]">▼</div>
              </div>

              {/* Reset Button */}
              {isFiltered && (
                <button
                  onClick={resetFilters}
                  className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold transition-all shrink-0 cursor-pointer"
                  title="Clear all filters"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>

          </div>
        </div>

        {/* 3-Column Directory Grid */}
        {paginatedCompanies.length > 0 ? (
          <>
            <motion.div
              key={`page-${safePage}-${pageSize}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {paginatedCompanies.map((c, index) => {
                const theme = CATEGORY_THEMES[c.category] || CATEGORY_THEMES["Commerce"];
                const coverUrl = c.pic || AREA_COVERS[c.area] || theme.cover;

                return (
                  <div
                    key={`${c.name}-${index}`}
                    className="group relative bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl dark:hover:shadow-2xl hover:border-slate-300 dark:hover:border-slate-700 hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
                  >
                    {/* Card Banner Image */}
                    <div
                      className="h-24 w-full relative bg-cover bg-center bg-no-repeat overflow-hidden"
                      style={{ backgroundImage: `url('${coverUrl}')` }}
                    >
                      {/* Dark gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/30 via-slate-950/60 to-slate-950/80" />

                      {/* Category Badge */}
                      <div className="absolute top-2.5 right-3 z-10">
                        <span className="backdrop-blur-md bg-slate-950/70 border border-white/20 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-sm">
                          {c.category}
                        </span>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="px-5 pb-5 pt-0 flex flex-col flex-1">

                      {/* Overlapping Logo Avatar & Area Pill */}
                      <div className="flex items-end justify-between -mt-9 mb-3 relative z-10">
                        <div className={`w-16 h-16 rounded-2xl overflow-hidden p-0.5 shadow-lg border-2 border-white dark:border-slate-800 bg-gradient-to-br ${theme.gradient} flex items-center justify-center shrink-0`}>
                          {c.logo ? (
                            <img
                              src={c.logo}
                              alt={c.name}
                              loading="lazy"
                              onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }}
                              className="w-full h-full object-contain rounded-xl bg-white p-1"
                            />
                          ) : (
                            <svg className="w-8 h-8 fill-white opacity-95" viewBox="0 0 24 24">
                              <path d={theme.svgIcon} />
                            </svg>
                          )}
                        </div>

                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700/60 shadow-sm">
                          <MapPin className="w-3 h-3 text-red-500 shrink-0" />
                          <span>{c.area}</span>
                        </span>
                      </div>

                      {/* Company Name */}
                      <h3
                        onClick={() => setSelectedCompany(c)}
                        className="text-[15px] font-bold text-slate-900 dark:text-white leading-snug mb-2 min-h-[42px] cursor-pointer group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors"
                        title={c.name}
                      >
                        {c.name}
                      </h3>

                      {/* Business Info — clamped to 3 lines */}
                      <p
                        className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4 flex-1 line-clamp-3"
                        title={c.info}
                      >
                        {c.info}
                      </p>

                      {/* Bottom Action Strip — no Google Maps */}
                      <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-end gap-2 mt-auto">
                        <button
                          onClick={() => setSelectedCompany(c)}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/40 dark:hover:bg-blue-900/40 border border-blue-100 dark:border-blue-900/50 py-1.5 px-3 rounded-xl transition-all cursor-pointer"
                        >
                          <span>View Profile</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                    </div>
                  </div>
                );
              })}
            </motion.div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4">
                {/* Result range label */}
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  Showing{' '}
                  <span className="font-bold text-slate-700 dark:text-slate-200">
                    {(safePage - 1) * pageSize + 1}–{Math.min(safePage * pageSize, filteredCompanies.length)}
                  </span>{' '}
                  of{' '}
                  <span className="font-bold text-slate-700 dark:text-slate-200">
                    {filteredCompanies.length}
                  </span>{' '}
                  entities
                </p>

                {/* Page buttons */}
                <div className="flex items-center gap-1.5">
                  {/* Prev */}
                  <button
                    onClick={() => goToPage(safePage - 1)}
                    disabled={safePage === 1}
                    className="w-9 h-9 flex items-center justify-center rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
                    aria-label="Previous page"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  {pageNumbers.map((p, i) =>
                    p === '\u2026' ? (
                      <span
                        key={`ellipsis-${i}`}
                        className="w-9 h-9 flex items-center justify-center text-slate-400 dark:text-slate-600 text-sm font-bold select-none"
                      >
                        …
                      </span>
                    ) : (
                      <button
                        key={p}
                        onClick={() => goToPage(p as number)}
                        className={`w-9 h-9 flex items-center justify-center rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          p === safePage
                            ? 'bg-blue-600 text-white shadow-md shadow-blue-500/30 border border-blue-600'
                            : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                        aria-label={`Page ${p}`}
                        aria-current={p === safePage ? 'page' : undefined}
                      >
                        {p}
                      </button>
                    )
                  )}

                  {/* Next */}
                  <button
                    onClick={() => goToPage(safePage + 1)}
                    disabled={safePage === totalPages}
                    className="w-9 h-9 flex items-center justify-center rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
                    aria-label="Next page"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          /* Empty Search Results State */
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-12 text-center max-w-xl mx-auto shadow-sm">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">No matching companies found</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 max-w-md mx-auto">
              We couldn't find any company matching "{searchQuery}". Try searching by another keyword, location, or resetting your filters.
            </p>
            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md active:scale-95 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset All Filters</span>
            </button>
          </div>
        )}

        {/* Bottom CTA Banner */}
        <div className="mt-16 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 rounded-3xl p-8 sm:p-12 text-white border border-slate-800 shadow-2xl relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="max-w-2xl text-center md:text-left">
              <span className="text-xs font-black tracking-widest text-blue-400 uppercase mb-2 block">
                Corporate Structuring &amp; Advisory
              </span>
              <h2 className="text-2xl sm:text-3xl font-black mb-3">
                Ready to register, incorporate, or scale your company in Bangladesh?
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed font-medium">
                From RJSC incorporation and trade licensing to tax auditing, VAT compliance, and joint ventures—our legal experts handle end-to-end corporate solutions.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
              <button
                onClick={() => navigate('/contact?subject=Company%20Registration%20Inquiry')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-black text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg active:scale-95 cursor-pointer"
              >
                <span>Book Legal Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate('/services/corporate')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-800/80 hover:bg-slate-700 text-slate-200 font-black text-xs uppercase tracking-wider rounded-xl border border-slate-700 transition-all cursor-pointer"
              >
                <span>Corporate Services</span>
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedCompany && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCompany(null)}
              className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
            />

            {/* Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden z-10 max-h-[90vh] flex flex-col"
            >
              {/* Modal Header */}
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                    <Building className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 dark:text-blue-400 block mb-0.5">
                      {selectedCompany.category}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">
                      {selectedCompany.name}
                    </h3>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedCompany(null)}
                  className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6 overflow-y-auto space-y-5 text-sm">
                {/* Registered Address */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1">
                    Registered Office Address
                  </span>
                  <p className="text-slate-800 dark:text-slate-200 font-semibold flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <span>{selectedCompany.address}</span>
                  </p>
                </div>

                {/* Business Information */}
                <div>
                  <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-2">
                    Business Profile &amp; Operational Overview
                  </span>
                  <div className="bg-blue-50/50 dark:bg-blue-950/20 p-4.5 rounded-2xl border border-blue-100 dark:border-blue-900/30">
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                      {selectedCompany.info}
                    </p>
                  </div>
                </div>

                {/* Compliance / Status Note */}
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200/60 dark:border-emerald-800/40 text-emerald-800 dark:text-emerald-300 text-xs font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>Verified entity registered with RJSC &amp; relevant statutory regulatory bodies in Bangladesh.</span>
                </div>
              </div>

              {/* Modal Footer — Consult only, no Google Maps */}
              <div className="p-5 border-t border-slate-100 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/80 flex items-center justify-end">
                <button
                  onClick={() => {
                    const company = selectedCompany;
                    setSelectedCompany(null);
                    navigate(`/contact?subject=${encodeURIComponent(`Consultation regarding ${company.category}: ${company.name}`)}`);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md active:scale-95 cursor-pointer"
                >
                  <span>Consult Regarding This Industry</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Clients;
