import React from 'react';
import { Helmet } from 'react-helmet-async';
import { 
  Mail, 
  Phone, 
  Calendar, 
  ArrowRight, 
  Users,
  Award,
  ChevronRight,
  Sparkles,
  Search,
  Video,
  MessageCircle
} from 'lucide-react';
import { members } from './data';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';

const LinkedInIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);

const FacebookIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const YoutubeIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M23.498 6.163c-.272-1.016-1.07-1.815-2.085-2.087C19.565 3.545 12 3.545 12 3.545s-7.565 0-9.413.531c-1.016.272-1.814 1.071-2.085 2.087C0 8.01 0 12 0 12s0 3.99.502 5.837c.271 1.016 1.069 1.815 2.085 2.087C4.435 20.455 12 20.455 12 20.455s7.565 0 9.413-.531c1.016-.272 1.813-1.071 2.085-2.087C24 15.99 24 12 24 12s0-3.99-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

const WhatsappIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.5-5.729-1.446L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.858.002-2.634-1.023-5.11-2.884-6.973C16.53 1.912 14.058.887 11.43.887c-5.44 0-9.864 4.42-9.869 9.858-.002 1.727.46 3.418 1.34 4.922L1.82 20.677l5.05-1.328c1.554.848 3.12 1.278 4.777 1.278zm9.833-7.027c-.274-.136-1.62-.8-1.87-.892-.252-.09-.435-.136-.617.136-.182.274-.707.89-.867 1.072-.16.182-.32.204-.594.068-.273-.136-1.157-.426-2.204-1.36-.814-.727-1.365-1.625-1.524-1.898-.16-.273-.017-.42.12-.556.124-.121.274-.32.41-.48.136-.16.182-.273.273-.455.09-.182.046-.34-.023-.48-.069-.136-.617-1.488-.845-2.036-.222-.533-.443-.46-.617-.47l-.527-.01c-.182 0-.477.067-.73.342-.252.274-.96.938-.96 2.29 0 1.35.984 2.656 1.12 2.84.137.182 1.938 2.96 4.697 4.15.656.283 1.168.453 1.567.58.66.21 1.26.18 1.73.11.525-.08 1.62-.662 1.85-1.3.23-.638.23-1.186.16-1.3-.07-.113-.252-.204-.526-.34z"/>
  </svg>
);

export default function Team() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = React.useState('');
  const [activeCategory, setActiveCategory] = React.useState('All');

  const leadershipRoles = ['founding member', 'ceo', 'partner'];
  const consultantRoles = ['consultant', 'adviser', 'advisor', 'specialist'];
  const executiveRoles = ['executive', 'manager', 'associate'];

  const filteredMembers = React.useMemo(() => {
    return members.filter(member => {
      const nameMatch = member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        member.expertise.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        member.position.toLowerCase().includes(searchQuery.toLowerCase());
      
      if (!nameMatch) return false;

      if (activeCategory === 'All') return true;
      
      const pos = member.position.toLowerCase();
      if (activeCategory === 'Leadership') {
        return leadershipRoles.some(role => pos.includes(role));
      }
      if (activeCategory === 'Consultants') {
        return consultantRoles.some(role => pos.includes(role));
      }
      if (activeCategory === 'Executives') {
        return executiveRoles.some(role => pos.includes(role));
      }
      return true;
    });
  }, [searchQuery, activeCategory]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans selection:bg-blue-100 selection:text-blue-900 dark:selection:bg-blue-900/30 dark:selection:text-blue-200">
      <Helmet>
        <title>Our Team of Expert Lawyers &amp; Consultants | E-Lawyers</title>
        <meta name="description" content="Meet the elite team of legal professionals, tax consultants, VAT advisors, and business specialists at E-Lawyers. Experienced advisors in Dhaka, Bangladesh." />
        <meta name="keywords" content="E-Lawyers team, corporate lawyers Dhaka, tax consultants Bangladesh, legal team Dhaka, Ekramul Islam Khandaker, Advocate Anamul Haque" />
        <link rel="canonical" href="https://elawyersbd.com/our-team" />
        <meta property="og:title" content="Our Team of Expert Lawyers &amp; Consultants | E-Lawyers" />
        <meta property="og:description" content="Meet the professional team at E-Lawyers — Bangladesh's premier legal and business consultancy firm." />
        <meta property="og:url" content="https://elawyersbd.com/our-team" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://i.ibb.co.com/zvPdDqt/16.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="E-Lawyers | Our Expert Team" />
        <meta name="twitter:description" content="Meet our experienced attorneys, corporate consultants, and tax bar advocates in Dhaka, Bangladesh." />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BreadcrumbList",
              "@id": "https://elawyersbd.com/our-team/#breadcrumb",
              "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://elawyersbd.com/" },
                { "@type": "ListItem", "position": 2, "name": "Our Team", "item": "https://elawyersbd.com/our-team" }
              ]
            },
            {
              "@type": "ItemList",
              "@id": "https://elawyersbd.com/our-team/#teamlist",
              "name": "E-Lawyers Professional Team",
              "description": "List of founding members, lawyers, tax consultants and managers at E-Lawyers.",
              "itemListElement": members.map((member, index) => ({
                "@type": "ListItem",
                "position": index + 1,
                "item": {
                  "@type": "Person",
                  "name": member.name,
                  "jobTitle": member.position,
                  "description": member.specialization,
                  "image": member.img,
                  "url": `https://elawyersbd.com/our-team/${encodeURIComponent(member.name)}`
                }
              }))
            }
          ]
        })}</script>
      </Helmet>
      
      {/* --- PREMIUM HERO SECTION --- */}
      <section className="relative py-28 md:py-36 overflow-hidden -mt-24 sm:-mt-28 -mx-4 sm:-mx-6 lg:-mx-8 rounded-none border-x-0 border-t-0">
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1.05 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2000" 
            alt="Our Team Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-blue-950/80 to-slate-900/90 transition-colors duration-500"></div>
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

      {/* --- OVERLAY CONTROLS AND STATS --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-20 pb-32">
        {/* Floating Stats strip */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/50 dark:border-slate-800/50 rounded-3xl p-6 sm:p-8 shadow-xl shadow-slate-950/5"
        >
          {[
            { label: "Elite Legal & Tax Experts", value: "20+" },
            { label: "Successful Filings & Cases", value: "500+" },
            { label: "Client Satisfaction Rate", value: "100%" }
          ].map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center md:items-start text-center md:text-left px-4 border-b md:border-b-0 md:border-r border-slate-200/50 dark:border-slate-800/50 last:border-0 pb-4 md:pb-0 last:pb-0">
              <span className="text-3xl sm:text-4xl font-black text-blue-600 dark:text-blue-400 mb-1">{stat.value}</span>
              <span className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">{stat.label}</span>
            </div>
          ))}
        </motion.div>

        {/* Filter & Search Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-6 sm:p-8 shadow-2xl border border-slate-100 dark:border-slate-800 mb-12"
        >
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full lg:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input 
                type="text"
                placeholder="Search experts by name, specialty..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 outline-none transition-all font-semibold text-sm placeholder:text-slate-400 dark:placeholder:text-slate-500 shadow-inner"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-slate-600 dark:hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2 w-full lg:w-auto">
              {[
                { id: 'All', label: 'All Experts' },
                { id: 'Leadership', label: 'Partners & Leadership' },
                { id: 'Consultants', label: 'Consultants' },
                { id: 'Executives', label: 'Executives' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-5 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 ${
                    activeCategory === tab.id 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20 scale-[1.02]'
                      : 'bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-855 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-100 dark:border-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* --- TEAM GRID --- */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredMembers.map((member) => (
              <motion.div
                layout
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onClick={() => navigate(`/our-team/${encodeURIComponent(member.name)}`)}
                className="group relative flex flex-col rounded-[2.5rem] bg-white dark:bg-slate-900 overflow-hidden shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:shadow-blue-500/10 dark:hover:shadow-blue-900/20 border border-slate-100 dark:border-slate-800/80 hover:border-blue-500/40 dark:hover:border-blue-500/40 cursor-pointer"
              >
                {/* Image Container */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-50 dark:bg-slate-800">
                  <img 
                    src={member.img} 
                    alt={member.name} 
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-110 brightness-[1.02] contrast-[1.02]"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Gradient overlay on bottom of image for readability */}
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-white dark:from-slate-900 to-transparent opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Social links overlay on hover */}
                  <div
                    className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-slate-950/90 dark:bg-slate-950/95 opacity-0 transition-opacity duration-500 group-hover:opacity-100 p-6 backdrop-blur-sm z-20"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex flex-wrap justify-center gap-3 w-full">
                      {member.linkedin && (
                        <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white shadow-lg backdrop-blur-md transition-all hover:scale-110 hover:bg-[#0A66C2]">
                          <LinkedInIcon className="h-5 w-5 fill-current" />
                        </a>
                      )}
                      {member.facebook && (
                        <a href={member.facebook} target="_blank" rel="noopener noreferrer" className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white shadow-lg backdrop-blur-md transition-all hover:scale-110 hover:bg-[#1877F2]">
                          <FacebookIcon className="h-5 w-5 fill-current" />
                        </a>
                      )}
                      {member.youtube && (
                        <a href={member.youtube} target="_blank" rel="noopener noreferrer" className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white shadow-lg backdrop-blur-md transition-all hover:scale-110 hover:bg-[#FF0000]">
                          <YoutubeIcon className="h-5 w-5 fill-current" />
                        </a>
                      )}
                      {member.whatsapp && (
                        <a href={member.whatsapp} target="_blank" rel="noopener noreferrer" className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white shadow-lg backdrop-blur-md transition-all hover:scale-110 hover:bg-[#25D366]">
                          <WhatsappIcon className="h-5 w-5 fill-current" />
                        </a>
                      )}
                      {member.email && (
                        <a href={`mailto:${member.email}`} onClick={(e) => e.stopPropagation()} className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white shadow-lg backdrop-blur-md transition-all hover:scale-110 hover:bg-[#EA4335]">
                          <Mail className="h-5 w-5" />
                        </a>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-2 w-full mt-2">
                      <button
                        onClick={(e) => { e.stopPropagation(); window.location.href = "https://elawyersbd.com/contact"; }}
                        className="rounded-xl border border-white/20 py-2.5 px-1 text-[9px] font-black uppercase tracking-wider text-white transition-all hover:bg-white/10 hover:border-white/40 flex flex-col items-center justify-center gap-1"
                        title="Book Consultation"
                      >
                        <Calendar className="h-3.5 w-3.5 text-blue-300" /> Consult
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); window.location.href = "https://elawyersbd.com/contact"; }}
                        className="rounded-xl border border-white/20 py-2.5 px-1 text-[9px] font-black uppercase tracking-wider text-white transition-all hover:bg-white/10 hover:border-white/40 flex flex-col items-center justify-center gap-1"
                        title="Instant Video Call"
                      >
                        <Video className="h-3.5 w-3.5 text-indigo-300" /> Video
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); window.location.href = "https://elawyersbd.com/contact"; }}
                        className="rounded-xl border border-white/20 py-2.5 px-1 text-[9px] font-black uppercase tracking-wider text-white transition-all hover:bg-white/10 hover:border-white/40 flex flex-col items-center justify-center gap-1"
                        title="WhatsApp Chat"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-emerald-400" /> WhatsApp
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); window.location.href = "https://elawyersbd.com/contact"; }}
                        className="rounded-xl border border-white/20 py-2.5 px-1 text-[9px] font-black uppercase tracking-wider text-white transition-all hover:bg-white/10 hover:border-white/40 flex flex-col items-center justify-center gap-1"
                        title="Send SMS"
                      >
                        <Mail className="h-3.5 w-3.5 text-blue-400" /> SMS
                      </button>
                    </div>
                  </div>
                </div>
                
                {/* Text Content */}
                <div className="flex flex-col px-6 pt-3 z-10 relative">
                  <div className="mb-2 flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse"></div>
                    <span className="text-[10px] font-black uppercase tracking-[0.15em] text-blue-600 dark:text-blue-400">
                      {member.position}
                    </span>
                  </div>
                  <h3 className="mb-1.5 text-2xl font-black leading-tight text-slate-900 dark:text-white transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    {member.name}
                  </h3>
                  <p className="text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400 line-clamp-2">
                    {member.expertise}
                  </p>
                </div>

                {/* Always-visible View Profile bar */}
                <div className="px-6 pb-6 pt-4 z-10 relative mt-auto">
                  <div className="flex items-center justify-between py-3 px-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 group-hover:bg-blue-600 group-hover:border-blue-600 transition-all duration-300">
                    <span className="text-xs font-black uppercase tracking-widest text-slate-650 dark:text-slate-300 group-hover:text-white transition-colors">View Profile</span>
                    <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-white group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state when search/filter returns nothing */}
        {filteredMembers.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-xl mt-8"
          >
            <Users className="h-16 w-16 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
            <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2">No team members match your criteria</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm max-w-md mx-auto">Try resetting the filters or modifying your search keyword.</p>
            <button 
              onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
              className="mt-6 px-6 py-2.5 bg-blue-600 text-white font-bold rounded-xl text-xs uppercase tracking-wider hover:bg-blue-700 transition-all shadow-md"
            >
              Reset Search & Filters
            </button>
          </motion.div>
        )}
      </div>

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
