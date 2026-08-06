import React from 'react';
import { Scale, Calculator, Briefcase, ShieldCheck, ChevronRight, Zap, ArrowRight, Mail, CheckCircle2, PhoneCall, Filter, X, FileText, ChevronLeft, Bookmark, Clock, Sparkles, Search } from 'lucide-react';
import { motion } from 'motion/react';
import { FilterPanel } from '../components/FilterPanel';
import { BlogCard, BlogCardSkeleton } from '../components/BlogCard';
import { categories } from '../data';

interface HomePageProps {
  blogData: any[];
  currentPosts: any[];
  isLoadingPosts: boolean;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filteredPosts: any[];
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  totalPages: number;
  paginate: (page: number) => void;
  startDate: string;
  setStartDate: (d: string) => void;
  endDate: string;
  setEndDate: (d: string) => void;
  selectedTags: string[];
  toggleTag: (tag: string) => void;
  isSemanticOnly: boolean;
  setIsSemanticOnly: (v: boolean) => void;
  allTags: string[];
  clearAllFilters: () => void;
  selectedLanguage: string;
  handleReadMore: (post: any) => void;
  aiImages: Record<number, string[]>;
  generatingIds: Set<string>;
  readingList: number[];
  toggleReadingList: (id: number) => void;
  isNewsletterSubscribed: boolean;
  setIsNewsletterSubscribed: (v: boolean) => void;
  isMobileFiltersOpen: boolean;
  setIsMobileFiltersOpen: (v: boolean) => void;
  isReadabilityMode: boolean;
}

export const HomePage: React.FC<HomePageProps> = ({
  blogData,
  currentPosts,
  isLoadingPosts,
  searchQuery,
  setSearchQuery,
  filteredPosts,
  selectedCategory,
  setSelectedCategory,
  currentPage,
  setCurrentPage,
  totalPages,
  paginate,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  selectedTags,
  toggleTag,
  isSemanticOnly,
  setIsSemanticOnly,
  allTags,
  clearAllFilters,
  selectedLanguage,
  handleReadMore,
  aiImages,
  generatingIds,
  readingList,
  toggleReadingList,
  isNewsletterSubscribed,
  setIsNewsletterSubscribed,
  isMobileFiltersOpen,
  setIsMobileFiltersOpen,
  isReadabilityMode
}) => {
  const regularPosts = React.useMemo(() => blogData.filter(p => !p.isPinned), [blogData]);
  const sortedPosts = React.useMemo(() => {
    return [...regularPosts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [regularPosts]);

  const featured = sortedPosts[0];
  const sidePosts = sortedPosts.slice(1, 3);

  return (
    <div className="animate-in fade-in duration-300">
      {/* ===== HOME HERO SECTION (FULL WIDTH & SCREEN TOP) ===== */}
      <div className={!isReadabilityMode ? "-mt-24 sm:-mt-28" : ""}>
        <section className={`relative min-h-[85vh] flex items-center justify-center pb-16 overflow-hidden rounded-none border-x-0 border-t-0 shadow-2xl border-b border-slate-200 dark:border-slate-800 ${!isReadabilityMode ? "pt-28 sm:pt-36" : "pt-10"}`}>
          {/* Layered background */}
          <div className="absolute inset-0 z-0">
            <motion.img
              initial={{ scale: 1.1 }}
              animate={{ scale: 1.05 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=2000"
              alt="E-Lawyers Legal scales and courthouse"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-slate-950/92 via-blue-950/78 to-slate-950/88" />
            <div className="absolute top-[-10%] left-[-5%] w-[700px] h-[700px] bg-blue-700/20 rounded-full blur-[130px] animate-[pulse_6s_ease-in-out_infinite]" />
            <div className="absolute bottom-[-15%] right-[-5%] w-[600px] h-[600px] bg-indigo-600/15 rounded-full blur-[120px] animate-[pulse_8s_ease-in-out_infinite]" style={{ animationDelay: '2s' }} />
            <div className="absolute top-[30%] right-[15%] w-[400px] h-[400px] bg-cyan-600/10 rounded-full blur-[100px] animate-[pulse_10s_ease-in-out_infinite]" style={{ animationDelay: '4s' }} />
            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(99,102,241,1) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
            <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-slate-50 dark:from-slate-950 to-transparent z-[5]" />
          </div>

          {/* Main Content */}
          <div className="relative z-10 max-w-full w-full px-[5%] pt-6 pb-6">
            {featured ? (
              <div className="flex flex-col lg:flex-row gap-10 items-stretch">
                
                {/* LEFT: Featured Post Card (60% width) */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  onClick={() => handleReadMore(featured)}
                  className="flex-grow lg:w-3/5 group cursor-pointer relative overflow-hidden rounded-[2.5rem] border border-white/15 bg-white/5 backdrop-blur-xl hover:bg-white/10 hover:border-white/20 transition-all duration-500 shadow-2xl flex flex-col justify-between p-6 sm:p-10 min-h-[480px]"
                >
                  <div className="absolute inset-0 z-0 opacity-20 group-hover:opacity-30 transition-opacity duration-500">
                    <img 
                      src={aiImages[featured.id]?.[0] || featured.images?.[0] || featured.customImages?.[0] || 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800'} 
                      alt={featured.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />
                  </div>

                  <div className="relative z-10">
                    <div className="flex flex-wrap items-center gap-2.5 mb-6">
                      <span className="px-3.5 py-1 text-[9px] font-black uppercase tracking-widest bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full shadow-lg shadow-blue-500/20 border border-blue-400/20">
                        ⭐ {selectedLanguage === 'bn' ? 'ফিচার্ড কলাম' : 'Featured Spotlight'}
                      </span>
                      <span className="px-3 py-1 bg-white/10 backdrop-blur-md text-white/90 text-[9px] font-black uppercase tracking-widest rounded-full border border-white/20">
                        {featured.category}
                      </span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight mb-4 group-hover:text-blue-300 transition-colors duration-300">
                      {selectedLanguage === 'bn' ? (featured.bengali?.title || featured.title) : featured.title}
                    </h1>

                    <p className="text-sm sm:text-base text-slate-200/80 mb-8 line-clamp-3 leading-relaxed max-w-3xl">
                      {selectedLanguage === 'bn' ? (featured.bengali?.intro || featured.intro) : featured.intro}
                    </p>
                  </div>

                  <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-white/10">
                    <div className="flex items-center gap-3">
                      <img
                        src={`https://picsum.photos/seed/${featured.id}/100/100`}
                        alt={featured.author}
                        className="w-10 h-10 rounded-full object-cover border-2 border-white/20"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <div className="text-white text-sm font-bold">{featured.author}</div>
                        <div className="text-white/50 text-xs flex items-center gap-1.5 mt-0.5">
                          <Clock className="h-3.5 w-3.5" />
                          <span>{featured.date}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="inline-flex items-center gap-2 px-6 py-3 bg-white text-slate-900 text-xs font-black rounded-xl hover:bg-blue-50 transition-all group-hover:gap-3 shadow-lg self-start sm:self-auto cursor-pointer">
                      <span>{selectedLanguage === 'bn' ? 'সম্পূর্ণ পড়ুন' : 'Read Article'}</span>
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </motion.div>

                {/* RIGHT: Side Trending Cards (40% width) */}
                <div className="lg:w-2/5 flex flex-col justify-between gap-6">
                  <div>
                    <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-blue-400 animate-pulse" />
                      {selectedLanguage === 'bn' ? 'সাম্প্রতিক কলাম' : 'Recent Insights'}
                    </h3>
                    
                    <div className="flex flex-col gap-4">
                      {sidePosts.map((post, idx) => (
                        <motion.div
                          key={post.id}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5, delay: 0.15 * (idx + 1) }}
                          onClick={() => handleReadMore(post)}
                          className="group cursor-pointer flex gap-4 p-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/10 hover:border-white/20 transition-all duration-300 shadow-xl overflow-hidden"
                        >
                          <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0">
                            <img
                              src={aiImages[post.id]?.[0] || post.images?.[0] || post.customImages?.[0] || 'https://images.unsplash.com/photo-1450101499162-43fcb1a11471?auto=format&fit=crop&q=80&w=300'}
                              alt={post.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          
                          <div className="flex flex-col justify-between flex-1 min-w-0">
                            <div>
                              <span className="text-[9px] font-black text-blue-400 uppercase tracking-widest">
                                {post.category}
                              </span>
                              <h4 className="text-sm font-bold text-white line-clamp-2 group-hover:text-blue-300 transition-colors mt-1 leading-snug">
                                {selectedLanguage === 'bn' ? (post.bengali?.title || post.title) : post.title}
                              </h4>
                            </div>
                            
                            <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold mt-2">
                              <span className="flex items-center gap-1">
                                <Clock className="h-3.5 w-3.5" /> {post.date}
                              </span>
                              <span className="text-blue-400 group-hover:text-white font-black flex items-center gap-0.5">
                                {selectedLanguage === 'bn' ? 'পড়ুন' : 'Read'} <ChevronRight className="h-3 w-3" />
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Quick Search inside Hero */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="p-5 rounded-2xl border border-blue-500/20 bg-blue-950/20 backdrop-blur-md"
                  >
                    <h4 className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-2">
                      🔎 {selectedLanguage === 'bn' ? 'আইনি ও কমপ্লায়েন্স খুঁজুন' : 'Search Guides & Insights'}
                    </h4>
                    <div className="relative">
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={selectedLanguage === 'bn' ? 'আইডিয়া, নিয়ম, আইন...' : 'Search articles...'}
                        className="w-full pl-10 pr-4 py-3 bg-white/10 dark:bg-slate-900/40 border border-white/20 dark:border-slate-800 rounded-xl text-white placeholder-slate-400 text-sm focus:outline-none focus:border-blue-500 transition-all"
                      />
                      <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                    </div>
                  </motion.div>
                </div>

              </div>
            ) : (
              <div className="text-center py-20 text-white">
                <h1 className="text-4xl font-black mb-4">E-Lawyers Blog</h1>
                <p className="text-slate-300">Expert legal and compliance insights for Bangladesh.</p>
              </div>
            )}
          </div>
        </section>
      </div>

      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 md:pb-8">
        {!searchQuery.trim() ? (
          <>
            {/* ── SPECIAL ANNOUNCEMENT / ERP HERO PROMO ── */}
            {(() => {
              const pinnedPost = blogData.find(p => p.isPinned);
              if (!pinnedPost) return null;
              
              return (
                <motion.div 
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="mb-12 relative overflow-hidden rounded-[2.5rem] border border-blue-500/20 bg-gradient-to-r from-blue-50/50 via-indigo-50/30 to-transparent dark:from-slate-900/50 dark:via-slate-950/40 dark:to-transparent p-6 sm:p-10 shadow-2xl backdrop-blur-xl group hover:border-blue-500/40 transition-all duration-500"
                >
                  {/* Animated background glow */}
                  <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-to-br from-blue-600/10 via-indigo-600/5 to-transparent rounded-full blur-3xl pointer-events-none group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

                  <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
                    <div className="flex-1 space-y-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-3.5 py-1 text-[10px] font-black uppercase tracking-widest bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full shadow-lg shadow-blue-500/20 border border-blue-400/20 animate-pulse">
                          🚀 {selectedLanguage === 'bn' ? 'বিশেষ অফার' : 'Special Offer'}
                        </span>
                        <span className="px-3 py-1 bg-slate-200/50 dark:bg-white/10 backdrop-blur-md text-slate-700 dark:text-slate-300 text-[10px] font-black uppercase tracking-widest rounded-full border border-slate-200/20 dark:border-white/10">
                          {selectedLanguage === 'bn' ? 'স্মার্ট বিজনেস অটোমেশন' : 'Smart Business Automation'}
                        </span>
                      </div>

                      <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
                        {selectedLanguage === 'bn' 
                          ? 'অ্যাকাউন্টিকা ক্লাউড ইআরপি | স্মার্ট ব্যবসার সম্পূর্ণ অটোমেশন'
                          : 'ACCOUNTICA Cloud ERP | Complete Business Automation Solution'}
                      </h2>

                      <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                        {selectedLanguage === 'bn'
                          ? 'আপনার ব্যবসার ইনভেন্টরি, ডাবল-এন্ট্রি অ্যাকাউন্টিং, HRMS, পে-রোল এবং অফিস ইমেল একসাথে পরিচালনা করুন এক প্ল্যাটফর্মে। কোনো ইন্সটলেশনের ঝামেলা ছাড়াই সরাসরি ডেমো ট্রাই করুন।'
                          : 'Manage your business inventory, accounting, HRMS, payroll, and office email in one central dashboard. Try the live demo instantly without installation.'}
                      </p>

                      <div className="flex flex-wrap items-center gap-4 pt-2">
                        <button
                          onClick={() => handleReadMore(pinnedPost)}
                          className="px-6 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-sm font-black rounded-2xl shadow-xl shadow-blue-500/20 hover:shadow-blue-500/30 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
                        >
                          {selectedLanguage === 'bn' ? 'বিস্তারিত পড়ুন' : 'Explore Details'}
                        </button>
                        
                        <a
                          href="https://erp.elawyersbd.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-6 py-3.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-sm font-black rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center gap-1.5"
                        >
                          {selectedLanguage === 'bn' ? 'ফ্রি ডেমো দেখুন' : 'Try Live Demo'} 🚀
                        </a>
                      </div>
                    </div>

                    <div className="w-full lg:w-[480px] shrink-0 relative rounded-2xl overflow-hidden border border-slate-200/50 dark:border-slate-800/80 shadow-2xl">
                      <img 
                        src={selectedLanguage === 'bn' ? '/images/posts/accountica-bn.png' : '/images/posts/accountica-en.png'} 
                        alt="ACCOUNTICA Cloud ERP Dashboard" 
                        className="w-full h-auto object-cover aspect-[16/10] group-hover:scale-[1.02] transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent flex items-end p-4">
                        <span className="text-[10px] text-white/80 font-black tracking-widest uppercase">erp.elawyersbd.com</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })()}

            {/* ── NEWSLETTER CTA BANNER ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="newsletter-banner rounded-3xl p-8 sm:p-10 mb-12 text-white relative z-10"
            >
              <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="text-center sm:text-left">
                  <div className="inline-flex items-center gap-2 mb-3 px-3 py-1.5 bg-white/10 rounded-full border border-white/20 text-xs font-black uppercase tracking-widest">
                    <Mail className="h-3.5 w-3.5" /> Legal Updates
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black mb-2 leading-tight">Stay ahead of legal changes</h3>
                  <p className="text-white/70 text-sm max-w-md leading-relaxed">
                    Get expert insights, compliance alerts, and exclusive legal guides delivered straight to your inbox — free.
                  </p>
                </div>
                <div className="flex flex-col gap-3 w-full sm:w-auto min-w-[300px]">
                  {isNewsletterSubscribed ? (
                    <div className="flex items-center gap-3 px-6 py-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 text-white font-bold">
                      <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                      <span>You're subscribed! Thank you.</span>
                    </div>
                  ) : (
                    <>
                      <div className="flex gap-2">
                        <input
                          type="email"
                          placeholder="Enter your email address"
                          className="flex-1 px-4 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white placeholder-white/40 text-sm focus:outline-none focus:border-white/50 focus:bg-white/15 transition-all"
                        />
                        <button
                          onClick={() => setIsNewsletterSubscribed(true)}
                          className="px-5 py-3 bg-white text-blue-700 font-black text-sm rounded-xl hover:bg-blue-50 transition-all active:scale-95 shadow-lg whitespace-nowrap"
                        >
                          Subscribe
                        </button>
                      </div>
                      <p className="text-white/40 text-[10px] text-center sm:text-left">
                        No spam. Unsubscribe anytime. 1,200+ readers already subscribed.
                      </p>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        ) : null}

        {/* Main Blog Explorer with Sidebar */}
        <div className="flex flex-col lg:flex-row gap-10 mt-12 mb-12 category-section">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block w-72 flex-shrink-0 sticky top-28 self-start">
            <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
              <FilterPanel 
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                startDate={startDate}
                setStartDate={setStartDate}
                endDate={endDate}
                setEndDate={setEndDate}
                selectedTags={selectedTags}
                toggleTag={toggleTag}
                isSemanticOnly={isSemanticOnly}
                setIsSemanticOnly={setIsSemanticOnly}
                allTags={allTags}
                categories={categories}
                clearAll={clearAllFilters}
              />
            </div>
            
            {/* Premium Consultation CTA */}
            <div className="mt-6 relative overflow-hidden rounded-[2rem] shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700" />
              <div className="absolute top-[-20%] left-[-10%] w-40 h-40 bg-white/5 rounded-full blur-2xl" />
              <div className="absolute bottom-[-10%] right-[-10%] w-32 h-32 bg-white/5 rounded-full blur-xl" />
              <div className="relative z-10 p-6 text-white">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-xl bg-white/15 flex items-center justify-center">
                    <PhoneCall className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-black uppercase tracking-widest opacity-90">Free Consultation</span>
                </div>
                <h4 className="text-base font-black mb-2 leading-snug">Need Expert Legal Guidance?</h4>
                <p className="text-[11px] opacity-75 mb-5 leading-relaxed">Talk to our senior legal consultants — first consultation is free. Available Mon–Sat, 9am–6pm.</p>
                <div className="grid grid-cols-2 gap-2 mb-5">
                  {[
                    { val: '500+', lbl: 'Cases Won' },
                    { val: '15+', lbl: 'Years Exp.' },
                    { val: '98%', lbl: 'Satisfaction' },
                    { val: '50+', lbl: 'Lawyers' },
                  ].map(s => (
                    <div key={s.lbl} className="bg-white/10 rounded-xl px-3 py-2 text-center">
                      <div className="text-sm font-black">{s.val}</div>
                      <div className="text-[9px] opacity-60 font-bold uppercase tracking-wider">{s.lbl}</div>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => { window.location.href = "https://elawyersbd.com/contact"; }}
                  className="w-full py-3 bg-white text-blue-700 hover:bg-blue-50 rounded-xl text-xs font-black uppercase tracking-widest transition-all active:scale-95 shadow-lg flex items-center justify-center gap-2"
                >
                  <PhoneCall className="h-3.5 w-3.5" /> Book Free Consultation
                </button>
                <div className="flex items-center justify-center gap-1.5 mt-3">
                  <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                  <span className="text-[10px] opacity-60">No credit card required</span>
                </div>
              </div>
            </div>
          </aside>

          <div className="flex-1 min-w-0">
            {/* Mobile Filter & Search Summary Bar */}
            <div className="lg:hidden mb-8 flex items-center justify-between px-2">
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setIsMobileFiltersOpen(true)}
                  className="flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 shadow-sm"
                >
                  <Filter className="h-4 w-4 text-blue-600 font-bold" /> Filters
                </button>
                {(selectedCategory !== "All" || selectedTags.length > 0 || startDate || endDate) && (
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse border-2 border-white dark:border-slate-900 shadow-md shadow-blue-500/30"></span>
                )}
              </div>
              {searchQuery.trim() && (
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-100 dark:bg-slate-800 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700">
                  {filteredPosts.length} Matches
                </span>
              )}
            </div>

            {/* Hybrid Result Header */}
            {searchQuery.trim() && (
              <div className="mb-10 p-8 bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden relative group/search-header search-results-section">
                <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none transform group-hover/search-header:rotate-12 transition-transform duration-700">
                  <Search className="h-24 w-24" />
                </div>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                   <div>
                     <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-3 m-0">
                       <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
                         <Search className="h-5 w-5 text-blue-600" />
                       </div>
                       Searching for <span className="text-blue-600 italic">"{searchQuery}"</span>
                     </h2>
                     <p className="text-slate-500 text-sm mt-2 font-medium">Showing highly relevant matches discovered by AI and keyword search.</p>
                   </div>
                   <div className="hidden md:flex items-center gap-3 px-5 py-3 bg-blue-50 dark:bg-blue-900/20 rounded-2xl border border-blue-100 dark:border-blue-900/30 text-xs font-black text-blue-600 uppercase tracking-widest self-start">
                     {filteredPosts.length} matches found
                   </div>
                </div>
                
                {/* Active Filter Chips */}
                {(selectedCategory !== "All" || selectedTags.length > 0 || startDate || endDate) && (
                  <div className="mt-8 flex flex-wrap gap-2 items-center pt-6 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2">Deep Refinement:</span>
                    {selectedCategory !== "All" && (
                      <div className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white rounded-lg text-[10px] font-bold shadow-md shadow-blue-500/10">
                        {selectedCategory}
                        <X className="h-3 w-3 cursor-pointer" onClick={() => setSelectedCategory("All")} />
                      </div>
                    )}
                    {selectedTags.map(tag => (
                      <div key={tag} className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg text-[10px] font-bold border border-slate-200 dark:border-slate-700">
                        {tag}
                        <X className="h-3 w-3 cursor-pointer" onClick={() => toggleTag(tag)} />
                      </div>
                    ))}
                    {(startDate || endDate) && (
                      <div className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-lg text-[10px] font-bold border border-indigo-100 dark:border-indigo-900/30">
                        {startDate || 'Start'} to {endDate || 'End'}
                        <X className="h-3 w-3 cursor-pointer" onClick={() => { setStartDate(""); setEndDate(""); }} />
                      </div>
                    )}
                    <button onClick={clearAllFilters} className="px-3 py-1.5 text-[10px] font-bold text-slate-400 hover:text-red-500 underline ml-2">Clear All</button>
                  </div>
                )}
              </div>
            )}

            {/* Categories Horizontal - Mobile */}
            {!searchQuery.trim() && (
              <div className="mb-12 lg:hidden">
                 <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-6">Explore Law Topics</h2>
                 <div className="flex overflow-x-auto gap-3 pb-6 no-scrollbar -mx-4 px-4">
                    {categories.map((cat, idx) => (
                       <button
                         key={idx}
                         onClick={() => setSelectedCategory(cat)}
                         className={`whitespace-nowrap px-5 py-2.5 rounded-2xl text-[11px] font-bold uppercase tracking-widest transition-all ${selectedCategory === cat ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/20 ring-4 ring-blue-500/10' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800'}`}
                       >
                         {cat}
                       </button>
                    ))}
                 </div>
              </div>
            )}

            {isLoadingPosts ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map(i => <BlogCardSkeleton key={i} />)}
              </div>
            ) : currentPosts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                {currentPosts.map((post, idx) => (
                  <BlogCard 
                    key={post.id}
                    post={post}
                    idx={idx}
                    aiImages={aiImages}
                    generatingIds={generatingIds}
                    readingList={readingList}
                    toggleReadingList={toggleReadingList}
                    onClick={() => handleReadMore(post)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-24 bg-white dark:bg-slate-900 rounded-[3rem] border border-slate-200 dark:border-slate-800 shadow-sm px-6">
                <div className="w-20 h-20 bg-slate-50 dark:bg-slate-800 rounded-3xl flex items-center justify-center mx-auto mb-6">
                  <FileText className="h-10 w-10 text-slate-300 dark:text-slate-600" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-3">No matching guides found</h3>
                <p className="text-slate-500 dark:text-slate-400 max-w-sm mx-auto mb-10 font-medium">Try broadening your search criteria or clear some filters to discover more legal resources.</p>
                <button 
                  onClick={clearAllFilters}
                  className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20 active:scale-95"
                >
                  Reset All Filters
                </button>
              </div>
            )}

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-12 pb-20">
                <button 
                  onClick={() => paginate(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 disabled:opacity-30 hover:bg-white dark:hover:bg-slate-800 hover:shadow-md transition-all sm:p-4"
                >
                  <ChevronLeft className="h-5 w-5 dark:text-white" />
                </button>
                
                <div className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                  {[...Array(totalPages)].map((_, i) => (
                    <button
                      key={i}
                      onClick={() => paginate(i + 1)}
                      className={`w-10 h-10 rounded-xl font-black text-xs transition-all ${currentPage === i + 1 ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20'}`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>

                <button 
                  onClick={() => paginate(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 disabled:opacity-30 hover:bg-white dark:hover:bg-slate-800 hover:shadow-md transition-all sm:p-4"
                >
                  <ChevronRight className="h-5 w-5 dark:text-white" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Internal calendar icon if Lucide has renamed Calendar
const CalendarIcon = (props: any) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M3 10h18" />
    </svg>
  );
};

// Internal icon for book-open if needed
const BookOpenIcon = (props: any) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
};

// Internal icon for users
const UsersIcon = (props: any) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
};
