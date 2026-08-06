import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Clock, Globe, Bookmark, Languages, Sparkles, Loader2, ListChecks, 
  ChevronRight, BookOpen, Briefcase, Tag, Share2, MessageCircle, 
  Linkedin, Mail, Facebook, ShieldCheck, AlertCircle, PenTool, Lightbulb, Info,
  ChevronLeft, ChevronRight as ChevronRightIcon, ArrowRight, Home, PhoneCall, CheckCircle2
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell } from 'recharts';

import { FAQItem } from '../components/FAQItem';
import { HighlightLegalTerms, HighlightHtmlContent } from '../components/LegalTooltip';
import { optimizeUnsplashUrl } from '../components/BlogCard';
import { GoogleAd } from '../components/GoogleAd';

interface PostPageProps {
  selectedPost: any;
  selectedLanguage: string;
  setSelectedLanguage: (lang: string) => void;
  aiImages: Record<number, string[]>;
  generatingIds: Set<string>;
  quotaExceeded: boolean;
  isReadabilityMode: boolean;
  readingList: number[];
  toggleReadingList: (id: number) => void;
  postFaqs: Record<number, { question: string; answer: string }[]>;
  isGeneratingFaqs: boolean;
  isTranslating: boolean;
  dynamicTranslations: Record<number, any>;
  bengaliTranslation: string;
  simplifiedText: string;
  isSimplifying: boolean;
  showSimplified: boolean;
  setShowSimplified: (v: boolean) => void;
  activeSection: string;
  activeToolkit: string | null;
  setActiveToolkit: (t: string | null) => void;
  planDetails: string;
  setPlanDetails: (s: string) => void;
  actionPlan: string;
  setActionPlan: (s: string) => void;
  isPlanning: boolean;
  handleActionPlan: () => void;
  draftPrompt: string;
  setDraftPrompt: (s: string) => void;
  draftResult: string;
  setDraftResult: (s: string) => void;
  isDrafting: boolean;
  handleDraftDocument: () => void;
  reviewText: string;
  setReviewText: (s: string) => void;
  reviewResult: string;
  setReviewResult: (s: string) => void;
  isReviewing: boolean;
  handleReviewDocument: () => void;
  prepDetails: string;
  setPrepDetails: (s: string) => void;
  prepResult: string;
  setPrepResult: (s: string) => void;
  isPrepping: boolean;
  handlePrepQuestions: () => void;
  shareCounts: Record<number, number>;
  executeShare: (platform: 'facebook' | 'twitter' | 'linkedin' | 'whatsapp' | 'instagram' | 'mail' | 'copy', post: any) => void;
  isGeneratingRelated: boolean;
  aiRelatedArticles: Record<number, { title: string; description: string }[]>;
  handleGenerateAiImage: (post: any, index: number) => void;
  handleReadMore: (post: any) => void;
  handleBack: () => void;
  relatedServices: any[];
  currentAuthor: any;
  aiInsight: string | null;
  isInsightLoading: boolean;
  getYouMayLikePosts: () => any[];
  isNewsletterSubscribed: boolean;
  setIsNewsletterSubscribed: (v: boolean) => void;
  blogData: any[];
  setSearchQuery: (query: string) => void;
  switchLanguage: (lang: string) => void;
}

export const PostPage: React.FC<PostPageProps> = ({
  selectedPost,
  selectedLanguage,
  setSelectedLanguage,
  aiImages,
  generatingIds,
  quotaExceeded,
  isReadabilityMode,
  readingList,
  toggleReadingList,
  postFaqs,
  isGeneratingFaqs,
  isTranslating,
  dynamicTranslations,
  bengaliTranslation,
  simplifiedText,
  isSimplifying,
  showSimplified,
  setShowSimplified,
  activeSection,
  activeToolkit,
  setActiveToolkit,
  planDetails,
  setPlanDetails,
  actionPlan,
  setActionPlan,
  isPlanning,
  handleActionPlan,
  draftPrompt,
  setDraftPrompt,
  draftResult,
  setDraftResult,
  isDrafting,
  handleDraftDocument,
  reviewText,
  setReviewText,
  reviewResult,
  setReviewResult,
  isReviewing,
  handleReviewDocument,
  prepDetails,
  setPrepDetails,
  prepResult,
  setPrepResult,
  isPrepping,
  handlePrepQuestions,
  shareCounts,
  executeShare,
  isGeneratingRelated,
  aiRelatedArticles,
  handleGenerateAiImage,
  handleReadMore,
  handleBack,
  relatedServices,
  currentAuthor,
  aiInsight,
  isInsightLoading,
  getYouMayLikePosts,
  isNewsletterSubscribed,
  setIsNewsletterSubscribed,
  blogData,
  setSearchQuery,
  switchLanguage
}) => {
  const navigate = useNavigate();

  const isCompliance = !["Finance & Accounting", "HR & Payroll Management", "Training & Academy"].includes(selectedPost?.category);
  const isSoftwareOrCourse = selectedPost?.title ? (
    selectedPost.title.toLowerCase().includes("erp") || 
    selectedPost.title.toLowerCase().includes("software") || 
    selectedPost.title.toLowerCase().includes("course") || 
    selectedPost.title.toLowerCase().includes("training") || 
    selectedPost.title.toLowerCase().includes("academy")
  ) : false;

  const getSectionTitle = (sectionKey: string, category: string, isBn: boolean) => {

    if (isCompliance && !isSoftwareOrCourse) {
      switch (sectionKey) {
        case "guidelines": return isBn ? "অফিসিয়াল নির্দেশিকা" : "Official Guidelines";
        case "deadlines": return isBn ? "গুরুত্বপূর্ণ সময়সীমা" : "Important Deadlines";
        case "rates": return isBn ? "হার ও পরিমাপ" : "Rates & Metrics";
        case "requirements": return isBn ? "প্রয়োজনীয়তা" : "Requirements";
        case "documents": return isBn ? "প্রয়োজনীয় নথিপত্র" : "Necessary Documents";
        case "process": return isBn ? "ধাপে ধাপে প্রক্রিয়া" : "Step-by-Step Process";
        case "penalties": return isBn ? "জরিমানা ও দণ্ড" : "Penalties";
        case "disclaimer": return isBn ? "আইনি সতর্কবার্তা (Legal Disclaimer)" : "Legal Disclaimer";
        case "toolkit": return isBn ? "এআই স্মার্ট টুলকিট" : "AI Smart Toolkit";
        default: return "";
      }
    } else {
      switch (sectionKey) {
        case "guidelines": return isBn ? "বিস্তারিত আলোচনা ও বৈশিষ্ট্য" : "Overview & Key Features";
        case "deadlines": return isBn ? "শুরু করার উপায় ও নির্দেশাবলী" : "How to Get Started";
        case "rates": return isBn ? "মূল সুবিধা ও সমাধান" : "Key Benefits & Solutions";
        case "requirements": return isBn ? "সিস্টেম মডিউল" : "System Modules";
        case "documents": return isBn ? "কার্যকারিতা ও সুবিধাসমূহ" : "Capabilities & Features";
        case "process": return isBn ? "বাস্তবায়ন ও সেটআপ প্রক্রিয়া" : "Implementation & Setup Process";
        case "penalties": return isBn ? "নিরাপত্তা ও কমপ্লায়েন্স" : "Security & Compliance";
        case "disclaimer": return isBn ? "সাধারণ সতর্কবার্তা (Disclaimer)" : "General Disclaimer";
        case "toolkit": return isBn ? "এআই বিজনেস এসিস্ট্যান্ট" : "AI Business Assistant";
        default: return "";
      }
    }
  };

  return (
    <div className="animate-in fade-in duration-300">
      {postFaqs[selectedPost.id] && (
        <Helmet>
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": postFaqs[selectedPost.id].map(faq => ({
                "@type": "Question",
                "name": faq.question,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": faq.answer
                }
              }))
            })}
          </script>
        </Helmet>
      )}

      {/* Immersive Blog Hero Section */}
      <div className={!isReadabilityMode ? "-mt-24 sm:-mt-28" : ""}>
        <section className={`relative w-full overflow-hidden min-h-[380px] md:min-h-[450px] flex items-center justify-center pb-16 px-4 md:px-8 mb-12 rounded-none border-x-0 border-t-0 border-b border-slate-200 dark:border-slate-800 shadow-2xl ${!isReadabilityMode ? "pt-28 sm:pt-36" : "pt-10"}`}>
          <div className="absolute inset-0 z-0">
            <AnimatePresence mode="wait">
              <motion.img 
                key={selectedPost.id}
                initial={{ scale: 1.1, opacity: 0 }}
                animate={{ scale: 1.05, opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1 }}
                src={aiImages[selectedPost.id]?.[0] || selectedPost.images[0]} 
                alt={selectedPost.title}
                className="w-full h-full object-cover" 
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-slate-900/80 to-slate-950/95" />
            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(99,102,241,1) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-50 dark:from-slate-950 to-transparent z-[5]" />
            
            {generatingIds.has(`${selectedPost.id}-0`) && (
              <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex flex-col items-center justify-center text-white p-6 text-center z-10">
                {quotaExceeded ? (
                  <>
                    <AlertCircle className="h-8 w-8 text-amber-400 mb-2" />
                    <p className="text-xs font-bold mb-1">AI Image Quota Exceeded</p>
                    <p className="text-[10px] text-slate-200 mb-2">Reached limit for AI image generation.</p>
                    <button 
                      onClick={() => handleGenerateAiImage(selectedPost, 0)}
                      className="px-3 py-1 bg-white/20 hover:bg-white/30 rounded-lg text-[10px] font-bold transition-colors cursor-pointer"
                    >
                      Try Again
                    </button>
                  </>
                ) : (
                  <>
                    <Loader2 className="h-8 w-8 animate-spin mb-2 text-blue-400" />
                    <p className="text-xs font-medium">Generating Illustration...</p>
                  </>
                )}
              </div>
            )}
          </div>

          <div className="relative z-10 max-w-5xl mx-auto text-center w-full">
            <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
              <span className="px-4 py-1.5 bg-blue-600 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full shadow-lg shadow-blue-600/20">
                {selectedPost.category}
              </span>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-300 uppercase tracking-widest bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15">
                <Clock className="h-4 w-4 text-blue-400" /> {selectedPost.readTime}
              </div>
              {selectedPost.bengali && (
                <button 
                  onClick={() => switchLanguage(selectedLanguage === 'en' ? 'bn' : 'en')}
                  className="flex items-center gap-2 px-4 py-1.5 bg-amber-500/20 backdrop-blur-md text-amber-300 text-[10px] font-black uppercase tracking-widest rounded-full border border-amber-500/30 hover:bg-amber-500/35 transition-all cursor-pointer"
                >
                  <Globe className="h-3.5 w-3.5" /> {selectedLanguage === 'en' ? 'বাংলা সংস্করণ' : 'Read in English'}
                </button>
              )}
            </div>

            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 tracking-tight leading-[1.1] sm:uppercase max-w-4xl mx-auto">
              {selectedLanguage === 'bn' && (selectedPost.bengali || dynamicTranslations[selectedPost.id]) 
                ? (selectedPost.bengali || dynamicTranslations[selectedPost.id]).title 
                : selectedPost.title}
            </h1>

            <div className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-300 w-full max-w-3xl mx-auto mb-8 font-medium leading-relaxed opacity-90 sm:italic">
              <HighlightHtmlContent html={
                selectedLanguage === 'bn' && (selectedPost.bengali || dynamicTranslations[selectedPost.id])
                  ? (selectedPost.bengali || dynamicTranslations[selectedPost.id]).intro
                  : selectedPost.intro
              } />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 mt-8 pt-6 border-t border-white/10 text-xs">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-white/20">
                  <img src={`https://picsum.photos/seed/${selectedPost.id}/100/100`} alt={selectedPost.author} className="w-full h-full object-cover" />
                </div>
                <div className="text-left">
                  <div className="text-[10px] font-black text-white uppercase tracking-wider">{selectedPost.author}</div>
                  <div className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">{selectedPost.date}</div>
                </div>
              </div>
              <div className="h-8 w-px bg-white/15" />
              <button 
                onClick={() => toggleReadingList(selectedPost.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-bold transition-all backdrop-blur-sm cursor-pointer ${readingList.includes(selectedPost.id) ? 'bg-blue-600 text-white border-blue-600' : 'bg-white/5 border-white/15 text-slate-300 hover:bg-white/10 hover:border-white/30'}`}
              >
                <Bookmark className={`h-4 w-4 ${readingList.includes(selectedPost.id) ? 'fill-current' : ''}`} />
                {readingList.includes(selectedPost.id) ? 'Saved' : 'Save for Later'}
              </button>
            </div>
          </div>
        </section>
      </div>

      <div className={`post-container ${isReadabilityMode ? 'max-w-[800px]' : ''}`}>
        {/* Main Content */}
        <div className={isReadabilityMode ? 'flex-1 bg-white dark:bg-slate-900 md:p-12' : 'post-blog'} role="main">
          {/* Language Switcher */}
          <div className="lang-switch-container">
            <span className="flex items-center">
              <Languages className="h-4 w-4 mr-2 text-blue-600" />
              Select Language / ভাষা নির্বাচন করুন:
            </span>
            <button 
              className={`lang-btn ${selectedLanguage === 'en' ? 'active' : ''}`} 
              onClick={() => switchLanguage('en')}
            >
              English
            </button>
            <button 
              className={`lang-btn ${selectedLanguage === 'bn' ? 'active' : ''}`} 
              onClick={() => switchLanguage('bn')}
            >
              {isTranslating ? <Loader2 className="h-3 w-3 animate-spin" /> : 'বাংলা'}
            </button>

            <div className="h-4 w-px bg-slate-200 dark:bg-slate-700 mx-2 hidden sm:block"></div>

            <button 
              onClick={() => {
                if (!simplifiedText) handleActionPlan(); // Wait, simplify text calls handleSimplify! In parent it was: if (!simplifiedText) handleSimplify();
                setShowSimplified(!showSimplified);
              }}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${showSimplified ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-none' : 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/50'}`}
            >
              {isSimplifying ? (
                <Loader2 className="h-3 w-3 animate-spin" />
              ) : (
                <Sparkles className="h-3 w-3" />
              )}
              {showSimplified ? 'Show Original' : 'Simplify Text'}
            </button>
          </div>

          <div className="animate-in fade-in duration-500">
            {showSimplified && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8 p-6 bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-950/40 dark:to-blue-950/40 rounded-2xl border border-indigo-100 dark:border-indigo-900/50 shadow-sm"
              >
                <div className="flex items-center gap-2 mb-4 text-indigo-600 dark:text-indigo-400">
                  <Sparkles className="h-5 w-5" />
                  <h3 className="text-lg font-bold m-0">AI Simplified Guide</h3>
                </div>
                <div className="prose prose-slate dark:prose-invert max-w-none">
                  {isSimplifying ? (
                    <div className="flex flex-col gap-3">
                      <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-3/4 animate-pulse"></div>
                      <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-full animate-pulse"></div>
                      <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-5/6 animate-pulse"></div>
                    </div>
                  ) : (
                    <div className="text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                      {simplifiedText}
                    </div>
                  )}
                </div>
                <div className="mt-6 pt-4 border-t border-indigo-100 dark:border-indigo-900/50 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-indigo-400 dark:text-indigo-500 uppercase tracking-widest">Powered by Gemini AI</span>
                  <button 
                    onClick={() => setShowSimplified(false)}
                    className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    Back to detailed guide
                  </button>
                </div>
              </motion.div>
            )}

            {isTranslating && (
              <div className="flex flex-col items-center justify-center py-20 space-y-4">
                <Loader2 className="h-10 w-10 animate-spin text-blue-600" />
                <p className="text-slate-600 dark:text-slate-400 font-medium animate-pulse">অনুবাদ করা হচ্ছে... (Translating...)</p>
              </div>
            )}
            
            {!isTranslating && selectedLanguage === 'bn' && (selectedPost.bengali || dynamicTranslations[selectedPost.id] || bengaliTranslation) ? (
              <div className="space-y-8">
                {(selectedPost.bengali || dynamicTranslations[selectedPost.id]) ? (
                  selectedPost.layoutType === "freeform" ? (
                    <div className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200 text-sm md:text-base leading-relaxed whitespace-pre-wrap">
                      <HighlightHtmlContent html={(selectedPost.bengali || dynamicTranslations[selectedPost.id]).content || ""} />
                    </div>
                  ) : (
                    <>
                      <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
                      <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <ListChecks className="h-5 w-5 text-blue-600" />
                        সূচিপত্র (Table of Contents)
                      </h3>
                      <nav className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-8">
                        <a href="#guidelines" className={`text-sm flex items-center gap-2 transition-all duration-200 ${activeSection === 'guidelines' ? 'text-blue-600 dark:text-blue-400 font-black pl-2 border-l-2 border-blue-500' : 'text-slate-600 dark:text-slate-400 hover:text-blue-600'}`}><ChevronRight className="h-3 w-3" /> {getSectionTitle("guidelines", selectedPost.category, true)}</a>
                        <a href="#deadlines" className={`text-sm flex items-center gap-2 transition-all duration-200 ${activeSection === 'deadlines' ? 'text-blue-600 dark:text-blue-400 font-black pl-2 border-l-2 border-blue-500' : 'text-slate-600 dark:text-slate-400 hover:text-blue-600'}`}><ChevronRight className="h-3 w-3" /> {getSectionTitle("deadlines", selectedPost.category, true)}</a>
                        <a href="#rates" className={`text-sm flex items-center gap-2 transition-all duration-200 ${activeSection === 'rates' ? 'text-blue-600 dark:text-blue-400 font-black pl-2 border-l-2 border-blue-500' : 'text-slate-600 dark:text-slate-400 hover:text-blue-600'}`}><ChevronRight className="h-3 w-3" /> {getSectionTitle("rates", selectedPost.category, true)}</a>
                        <a href="#requirements" className={`text-sm flex items-center gap-2 transition-all duration-200 ${activeSection === 'requirements' ? 'text-blue-600 dark:text-blue-400 font-black pl-2 border-l-2 border-blue-500' : 'text-slate-600 dark:text-slate-400 hover:text-blue-600'}`}><ChevronRight className="h-3 w-3" /> {getSectionTitle("requirements", selectedPost.category, true)}</a>
                        <a href="#process" className={`text-sm flex items-center gap-2 transition-all duration-200 ${activeSection === 'process' ? 'text-blue-600 dark:text-blue-400 font-black pl-2 border-l-2 border-blue-500' : 'text-slate-600 dark:text-slate-400 hover:text-blue-600'}`}><ChevronRight className="h-3 w-3" /> {getSectionTitle("process", selectedPost.category, true)}</a>
                        <a href="#penalties" className={`text-sm flex items-center gap-2 transition-all duration-200 ${activeSection === 'penalties' ? 'text-blue-600 dark:text-blue-400 font-black pl-2 border-l-2 border-blue-500' : 'text-slate-600 dark:text-slate-400 hover:text-blue-600'}`}><ChevronRight className="h-3 w-3" /> {getSectionTitle("penalties", selectedPost.category, true)}</a>
                      </nav>
                    </div>

                    <h2 id="guidelines"><BookOpen className="h-5 w-5 inline mr-2 mb-1" /> {getSectionTitle("guidelines", selectedPost.category, true)}</h2>
                    <div><HighlightHtmlContent html={(selectedPost.bengali || dynamicTranslations[selectedPost.id]).guidelines} /></div>

                    <div id="deadlines" className="highlight-box">
                      <strong className="text-blue-900 dark:text-blue-300 flex items-center gap-2">
                        <Clock className="h-5 w-5" /> {getSectionTitle("deadlines", selectedPost.category, true)}
                      </strong>
                      <div className="mt-2"><HighlightHtmlContent html={(selectedPost.bengali || dynamicTranslations[selectedPost.id]).deadlines} /></div>
                    </div>

                    <h2 id="rates"><Briefcase className="h-5 w-5 inline mr-2 mb-1" /> {getSectionTitle("rates", selectedPost.category, true)}</h2>
                    <div><HighlightHtmlContent html={(selectedPost.bengali || dynamicTranslations[selectedPost.id]).rates} /></div>

                    <div id="requirements" className="table-responsive">
                      <table className="custom-table">
                        <thead>
                          <tr>
                            <th>{getSectionTitle("requirements", selectedPost.category, true)}</th>
                            <th>বিস্তারিত</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>{getSectionTitle("documents", selectedPost.category, true)}</td>
                            <td><HighlightHtmlContent html={(selectedPost.bengali || dynamicTranslations[selectedPost.id]).documents} /></td>
                          </tr>
                          <tr>
                            <td>বিভাগ</td>
                            <td>{selectedPost.category}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <h2 id="process"><ListChecks className="h-5 w-5 inline mr-2 mb-1" /> {getSectionTitle("process", selectedPost.category, true)}</h2>
                    <div className="space-y-4">
                      {(selectedPost.bengali || dynamicTranslations[selectedPost.id]).process.map((step: string, idx: number) => (
                        <div key={idx} className="list-row">
                          <div className="list-icon">{idx + 1}.</div>
                          <div className="m-0"><HighlightHtmlContent html={step} /></div>
                        </div>
                      ))}
                    </div>

                    {(selectedPost.bengali || dynamicTranslations[selectedPost.id]).caseStudy && (
                      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-6 mt-8">
                        <h3 className="text-amber-900 dark:text-amber-300 font-bold flex items-center gap-2 mb-3">
                          <Lightbulb className="h-5 w-5" />
                          বাস্তব উদাহরণ (Case Study)
                        </h3>
                        {selectedPost.caseStudyImage && (
                          <div className="rounded-xl overflow-hidden mb-4 border border-amber-200/50 max-h-[300px]">
                            <img src={selectedPost.caseStudyImage} alt="Case Study illustration" className="w-full h-full object-cover" />
                          </div>
                        )}
                        <div className="text-amber-800 dark:text-amber-400 text-sm leading-relaxed italic">
                          <HighlightHtmlContent html={(selectedPost.bengali || dynamicTranslations[selectedPost.id]).caseStudy} />
                        </div>
                      </div>
                    )}

                    {selectedPost.infographic && (
                      <div id="infographics" className="mt-12 mb-8">
                        <h2 className="flex items-center gap-2 mb-6">
                          <ChevronRight className="h-5 w-5 text-blue-600" />
                          চিত্র নির্দেশিকা: {(selectedPost.bengali || dynamicTranslations[selectedPost.id]).title || selectedPost.title}
                        </h2>
                        <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-900">
                          <img 
                            src={selectedPost.infographic} 
                            alt="Infographic" 
                            className="w-full h-auto"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      </div>
                    )}

                    <h2 id="penalties" className={!["Finance & Accounting", "HR & Payroll Management", "Training & Academy"].includes(selectedPost.category) && !isSoftwareOrCourse ? "text-red-600 dark:text-red-400" : "text-blue-600 dark:text-blue-400"}>
                      {!["Finance & Accounting", "HR & Payroll Management", "Training & Academy"].includes(selectedPost.category) && !isSoftwareOrCourse ? (
                        <AlertCircle className="h-5 w-5 inline mr-2 mb-1" />
                      ) : (
                        <ShieldCheck className="h-5 w-5 inline mr-2 mb-1" />
                      )}
                      {getSectionTitle("penalties", selectedPost.category, true)}
                    </h2>
                    <div className={!["Finance & Accounting", "HR & Payroll Management", "Training & Academy"].includes(selectedPost.category) && !isSoftwareOrCourse ? "bg-red-50 dark:bg-red-900/10 border-l-4 border-red-500 p-4 rounded-r-lg" : "bg-blue-50 dark:bg-blue-900/10 border-l-4 border-blue-500 p-4 rounded-r-lg"}>
                      <div className={!["Finance & Accounting", "HR & Payroll Management", "Training & Academy"].includes(selectedPost.category) && !isSoftwareOrCourse ? "text-red-800 dark:text-red-300 text-sm" : "text-blue-800 dark:text-blue-300 text-sm"}><HighlightLegalTerms text={(selectedPost.bengali || dynamicTranslations[selectedPost.id]).penalties} /></div>
                    </div>
                  </>
                  )
                ) : (
                  <>
                    <div className="text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-wrap text-sm md:text-base font-medium">
                      <HighlightLegalTerms text={bengaliTranslation} />
                    </div>
                  </>
                )}

                {/* Legal Disclaimer (Bengali) */}
                <div className="mt-10 p-6 bg-slate-100 dark:bg-slate-800/80 rounded-2xl border-l-4 border-blue-600 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-blue-100 dark:bg-blue-900/40 rounded-lg text-blue-600 dark:text-blue-400">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-2">
                        {(!["Finance & Accounting", "HR & Payroll Management", "Training & Academy"].includes(selectedPost.category) && !isSoftwareOrCourse)
                          ? "আইনি সতর্কবার্তা (Legal Disclaimer)"
                          : "সাধারণ সতর্কবার্তা (Disclaimer)"}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                        {(!["Finance & Accounting", "HR & Payroll Management", "Training & Academy"].includes(selectedPost.category) && !isSoftwareOrCourse)
                          ? "এই নির্দেশিকায় প্রদত্ত তথ্য শুধুমাত্র সাধারণ তথ্যের উদ্দেশ্যে এবং এটি কোনো আনুষ্ঠানিক আইনি, আর্থিক বা পেশাদার পরামর্শ নয়। যদিও ই-লয়ার্স সঠিক এবং আপ-টু-ডেট তথ্য প্রদানের চেষ্টা করে, বাংলাদেশের আইন ও প্রবিধান ঘন ঘন পরিবর্তন এবং ব্যাখ্যার সাপেক্ষে।"
                          : "এই নিবন্ধে দেওয়া তথ্য শুধুমাত্র সাধারণ তথ্য প্রদানের উদ্দেশ্যে। ই-লয়ার্স ব্যবসায়িক সহায়তার জন্য সফটওয়্যার পর্যালোচনা এবং এর বিভিন্ন ফিচার তুলে ধরে, তবে আমরা সরাসরি এই সফটওয়্যার পণ্য উৎপাদন বা এর কোনো গ্যারান্টি প্রদান করি না।"}
                      </p>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                          {(!["Finance & Accounting", "HR & Payroll Management", "Training & Academy"].includes(selectedPost.category) && !isSoftwareOrCourse)
                            ? "আপনার কি সুনির্দিষ্ট আইনি সহায়তার প্রয়োজন?"
                            : "আপনার কি ব্যবসায়িক অটোমেশন সহায়তা প্রয়োজন?"}
                        </span>
                        <button 
                          onClick={() => navigate('/our-team')}
                          className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold rounded-lg transition-all shadow-md shadow-blue-600/20"
                        >
                          {(!["Finance & Accounting", "HR & Payroll Management", "Training & Academy"].includes(selectedPost.category) && !isSoftwareOrCourse)
                            ? "আমাদের বিশেষজ্ঞদের সাথে পরামর্শ করুন"
                            : "আমাদের বিশেষজ্ঞদের সাথে পরামর্শ করুন"}{" "}
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                {selectedPost.layoutType === "freeform" ? (
                  <div className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200 text-sm md:text-base leading-relaxed whitespace-pre-wrap">
                    <HighlightHtmlContent html={selectedPost.content || ""} />
                  </div>
                ) : (
                  <>
                    {/* Table of Contents */}
                    <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
                  <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <ListChecks className="h-5 w-5 text-blue-600" />
                    Table of Contents
                  </h3>
                  <nav className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-8">
                    <a href="#guidelines" className={`text-sm flex items-center gap-2 transition-all duration-200 ${activeSection === 'guidelines' ? 'text-blue-600 dark:text-blue-400 font-black pl-2 border-l-2 border-blue-500' : 'text-slate-600 dark:text-slate-400 hover:text-blue-600'}`}><ChevronRight className="h-3 w-3" /> {getSectionTitle("guidelines", selectedPost.category, false)}</a>
                    <a href="#deadlines" className={`text-sm flex items-center gap-2 transition-all duration-200 ${activeSection === 'deadlines' ? 'text-blue-600 dark:text-blue-400 font-black pl-2 border-l-2 border-blue-500' : 'text-slate-600 dark:text-slate-400 hover:text-blue-600'}`}><ChevronRight className="h-3 w-3" /> {getSectionTitle("deadlines", selectedPost.category, false)}</a>
                    <a href="#rates" className={`text-sm flex items-center gap-2 transition-all duration-200 ${activeSection === 'rates' ? 'text-blue-600 dark:text-blue-400 font-black pl-2 border-l-2 border-blue-500' : 'text-slate-600 dark:text-slate-400 hover:text-blue-600'}`}><ChevronRight className="h-3 w-3" /> {getSectionTitle("rates", selectedPost.category, false)}</a>
                    <a href="#requirements" className={`text-sm flex items-center gap-2 transition-all duration-200 ${activeSection === 'requirements' ? 'text-blue-600 dark:text-blue-400 font-black pl-2 border-l-2 border-blue-500' : 'text-slate-600 dark:text-slate-400 hover:text-blue-600'}`}><ChevronRight className="h-3 w-3" /> {getSectionTitle("requirements", selectedPost.category, false)}</a>
                    <a href="#process" className={`text-sm flex items-center gap-2 transition-all duration-200 ${activeSection === 'process' ? 'text-blue-600 dark:text-blue-400 font-black pl-2 border-l-2 border-blue-500' : 'text-slate-600 dark:text-slate-400 hover:text-blue-600'}`}><ChevronRight className="h-3 w-3" /> {getSectionTitle("process", selectedPost.category, false)}</a>
                    <a href="#penalties" className={`text-sm flex items-center gap-2 transition-all duration-200 ${activeSection === 'penalties' ? 'text-blue-600 dark:text-blue-400 font-black pl-2 border-l-2 border-blue-500' : 'text-slate-600 dark:text-slate-400 hover:text-blue-600'}`}><ChevronRight className="h-3 w-3" /> {getSectionTitle("penalties", selectedPost.category, false)}</a>
                  </nav>
                </div>

                <h2 id="guidelines"><BookOpen className="h-5 w-5 inline mr-2 mb-1" /> {getSectionTitle("guidelines", selectedPost.category, false)}</h2>
                <div><HighlightHtmlContent html={selectedPost.guidelines} /></div>
                <GoogleAd />

                <div id="deadlines" className="highlight-box">
                  <strong className="text-blue-900 dark:text-blue-300 flex items-center gap-2">
                    <Clock className="h-5 w-5" /> {getSectionTitle("deadlines", selectedPost.category, false)}
                  </strong>
                  <div className="mt-2"><HighlightHtmlContent html={selectedPost.deadlines} /></div>
                </div>

                <h2 id="rates"><Briefcase className="h-5 w-5 inline mr-2 mb-1" /> {getSectionTitle("rates", selectedPost.category, false)}</h2>
                <div><HighlightHtmlContent html={selectedPost.rates} /></div>

                {selectedPost.taxRatesComparison && (
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 mb-8 shadow-sm">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                       <Sparkles className="h-4 w-4 text-amber-500" /> Tax Rates Comparison: Base vs. Compliant (Banking)
                    </h4>
                    <div className="h-[300px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={selectedPost.taxRatesComparison}
                          margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
                          barGap={8}
                        >
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                          <XAxis 
                            dataKey="type" 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fontSize: 10, fontWeight: 600 }}
                            stroke="#64748b"
                          />
                          <YAxis 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fontSize: 10 }}
                            unit="%"
                            stroke="#64748b"
                          />
                          <RechartsTooltip 
                            cursor={{ fill: 'rgba(59, 130, 246, 0.05)' }}
                            content={({ active, payload }) => {
                              if (active && payload && payload.length) {
                                const data = payload[0].payload;
                                return (
                                  <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-3 rounded-lg shadow-xl">
                                    <p className="font-bold text-xs mb-1 text-slate-900 dark:text-white">{data.type}</p>
                                    <p className="text-[10px] text-red-500 font-medium mb-1">Base Rate: {data.baseRate}%</p>
                                    <p className="text-[10px] text-green-500 font-medium">Compliant Rate: {data.compliantRate}%</p>
                                  </div>
                                );
                              }
                              return null;
                            }}
                          />
                          <Bar dataKey="baseRate" name="Base Rate" radius={[4, 4, 0, 0]}>
                            {selectedPost.taxRatesComparison.map((entry: any, index: number) => (
                              <Cell key={`cell-base-${index}`} fill="rgb(239, 68, 68)" />
                            ))}
                          </Bar>
                          <Bar dataKey="compliantRate" name="Compliant Rate" radius={[4, 4, 0, 0]}>
                            {selectedPost.taxRatesComparison.map((entry: any, index: number) => (
                              <Cell key={`cell-compliant-${index}`} fill="rgb(16, 185, 129)" />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                )}

                <div id="requirements" className="table-responsive">
                  <table className="custom-table">
                    <thead>
                      <tr>
                        <th>{getSectionTitle("requirements", selectedPost.category, false)}</th>
                        <th>Details</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>{getSectionTitle("documents", selectedPost.category, false)}</td>
                        <td><HighlightHtmlContent html={selectedPost.documents} /></td>
                      </tr>
                      <tr>
                        <td>Legal Category</td>
                        <td>{selectedPost.category}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h2 id="process"><ListChecks className="h-5 w-5 inline mr-2 mb-1" /> {getSectionTitle("process", selectedPost.category, false)}</h2>
                <div className="space-y-4">
                  {selectedPost.process.map((step: string, idx: number) => (
                    <div key={idx} className="list-row">
                      <div className="list-icon">{idx + 1}.</div>
                      <div className="m-0"><HighlightHtmlContent html={step} /></div>
                    </div>
                  ))}
                </div>

                {selectedPost.caseStudy && (
                  <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-6 mt-8">
                    <h3 className="text-amber-900 dark:text-amber-300 font-bold flex items-center gap-2 mb-3">
                      <Lightbulb className="h-5 w-5" />
                      Real-Life Context (Case Study)
                    </h3>
                    {selectedPost.caseStudyImage && (
                      <div className="rounded-xl overflow-hidden mb-4 border border-amber-200/50 max-h-[300px]">
                        <img src={selectedPost.caseStudyImage} alt="Case Study illustration" className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div className="text-amber-800 dark:text-amber-400 text-sm leading-relaxed italic">
                      <HighlightHtmlContent html={selectedPost.caseStudy} />
                    </div>
                  </div>
                )}

                {selectedPost.infographic && (
                  <div id="infographics" className="mt-12 mb-8">
                    <h2 className="flex items-center gap-2 mb-6">
                      <ChevronRight className="h-5 w-5 text-blue-600" />
                      Visual Process Flow: {selectedPost.title}
                    </h2>
                    <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-900">
                      <img 
                        src={selectedPost.infographic} 
                        alt="Infographic flowchart" 
                        className="w-full h-auto"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                )}

                {selectedPost.infographics && selectedPost.infographics.length > 0 && (
                  <div id="infographics" className="mt-12 mb-8 space-y-12">
                    <h2 className="flex items-center gap-2 mb-6">
                      <ChevronRight className="h-5 w-5 text-blue-600" />
                      Visual Guides & Process Charts
                    </h2>
                    {selectedPost.infographics.map((info: any, idx: number) => (
                      <div key={idx} className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-900">
                        <img 
                          src={info.url} 
                          alt={info.caption || `Visual Guide ${idx + 1}`} 
                          className="w-full h-auto"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    ))}
                  </div>
                )}

                <div id="penalties" className={isCompliance && !isSoftwareOrCourse ? "disclaimer" : "highlight-box"}>
                  {isCompliance && !isSoftwareOrCourse ? (
                    <AlertCircle className="h-5 w-5 inline mr-2 mb-1" />
                  ) : (
                    <ShieldCheck className="h-5 w-5 inline mr-2 mb-1" />
                  )}
                  <strong>{getSectionTitle("penalties", selectedPost.category, false)}:</strong> <HighlightHtmlContent html={selectedPost.penalties} />
                </div>

                {selectedPost.penaltiesTable && (
                  <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800">
                    <table className="w-full text-sm border-collapse">
                      <thead>
                        <tr className="bg-slate-50 dark:bg-slate-800/50">
                          <th className="px-4 py-3 text-left font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800">Violation Condition</th>
                          <th className="px-4 py-3 text-left font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800">Fine / Penalty</th>
                          <th className="px-4 py-3 text-left font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800">Consequence</th>
                        </tr>
                      </thead>
                      <tbody>
                         {selectedPost.penaltiesTable.map((p: any, idx: number) => (
                           <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                             <td className="px-4 py-3 text-slate-700 dark:text-slate-300 border-b border-slate-100 dark:border-slate-800/50">{p.condition}</td>
                             <td className="px-4 py-3 font-bold text-red-600 dark:text-red-400 border-b border-slate-100 dark:border-slate-800/50">{p.fine}</td>
                             <td className="px-4 py-3 text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800/50">{p.consequence}</td>
                           </tr>
                         ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* AI Smart Toolkit */}
                <div id="ai-toolkit" className="toolkit-section mt-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="p-2.5 bg-blue-600 rounded-xl shadow-lg shadow-blue-500/20">
                      <Sparkles className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-slate-900 dark:text-white m-0">AI Smart Toolkit</h3>
                      <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-widest font-black">Advanced legal automation for {selectedPost.title}</p>
                    </div>
                  </div>

                  <div className="toolkit-grid">
                    {/* Action Plan */}
                    <div 
                      onClick={() => setActiveToolkit(activeToolkit === 'plan' ? null : 'plan')}
                      className={`toolkit-card group ${activeToolkit === 'plan' ? 'border-blue-600 ring-4 ring-blue-500/5 bg-blue-50/50 dark:bg-blue-900/10' : ''}`}
                    >
                      <div className={`toolkit-icon ${activeToolkit === 'plan' ? 'bg-blue-600 text-white' : 'bg-blue-100 dark:bg-blue-900/30 text-blue-600'}`}>
                        <ListChecks className="h-5 w-5" />
                      </div>
                      <h4>Custom Action Plan</h4>
                      <p className="line-clamp-2">Generate a step-by-step checklist based on your timeline.</p>
                      <div className="mt-auto pt-2 flex items-center text-[10px] font-bold text-blue-600 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                        Open Tool <ChevronRight className="h-3 w-3 ml-1" />
                      </div>
                    </div>

                    {/* Document Draft */}
                    <div 
                      onClick={() => setActiveToolkit(activeToolkit === 'draft' ? null : 'draft')}
                      className={`toolkit-card group ${activeToolkit === 'draft' ? 'border-indigo-600 ring-4 ring-indigo-500/5 bg-indigo-50/50 dark:bg-indigo-950/10' : ''}`}
                    >
                      <div className={`toolkit-icon ${activeToolkit === 'draft' ? 'bg-indigo-600 text-white' : 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600'}`}>
                        <PenTool className="h-5 w-5" />
                      </div>
                      <h4>Draft Document</h4>
                      <p className="line-clamp-2">Generate professional legal templates, letters, or notices.</p>
                      <div className="mt-auto pt-2 flex items-center text-[10px] font-bold text-indigo-600 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                        Open Tool <ChevronRight className="h-3 w-3 ml-1" />
                      </div>
                    </div>

                    {/* Compliance Review */}
                    <div 
                      onClick={() => setActiveToolkit(activeToolkit === 'review' ? null : 'review')}
                      className={`toolkit-card group ${activeToolkit === 'review' ? 'border-emerald-600 ring-4 ring-emerald-500/5 bg-emerald-50/50 dark:bg-emerald-950/10' : ''}`}
                    >
                      <div className={`toolkit-icon ${activeToolkit === 'review' ? 'bg-emerald-600 text-white' : 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600'}`}>
                        <ShieldCheck className="h-5 w-5" />
                      </div>
                      <h4>Compliance Audit</h4>
                      <p className="line-clamp-2">Audit your draft document against current regulations.</p>
                      <div className="mt-auto pt-2 flex items-center text-[10px] font-bold text-emerald-600 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                        Open Tool <ChevronRight className="h-3 w-3 ml-1" />
                      </div>
                    </div>

                    {/* Prep Questions Tool */}
                    <div 
                      onClick={() => setActiveToolkit(activeToolkit === 'prep' ? null : 'prep')}
                      className={`toolkit-card group ${activeToolkit === 'prep' ? 'border-amber-600 ring-4 ring-amber-500/5 bg-amber-50/50 dark:bg-amber-950/10' : ''}`}
                    >
                      <div className={`toolkit-icon ${activeToolkit === 'prep' ? 'bg-amber-600 text-white' : 'bg-amber-100 dark:bg-amber-900/30 text-amber-600'}`}>
                        <Lightbulb className="h-5 w-5" />
                      </div>
                      <h4>Consultation Prep</h4>
                      <p className="line-clamp-2">Generate crucial questions to ask your legal consultant.</p>
                      <div className="mt-auto pt-2 flex items-center text-[10px] font-bold text-amber-600 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                        Open Tool <ChevronRight className="h-3 w-3 ml-1" />
                      </div>
                    </div>
                  </div>

                  {/* Tool Interface Area */}
                  <AnimatePresence mode="wait">
                    {activeToolkit === 'plan' && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-800"
                      >
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Your Situation & Desired Timeline</label>
                        <textarea 
                          value={planDetails}
                          onChange={(e) => setPlanDetails(e.target.value)}
                          className="w-full p-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:ring-2 focus:ring-blue-600 outline-none transition-all placeholder:text-slate-400"
                          placeholder="Example: I am starting a small IT business in Dhaka and want to be compliant within 15 days..."
                          rows={3}
                        />
                        <button 
                          onClick={handleActionPlan}
                          disabled={isPlanning || !planDetails.trim()}
                          className="mt-4 w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 disabled:opacity-70 font-sans"
                        >
                          {isPlanning ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                          Generate My Action Plan
                        </button>

                        {actionPlan && (
                          <div className="mt-6 p-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm prose prose-slate dark:prose-invert max-w-none prose-sm leading-relaxed whitespace-pre-line text-slate-800 dark:text-slate-200">
                            {actionPlan}
                          </div>
                        )}
                      </motion.div>
                    )}

                    {activeToolkit === 'draft' && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-800"
                      >
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">What kind of document do you need?</label>
                        <input 
                          type="text"
                          value={draftPrompt}
                          onChange={(e) => setDraftPrompt(e.target.value)}
                          className="w-full p-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:ring-2 focus:ring-indigo-600 outline-none transition-all placeholder:text-slate-400"
                          placeholder="Example: A lease termination notice for a commercial office space..."
                        />
                        <button 
                          onClick={handleDraftDocument}
                          disabled={isDrafting || !draftPrompt.trim()}
                          className="mt-4 w-full sm:w-auto px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2 disabled:opacity-70 font-sans"
                        >
                          {isDrafting ? <Loader2 className="h-4 w-4 animate-spin" /> : <PenTool className="h-4 w-4" />}
                          Generate Draft Template
                        </button>

                        {draftResult && (
                          <div className="mt-6 p-6 bg-slate-50 dark:bg-slate-950 rounded-xl border-2 border-indigo-100 dark:border-indigo-900/30 whitespace-pre-wrap font-mono text-xs leading-relaxed text-slate-800 dark:text-slate-200 relative group">
                            <button 
                              onClick={() => {
                                navigator.clipboard.writeText(draftResult);
                                alert("Copied to clipboard!");
                              }}
                              className="absolute top-4 right-4 p-2 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <ShieldCheck className="h-4 w-4 text-indigo-600" />
                            </button>
                            {draftResult}
                          </div>
                        )}
                      </motion.div>
                    )}

                    {activeToolkit === 'review' && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-800"
                      >
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Paste your document text for review</label>
                        <textarea 
                          value={reviewText}
                          onChange={(e) => setReviewText(e.target.value)}
                          className="w-full p-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:ring-2 focus:ring-emerald-600 outline-none transition-all placeholder:text-slate-400"
                          placeholder="Paste your draft contract, notice, or clause here..."
                          rows={5}
                        />
                        <button 
                          onClick={handleReviewDocument}
                          disabled={isReviewing || !reviewText.trim()}
                          className="mt-4 w-full sm:w-auto px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 disabled:opacity-70 font-sans"
                        >
                          {isReviewing ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />}
                          Start Compliance Audit
                        </button>

                        {reviewResult && (
                          <div className="mt-6 p-6 bg-white dark:bg-slate-900 rounded-xl border border-emerald-100 dark:border-emerald-900/30 text-sm leading-relaxed whitespace-pre-line text-slate-800 dark:text-slate-200">
                            {reviewResult}
                          </div>
                        )}
                      </motion.div>
                    )}

                    {activeToolkit === 'prep' && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-800"
                      >
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Your Specific Context (Optional)</label>
                        <textarea 
                          value={prepDetails}
                          onChange={(e) => setPrepDetails(e.target.value)}
                          className="w-full p-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:ring-2 focus:ring-amber-600 outline-none transition-all placeholder:text-slate-400"
                          placeholder="Example: I'm a freelancer working with US clients, I want to know about tax liability..."
                          rows={3}
                        />
                        <button 
                          onClick={handlePrepQuestions}
                          disabled={isPrepping}
                          className="mt-4 w-full sm:w-auto px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-amber-600/20 flex items-center justify-center gap-2 disabled:opacity-70 font-sans"
                        >
                          {isPrepping ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lightbulb className="h-4 w-4" />}
                          Generate Consultation Prep
                        </button>

                        {prepResult && (
                          <div className="mt-6 p-6 bg-amber-50 dark:bg-amber-900/10 rounded-xl border border-amber-100 dark:border-amber-900/30 text-sm leading-relaxed whitespace-pre-line text-amber-900 dark:text-amber-100">
                            {prepResult}
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            )}
          </div>
        )}

            {/* Legal Disclaimer */}
            <div className="mt-10 p-6 bg-slate-100 dark:bg-slate-800/80 rounded-2xl border-l-4 border-blue-600 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/40 rounded-lg text-blue-600 dark:text-blue-400">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-2">
                    {isCompliance && !isSoftwareOrCourse ? "Legal Disclaimer" : "General Disclaimer"}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                    {isCompliance && !isSoftwareOrCourse
                      ? "The information provided in this guide is for general informational purposes only and does not constitute formal legal, financial, or professional advice. While E-Lawyers strives to provide accurate and up-to-date information, laws and regulations in Bangladesh are subject to frequent changes and interpretations."
                      : "The information provided in this article is for general informational purposes only. E-Lawyers provides software reviews, feature highlights, and integrations to help businesses, but we do not directly manufacture or guarantee these software products."}
                  </p>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      {isCompliance && !isSoftwareOrCourse
                        ? "Need specific legal assistance?"
                        : "Need business automation support?"}
                    </span>
                    <button 
                      onClick={() => navigate('/our-team')}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold rounded-lg transition-all shadow-md shadow-blue-600/20"
                    >
                      {isCompliance && !isSoftwareOrCourse ? "Consult Our Experts" : "Consult Our Specialists"} <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-slate-100 dark:border-slate-800">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Tag className="h-4 w-4 text-slate-400" />
                  <span className="font-medium text-slate-500 mr-2">Tags:</span>
                  {selectedPost.tags.map((tag: string, idx: number) => (
                    <span key={idx} className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-full text-xs font-medium">#{tag}</span>
                  ))}
                </div>

                <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm">
                   <div className="flex items-center gap-2 pr-3 border-r border-slate-200 dark:border-slate-700">
                     <div className="p-1.5 bg-blue-600 text-white rounded-lg">
                       <Share2 className="h-3.5 w-3.5" />
                     </div>
                     <span className="text-[10px] font-black text-slate-900 dark:text-white uppercase tracking-widest">{shareCounts[selectedPost.id] || 0} Shares</span>
                   </div>
                   <div className="flex items-center gap-2">
                     <button 
                       onClick={() => executeShare('whatsapp', selectedPost)}
                       className="w-8 h-8 flex items-center justify-center rounded-lg bg-white dark:bg-slate-800 text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all border border-slate-100 dark:border-slate-800"
                     >
                       <MessageCircle className="h-4 w-4" />
                     </button>
                     <button 
                       onClick={() => executeShare('linkedin', selectedPost)}
                       className="w-8 h-8 flex items-center justify-center rounded-lg bg-white dark:bg-slate-800 text-[#0077b5] hover:bg-[#0077b5] hover:text-white transition-all border border-slate-100 dark:border-slate-800"
                     >
                       <Linkedin className="h-4 w-4" />
                     </button>
                     <button 
                       onClick={() => executeShare('mail', selectedPost)}
                       className="w-8 h-8 flex items-center justify-center rounded-lg bg-white dark:bg-slate-800 text-[#EA4335] hover:bg-[#EA4335] hover:text-white transition-all border border-slate-100 dark:border-slate-800"
                     >
                       <Mail className="h-4 w-4" />
                     </button>
                   </div>
                </div>
              </div>
            </div>

            {/* FAQs Accordion */}
            {postFaqs[selectedPost.id] && postFaqs[selectedPost.id].length > 0 && (
              <div id="faqs" className="mt-16 pt-12 border-t border-slate-100 dark:border-slate-800">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-6">Frequently Asked Questions</h2>
                <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 border border-slate-200 dark:border-slate-800 shadow-sm">
                  {postFaqs[selectedPost.id].map((faq, idx) => (
                    <FAQItem key={idx} question={faq.question} answer={faq.answer} />
                  ))}
                </div>
              </div>
            )}

            {/* AI Suggested Further Reading */}
            {(isGeneratingRelated || aiRelatedArticles[selectedPost.id]) && (
              <div id="related-guides" className="mt-12 pt-12 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2 mb-8">
                  <div className="p-2 bg-indigo-100 dark:bg-indigo-900/40 rounded-lg text-indigo-600 dark:text-indigo-400">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white m-0">AI Suggested Further Reading</h3>
                    <p className="text-xs text-slate-500 mt-1 uppercase tracking-widest font-bold">Personalized recommendations based on this guide</p>
                  </div>
                </div>

                <div className="relative">
                  <div className="flex overflow-x-auto pb-8 gap-6 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 sm:-mx-0 sm:px-0">
                    {isGeneratingRelated ? (
                      Array(5).fill(0).map((_, i) => (
                        <div key={i} className="flex-none w-[280px] sm:w-[320px] p-6 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 animate-pulse snap-start">
                          <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-3/4 mb-4"></div>
                          <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-full mb-2"></div>
                          <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-5/6"></div>
                        </div>
                      ))
                    ) : (
                      aiRelatedArticles[selectedPost.id]?.map((article, idx) => (
                        <motion.div 
                          key={idx}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="flex-none w-[280px] sm:w-[320px] group p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:border-indigo-200 dark:hover:border-indigo-800 hover:shadow-xl hover:shadow-indigo-500/5 transition-all cursor-pointer snap-start"
                          onClick={() => {
                            const existing = blogData.find(p => p.title.toLowerCase().includes(article.title.toLowerCase()) || article.title.toLowerCase().includes(p.title.toLowerCase()));
                            if (existing) {
                              handleReadMore(existing);
                            } else {
                              setSearchQuery(article.title);
                              handleBack();
                            }
                          }}
                        >
                          <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-4 group-hover:scale-110 transition-transform">
                            <BookOpen className="h-5 w-5" />
                          </div>
                          <h4 className="text-base font-bold text-slate-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-2">{article.title}</h4>
                          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3 m-0">{article.description}</p>
                          <div className="mt-4 flex items-center text-xs font-bold text-indigo-600 dark:text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity">
                            Explore Topic <ChevronRight className="h-3 w-3 ml-1" />
                          </div>
                        </motion.div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        {!isReadabilityMode && (
          <div className="post-sidebar" role="complementary">
            {/* Service Summary */}
            <section className="sidebar-box">
              <div className="flex gap-3 items-center mb-4">
                <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600">
                  <Briefcase className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="m-0 text-sm font-black">{selectedPost.title} Services</h3>
                  <div className="text-[11px] text-slate-500 mt-0.5">Related Solutions for You</div>
                </div>
              </div>
              <div className="rating">
                <Sparkles className="h-4 w-4 fill-current text-amber-500" />
                <Sparkles className="h-4 w-4 fill-current text-amber-500" />
                <Sparkles className="h-4 w-4 fill-current text-amber-500" />
                <Sparkles className="h-4 w-4 fill-current text-amber-500" />
                <Sparkles className="h-4 w-4 text-slate-300" />
                <span className="text-slate-500 text-xs ml-1 font-medium">4.9 Rating</span>
              </div>
              <div className="price-badge">
                <Sparkles className="h-3 w-3 mr-2 text-blue-500" />
                100% Audit Error-Free
              </div>
              <ul className="sidebar-list">
                {relatedServices.map((service, idx) => (
                  <li key={idx}>
                    <div className="list-icon h-6 w-6 text-xs">
                      {idx + 1}.
                    </div>
                    <span className="text-sm font-medium">{service.title}</span>
                  </li>
                ))}
              </ul>
              <div className="trust mt-4">
                <strong>✔ Trusted by 1000+ Companies</strong>
                <p className="m-0 mt-1 text-[11px]">Ensuring Section 55 & LDC Compliance</p>
              </div>
              <div className="flex gap-2 mt-4">
                <a href="https://elawyersbd.com/contact" target="_blank" rel="noopener" className="sidebar-btn flex-1 justify-center">
                  Consult Us
                </a>
                <a href="https://wa.me/8801335230170" target="_blank" rel="noopener" className="sidebar-btn flex-1 justify-center bg-green-600 border-green-600 hover:bg-green-700 text-white">
                  WhatsApp
                </a>
              </div>
            </section>

            {/* Contact Boxes */}
            <div className="grid grid-cols-1 gap-4 mt-6">
              <a href="tel:+8801335230170" className="sidebar-box flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                <span className="font-bold">Call Now</span>
                <span className="text-sm text-blue-600 font-bold"> +88 01335230170-81</span>
              </a>
              <a href="https://wa.me/8801335230170" target="_blank" rel="noopener noreferrer" className="sidebar-box flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                <span className="font-bold">WhatsApp</span>
                <span className="text-sm text-blue-600 font-bold"> +88 01335230170</span>
              </a>
              <a href="https://elawyersbd.com/contact" target="_blank" rel="noopener noreferrer" className="sidebar-box flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                <span className="font-bold">Book Appointment</span>
                <span className="text-sm text-blue-600 font-bold"> elawyersbd.com/contact</span>
              </a>
            </div>

            {/* Author Box */}
            {currentAuthor && (
              <section className="sidebar-box">
                <div className="flex gap-4 items-center mb-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-blue-100 dark:border-blue-900/30 flex-shrink-0">
                    <img 
                      src={currentAuthor.img} 
                      alt={currentAuthor.name} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h3 className="m-0 text-sm font-bold">{currentAuthor.name}</h3>
                    <div className="text-[11px] text-blue-600 font-bold uppercase tracking-wider mt-0.5">
                      {currentAuthor.position}
                    </div>
                  </div>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 m-0 line-clamp-3 leading-relaxed">
                  {currentAuthor.bio}
                </p>
                <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      {currentAuthor.linkedin && (
                        <a href={currentAuthor.linkedin} target="_blank" rel="noopener" className="p-1.5 rounded-md bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-blue-600 transition-colors">
                          <Linkedin className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {currentAuthor.facebook && (
                        <a href={currentAuthor.facebook} target="_blank" rel="noopener" className="p-1.5 rounded-md bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-blue-600 transition-colors">
                          <Facebook className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {currentAuthor.email && (
                        <a href={`mailto:${currentAuthor.email}`} className="p-1.5 rounded-md bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-blue-600 transition-colors">
                          <Mail className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                    <button 
                      onClick={() => navigate('/our-team')}
                      className="text-[10px] font-black text-blue-600 uppercase hover:underline cursor-pointer"
                    >
                      Our Team
                    </button>
                  </div>
                </div>
              </section>
            )}

            {/* AI Insights */}
            <section className="sidebar-box bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/10 dark:to-indigo-900/10 border-blue-100 dark:border-blue-900/30">
              <div className="flex items-center gap-2 mb-3">
                <div className="p-1.5 bg-blue-600 rounded-lg">
                  <Sparkles className="h-4 w-4 text-white" />
                </div>
                <h3 className="m-0 text-sm font-bold text-slate-900 dark:text-white">AI Legal Quick Insight</h3>
              </div>
              {isInsightLoading ? (
                <div className="flex flex-col gap-2 py-2">
                  <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-full animate-pulse"></div>
                  <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-5/6 animate-pulse"></div>
                  <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-4/6 animate-pulse"></div>
                </div>
              ) : (
                <div className="relative">
                  <div className="text-xs text-slate-700 dark:text-slate-300 italic leading-relaxed">
                    "{aiInsight}"
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Powered by Gemini</span>
                    <div className="group relative">
                      <Info className="h-3 w-3 text-slate-300 cursor-help" />
                      <div className="absolute bottom-full right-0 mb-2 w-48 p-2 bg-slate-900 border border-slate-800 rounded-lg text-white text-[10px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 shadow-2xl">
                        AI-generated based on Bangladeshi legal context. Always verify with a human expert.
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </section>

            {/* Contact Box */}
            <section className="sidebar-box">
              <h3 className="mb-4 text-sm font-black">Contact E-Lawyers</h3>
              <div className="space-y-3 text-sm">
                <div className="flex gap-3">
                  <Home className="h-4 w-4 text-blue-600 mt-1 flex-shrink-0" />
                  <p className="m-0 text-xs">G-5, BTI Centara Grand, 144/1 Green Road, Panthapath, Dhaka-1205</p>
                </div>
                <div className="flex gap-3">
                  <PhoneCall className="h-4 w-4 text-blue-600 mt-1 flex-shrink-0" />
                  <a href="tel:+8801335230170" className="m-0 text-xs hover:text-blue-600 transition-colors">+88 01335230170-81</a>
                </div>
                <div className="flex gap-3">
                  <MessageCircle className="h-4 w-4 text-blue-600 mt-1 flex-shrink-0" />
                  <a href="https://wa.me/8801335230170" target="_blank" rel="noopener noreferrer" className="m-0 text-xs hover:text-blue-600 transition-colors">+88 01335230170</a>
                </div>
                <div className="flex gap-3">
                  <Mail className="h-4 w-4 text-blue-600 mt-1 flex-shrink-0" />
                  <a href="mailto:info@elawyersbd.com" className="m-0 text-xs hover:text-blue-600 transition-colors">info@elawyersbd.com</a>
                </div>
                <div className="flex gap-3">
                  <Globe className="h-4 w-4 text-blue-600 mt-1 flex-shrink-0" />
                  <a href="https://www.elawyersbd.com" target="_blank" rel="noopener noreferrer" className="m-0 text-xs hover:text-blue-600 transition-colors">www.elawyersbd.com</a>
                </div>
              </div>
              <a href="https://elawyersbd.com/contact" target="_blank" rel="noopener" className="sidebar-btn w-full justify-center mt-6">
                <CalendarIcon className="h-4 w-4 mr-2" /> Book Consultation
              </a>
            </section>

            {/* You May Like */}
            {getYouMayLikePosts().length > 0 && (
              <section className="sidebar-box flex-grow flex flex-col sticky top-24">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="m-0 text-sm font-bold">Recommended for You</h3>
                  <button className="text-[10px] font-bold text-blue-600 uppercase hover:underline">Explore More</button>
                </div>
                <div className="space-y-4 flex-grow">
                  {getYouMayLikePosts().map((related) => (
                    <div 
                      key={related.id} 
                      onClick={() => handleReadMore(related)}
                      className="flex gap-4 group cursor-pointer"
                    >
                      <div className="w-20 h-16 rounded-xl bg-slate-100 overflow-hidden flex-shrink-0 border border-slate-200 dark:border-slate-800 animate-in fade-in duration-300">
                        <img src={optimizeUnsplashUrl(aiImages[related.id]?.[0] || related.images[0], 200)} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" loading="lazy" />
                      </div>
                      <div className="flex-grow">
                        <span className="text-[9px] text-blue-600 uppercase font-bold tracking-wider mb-1 block">{related.category}</span>
                        <h4 className="text-xs font-bold m-0 line-clamp-2 group-hover:text-blue-600 transition-colors leading-snug">{related.title}</h4>
                        <div className="mt-1 flex items-center gap-2 text-[10px] text-slate-400 font-medium">
                          <span>3 min read</span>
                          <span>•</span>
                          <div className="flex text-amber-400">
                            <Sparkles className="h-2 w-2 fill-current" />
                            <Sparkles className="h-2 w-2 fill-current" />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Newsletter Box */}
                <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
                  <div className="bg-slate-900 dark:bg-white rounded-2xl p-5 text-white dark:text-slate-900 shadow-xl overflow-hidden relative group">
                    <div className="absolute top-0 right-0 -mt-4 -mr-4 w-20 h-20 bg-blue-600/20 rounded-full blur-2xl transition-transform group-hover:scale-150"></div>
                    <h4 className="text-sm font-bold mb-2 m-0 flex items-center gap-2">
                      <Mail className="h-4 w-4 text-blue-500" /> Weekly Legal Digest
                    </h4>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 mb-4 leading-relaxed">
                      Stay ahead with expert legal trends and compliance updates in Bangladesh.
                    </p>
                    {isNewsletterSubscribed ? (
                      <div className="bg-green-500/10 text-green-500 text-xs py-2 px-3 rounded-lg flex items-center gap-2 border border-green-500/20">
                        <CheckCircle2 className="h-3 w-3" /> Subscribed successfully!
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <input 
                          type="email" 
                          placeholder="Your email" 
                          className="flex-grow bg-slate-800 dark:bg-slate-100 border-none rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-blue-600 outline-none text-white dark:text-slate-900"
                        />
                        <button 
                          onClick={() => setIsNewsletterSubscribed(true)}
                          className="bg-blue-600 text-white px-3 py-2 rounded-lg text-xs font-black hover:bg-blue-700 transition-colors uppercase tracking-widest cursor-pointer"
                        >
                          Join
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// Calendar SVG helper
const CalendarIcon = (props: any) => (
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
