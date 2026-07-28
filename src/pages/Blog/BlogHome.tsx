import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { 
  Search, 
  Clock, 
  ChevronRight, 
  ChevronLeft, 
  Filter, 
  X,
  Zap,
  BookOpen,
  ArrowRight,
  Grid
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { blogData, categories } from '../../data';
import BlogHeader from './components/BlogHeader';
import BlogSkeleton from '../../components/BlogSkeleton';
import Breadcrumbs from './components/Breadcrumbs';
import Fuse from 'fuse.js';

const BlogHome: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const categoryParam = searchParams.get('category') || 'All';
  const queryParam = searchParams.get('q') || '';
  const pageParam = parseInt(searchParams.get('page') || '1');

  const [searchQuery, setSearchQuery] = useState(queryParam);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const postsPerPage = 6;

  const fuse = useMemo(() => {
    return new Fuse(blogData, {
      keys: ['title', 'intro', 'category', 'tags'],
      threshold: 0.4,
      distance: 100
    });
  }, []);

  const filteredPosts = useMemo(() => {
    let results = blogData;

    if (categoryParam !== 'All') {
      results = results.filter(post => post.category === categoryParam);
    }

    if (queryParam.trim()) {
      const fuseResults = fuse.search(queryParam);
      results = fuseResults.map(r => r.item);
    }

    return results.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [categoryParam, queryParam, fuse]);

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const currentPosts = filteredPosts.slice((pageParam - 1) * postsPerPage, pageParam * postsPerPage);

  const handleCategoryChange = (cat: string) => {
    setSearchParams({ category: cat, q: queryParam, page: '1' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePageChange = (page: number) => {
    setSearchParams({ category: categoryParam, q: queryParam, page: page.toString() });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams({ category: categoryParam, q: searchQuery, page: '1' });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <BlogHeader selectedCategory={categoryParam !== 'All' ? categoryParam : undefined} />

      <main className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <Breadcrumbs items={[{ label: 'Blog' }]} />
        </div>

        {/* Hero Section */}
        <section className="relative w-full overflow-hidden transition-all min-h-[400px] md:min-h-[500px] flex flex-col items-center justify-center text-center p-6 md:p-12 mb-12"
          style={{
            backgroundImage: 'linear-gradient(to bottom, rgba(15, 23, 42, 0.75), rgba(15, 23, 42, 0.95)), url("https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=2000")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(37,99,235,0.15),transparent_60%)] pointer-events-none" />
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative z-10 w-full max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-[64px] font-black text-white mb-6 tracking-tight leading-[1.1]">
              Legal & Business <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-blue-400 bg-[length:200%_auto] animate-gradient">
                Knowledge Hub
              </span>
            </h1>

            <p className="text-lg md:text-xl text-slate-300 w-full max-w-2xl mx-auto mb-10 font-medium leading-relaxed opacity-90">
              Expert insights on Bangladesh's corporate regulations, tax laws, and compliance requirements.
            </p>

            <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto group">
              <div className="absolute inset-0 bg-blue-600/20 blur-2xl group-hover:bg-blue-600/30 transition-all duration-500" />
              <div className="relative flex items-center p-2 bg-white/10 backdrop-blur-2xl border border-white/20 rounded-2xl shadow-2xl overflow-hidden">
                <Search className="absolute left-6 h-5 w-5 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search laws, regulations, or guides..."
                  className="w-full pl-14 pr-4 py-4 bg-transparent border-none text-white placeholder:text-slate-400 focus:ring-0 outline-none text-lg"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button 
                  type="submit"
                  className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-600/20"
                >
                  Search
                </button>
              </div>
            </form>
          </motion.div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Bar */}
          <div className="mb-12 overflow-x-auto no-scrollbar -mx-4 px-4">
            <div className="flex items-center gap-2 pb-4">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`flex-shrink-0 px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${categoryParam === cat ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/20 ring-4 ring-blue-500/10' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-blue-400'}`}
                >
                  {cat === 'All' ? <div className="flex items-center gap-2"><Grid className="h-4 w-4" /> All Topics</div> : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Results Info */}
          {(queryParam || categoryParam !== 'All') && (
            <div className="mb-8 flex items-center justify-between">
              <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
                  <Zap className="h-5 w-5 text-blue-600" />
                </div>
                {queryParam ? `Results for "${queryParam}"` : `Category: ${categoryParam}`}
                <span className="text-slate-400 font-bold ml-2">({filteredPosts.length})</span>
              </h2>
              <button 
                onClick={() => navigate('/blog')}
                className="text-sm font-bold text-blue-600 hover:underline flex items-center gap-2"
              >
                Clear Filters <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Post Grid */}
          {currentPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {currentPosts.map((post, idx) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  onClick={() => navigate(`/blog/post/${encodeURIComponent(post.title)}`)}
                  className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 overflow-hidden hover:shadow-[0_20px_50px_rgba(37,99,235,0.1)] transition-all duration-500 flex flex-col group cursor-pointer border-b-4 border-b-transparent hover:border-b-blue-600"
                >
                  <div className="h-64 w-full overflow-hidden relative">
                    <img 
                      src={post.images?.[0] || `https://placehold.co/800x600?text=${encodeURIComponent(post.title)}`} 
                      alt={post.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    />
                    <div className="absolute top-6 left-6">
                      <span className="px-4 py-2 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-xl text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] shadow-sm">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-8 flex-grow flex flex-col">
                    <div className="flex items-center gap-4 mb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      <span className="flex items-center gap-1.5"><Clock className="h-3 w-3" /> {post.readTime}</span>
                      <span className="w-1 h-1 rounded-full bg-slate-300" />
                      <span>{post.date}</span>
                    </div>
                    
                    <h3 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white mb-4 line-clamp-2 leading-tight group-hover:text-blue-600 transition-colors">
                      {post.title}
                    </h3>
                    
                    <p className="text-slate-500 dark:text-slate-400 text-sm mb-8 line-clamp-3 leading-relaxed font-medium">
                      {post.intro}
                    </p>
                    
                    <div className="mt-auto pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-800 overflow-hidden shadow-sm">
                          <img src={`https://picsum.photos/seed/${post.author}/100/100`} alt={post.author} />
                        </div>
                        <span className="text-[11px] font-black text-slate-900 dark:text-slate-200 uppercase tracking-wide">{post.author}</span>
                      </div>
                      <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                        <ArrowRight className="h-5 w-5" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="h-10 w-10 text-slate-300" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2">No matching guides found</h3>
              <p className="text-slate-500">Try adjusting your filters or search keywords.</p>
              <button 
                onClick={() => navigate('/blog')}
                className="mt-8 px-8 py-3 bg-blue-600 text-white font-bold rounded-xl"
              >
                Reset All Filters
              </button>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-3 mt-20">
              <button 
                onClick={() => handlePageChange(pageParam - 1)}
                disabled={pageParam === 1}
                className="w-12 h-12 flex items-center justify-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 disabled:opacity-30 transition-all hover:border-blue-600 group"
              >
                <ChevronLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
              </button>
              
              <div className="flex items-center gap-2 p-2 bg-white dark:bg-slate-900 rounded-[1.5rem] border border-slate-200 dark:border-slate-800 shadow-sm">
                {[...Array(totalPages)].map((_, i) => (
                  <button
                    key={i}
                    onClick={() => handlePageChange(i + 1)}
                    className={`w-10 h-10 rounded-xl font-black text-xs transition-all ${pageParam === i + 1 ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20'}`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>

              <button 
                onClick={() => handlePageChange(pageParam + 1)}
                disabled={pageParam === totalPages}
                className="w-12 h-12 flex items-center justify-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 disabled:opacity-30 transition-all hover:border-blue-600 group"
              >
                <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Newsletter Section */}
      <section className="bg-slate-900 py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_80%_20%,rgba(37,99,235,0.1),transparent_50%)]" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tight">Stay ahead of the law.</h2>
            <p className="text-slate-400 text-lg mb-10">Get weekly updates on new regulations and compliance mandates in Bangladesh.</p>
            <form className="flex flex-col sm:flex-row gap-3">
              <input 
                type="email" 
                placeholder="Enter your work email"
                className="flex-grow px-6 py-4 bg-white/10 border border-white/20 rounded-2xl text-white outline-none focus:ring-2 focus:ring-blue-600 transition-all"
              />
              <button className="px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl transition-all shadow-xl shadow-blue-600/20">
                Subscribe Now
              </button>
            </form>
            <p className="text-slate-500 text-[10px] uppercase font-black tracking-widest mt-6">Used by 2000+ businesses across Bangladesh</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogHome;
