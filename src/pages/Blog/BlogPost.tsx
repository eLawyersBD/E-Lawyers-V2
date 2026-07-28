import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  Clock, 
  ChevronRight, 
  Share2, 
  Linkedin, 
  Facebook, 
  Mail, 
  MessageCircle,
  FileText,
  ListChecks,
  BookOpen,
  AlertCircle,
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
  Zap,
  Lightbulb,
  Tag,
  Home,
  User as UserIcon,
  Globe,
  Briefcase
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Helmet } from 'react-helmet-async';
import { blogData, members } from '../../data';
import BlogHeader from './components/BlogHeader';
import Breadcrumbs from './components/Breadcrumbs';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell } from 'recharts';

const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isReadabilityMode, setIsReadabilityMode] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<'en' | 'bn'>('en');

  const post = useMemo(() => {
    return blogData.find(p => p.title === decodeURIComponent(slug || ''));
  }, [slug]);

  const author = useMemo(() => {
    if (!post) return null;
    return members.find(m => m.name === post.author) || members[0];
  }, [post]);

  const relatedPosts = useMemo(() => {
    if (!post) return [];
    return blogData
      .filter(p => p.id !== post.id && (p.category === post.category || p.tags.some(t => post.tags.includes(t))))
      .slice(0, 3);
  }, [post]);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-black mb-4">Post not found</h1>
          <Link to="/blog" className="text-blue-600 font-bold hover:underline">Back to Blog</Link>
        </div>
      </div>
    );
  }

  const content = selectedLanguage === 'bn' && post.bengali ? post.bengali : post;

  return (
    <div className={`min-h-screen ${isReadabilityMode ? 'bg-white dark:bg-slate-900' : 'bg-slate-50 dark:bg-slate-950'}`}>
      <Helmet>
        <title>{post.title} | E-Lawyers Insights</title>
        <meta name="description" content={post.intro} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.intro} />
        <meta property="og:image" content={post.images[0]} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": post.title,
            "image": post.images,
            "datePublished": post.date,
            "author": {
              "@type": "Person",
              "name": post.author
            },
            "description": post.intro
          })}
        </script>
      </Helmet>

      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1.5 z-[110] pointer-events-none">
        <motion.div 
          className="h-full bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <BlogHeader />

      <main className="pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs 
            items={[
              { label: 'Blog', path: '/blog' },
              { label: post.category, path: `/blog?category=${encodeURIComponent(post.category)}` },
              { label: post.title }
            ]} 
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-12 mt-6 sm:mt-8">
            {/* Left Sidebar: Sticky Actions */}
            <aside className="hidden lg:block lg:col-span-1">
              <div className="sticky top-32 flex flex-col items-center gap-6">
                <button 
                  onClick={() => setIsReadabilityMode(!isReadabilityMode)}
                  className={`p-3 rounded-full border transition-all ${isReadabilityMode ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-600/20' : 'bg-white dark:bg-slate-800 text-slate-400 border-slate-200 dark:border-slate-700 hover:text-blue-600 hover:border-blue-600'}`}
                  title="Toggle Readability Mode"
                >
                  <BookOpen className="h-5 w-5" />
                </button>
                <div className="w-px h-12 bg-slate-200 dark:bg-slate-800" />
                <button className="p-3 rounded-full bg-white dark:bg-slate-800 text-slate-400 border border-slate-200 dark:border-slate-700 hover:text-[#25D366] hover:border-[#25D366] transition-all">
                  <MessageCircle className="h-5 w-5" />
                </button>
                <button className="p-3 rounded-full bg-white dark:bg-slate-800 text-slate-400 border border-slate-200 dark:border-slate-700 hover:text-[#0077b5] hover:border-[#0077b5] transition-all">
                  <Linkedin className="h-5 w-5" />
                </button>
                <button className="p-3 rounded-full bg-white dark:bg-slate-800 text-slate-400 border border-slate-200 dark:border-slate-700 hover:text-[#EA4335] hover:border-[#EA4335] transition-all">
                  <Mail className="h-5 w-5" />
                </button>
              </div>
            </aside>

            {/* Main Content Area */}
            <article className={`lg:col-span-8 ${isReadabilityMode ? 'bg-white dark:bg-slate-900 shadow-2xl rounded-[1.5rem] sm:rounded-[3rem] p-4 sm:p-8 md:p-16 border border-slate-100 dark:border-slate-800' : ''}`}>
              <header className="mb-8 sm:mb-12">
                <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                  <span className="px-3 sm:px-4 py-1.5 bg-blue-600 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full shadow-lg shadow-blue-600/20">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
                    <Clock className="h-4 w-4" /> {post.readTime}
                  </div>
                  {post.bengali && (
                    <button 
                      onClick={() => setSelectedLanguage(selectedLanguage === 'en' ? 'bn' : 'en')}
                      className="flex items-center gap-2 px-3 sm:px-4 py-1.5 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-[10px] font-black uppercase tracking-widest rounded-full border border-amber-200 dark:border-amber-800 hover:bg-amber-200 transition-all"
                    >
                      <Globe className="h-3 w-3" /> {selectedLanguage === 'en' ? 'বাংলা সংস্করণ' : 'Read in English'}
                    </button>
                  )}
                </div>

                <h1 className="text-2xl sm:text-4xl md:text-6xl font-black text-slate-900 dark:text-white mb-6 sm:mb-8 tracking-tight leading-[1.1] uppercase">
                  {content.title}
                </h1>

                <p className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-400 font-medium leading-relaxed italic border-l-4 border-blue-600 pl-4 sm:pl-6 mb-8 sm:mb-10">
                  {content.intro}
                </p>

                <div className="aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden rounded-[1.5rem] sm:rounded-[2.5rem] shadow-2xl relative group bg-slate-100 dark:bg-slate-800">
                  <img 
                    src={post.images[0]} 
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  {post.imageCaption && (
                    <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent">
                      <p className="text-white/80 text-[10px] font-bold uppercase tracking-widest text-center">{post.imageCaption}</p>
                    </div>
                  )}
                </div>
              </header>

              <section className="post-blog prose dark:prose-invert max-w-none">
                {/* Table of Contents */}
                <div className="bg-slate-50 dark:bg-slate-800/50 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 mb-12 shadow-sm">
                  <h3 className="text-lg font-black text-slate-900 dark:text-white mb-6 flex items-center gap-3 uppercase tracking-tighter">
                    <ListChecks className="h-5 w-5 text-blue-600" />
                    Quick Navigation
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-y-3 gap-x-12">
                    {[
                      { id: 'guidelines', label: 'Official Guidelines', icon: BookOpen },
                      { id: 'deadlines', label: 'Important Deadlines', icon: Clock },
                      { id: 'rates', label: 'Rates & Metrics', icon: Briefcase },
                      { id: 'requirements', label: 'Requirements', icon: FileText },
                      { id: 'process', label: 'Step-by-Step Process', icon: ListChecks },
                      { id: 'penalties', label: 'Legal Penalties', icon: AlertCircle }
                    ].map((item) => (
                      <a 
                        key={item.id}
                        href={`#${item.id}`} 
                        className="text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-2 transition-all hover:translate-x-1"
                      >
                        <ChevronRight className="h-3 w-3 text-blue-600" /> {item.label}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="space-y-12 text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                  {/* Guidelines */}
                  <div id="guidelines" className="scroll-mt-32">
                    <h2 className="text-2xl font-black mb-6 flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4 uppercase tracking-tighter">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
                        <BookOpen className="h-5 w-5 text-blue-600" />
                      </div>
                      Official Guidelines
                    </h2>
                    <p>{content.guidelines}</p>
                  </div>

                  {/* Deadlines Box */}
                  <div id="deadlines" className="scroll-mt-32 bg-amber-50 dark:bg-amber-900/10 border-l-4 border-amber-500 rounded-2xl p-8 shadow-sm">
                    <h3 className="text-lg font-black text-amber-900 dark:text-amber-400 mb-4 flex items-center gap-3 uppercase tracking-widest">
                      <Clock className="h-5 w-5" /> Critical Deadlines
                    </h3>
                    <p className="text-amber-800 dark:text-amber-300 m-0">{content.deadlines}</p>
                  </div>

                  {/* Rates */}
                  <div id="rates" className="scroll-mt-32">
                    <h2 className="text-2xl font-black mb-6 flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4 uppercase tracking-tighter">
                      <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center">
                        <Zap className="h-5 w-5 text-indigo-600" />
                      </div>
                      Rates & Metrics
                    </h2>
                    <p>{content.rates}</p>

                    {post.taxRatesComparison && (
                      <div className="mt-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm">
                        <h4 className="text-sm font-black text-slate-900 dark:text-white mb-8 flex items-center gap-3 uppercase tracking-widest">
                           <Zap className="h-5 w-5 text-amber-500" /> Comparative Tax Analysis
                        </h4>
                        <div className="h-[350px] w-full">
                          <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={post.taxRatesComparison} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                              <XAxis dataKey="type" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700 }} stroke="#64748b" />
                              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10 }} unit="%" stroke="#64748b" />
                              <RechartsTooltip 
                                content={({ active, payload }) => {
                                  if (active && payload && payload.length) {
                                    const data = payload[0].payload;
                                    return (
                                      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 rounded-2xl shadow-2xl">
                                        <p className="font-black text-xs mb-2 text-slate-900 dark:text-white uppercase tracking-widest">{data.type}</p>
                                        <div className="space-y-1 mb-4">
                                          <p className="text-xs text-slate-500">Base Rate: <span className="font-bold text-red-500">{data.baseRate}%</span></p>
                                          <p className="text-xs text-slate-500">Compliant: <span className="font-bold text-green-500">{data.compliantRate}%</span></p>
                                        </div>
                                        <div className="pt-3 border-t border-slate-100 dark:border-slate-700">
                                          <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Compliance Edge</p>
                                          <p className="text-[11px] text-slate-500 font-medium mt-1 leading-tight">{data.benefit}</p>
                                        </div>
                                      </div>
                                    );
                                  }
                                  return null;
                                }}
                              />
                              <Bar dataKey="baseRate" fill="#e2e8f0" radius={[8, 8, 0, 0]} />
                              <Bar dataKey="compliantRate" radius={[8, 8, 0, 0]}>
                                {post.taxRatesComparison.map((_, index) => (
                                  <Cell key={`cell-${index}`} fill={index === 0 ? '#3b82f6' : '#6366f1'} />
                                ))}
                              </Bar>
                            </BarChart>
                          </ResponsiveContainer>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Requirements Table */}
                  <div id="requirements" className="scroll-mt-32">
                    <h2 className="text-2xl font-black mb-6 flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4 uppercase tracking-tighter">
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center">
                        <FileText className="h-5 w-5 text-emerald-600" />
                      </div>
                      Mandatory Requirements
                    </h2>
                    <div className="overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
                      <table className="w-full text-sm border-collapse">
                        <thead>
                          <tr className="bg-slate-50 dark:bg-slate-800/50">
                            <th className="px-6 py-4 text-left font-black text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 uppercase tracking-widest">Requirement</th>
                            <th className="px-6 py-4 text-left font-black text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 uppercase tracking-widest">Specifications</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                          <tr>
                            <td className="px-6 py-5 font-bold text-slate-900 dark:text-white">Documents</td>
                            <td className="px-6 py-5">{content.documents}</td>
                          </tr>
                          <tr>
                            <td className="px-6 py-5 font-bold text-slate-900 dark:text-white">Entity Scope</td>
                            <td className="px-6 py-5">{post.category}</td>
                          </tr>
                          <tr>
                            <td className="px-6 py-5 font-bold text-slate-900 dark:text-white">Validation Period</td>
                            <td className="px-6 py-5">Statutory / Periodic</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Step-by-Step Process */}
                  <div id="process" className="scroll-mt-32">
                    <h2 className="text-2xl font-black mb-10 flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4 uppercase tracking-tighter">
                      <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-900/30 flex items-center justify-center">
                        <ListChecks className="h-5 w-5 text-purple-600" />
                      </div>
                      Step-by-Step Execution
                    </h2>
                    <div className="space-y-6 relative">
                      <div className="absolute left-6 top-6 bottom-6 w-px bg-slate-200 dark:bg-slate-800" />
                      {content.process.map((step, idx) => (
                        <div key={idx} className="flex items-start gap-8 relative group">
                          <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 flex items-center justify-center text-blue-600 font-black z-10 group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                            {idx + 1}
                          </div>
                          <div className="flex-1 pt-1">
                            <p className="text-lg font-bold text-slate-900 dark:text-white mb-2 leading-tight">{step.split(':')[0]}</p>
                            <p className="text-slate-500 text-sm leading-relaxed">{step.split(':')[1]}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Infographic */}
                  {post.infographic && (
                    <div id="infographic" className="scroll-mt-32 mt-12">
                      <h2 className="text-2xl font-black mb-8 flex items-center gap-3 uppercase tracking-tighter">
                        <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-900/30 flex items-center justify-center">
                          <Globe className="h-5 w-5 text-rose-600" />
                        </div>
                        Visual Compliance Guide
                      </h2>
                      <div className="rounded-[2.5rem] overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl bg-white dark:bg-slate-900 group">
                        <img 
                          src={post.infographic} 
                          alt="Compliance Infographic" 
                          className="w-full h-auto transition-transform duration-700 group-hover:scale-[1.02]" 
                        />
                        <div className="p-6 bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
                          <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Source: E-Lawyers Research Wing</span>
                          <a href={post.infographic} target="_blank" rel="noopener noreferrer" className="text-[10px] font-black text-blue-600 uppercase tracking-widest hover:underline">View HD Version</a>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Penalties */}
                  <div id="penalties" className="scroll-mt-32 bg-red-50 dark:bg-red-900/10 border-l-4 border-red-600 rounded-2xl p-8 shadow-sm">
                    <h3 className="text-lg font-black text-red-900 dark:text-red-400 mb-4 flex items-center gap-3 uppercase tracking-widest">
                      <AlertCircle className="h-5 w-5" /> Non-Compliance Risks
                    </h3>
                    <p className="text-red-800 dark:text-red-300 font-bold mb-6">{content.penalties}</p>
                    {post.penaltiesTable && (
                      <div className="overflow-hidden rounded-xl border border-red-100 dark:border-red-900/30 bg-white dark:bg-slate-900/50">
                        <table className="w-full text-xs">
                          <thead>
                            <tr className="bg-red-100/50 dark:bg-red-900/30">
                              <th className="px-4 py-3 text-left font-black text-red-900 dark:text-red-400 uppercase tracking-tighter">Condition</th>
                              <th className="px-4 py-3 text-left font-black text-red-900 dark:text-red-400 uppercase tracking-tighter">Penalty</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-red-50 dark:divide-red-900/20">
                            {post.penaltiesTable.map((p, idx) => (
                              <tr key={idx}>
                                <td className="px-4 py-3 text-red-800 dark:text-red-200">{p.condition}</td>
                                <td className="px-4 py-3 font-bold text-red-600 dark:text-red-400">{p.fine}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>

                  {/* Case Study */}
                  {content.caseStudy && (
                    <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none group-hover:rotate-12 transition-transform duration-700">
                        <Lightbulb className="h-32 w-32" />
                      </div>
                      <h3 className="text-xl font-black mb-6 flex items-center gap-3 uppercase tracking-widest">
                        <Lightbulb className="h-6 w-6" /> Industry Case Study
                      </h3>
                      <p className="text-lg font-medium leading-relaxed italic opacity-90">"{content.caseStudy}"</p>
                      <div className="mt-8 pt-8 border-t border-white/20 flex items-center justify-between">
                         <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Insight Verified by E-Lawyers</span>
                         <Link to="/contact" className="px-6 py-2 bg-white text-blue-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-50 transition-colors">Consult on Similar Case</Link>
                      </div>
                    </div>
                  )}

                  {/* Tags */}
                  <div className="pt-12 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-4">
                    <Tag className="h-5 w-5 text-slate-400" />
                    {post.tags.map((tag, idx) => (
                      <Link 
                        key={idx} 
                        to={`/blog?q=${encodeURIComponent(tag)}`}
                        className="px-4 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-xl text-xs font-bold hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                      >
                        #{tag}
                      </Link>
                    ))}
                  </div>
                </div>
              </section>
            </article>

            {/* Right Sidebar */}
            <aside className="lg:col-span-3 space-y-6 sm:space-y-10">
              {/* Author Card */}
              {author && (
                <section className="bg-white dark:bg-slate-900 rounded-[1.5rem] sm:rounded-[2.5rem] p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-24 h-24 rounded-[2rem] overflow-hidden border-4 border-slate-50 dark:border-slate-800 shadow-xl mb-6">
                      <img src={author.img} alt={author.name} className="w-full h-full object-cover" />
                    </div>
                    <h3 className="text-lg font-black text-slate-900 dark:text-white mb-1 uppercase tracking-tighter">{author.name}</h3>
                    <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-4">{author.position}</p>
                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-3 mb-6 font-medium">{author.bio}</p>
                    <Link to="/our-team" className="w-full py-3 bg-slate-50 dark:bg-slate-800 hover:bg-blue-600 hover:text-white rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all">View Full Profile</Link>
                  </div>
                </section>
              )}

              {/* Consultation Card */}
              <section className="bg-gradient-to-tr from-slate-900 to-slate-800 rounded-[1.5rem] sm:rounded-[2.5rem] p-6 sm:p-8 text-white shadow-2xl relative overflow-hidden">
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-600/20 rounded-full blur-3xl" />
                <h3 className="text-lg sm:text-xl font-black mb-3 sm:mb-4 tracking-tighter">Need expert advice on {post.title}?</h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-6 sm:mb-8">Book a dedicated legal or corporate consultation session with our senior experts.</p>
                <div className="space-y-3">
                  <button onClick={() => navigate('/contact')} className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-blue-600/20 transition-all active:scale-[0.98]">Get A Free Quote</button>
                  <button onClick={() => navigate('/contact')} className="w-full py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all">
                    <MessageCircle className="h-4 w-4" /> WhatsApp Us
                  </button>
                </div>
              </section>

              {/* Related Posts */}
              <section>
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 sm:mb-6 px-0 sm:px-4">Related Intelligence</h3>
                <div className="space-y-4">
                  {relatedPosts.map(p => (
                    <Link 
                      key={p.id} 
                      to={`/blog/post/${encodeURIComponent(p.title)}`}
                      className="flex gap-4 p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:shadow-xl transition-all group"
                    >
                      <div className="w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0 bg-slate-100 dark:bg-slate-800">
                        <img src={p.images[0]} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-black text-slate-900 dark:text-white line-clamp-2 leading-tight uppercase group-hover:text-blue-600 transition-colors">{p.title}</h4>
                        <div className="flex items-center gap-2 mt-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                          <Clock className="h-3 w-3" /> {p.readTime}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            </aside>
          </div>
        </div>
      </main>

      {/* Footer Navigation */}
      <footer className="bg-slate-100 dark:bg-slate-900/50 py-12 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <Link to="/blog" className="flex items-center gap-3 text-blue-600 font-black text-xs uppercase tracking-[0.3em] hover:gap-4 transition-all">
              <ArrowLeft className="h-4 w-4" /> Back to Intelligence Hub
            </Link>
            <div className="flex items-center gap-4">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Share this guide:</span>
              <div className="flex items-center gap-2">
                <button className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 text-slate-400 hover:text-blue-600 border border-slate-200 dark:border-slate-700 flex items-center justify-center transition-all"><Facebook className="h-4 w-4" /></button>
                <button className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 text-slate-400 hover:text-blue-600 border border-slate-200 dark:border-slate-700 flex items-center justify-center transition-all"><Linkedin className="h-4 w-4" /></button>
                <button className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 text-slate-400 hover:text-blue-600 border border-slate-200 dark:border-slate-700 flex items-center justify-center transition-all"><Share2 className="h-4 w-4" /></button>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default BlogPost;
