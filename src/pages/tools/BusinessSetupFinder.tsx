import React from 'react';
import { 
  Building2, 
  ArrowLeft,
  ChevronRight,
  Info,
  CheckCircle2,
  Download,
  Printer
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import BusinessSetupTools from '../../components/dashboard/BusinessSetupTools';

const BusinessSetupFinderPage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Business Setup Finder & Estimator Bangladesh | Company Registration Costs - E-Lawyers</title>
        <meta name="description" content="Find the best legal structure for your business in Bangladesh. Estimate company registration costs, trade license fees, and corporate compliance charges." />
        <meta name="keywords" content="company registration cost Bangladesh, business setup finder BD, sole proprietorship vs partnership BD, trade license fees Dhaka" />
        <link rel="canonical" href="https://elawyersbd.com/tools/business-setup" />
        <meta property="og:title" content="Business Setup Finder & Estimator Bangladesh | E-Lawyers" />
        <meta property="og:description" content="Identify the perfect legal structure for your business in Bangladesh and get instant registration cost estimates." />
        <meta property="og:url" content="https://elawyersbd.com/tools/business-setup" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://elawyersbd.com/" },
            { "@type": "ListItem", "position": 2, "name": "Resources", "item": "https://elawyersbd.com/resources" },
            { "@type": "ListItem", "position": 3, "name": "Business Setup Finder", "item": "https://elawyersbd.com/tools/business-setup" }
          ]
        })}</script>
      </Helmet>
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 transition-colors duration-300 pb-20 flex flex-col gap-12">
      {/* Premium Hero Section */}
      <section className="relative py-12 md:py-24 lg:py-28 overflow-hidden w-full">
        {/* Background & Overlays */}
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1.05 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1556761175-5973dc0f32d7?q=80&w=2000" 
            alt="Business Setup Finder" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-indigo-950/80 to-slate-900/90 transition-colors duration-500"></div>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '36px 36px' }} />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 md:pt-10">
          {/* Breadcrumbs row */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-5 md:mb-12 pb-4 md:pb-6 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Link 
                to="/resources"
                className="group flex items-center gap-2 text-slate-300 hover:text-indigo-300 transition-colors text-sm font-bold no-underline"
              >
                <div className="p-1.5 rounded-lg bg-white/10 border border-white/10 group-hover:border-indigo-500/30 group-hover:bg-indigo-500/10 transition-all">
                  <ArrowLeft size={14} className="text-white" />
                </div>
                <span>Back to Resources</span>
              </Link>
              <ChevronRight size={14} className="text-white/30" />
              <span className="hidden sm:inline text-slate-400 text-sm font-medium">Business Setup Finder</span>
            </div>
          </div>
          
          {/* Tool Title & Category Badge */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 md:gap-8">
            <div className="flex flex-col items-start gap-4 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/15 border border-indigo-400/25 text-indigo-300 text-xs font-black tracking-[0.1em] uppercase backdrop-blur-sm">
                <Building2 size={12} className="text-indigo-300" />
                <span>Entity Selection & Costing</span>
              </div>
              
              <div className="space-y-3">
                <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
                  Business Setup <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-indigo-100">Finder & Estimator</span>
                </h1>
                <p className="text-slate-300 text-sm sm:text-base font-light opacity-90 max-w-2xl leading-relaxed">
                  Identify the perfect legal structure for your business and get instant registration cost estimates.
                </p>
              </div>
            </div>
            
            <div className="flex flex-col items-start md:items-end gap-3 shrink-0 w-full md:w-auto">
              <div className="flex flex-wrap items-center gap-2 sm:gap-4">
                <button 
                  onClick={() => window.print()}
                  className="p-3 text-white hover:text-indigo-300 hover:bg-white/10 transition-all rounded-2xl bg-white/5 border border-white/10 active:scale-95 shadow-sm cursor-pointer"
                  title="Print Report"
                >
                  <Printer size={20} />
                </button>
                <button 
                  onClick={() => window.print()}
                  className="flex items-center gap-2 px-5 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl text-sm font-bold transition-all shadow-lg shadow-indigo-500/20 active:scale-95 cursor-pointer"
                >
                  <Download size={18} />
                  <span>Export PDF</span>
                </button>
              </div>
              <div className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl border border-white/10 max-w-full md:max-w-xs backdrop-blur-sm">
                <Info size={18} className="text-indigo-300 shrink-0 mt-0.5" />
                <p className="text-[10px] text-slate-300 leading-relaxed font-medium">
                  This tool provides guidance based on current Bangladesh laws including the Companies Act, 1994.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 relative z-20 -mt-16 sm:-mt-20">
        <BusinessSetupTools />
      </div>

      {/* Important Decision Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 w-full rounded-[2.5rem] border border-slate-200/80 dark:border-slate-800/80 bg-gradient-to-br from-teal-50/40 dark:from-teal-950/10 to-white/40 dark:to-slate-900/40 backdrop-blur-2xl p-8 sm:p-12 shadow-[0_30px_90px_-20px_rgba(50,60,100,0.05)] overflow-hidden group shadow-teal-500/5 hover:shadow-teal-500/10 transition-all duration-500"
      >
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl group-hover:bg-indigo-500/10 transition-all duration-700" />
        
        <div className="relative z-10 flex flex-col gap-10">
          <div className="flex items-center gap-5">
            <div className="p-3.5 rounded-2xl bg-amber-100 text-amber-600 border border-amber-200 shadow-sm relative">
              <Info size={28} />
              <div className="absolute inset-0 rounded-2xl bg-amber-400/20 animate-ping" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white leading-tight tracking-tight">
              বাংলাদেশে ব্যবসা শুরু করার আগে <br />
              <span className="text-teal-600 dark:text-teal-400">সবচেয়ে গুরুত্বপূর্ণ সিদ্ধান্ত কী?</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="p-6 rounded-[2rem] bg-white/70 border border-indigo-100 shadow-sm hover:shadow-md transition-shadow">
                <p className="text-xl sm:text-2xl font-black text-slate-800 flex items-center gap-4">
                  <span className="text-3xl">👉</span> 
                  সঠিক Business Structure নির্বাচন
                </p>
              </div>

              <div className="space-y-5">
                <p className="text-[11px] font-black text-slate-500 uppercase tracking-[0.2em] px-2 flex items-center gap-2">
                  <div className="w-8 h-[1px] bg-slate-200" />
                  সংক্ষেপে জেনে নিন
                  <div className="w-8 h-[1px] bg-slate-200" />
                </p>
                <div className="grid grid-cols-1 gap-3">
                  {[
                    "Liability ঠিক করে (ব্যক্তিগত সম্পদ সুরক্ষা)",
                    "Tax হার ও প্রযোজ্যতা নির্ধারণ করে",
                    "Business scaling কত সহজ হবে",
                    "Investment আনা যাবে কিনা",
                    "Compliance ঝামেলা বেশি না কম",
                    "Business future-এ টিকে থাকবে কিনা"
                  ].map((text, i) => (
                    <motion.div 
                      key={i} 
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-3.5 p-4 rounded-xl bg-white/40 dark:bg-slate-800/40 border border-white/60 dark:border-slate-700 hover:border-teal-200 dark:hover:border-teal-800 hover:bg-white/60 dark:hover:bg-slate-800/60 transition-all duration-300"
                    >
                      <div className="p-1 rounded-full bg-emerald-100 text-emerald-600">
                        <CheckCircle2 size={14} />
                      </div>
                      <span className="text-sm font-bold text-slate-700">{text}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-8 p-10 rounded-[2.5rem] bg-indigo-600 text-white shadow-2xl relative overflow-hidden group/card min-h-[400px] justify-center">
              <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none" />
              <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl group-hover/card:bg-white/15 transition-all duration-700" />
              
              <div className="relative z-10 space-y-8">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[10px] font-black uppercase tracking-widest text-indigo-100">
                    <Building2 size={10} />
                    Foundation of Progress
                  </div>
                  <h3 className="text-3xl sm:text-4xl font-black leading-tight tracking-tighter">Sole, Partnership, <br />না Company?</h3>
                </div>
                <p className="text-base font-medium leading-relaxed text-indigo-50/90 max-w-md">
                  একটা ভুল সিদ্ধান্ত ভবিষ্যতে বড় খরচ ও ঝামেলার কারণ হতে পারে। তাই শুরুতেই সঠিক structure নির্বাচন করুন — এটাই আপনার ব্যবসার মূল ভিত্তি (foundation)।
                </p>
                <a 
                  href="https://elawyersbd.com/legal-business-structures-available-in-bangladesh/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-4 px-10 py-5 bg-white text-teal-600 rounded-2xl text-lg font-black transition-all hover:shadow-[0_20px_40px_-10px_rgba(255,255,255,0.3)] hover:-translate-y-1.5 active:scale-95 group/btn border-b-4 border-teal-100 no-underline"
                >
                  <span>Explore Details</span>
                  <ChevronRight size={22} className="group-hover/btn:translate-x-1.5 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
    <style>{`
      @media print {
        /* Force browser to print colors and backgrounds */
        * {
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }

        /* Hide everything except the main content */
        body * {
          visibility: hidden;
        }
        
        /* Define what to show */
        .flex.flex-col.gap-10, 
        .flex.flex-col.gap-10 *,
        [id^="headlessui-portal-root"] {
          visibility: visible !important;
        }

        /* Nav and buttons shouldn't print */
        nav, header, button, .no-print, .shadow-sm, .shadow-2xl {
          display: none !important;
        }

        /* Layout resets */
        .flex.flex-col.gap-10 {
          display: block !important;
          position: static !important;
          width: 100% !important;
          margin: 0 !important;
          padding: 0 !important;
          background: white !important;
        }

        /* Container styling for print */
        .rounded-\\[2\\.5rem\\], .rounded-3xl {
          border-radius: 12px !important;
          border: 1px solid #e2e8f0 !important;
          background: white !important;
          box-shadow: none !important;
          margin-bottom: 20px !important;
        }

        .bg-gradient-to-b, .bg-gradient-to-br {
          background: #f8fafc !important;
        }

        /* Typography */
        h1, h2, h3, h4 { color: #1e1b4b !important; }

        @page {
          size: A4;
          margin: 15mm;
        }

        .grid {
          display: block !important;
        }
        
        .lg\\:grid-cols-2 {
          grid-template-columns: repeat(1, minmax(0, 1fr)) !important;
        }

        .space-y-8 > * + * {
          margin-top: 1.5rem !important;
        }
      }
    `}</style>
  </>
);
};

export default BusinessSetupFinderPage;
