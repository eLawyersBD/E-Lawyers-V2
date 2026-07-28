import React, { useState, useMemo } from 'react';
import { 
  Linkedin, 
  Facebook, 
  Mail, 
  Phone, 
  Calendar, 
  ArrowRight, 
  Search,
  Users,
  Award,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { members } from './data';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';

export default function Team() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("All");

  const categories = ["All", "Legal", "Financial", "Corporate", "Support"];

  const filteredMembers = useMemo(() => {
    return members.filter(member => {
      const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           member.position.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           member.expertise.toLowerCase().includes(searchQuery.toLowerCase());
      
      if (activeTab === "All") return matchesSearch;
      
      const isLegal = member.position.toLowerCase().includes('advocate') || member.position.toLowerCase().includes('legal');
      const isFinancial = member.position.toLowerCase().includes('accountant') || member.position.toLowerCase().includes('tax') || member.position.toLowerCase().includes('finance');
      const isCorporate = member.position.toLowerCase().includes('managing') || member.position.toLowerCase().includes('director') || member.position.toLowerCase().includes('founder');
      const isSupport = member.position.toLowerCase().includes('executive') || member.position.toLowerCase().includes('coordinator');

      if (activeTab === "Legal") return matchesSearch && isLegal;
      if (activeTab === "Financial") return matchesSearch && isFinancial;
      if (activeTab === "Corporate") return matchesSearch && isCorporate;
      if (activeTab === "Support") return matchesSearch && isSupport;
      
      return matchesSearch;
    });
  }, [searchQuery, activeTab]);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 font-sans selection:bg-blue-100 selection:text-blue-900 dark:selection:bg-blue-900/30 dark:selection:text-blue-200">
      
      {/* --- PREMIUM HERO SECTION --- */}
      <section className="relative py-28 md:py-36 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1.05 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2000" 
            alt="Our Team" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/90 via-blue-950/70 to-slate-900/80 transition-colors duration-500"></div>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-500/15 rounded-full blur-3xl animate-pulse" style={{animationDelay:'1.2s'}} />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 mb-6 px-5 py-2 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-black tracking-[0.2em] uppercase"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            Excellence in Action
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-8xl font-black text-white mb-6 sm:mb-8 tracking-tighter leading-[0.92] drop-shadow-lg"
          >
            Meet Our <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-indigo-300">Professional Team</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl/8 text-slate-300 max-w-2xl mx-auto font-light opacity-90"
          >
            Meet the elite experts behind E-Lawyers. A multidisciplinary collective of legal titans and financial strategists dedicated to your global success.
          </motion.p>
        </div>
      </section>

      {/* Stats bar overlapping hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20 mb-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 shadow-2xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 flex flex-wrap justify-center gap-8 md:gap-16"
        >
          <div className="text-center">
            <div className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">20+</div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Experts</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">15+</div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Years Avg. Exp</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">100%</div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Dedication</div>
          </div>
        </motion.div>
      </div>

      {/* --- FILTER & SEARCH SECTION --- */}
      <section className="sticky top-16 md:top-20 z-40 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-y border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6">
            <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide w-full md:w-auto -mx-4 px-4">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`px-6 py-2.5 rounded-xl text-sm font-black transition-all whitespace-nowrap ${
                    activeTab === cat 
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20 scale-105" 
                    : "bg-slate-50 dark:bg-slate-900 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            
            <div className="relative w-full md:w-80 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
              <input 
                type="text" 
                placeholder="Search by name, role or expertise..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>
          </div>
        </div>
      </section>

      {/* --- TEAM GRID --- */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-8"
          >
            <AnimatePresence mode='popLayout'>
              {filteredMembers.map((member) => (
                <motion.div
                  layout
                  key={member.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -8 }}
                  className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-5 border border-slate-100 dark:border-slate-800 shadow-xl hover:shadow-2xl hover:border-blue-500/30 transition-all duration-500 group relative overflow-hidden"
                >
                  {/* Subtle corner glow */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-blue-600/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  {/* Image Container */}
                  <div className="aspect-[4/5] rounded-[2rem] overflow-hidden relative mb-6">
                    <img 
                      src={member.img} 
                      alt={member.name} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 ease-out"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Social Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-8 transform translate-y-4 group-hover:translate-y-0">
                      <div className="flex gap-4">
                        {member.linkedin && (
                          <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-blue-600 transition-all hover:scale-110">
                            <Linkedin className="h-5 w-5" />
                          </a>
                        )}
                        {member.facebook && (
                          <a href={member.facebook} target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-blue-600 transition-all hover:scale-110">
                            <Facebook className="h-5 w-5" />
                          </a>
                        )}
                        {member.email && (
                          <a href={`mailto:${member.email}`} className="w-11 h-11 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-blue-600 transition-all hover:scale-110">
                            <Mail className="h-5 w-5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="px-2">
                    <div className="mb-4">
                      <div className="flex items-center gap-2 mb-1.5">
                        <Sparkles className="h-3 w-3 text-blue-600 dark:text-blue-400" />
                        <span className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest">{member.position}</span>
                      </div>
                      <h3 className="text-2xl font-black text-slate-900 dark:text-white leading-tight group-hover:text-blue-600 transition-colors">{member.name}</h3>
                    </div>
                    
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-6 line-clamp-2 leading-relaxed">
                      {member.expertise}
                    </p>

                    <div className="flex flex-col gap-3">
                      <button 
                        onClick={() => navigate(`/team/${member.id}`)}
                        className="flex items-center justify-center gap-2 w-full py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-black text-xs uppercase tracking-widest transition-all hover:scale-[1.02] active:scale-[0.98]"
                      >
                        View Profile <ArrowRight className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => navigate('/contact')}
                        className="flex items-center justify-center gap-2 w-full py-4 border-2 border-slate-100 dark:border-slate-800 text-slate-900 dark:text-white rounded-2xl font-black text-xs uppercase tracking-widest transition-all hover:bg-slate-50 dark:hover:bg-slate-800"
                      >
                        <Calendar className="h-4 w-4" /> Book Consultation
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredMembers.length === 0 && (
            <div className="text-center py-20">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-slate-50 dark:bg-slate-900 mb-6">
                <Search className="h-10 w-10 text-slate-300" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No team members found</h3>
              <p className="text-slate-500">Try adjusting your search or filter to find who you're looking for.</p>
            </div>
          )}
        </div>
      </section>

      {/* --- JOIN THE TEAM CTA --- */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/30">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <div className="bg-white dark:bg-slate-900 rounded-[4rem] p-12 md:p-20 shadow-2xl border border-slate-100 dark:border-slate-800 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-600/5 to-transparent"></div>
            <Award className="h-16 w-16 text-blue-600 mx-auto mb-8 animate-bounce" />
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">Want to Join Our Elite Team?</h2>
            <p className="text-lg text-slate-500 dark:text-slate-400 mb-10 max-w-2xl mx-auto">
              We are always looking for exceptional talent to join our mission in redefining legal and financial consultancy in Bangladesh.
            </p>
            <button 
              onClick={() => navigate('/careers')}
              className="px-12 py-6 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-[2rem] text-lg transition-all shadow-xl shadow-blue-600/30 hover:scale-105 active:scale-95 flex items-center justify-center gap-3 mx-auto"
            >
              Explore Career Opportunities <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
