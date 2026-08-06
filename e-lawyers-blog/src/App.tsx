import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate, useLocation, Routes, Route, useSearchParams } from 'react-router-dom';
import TeamMemberPage from './components/TeamMemberPage';
import Careers from './components/Careers';
import { 
  Search, BookOpen, Scale, FileText, Building, Briefcase, Users, Receipt,
  PieChart, GraduationCap, Clock, AlertCircle, FileCheck, ChevronRight,
  ChevronLeft, ChevronDown, ChevronUp, ArrowLeft, ArrowUp, Sparkles, Loader2,
  Bot, MessageSquare, PenTool, Send, FileSignature, Calendar, User, Tag,
  MoreHorizontal, MoreVertical, Home, PhoneCall, X, Languages, ListChecks,
  ShieldCheck, Calculator, RefreshCw, Filter, Moon, Sun, Mail, Globe,
  MessageCircle, Linkedin, Facebook, Instagram, Twitter, Bookmark, Zap, Share2
} from 'lucide-react';

import { categories, blogData as staticBlogData, members, categoryImages } from './data';
import { serviceCategories } from './servicesData';
import Team from './Team';
import AdminPanel from './components/AdminPanel';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfService from './components/TermsOfService';
import AboutUs from './components/AboutUs';
import Footer from './components/Footer';
import WhatsAppWidget from './components/WhatsAppWidget';
import { SelectionTranslator } from './components/SelectionTranslator';
import { Type } from "@google/genai";
import { motion, AnimatePresence } from 'motion/react';
import { Helmet } from 'react-helmet-async';

// Extracted helpers, components and hooks
import { LegalTermWithTooltip, HighlightLegalTerms, HighlightHtmlContent } from './components/LegalTooltip';
import { BlogCard, BlogCardSkeleton, optimizeUnsplashUrl } from './components/BlogCard';
import { FilterPanel } from './components/FilterPanel';
import { SearchBar } from './components/SearchBar';
import { HomePage } from './pages/HomePage';
import { PostPage } from './pages/PostPage';
import { useBlogData, cosineSimilarity } from './hooks/useBlogData';

const SITE_URL = "https://blog.elawyersbd.com";

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const isTeamMemberPage = location.pathname.startsWith('/team/') || (location.pathname.startsWith('/our-team/') && location.pathname !== '/our-team');
  const isAdminPage = location.pathname === '/admin' || location.pathname === '/admin-panel';
  const [activeTab, setActiveTab] = useState("home"); // home, post, team, careers, reading-list, privacy, terms, about
  const [selectedPost, setSelectedPost] = useState<any>(null);

  // Core posts state, Fuse.js search state, pagination, and filter values managed by custom hook
  const blogDataState = useBlogData();
  const {
    customBlogPosts,
    setCustomBlogPosts,
    blogData,
    isLoadingPosts,
    searchQuery,
    setSearchQuery,
    suggestions,
    showSuggestions,
    setShowSuggestions,
    selectedCategory,
    setSelectedCategory,
    currentPage,
    setCurrentPage,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    selectedTags,
    toggleTag,
    isSemanticOnly,
    setIsSemanticOnly,
    allTags,
    filteredPosts,
    currentPosts,
    totalPages,
    paginate,
    clearAllFilters,
    isSemanticSearching,
    debouncedSearchQuery,
    queryEmbedding,
    postEmbeddings,
    setPostEmbeddings,
    suggestionRef,
    searchInputRef
  } = blogDataState;

  // --- Admin Login State ---
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => 
    sessionStorage.getItem('is_admin_authenticated') === 'true'
  );
  const [adminUserId, setAdminUserId] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setIsLoggingIn(true);
    
    try {
      const isLocal = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
      const apiEndpoint = isLocal ? "/api/admin/login" : "https://elawyersbd.com/api/admin/login";

      const response = await fetch(apiEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: adminUserId, password: adminPassword })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setIsAdminAuthenticated(true);
        sessionStorage.setItem('is_admin_authenticated', 'true');
        sessionStorage.setItem('admin_user_id', adminUserId);
        sessionStorage.setItem('admin_password', adminPassword);
        setLoginError("");
      } else {
        setLoginError(data.error || "Invalid User ID or Password. Please try again.");
      }
    } catch (err) {
      console.error("Login error:", err);
      setLoginError("Failed to connect to authentication server.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const [selectedLanguage, setSelectedLanguage] = useState("en"); // en, bn

  // --- Mobile Menu State ---
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // --- Accessibility: Focus Trap for Mobile Menu ---
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      const focusableElements = mobileMenuRef.current?.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusableElements || focusableElements.length === 0) return;

      const firstElement = focusableElements[0] as HTMLElement;
      const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    
    // Auto-focus first element
    const firstFocusable = mobileMenuRef.current?.querySelector('button, [href]') as HTMLElement;
    firstFocusable?.focus();

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);

  // --- Gemini AI State ---
  const [aiScenario, setAiScenario] = useState("");
  const [aiScenarioResponse, setAiScenarioResponse] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiError, setAiError] = useState("");
  
  const [simplifiedText, setSimplifiedText] = useState("");
  const [isSimplifying, setIsSimplifying] = useState(false);
  const [showSimplified, setShowSimplified] = useState(false);

  const [bengaliTranslation, setBengaliTranslation] = useState("");
  const [dynamicTranslations, setDynamicTranslations] = useState<Record<number, any>>({});
  const [isTranslating, setIsTranslating] = useState(false);

  const [planDetails, setPlanDetails] = useState("");
  const [actionPlan, setActionPlan] = useState("");
  const [isPlanning, setIsPlanning] = useState(false);

  const [postQuestion, setPostQuestion] = useState("");
  const [postAnswer, setPostAnswer] = useState("");
  const [isAsking, setIsAsking] = useState(false);
  const [postFaqs, setPostFaqs] = useState<Record<number, { question: string, answer: string }[]>>({});
  const [isGeneratingFaqs, setIsGeneratingFaqs] = useState(false);

  const [draftPrompt, setDraftPrompt] = useState("");
  const [draftResult, setDraftResult] = useState("");
  const [isDrafting, setIsDrafting] = useState(false);

  const [reviewText, setReviewText] = useState("");
  const [reviewResult, setReviewResult] = useState("");
  const [isReviewing, setIsReviewing] = useState(false);

  const [showShareToast, setShowShareToast] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [sharingPost, setSharingPost] = useState<any>(null);
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [isInsightLoading, setIsInsightLoading] = useState(false);
  const [isNewsletterSubscribed, setIsNewsletterSubscribed] = useState(false);
  const [shareCounts, setShareCounts] = useState<Record<number, number>>({});

  const [prepDetails, setPrepDetails] = useState("");
  const [prepResult, setPrepResult] = useState("");
  const [isPrepping, setIsPrepping] = useState(false);

  const [aiRelatedArticles, setAiRelatedArticles] = useState<Record<number, { title: string, description: string }[]>>({});
  const [isGeneratingRelated, setIsGeneratingRelated] = useState(false);

  // --- Reading List State ---
  const [readingList, setReadingList] = useState<number[]>(() => {
    const saved = localStorage.getItem('readingList');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('readingList', JSON.stringify(readingList));
  }, [readingList]);

  const toggleReadingList = (postId: number) => {
    setReadingList(prev => 
      prev.includes(postId) 
        ? prev.filter(id => id !== postId) 
        : [...prev, postId]
    );
  };

  const [aiImages, setAiImages] = useState<Record<number, string[]>>({});
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [generatingIds, setGeneratingIds] = useState<Set<string>>(new Set());
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [imageStyle, setImageStyle] = useState("Professional Editorial");
  const [imageElements, setImageElements] = useState("");
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : false; // Default to light theme
  });
  const [activeSection, setActiveSection] = useState("");
  const [isReadabilityMode, setIsReadabilityMode] = useState(false);
  const [isMobileCategoriesOpen, setIsMobileCategoriesOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [isSubmittingQuote, setIsSubmittingQuote] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [quoteForm, setQuoteForm] = useState({
    requestCode: "",
    date: new Date().toISOString().split('T')[0],
    serviceHead: "",
    subhead: "",
    query: "",
    name: "",
    email: "",
    phone: "",
    preferredTime: ""
  });

  const handleSubmitQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingQuote(true);
    
    const scriptUrl = (import.meta as any).env.VITE_GOOGLE_SCRIPT_URL;
    
    if (!scriptUrl) {
      console.error("Google Script URL not configured.");
      setTimeout(() => {
        setSubmitSuccess(true);
        setTimeout(() => {
          setIsQuoteModalOpen(false);
          setSubmitSuccess(false);
          setQuoteForm({
            requestCode: "",
            date: new Date().toISOString().split('T')[0],
            serviceHead: "",
            subhead: "",
            query: "",
            name: "",
            email: "",
            phone: "",
            preferredTime: ""
          });
          setIsSubmittingQuote(false);
        }, 2000);
      }, 1500);
      return;
    }

    try {
      await fetch(scriptUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(quoteForm),
      });

      setSubmitSuccess(true);
      setTimeout(() => {
        setIsQuoteModalOpen(false);
        setSubmitSuccess(false);
        setQuoteForm({
          requestCode: "",
          date: new Date().toISOString().split('T')[0],
          serviceHead: "",
          subhead: "",
          query: "",
          name: "",
          email: "",
          phone: "",
          preferredTime: ""
        });
      }, 2000);
    } catch (error) {
      console.error("Error submitting quote:", error);
      alert("There was an error submitting your request. Please try again.");
    } finally {
      setIsSubmittingQuote(false);
    }
  };

  const generateRequestCode = () => {
    const random = Math.floor(10000 + Math.random() * 90000);
    return `REQ-${random}`;
  };

  useEffect(() => {
    if (isQuoteModalOpen) {
      setQuoteForm(prev => ({
        ...prev,
        requestCode: generateRequestCode(),
        date: new Date().toISOString().split('T')[0]
      }));
    }
  }, [isQuoteModalOpen]);

  const [activeToolkit, setActiveToolkit] = useState<string | null>(null);

  const mainAppUrl = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? (import.meta.env.VITE_MAIN_APP_URL || 'http://localhost:3002')
    : 'https://elawyersbd.com';

  const relatedServices = useMemo(() => {
    if (!selectedPost) return [];
    const services: Record<string, { title: string, icon: any }[]> = {
      "Corporate Law": [
        { title: "Company Registration", icon: Building },
        { title: "RJSC Compliance", icon: FileCheck },
        { title: "Trade License Support", icon: FileSignature }
      ],
      "Taxation": [
        { title: "Income Tax Filing", icon: Calculator },
        { title: "VAT Registration", icon: FileSignature },
        { title: "Tax Planning", icon: Briefcase }
      ],
      "Labor Law": [
        { title: "HR Policy Audit", icon: Users },
        { title: "Labor Court Support", icon: ShieldCheck },
        { title: "Compliance Training", icon: BookOpen }
      ],
      "Intellectual Property": [
        { title: "Trademark Filing", icon: PenTool },
        { title: "Copyright Protection", icon: ShieldCheck },
        { title: "Patent Search", icon: Search }
      ],
      "Real Estate": [
        { title: "Deed Verification", icon: FileCheck },
        { title: "Land Registration", icon: Home },
        { title: "Property Dispute", icon: AlertCircle }
      ],
      "Banking & Finance": [
        { title: "Loan Documentation", icon: FileSignature },
        { title: "Banking Compliance", icon: ShieldCheck },
        { title: "Financial Advisory", icon: Briefcase }
      ],
      "All": [
        { title: "Legal Consultation", icon: MessageSquare },
        { title: "Document Review", icon: FileText },
        { title: "Compliance Audit", icon: ListChecks }
      ]
    };
    return services[selectedPost.category] || services["All"];
  }, [selectedPost]);

  const currentAuthor = useMemo(() => {
    if (!selectedPost) return null;
    return members.find(m => m.name === selectedPost.author) || members[0];
  }, [selectedPost]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  useEffect(() => {
    if (activeTab !== "post" || !selectedPost) return;

    const sections = ["guidelines", "deadlines", "rates", "requirements", "process", "infographics", "penalties", "faqs", "related-guides"];
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px",
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, [activeTab, selectedPost]);

  useEffect(() => {
    const generateFaqs = async () => {
      if (!selectedPost || postFaqs[selectedPost.id]) return;
      
      setIsGeneratingFaqs(true);
      try {
        const isLocal = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
        const apiEndpoint = isLocal ? "/api/gemini" : "https://elawyersbd.com/api/gemini";

        const response = await fetch(apiEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            prompt: `Generate 3-5 common FAQs with concise answers for a blog post titled "${selectedPost.title}". The intro is: "${selectedPost.intro}".`,
            systemInstruction: "You are a legal assistant helping to generate FAQs for a legal blog.",
            useSearch: false,
            schema: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  answer: { type: Type.STRING }
                },
                required: ["question", "answer"]
              }
            }
          })
        });

        if (!response.ok) {
          throw new Error("Failed to generate FAQs");
        }

        const data = await response.json();
        if (data.text) {
          const faqs = JSON.parse(data.text);
          setPostFaqs(prev => ({ ...prev, [selectedPost.id]: faqs }));
        }
      } catch (error) {
        console.error("Error generating FAQs:", error);
      } finally {
        setIsGeneratingFaqs(false);
      }
    };

    if (activeTab === "post" && selectedPost) {
      generateFaqs();
    }
  }, [selectedPost, activeTab]);

  useEffect(() => {
    const handleScroll = () => {
      if (activeTab === "post" && selectedPost) {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (totalHeight <= 0) {
          setScrollProgress(100);
        } else {
          const progress = Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100));
          setScrollProgress(progress);
        }
      }
      
      if (window.scrollY > 500) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }

      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeTab, selectedPost]);

  // --- Gemini API Call Implementation ---
  const callGemini = async (prompt: string, systemInstruction: string, useSearch: boolean = false, schema: any = null) => {
    const maxRetries = 3;
    let retries = 0;
    
    while (retries < maxRetries) {
      try {
        const isLocal = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
        const apiEndpoint = isLocal ? "/api/gemini" : "https://elawyersbd.com/api/gemini";

        const response = await fetch(apiEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt, systemInstruction, useSearch, schema })
        });

        if (!response.ok) {
          const errData = await response.json();
          throw new Error(errData.error || "Failed to generate content via backend");
        }

        const data = await response.json();
        const text = data.text || "";

        if (schema) {
          try {
            return JSON.parse(text || "{}");
          } catch (e) {
            const cleanText = text.replace(/```json\n?|```/g, '').trim();
            return JSON.parse(cleanText);
          }
        }
        return text;
      } catch (error: any) {
        const isQuotaError = error?.message?.includes("429") || 
                           error?.status === 429 || 
                           error?.message?.includes("RESOURCE_EXHAUSTED");
        
        if (isQuotaError && retries < maxRetries - 1) {
          retries++;
          const delay = 2000 * Math.pow(2, retries - 1);
          console.warn(`Gemini API Quota exceeded. Retrying in ${delay}ms... (Attempt ${retries}/${maxRetries})`);
          await new Promise(resolve => setTimeout(resolve, delay));
          continue;
        }
        
        console.error("Gemini Proxy Error:", error);
        throw error;
      }
    }
  };

  const handleAnalyzeScenario = async () => {
    setIsAnalyzing(true);
    setAiError("");
    setAiScenarioResponse(null);
    try {
      const systemInstruction = `You are a legal and business compliance expert in Bangladesh. 
      Analyze the user's business scenario and:
      1. Provide a brief analysis of the legal requirements.
      2. Recommend the most relevant topic ID from the provided list if any match.
      3. Provide a list of credible sources (URLs) used for this analysis.
      
      Use Google Search to find the most up-to-date legal requirements and compliance standards in Bangladesh for the user's specific scenario.
      
      Available Topic IDs and Titles:
      ${blogData.map(p => `${p.id}: ${p.title}`).join('\n')}
      
      Return the response in JSON format:
      {
        "analysis": "string",
        "recommendedTopicId": number | null,
        "sources": ["string"]
      }`;

      const res = await callGemini(
        `Scenario: ${aiScenario}`,
        systemInstruction,
        true,
        {
          type: "OBJECT",
          properties: {
            analysis: { type: "STRING" },
            recommendedTopicId: { type: "NUMBER", nullable: true },
            sources: { type: "ARRAY", items: { type: "STRING" } }
          },
          required: ["analysis", "recommendedTopicId", "sources"]
        }
      );

      if (res) {
        setAiScenarioResponse(JSON.parse(res));
      }
    } catch (err) {
      setAiError("Failed to analyze scenario. Please try again.");
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSimplify = async () => {
    if (!selectedPost) return;
    setIsSimplifying(true);
    try {
      const systemInstruction = "You are an expert legal summarizer. Translate complex Bangladeshi legal text into simple, easy-to-understand everyday language (Explain Like I'm 5). Use bullet points for readability.";
      const prompt = `Simplify this legal guide:\n\nTitle: ${selectedPost.title}\nGuidelines: ${selectedPost.guidelines}\nDeadlines: ${selectedPost.deadlines}\nProcess: ${selectedPost.process.join(" ")}\nPenalties: ${selectedPost.penalties}\n\nProvide a simplified summary in plain English. Focus on the most important actions the user needs to take.`;
      
      const result = await callGemini(prompt, systemInstruction);
      setSimplifiedText(result || "");
    } catch (err) {
      setSimplifiedText("Sorry, I couldn't simplify this right now. Please try again later.");
    } finally {
      setIsSimplifying(false);
    }
  };

  const handleTranslate = async () => {
    if (!selectedPost) return;
    setIsTranslating(true);
    try {
      const systemInstruction = "You are an expert legal translator from Bangladesh. Translate the provided English legal guide into clear, formal, and accurate Bengali (Bangla). Ensure legal terms make sense in the local context. Maintain a professional tone. Return the translation as a structured JSON object.";
      
      const schema = {
        type: "object",
        properties: {
          title: { type: "string" },
          intro: { type: "string" },
          guidelines: { type: "string" },
          deadlines: { type: "string" },
          rates: { type: "string" },
          documents: { type: "string" },
          process: { type: "array", items: { type: "string" } },
          caseStudy: { type: "string" },
          penalties: { type: "string" }
        },
        required: ["title", "intro", "guidelines", "deadlines", "rates", "documents", "process", "caseStudy", "penalties"]
      };

      const prompt = `Translate this legal guide into Bengali:\n\nTitle: ${selectedPost.title}\nIntro: ${selectedPost.intro}\nGuidelines: ${selectedPost.guidelines}\nDeadlines: ${selectedPost.deadlines}\nRates: ${selectedPost.rates}\nDocuments: ${selectedPost.documents}\nProcess: ${selectedPost.process.join(". ")}\nCase Study: ${selectedPost.caseStudy}\nPenalties: ${selectedPost.penalties}`;
      
      const result = await callGemini(prompt, systemInstruction, false, schema);
      if (result) {
        setDynamicTranslations(prev => ({
          ...prev,
          [selectedPost.id]: result
        }));
      }
      setSelectedLanguage("bn");
    } catch (err) {
      console.error("Translation error:", err);
      setBengaliTranslation("দুঃখিত, অনুবাদ করা সম্ভব হয়নি। (Sorry, translation failed.)");
    } finally {
      setIsTranslating(false);
    }
  };

  const handleActionPlan = async () => {
    if (!selectedPost || !planDetails.trim()) return;
    setIsPlanning(true);
    setActionPlan("");
    try {
      const systemInstruction = "You are a highly organized legal project manager. Create a practical, step-by-step checklist/action plan based on the user's specific timeline/details and the provided legal process. Use Google Search to verify current legal timelines, deadlines, and active statutory circulars, gazettes, and NBR SROs (Statutory Rules & Orders) in Bangladesh. Use markdown formatting with checkboxes (- [ ]).";
      const prompt = `Legal Context: ${selectedPost.title}\nProcess: ${selectedPost.process.join(" ")}\nPenalties: ${selectedPost.penalties}\nDeadlines: ${selectedPost.deadlines}\n\nUser's specific situation/timeline: ${planDetails}\n\nCreate a clear, bulleted action plan with recommended estimated deadlines for this user.`;
      const result = await callGemini(prompt, systemInstruction, true);
      setActionPlan(result || "");
    } catch (err) {
      setActionPlan("Sorry, I couldn't generate the action plan. Please try again.");
    } finally {
      setIsPlanning(false);
    }
  };

  const handleReviewDocument = async () => {
    if (!selectedPost || !reviewText.trim()) return;
    setIsReviewing(true);
    setReviewResult("");
    try {
      const systemInstruction = "You are an expert Bangladeshi legal compliance auditor. Review the user's draft document against the provided legal guidelines and the latest regulations in Bangladesh. Highlight what is missing, identify compliance risks, and provide constructive feedback using bullet points. Use Google Search to verify the most current regulatory requirements, including active NBR SROs, income tax guidelines, and government gazettes.";
      const prompt = `Legal Context: ${selectedPost.title}\nGuidelines: ${selectedPost.guidelines}\nMandatory Documents: ${selectedPost.documents}\n\nUser's Document Draft/Excerpt:\n"${reviewText}"\n\nPlease review this draft against the rules and current Bangladeshi law.`;
      const result = await callGemini(prompt, systemInstruction, true);
      setReviewResult(result || "");
    } catch (err) {
      setReviewResult("Sorry, I couldn't review the document. Please try again.");
    } finally {
      setIsReviewing(false);
    }
  };

  const handlePrepQuestions = async () => {
    if (!selectedPost) return;
    setIsPrepping(true);
    setPrepResult("");
    try {
      const systemInstruction = "You are a strategic legal advisor in Bangladesh. Generate 3 to 5 critical, highly specific questions the user MUST ask their lawyer during a consultation regarding this legal topic. Use Google Search to find the most recent legal precedents, common pitfalls, active NBR SROs, or emerging regulatory risks related to this topic in Bangladesh. Focus on uncovering hidden costs, obscure risks, and protective strategies. Format as a bulleted list.";
      const prompt = `Legal Topic: ${selectedPost.title}\nGuidelines: ${selectedPost.guidelines}\n\nUser's Specific Context (if any): ${prepDetails}\n\nBased on this, what are the most crucial questions they should ask their consultant/lawyer to protect themselves?`;
      const result = await callGemini(prompt, systemInstruction, true);
      setPrepResult(result || "");
    } catch (err) {
      setPrepResult("Sorry, I couldn't generate the questions. Please try again.");
    } finally {
      setIsPrepping(false);
    }
  };

  const handleAskQuestion = async () => {
    if (!selectedPost || !postQuestion.trim()) return;
    setIsAsking(true);
    setPostAnswer("");
    try {
      const systemInstruction = "You are a helpful legal assistant in Bangladesh. Answer the user's question based on the provided legal guide context. If the answer is not in the guide, use Google Search to find the most up-to-date and accurate information regarding Bangladeshi laws and regulations, paying close attention to relevant NBR SROs, income tax guidelines, VAT circulars, and official government gazettes. Always cite your sources if you use external information.";
      const prompt = `Context Guide - ${selectedPost.title}:\nGuidelines: ${selectedPost.guidelines}\nDeadlines: ${selectedPost.deadlines}\nProcess: ${selectedPost.process.join(" ")}\nPenalties: ${selectedPost.penalties}\n\nUser Question: ${postQuestion}\n\nAnswer the question accurately. Use the context guide first, then search if needed.`;
      const result = await callGemini(prompt, systemInstruction, true);
      setPostAnswer(result || "");
    } catch (err) {
      setPostAnswer("Sorry, I encountered an error. Please try again.");
    } finally {
      setIsAsking(false);
    }
  };

  const handleGenerateRelatedArticles = async () => {
    if (!selectedPost || aiRelatedArticles[selectedPost.id]) return;
    setIsGeneratingRelated(true);
    try {
      const systemInstruction = "You are a legal content strategist. Based on the current blog post's title, category, and tags, suggest 3-5 highly relevant 'Next Steps' or 'Related Reading' article topics that would benefit the user. For each suggestion, provide a catchy title and a 1-sentence description of what the article would cover. Return the result as a JSON array of objects with 'title' and 'description' keys.";
      const prompt = `Current Article: ${selectedPost.title}\nCategory: ${selectedPost.category}\nTags: ${selectedPost.tags.join(", ")}\n\nGenerate 3-5 related article suggestions.`;
      
      const res = await callGemini(
        prompt, 
        systemInstruction, 
        false, 
        {
          type: "object",
          properties: {
            suggestions: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  title: { type: "string" },
                  description: { type: "string" }
                },
                required: ["title", "description"]
              }
            }
          },
          required: ["suggestions"]
        }
      );

      if (res) {
        const parsed = JSON.parse(res);
        setAiRelatedArticles(prev => ({ ...prev, [selectedPost.id]: parsed.suggestions }));
      }
    } catch (err) {
      console.error("Failed to generate related articles:", err);
    } finally {
      setIsGeneratingRelated(false);
    }
  };

  useEffect(() => {
    if (selectedPost) {
      setQuotaExceeded(false);
      if (!aiImages[selectedPost.id] && !isGeneratingImage) {
        handleGenerateAiImage();
      }
      if (!aiRelatedArticles[selectedPost.id] && !isGeneratingRelated) {
        handleGenerateRelatedArticles();
      }
    }
  }, [selectedPost]);

  const handleDraftDocument = async () => {
    if (!selectedPost || !draftPrompt.trim()) return;
    setIsDrafting(true);
    setDraftResult("");
    try {
      const systemInstruction = "You are an expert legal drafter. Create professional, well-formatted document templates (letters, notices, emails) based on the user's request and the legal context. Use Google Search to find the most current and standard legal templates or required clauses for such documents in Bangladesh, cross-referencing with active NBR SROs and regulatory guidelines. Use placeholders like [Company Name], [Address], or [Date] where appropriate.";
      const prompt = `Legal Context: ${selectedPost.title}\n\nUser Request: ${draftPrompt}\n\nPlease draft the requested document template. Make it professional and ready to use.`;
      const result = await callGemini(prompt, systemInstruction, true);
      setDraftResult(result || "");
    } catch (err) {
      setDraftResult("Sorry, I couldn't generate the draft. Please try again.");
    } finally {
      setIsDrafting(false);
    }
  };

  const handleGenerateAiImage = async (postToGen?: any, index: number = 0) => {
    const post = postToGen || selectedPost;
    if (!post) return;

    const genKey = `${post.id}-${index}`;
    if (generatingIds.has(genKey)) return;

    setGeneratingIds(prev => new Set(prev).add(genKey));
    setIsGeneratingImage(true);
    setQuotaExceeded(false);
    
    try {
      const prompt = `A professional, high-quality ${imageStyle} illustration for a legal blog post titled "${post.title}". 
      Context: ${post.intro}. 
      ${imageElements ? `Incorporate these specific visual elements: ${imageElements}.` : ""}
      The image should be sophisticated, clean, and suitable for a high-end legal consultancy firm in Bangladesh. 
      Avoid any text, letters, or numbers in the image. 
      Use a professional color palette (blues, slates, golds, or deep greens). 
      Lighting should be cinematic and balanced. 
      Resolution: 4k, professional photography or high-end digital art style.`;

      const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1024&height=576&nologo=true&seed=${Math.floor(Math.random() * 1000000)}`;

      setAiImages(prev => {
        const currentImages = [...(prev[post.id] || [])];
        while (currentImages.length <= index) {
          currentImages.push("");
        }
        currentImages[index] = url;
        return {
          ...prev,
          [post.id]: currentImages
        };
      });

    } catch (error: any) {
      console.error("Image Generation Error:", error);
    } finally {
      setIsGeneratingImage(false);
      setGeneratingIds(prev => {
        const next = new Set(prev);
        next.delete(genKey);
        return next;
      });
    }
  };

  const getRelatedPosts = () => {
    if (!selectedPost) return [];
    
    const postsWithScores = blogData
      .filter(post => post.id !== selectedPost.id)
      .map(post => {
        let score = 0;
        
        if (Object.keys(postEmbeddings).length > 0 && postEmbeddings[selectedPost.id]) {
          score += cosineSimilarity(postEmbeddings[selectedPost.id], postEmbeddings[post.id] || []) * 10;
        }
        
        const sharedTags = post.tags.filter((tag: string) => selectedPost.tags.includes(tag));
        score += sharedTags.length * 2;
        
        if (post.category === selectedPost.category) {
          score += 5;
        }
        
        return { ...post, relevanceScore: score };
      });

    return postsWithScores
      .sort((a, b) => b.relevanceScore - a.relevanceScore)
      .slice(0, 5);
  };

  const getYouMayLikePosts = () => {
    if (!selectedPost) return [];
    const categoriesList = categories.filter(c => c !== "All" && c !== selectedPost.category);
    return categoriesList
      .map(cat => blogData.find(p => p.category === cat))
      .filter(Boolean)
      .slice(0, 5);
  };

  const handleShare = (post: any) => {
    setSharingPost(post);
    setIsShareModalOpen(true);
  };

  const executeShare = async (platform: 'facebook' | 'twitter' | 'linkedin' | 'whatsapp' | 'instagram' | 'mail' | 'copy', post: any) => {
    if (!post) return;
    
    const url = window.location.origin + '/' + encodeURIComponent(post.title);
    const title = post.title;
    const excerpt = post.intro.length > 120 ? post.intro.substring(0, 120) + '...' : post.intro;
    const shareText = `${title}\n\n${excerpt}`;
    const fullShareText = `${shareText}\n\nRead more at: ${url}`;

    setShareCounts(prev => ({
      ...prev,
      [post.id]: (prev[post.id] || 0) + 1
    }));

    switch (platform) {
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(shareText)}`, '_blank');
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'linkedin':
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'whatsapp':
        window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(fullShareText)}`, '_blank');
        break;
      case 'instagram':
        copyToClipboard(fullShareText);
        break;
      case 'mail':
        window.open(`mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(fullShareText)}`, '_blank');
        break;
      case 'copy':
        copyToClipboard(fullShareText);
        break;
    }
    setIsShareModalOpen(false);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setShowShareToast(true);
      setTimeout(() => setShowShareToast(false), 3000);
    });
  };

  useEffect(() => {
    let path = decodeURIComponent(location.pathname.substring(1));
    
    if (path.startsWith('post/')) {
      path = path.substring(5);
    }

    if (path === 'our-team' || path === 'team') {
      setActiveTab("team");
      setSelectedPost(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (path === 'reading-list') {
      setActiveTab("reading-list");
      setSelectedPost(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (path === 'admin' || path === 'admin-panel') {
      setActiveTab("admin");
      setSelectedPost(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (path) {
      const post = blogData.find(p => String(p.id) === path || p.title === path);
      if (post) {
        setSelectedPost(post);
        setActiveTab("post");
        setScrollProgress(0);
        setSimplifiedText("");
        setBengaliTranslation("");
        setPostQuestion("");
        setPostAnswer("");
        setDraftPrompt("");
        setDraftResult("");
        setPlanDetails("");
        setActionPlan("");
        setReviewText("");
        setReviewResult("");
        setPrepDetails("");
        setPrepResult("");
        setAiScenario("");
        setAiScenarioResponse(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        generateAIInsight(post);
      } else {
        setSelectedPost(null);
        setActiveTab("home");
      }
    } else {
      setSelectedPost(null);
      setActiveTab("home");
    }
  }, [location.pathname, blogData]);

  const generateAIInsight = async (post: any) => {
    if (!post) return;
    setIsInsightLoading(true);
    setAiInsight(null);
    try {
      const isLocal = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
      const apiEndpoint = isLocal ? "/api/insight" : "https://elawyersbd.com/api/insight";

      const response = await fetch(apiEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category: post.category, title: post.title })
      });

      if (!response.ok) {
        throw new Error("Failed to fetch legal insight");
      }

      const data = await response.json();
      setAiInsight(data.insight || "Consult with E-Lawyers for personalized expert guidance.");
    } catch (error) {
      console.error("AI Insight Error:", error);
      setAiInsight("Expert legal advice is just a consultation away. Book your session today.");
    } finally {
      setIsInsightLoading(false);
    }
  };

  const handleReadMore = (post: any) => {
    navigate(`/${encodeURIComponent(post.title)}`);
    generateAIInsight(post);
  };

  const handleBack = () => {
    navigate('/');
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    if (selectedLanguage === 'bn' && selectedPost && !selectedPost.bengali && !dynamicTranslations[selectedPost.id] && !bengaliTranslation && !isTranslating) {
      handleTranslate();
    }
  }, [selectedPost, selectedLanguage, isTranslating, dynamicTranslations]);

  const handleTagClick = (tag: string) => {
    handleBack();
    setSearchQuery(tag);
    setSelectedCategory("All");
    setCurrentPage(1);
  };

  const switchLanguage = (lang: string) => {
    if (lang === 'bn' && !selectedPost?.bengali && !dynamicTranslations[selectedPost?.id] && !bengaliTranslation) {
      handleTranslate();
    } else {
      setSelectedLanguage(lang);
    }
  };

  // --- Global Redirection for Keywords ---
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const text = target.innerText || target.textContent || "";
      const keywords = ["appointment", "consultation"];
      
      const hasKeyword = keywords.some(k => text.toLowerCase().includes(k));
      const isLink = target.closest('a');
      
      if (hasKeyword && !isLink) {
        if (text.length < 100 || target.tagName === 'BUTTON' || target.tagName === 'SPAN') {
          window.open(`${mainAppUrl}/contact`, "_blank");
        }
      }
    };

    window.addEventListener('click', handleGlobalClick);
    return () => window.removeEventListener('click', handleGlobalClick);
  }, []);

  useEffect(() => {
    const generateEmbeddings = async () => {
      console.log("Mocked generateEmbeddings to prevent API calls");
    };
    generateEmbeddings();
  }, []);

  if (isAdminPage) {
    if (!isAdminAuthenticated) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white relative overflow-hidden font-sans">
          <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-700/25 rounded-full blur-[120px] animate-[pulse_6s_ease-in-out_infinite]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] animate-[pulse_8s_ease-in-out_infinite]" style={{ animationDelay: '2s' }} />

          <Helmet>
            <title>Login | E-Lawyers Editorial Panel</title>
          </Helmet>

          <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
            className="relative z-10 w-full max-w-md p-8 m-4 rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-2xl shadow-2xl flex flex-col items-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-blue-600/10 border border-blue-500/30 flex items-center justify-center mb-6 shadow-lg shadow-blue-500/10">
              <PenTool className="h-8 w-8 text-blue-400" />
            </div>

            <h2 className="text-2xl font-black text-center mb-1 text-white tracking-tight">Editorial Space</h2>
            <p className="text-xs text-slate-400 font-medium tracking-wide uppercase mb-8">Access restricted to authorized editors</p>

            <form onSubmit={handleAdminLogin} className="w-full space-y-5">
              {loginError && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3.5 bg-red-500/10 border border-red-500/25 rounded-xl flex items-start gap-2.5 text-xs text-red-300 font-bold"
                >
                  <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
                  <span>{loginError}</span>
                </motion.div>
              )}

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">User ID</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500 group-focus-within:text-blue-400 transition-colors">
                    <User className="h-4 w-4" />
                  </div>
                  <input 
                    required
                    type="text" 
                    placeholder="Enter User ID"
                    className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all placeholder:text-slate-500 text-white font-bold"
                    value={adminUserId}
                    onChange={(e) => setAdminUserId(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Password</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500 group-focus-within:text-blue-400 transition-colors">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <input 
                    required
                    type="password" 
                    placeholder="••••••"
                    className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all placeholder:text-slate-500 text-white font-bold"
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoggingIn}
                className="w-full py-3.5 mt-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl font-black text-xs uppercase tracking-widest transition-all shadow-xl shadow-blue-500/10 hover:shadow-indigo-500/20 active:scale-95 disabled:opacity-75 cursor-pointer flex items-center justify-center gap-2"
              >
                {isLoggingIn ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Verifying...
                  </>
                ) : (
                  <>
                    <span>Enter Workspace</span>
                    <ChevronRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>

            <button
              onClick={() => navigate('/')}
              className="mt-8 text-xs font-bold text-slate-400 hover:text-white flex items-center gap-1.5 transition-all bg-white/5 hover:bg-white/10 px-4 py-2 rounded-xl border border-white/5"
            >
              <ArrowLeft className="h-3 w-3" /> Back to Blog Homepage
            </button>
          </motion.div>

          <SelectionTranslator />
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200">
        <Helmet>
          <title>E-Lawyers Editorial &amp; Review Panel</title>
          <meta name="description" content="AI-powered content management workspace for publishing certified Bangladeshi legal guides." />
        </Helmet>
        <AdminPanel 
          customBlogPosts={customBlogPosts} 
          setCustomBlogPosts={setCustomBlogPosts}
          setActiveTab={setActiveTab}
          setSelectedPost={setSelectedPost}
          staticBlogData={staticBlogData}
        />
        <SelectionTranslator />
      </div>
    );
  }

  if (isTeamMemberPage) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
        <Routes>
          <Route path="/team/:id" element={<TeamMemberPage />} />
          <Route path="/our-team/:name" element={<TeamMemberPage />} />
        </Routes>
        <AnimatePresence>
          {isMobileFiltersOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[110] flex items-end sm:items-center justify-center p-4"
              onClick={() => setIsMobileFiltersOpen(false)}
            >
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                className="bg-white dark:bg-slate-900 w-full max-w-md rounded-t-[2rem] sm:rounded-[2rem] p-8 shadow-2xl relative"
                onClick={e => e.stopPropagation()}
              >
                <div className="w-12 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full mx-auto mb-6 sm:hidden" />
                <div className="absolute top-6 right-6">
                  <button onClick={() => setIsMobileFiltersOpen(false)} className="p-2 rounded-full bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-slate-600 transition-colors">
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <div className="max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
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
                <div className="mt-8">
                  <button 
                    onClick={() => setIsMobileFiltersOpen(false)}
                    className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-lg shadow-blue-200 dark:shadow-none hover:bg-blue-700 transition-colors"
                  >
                    Apply Filters
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        <SelectionTranslator />
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-800 dark:text-slate-200 pb-20 md:pb-0 relative transition-colors duration-300 ${!isReadabilityMode ? 'pt-24 sm:pt-28' : ''}`}>
      <Helmet>
        <title>{selectedPost ? `${selectedPost.title} | E-Lawyers` : 'E-Lawyers | Legal & Business Consultancy in Bangladesh'}</title>
        <meta name="description" content={selectedPost ? selectedPost.intro : 'Expert legal, corporate, and tax consultancy services in Bangladesh. Get professional advice on company registration, tax compliance, and more.'} />
        <meta property="og:title" content={selectedPost ? selectedPost.title : 'E-Lawyers | Legal & Business Consultancy'} />
        <meta property="og:description" content={selectedPost ? selectedPost.intro : 'Professional legal and business solutions in Bangladesh.'} />
        <meta property="og:type" content={selectedPost ? 'article' : 'website'} />
        <meta property="og:url" content={selectedPost ? `${SITE_URL}/post/${selectedPost.id}` : SITE_URL} />
        {selectedPost && selectedPost.images && selectedPost.images[0] && (
          <meta property="og:image" content={selectedPost.images[0]} />
        )}
        <link rel="canonical" href={selectedPost ? `${SITE_URL}/post/${selectedPost.id}` : SITE_URL} />
        {selectedPost ? (
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BlogPosting",
              "headline": selectedPost.title,
              "image": selectedPost.images,
              "datePublished": selectedPost.date,
              "author": {
                "@type": "Person",
                "name": selectedPost.author
              },
              "description": selectedPost.intro
            })}
          </script>
        ) : (
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LegalService",
              "name": "E-Lawyers",
              "image": `${SITE_URL}/images/logo.png`,
              "url": SITE_URL,
              "telephone": "+8801700000000",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Dhaka",
                "addressCountry": "BD"
              },
              "priceRange": "$$",
              "description": "Expert legal, corporate, and tax consultancy services in Bangladesh. Specializing in company registration, tax planning, and compliance."
            })}
          </script>
        )}
      </Helmet>

      {/* Navigation */}
      {!isReadabilityMode && (
        <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${isScrolled ? 'py-3 px-4' : 'py-0 px-0'}`}>
          <div className={`w-full mx-auto transition-all duration-500 relative ${
            isScrolled
              ? 'max-w-[96%] lg:max-w-[1350px] bg-white/85 dark:bg-slate-950/90 backdrop-blur-2xl border border-slate-200/60 dark:border-slate-800/65 rounded-2xl md:rounded-[1.75rem] py-2.5 px-3 md:px-5 animate-border-glow'
              : 'max-w-full bg-white/75 dark:bg-slate-950/75 backdrop-blur-xl py-1 border-b border-slate-200/50 dark:border-slate-800/50'
          }`}>
            {isScrolled && (
              <div className="absolute inset-0 -z-20 bg-gradient-to-r from-blue-500/5 via-indigo-500/5 to-purple-500/5 rounded-2xl md:rounded-[1.75rem] blur-xl opacity-80 pointer-events-none" />
            )}
            {isScrolled && (
              <div className="absolute bottom-0 left-[15%] right-[15%] h-[1px] bg-gradient-to-r from-transparent via-blue-500/20 to-transparent dark:via-blue-400/15" />
            )}

            {/* Reading Progress Bar */}
            {activeTab === "post" && (
              <div className="absolute bottom-0 left-0 w-full h-[2px] bg-slate-100/60 dark:bg-slate-800/60 overflow-hidden rounded-b-[1.75rem]">
                <motion.div
                  className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-600 shadow-[0_0_12px_rgba(99,102,241,0.6)]"
                  initial={{ width: 0 }}
                  animate={{ width: `${scrollProgress}%` }}
                  transition={{ type: "spring", stiffness: 120, damping: 25 }}
                />
              </div>
            )}

            <div className="px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-16 sm:h-[4.5rem] gap-4">
                {/* ── Logo ── */}
                <div
                  className="flex items-center gap-3 cursor-pointer group/logo flex-shrink-0"
                  onClick={() => { handleBack(); setIsMobileMenuOpen(false); }}
                >
                  <div className="flex flex-col leading-none">
                    <span className="font-black text-base md:text-lg tracking-tighter text-slate-900 dark:text-white leading-none group-hover/logo:text-blue-600 dark:group-hover/logo:text-blue-400 transition-colors duration-300">
                      E-LAWYERS
                    </span>
                    <span className="hidden sm:block text-[9px] md:text-[10px] text-blue-600 dark:text-blue-400 font-bold uppercase tracking-widest mt-0.5">
                      Legal &amp; Business Consultancy Firm
                    </span>
                  </div>
                </div>

                {/* ── Mobile buttons ── */}
                <div className="md:hidden flex items-center gap-1.5">
                  <button
                    onClick={() => setIsSearchOpen(!isSearchOpen)}
                    className="p-2.5 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100/80 dark:hover:bg-slate-800/60 transition-colors"
                  >
                    <Search className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    className="p-2.5 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100/80 dark:hover:bg-slate-800/60 transition-colors flex items-center justify-center relative overflow-hidden"
                    title={darkMode ? 'Light mode' : 'Dark mode'}
                    aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={darkMode ? "dark" : "light"}
                        initial={{ y: -15, opacity: 0, rotate: -45 }}
                        animate={{ y: 0, opacity: 1, rotate: 0 }}
                        exit={{ y: 15, opacity: 0, rotate: 45 }}
                        transition={{ duration: 0.15 }}
                      >
                        {darkMode ? <Sun className="h-5 w-5 text-amber-500" /> : <Moon className="h-5 w-5" />}
                      </motion.div>
                    </AnimatePresence>
                  </button>
                  
                  <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="w-10 h-10 flex flex-col justify-center items-center gap-1.5 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/60 transition-colors focus:outline-none relative"
                    aria-label="Toggle Menu"
                  >
                    <span className={`w-5 h-0.5 bg-slate-600 dark:bg-slate-300 rounded transition-all duration-300 origin-center ${isMobileMenuOpen ? 'rotate-45 translate-y-[8px]' : ''}`} />
                    <span className={`w-5 h-0.5 bg-slate-600 dark:bg-slate-300 rounded transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0 scale-x-0' : ''}`} />
                    <span className={`w-5 h-0.5 bg-slate-600 dark:bg-slate-300 rounded transition-all duration-300 origin-center ${isMobileMenuOpen ? '-rotate-45 -translate-y-[8px]' : ''}`} />
                  </button>
                </div>

                {/* ── Desktop Navigation Links ── */}
                <div className="hidden lg:flex items-center space-x-1">
                  <a
                    href={mainAppUrl}
                    className="relative px-3 py-2 rounded-xl text-sm font-bold transition-all text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/60"
                  >
                    Visit Main Site
                  </a>
                  <button
                    onClick={() => {
                      setSelectedCategory("All");
                      handleBack();
                      setCurrentPage(1);
                    }}
                    className={`relative px-3 py-2 rounded-xl text-sm font-bold transition-all ${
                      activeTab === 'home' && selectedCategory === 'All' && !selectedPost
                        ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    Blog
                  </button>
                  <button
                    onClick={() => { navigate("/admin"); }}
                    className={`relative px-3 py-2 rounded-xl text-sm font-bold transition-all ${
                      activeTab === 'admin'
                        ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    Start Writing
                  </button>
                </div>

                {/* ── Actions / Right Side ── */}
                <div className="hidden md:flex items-center gap-3 flex-shrink-0">
                  {/* Extracted Interactive Expandable Search Bar */}
                  <SearchBar 
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                    showSuggestions={showSuggestions}
                    setShowSuggestions={setShowSuggestions}
                    suggestions={suggestions}
                    isSemanticSearching={isSemanticSearching}
                    queryEmbedding={queryEmbedding}
                    isFilterOpen={isFilterOpen}
                    setIsFilterOpen={setIsFilterOpen}
                    handleReadMore={handleReadMore}
                    suggestionRef={suggestionRef}
                    searchInputRef={searchInputRef}
                  />

                  {/* Reading progress pill */}
                  {activeTab === "post" && (
                    <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 dark:bg-slate-800/80 rounded-full border border-slate-100 dark:border-slate-700/60 mr-1 flex-shrink-0">
                      <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Read</div>
                      <div className="text-xs font-black text-blue-600 dark:text-blue-400 tabular-nums">{Math.round(scrollProgress)}%</div>
                    </div>
                  )}

                  {/* Saved (Reading List) */}
                  <button
                    onClick={() => navigate('/reading-list')}
                    onMouseEnter={() => setHoveredPath('reading-list')}
                    onMouseLeave={() => setHoveredPath(null)}
                    className={`relative px-3 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-1.5 ${
                      activeTab === 'reading-list'
                        ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <Bookmark className={`h-4 w-4 ${readingList.length > 0 ? 'fill-blue-500/30 text-blue-600 dark:text-blue-400' : ''}`} />
                    <span className="hidden lg:inline">Saved</span>
                    {readingList.length > 0 && (
                      <span className="flex items-center justify-center w-4 h-4 bg-blue-600 text-white text-[9px] font-black rounded-full shadow-sm">
                        {readingList.length}
                      </span>
                    )}
                  </button>

                  {/* Theme Toggle */}
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/60 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:white flex items-center justify-center relative overflow-hidden flex-shrink-0"
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={darkMode ? "dark" : "light"}
                        initial={{ y: -15, opacity: 0, rotate: -45 }}
                        animate={{ y: 0, opacity: 1, rotate: 0 }}
                        exit={{ y: 15, opacity: 0, rotate: 45 }}
                        transition={{ duration: 0.15 }}
                      >
                        {darkMode
                          ? <Sun className="h-4 w-4 text-amber-500" />
                          : <Moon className="h-4 w-4 text-slate-600 dark:text-slate-400" />
                        }
                      </motion.div>
                    </AnimatePresence>
                  </button>

                  {/* Client Portal Button */}
                  <a 
                    href="https://erp.elawyersbd.com" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="hidden md:flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 bg-[length:200%_auto] animate-gradient hover:scale-[1.03] active:scale-[0.98] text-white rounded-xl font-black text-xs uppercase tracking-widest transition-all shadow-xl shadow-blue-600/10 hover:shadow-indigo-500/20 group/portal flex-shrink-0"
                  >
                    Portal <Zap className="h-3.5 w-3.5 fill-white group-hover/portal:scale-110 group-hover/portal:rotate-12 transition-transform duration-300" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </nav>
      )}

      {/* Mobile Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-white dark:bg-slate-900 z-[100] md:hidden p-4 flex flex-col"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="relative flex-1">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center pointer-events-none">
                  {isSemanticSearching ? (
                    <Loader2 className="h-5 w-5 text-blue-500 animate-spin" />
                  ) : (
                    <Search className="h-5 w-5 text-slate-400" />
                  )}
                </div>
                <input 
                  autoFocus
                  type="text" 
                  placeholder="Search..."
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <button 
                onClick={() => setIsSearchOpen(false)} 
                className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="flex items-center justify-end gap-2 mb-6">
              {queryEmbedding && <Sparkles className="h-4 w-4 text-blue-500" />}
              <button 
                onClick={() => setIsMobileFiltersOpen(true)}
                className={`p-2 rounded-xl border transition-all ${isFilterOpen || selectedCategory !== "All" || selectedTags.length > 0 ? 'bg-blue-600 text-white' : 'text-slate-400'}`}
              >
                <Filter className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto">
              {searchQuery.trim().length > 1 && (
                <div className="mb-6 px-2">
                  <button 
                    onClick={() => setIsFilterOpen(!isFilterOpen)}
                    className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-sm border border-slate-100 dark:border-slate-700"
                  >
                    <div className="flex items-center gap-2">
                      <Filter className="h-4 w-4 text-blue-600" />
                      Refine Search & Filters
                    </div>
                    {isFilterOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>

                  <AnimatePresence>
                    {isFilterOpen && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden mt-2 p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xl"
                      >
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
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {searchQuery.trim().length > 1 && suggestions.length > 0 ? (
                <div className="space-y-4">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2">Search Results</div>
                  {suggestions.map((post) => (
                    <button
                      key={post.id}
                      onClick={() => {
                        handleReadMore(post);
                        setIsSearchOpen(false);
                        setSearchQuery("");
                      }}
                      className="w-full flex items-center gap-4 p-3 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-left"
                    >
                      <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
                        <img src={post.img} alt={post.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-bold text-slate-900 dark:text-white mb-0.5 line-clamp-1">
                          {post.title}
                        </div>
                        <p className="text-[10px] text-slate-500 line-clamp-1 m-0 mb-1">
                          {post.intro}
                        </p>
                        <div className="flex items-center gap-2">
                          <div className="text-[10px] text-blue-600 font-medium uppercase tracking-wider">{post.category}</div>
                          {post.searchType === 'semantic' && (
                            <span className="flex items-center gap-1 text-[8px] font-bold text-indigo-500 uppercase tracking-tighter bg-indigo-50 dark:bg-indigo-950/30 px-1.5 py-0.5 rounded shadow-sm">
                              <Sparkles className="h-2.5 w-2.5" /> {post.relevanceScore}% Match
                            </span>
                          )}
                        </div>
                      </div>
                      <ChevronRight className="h-5 w-5 text-slate-300" />
                    </button>
                  ))}
                </div>
              ) : searchQuery.trim().length > 1 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center mb-4">
                    <Search className="h-8 w-8 text-slate-300" />
                  </div>
                  <p className="text-slate-500">No results found for "{searchQuery}"</p>
                </div>
              ) : (
                <div className="py-8 text-center">
                  <p className="text-slate-400 text-sm">Start typing to search through our legal guides</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[60] md:hidden"
            />
            <motion.div 
              ref={mobileMenuRef}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[280px] bg-white dark:bg-slate-900 z-[70] md:hidden shadow-2xl flex flex-col"
            >
              <div className="p-6 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
                <span className="font-bold text-slate-900 dark:text-white">Menu</span>
                <button 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <X className="h-5 w-5 text-slate-500" />
                </button>
              </div>
              
              <div className="flex-grow overflow-y-auto py-6 px-4 space-y-2">
                <button 
                  onClick={() => { setSelectedCategory("All"); handleBack(); setCurrentPage(1); setIsMobileMenuOpen(false); }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 font-bold transition-colors text-left"
                >
                  <Home className="h-5 w-5 text-blue-600" /> Blog Home
                </button>
                <a 
                  href={mainAppUrl}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 font-bold transition-colors text-left"
                >
                  <Globe className="h-5 w-5 text-blue-600" /> Visit Main Site
                </a>
                <button 
                  onClick={() => { navigate('/reading-list'); setIsMobileMenuOpen(false); }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 font-bold transition-colors text-left"
                >
                  <Bookmark className="h-5 w-5 text-blue-600" /> Saved
                  {readingList.length > 0 && (
                    <span className="ml-auto flex items-center justify-center w-5 h-5 bg-blue-600 text-white text-[10px] font-bold rounded-full">
                      {readingList.length}
                    </span>
                  )}
                </button>
                <button 
                  onClick={() => { navigate("/admin"); setIsMobileMenuOpen(false); }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 font-bold transition-colors text-left"
                >
                  <PenTool className="h-5 w-5 text-blue-600" /> Start Writing
                </button>

                <div className="pt-4 space-y-2 border-t border-slate-100 dark:border-slate-800">
                  <a 
                    href="https://erp.elawyersbd.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 font-bold transition-all shadow-md shadow-blue-500/10 text-center"
                  >
                    <Briefcase className="h-5 w-5" /> Client Portal
                  </a>
                </div>
              </div>
              
              <div className="p-6 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center">
                    <PhoneCall className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Support</div>
                    <a href="tel:+8801335230170" className="text-sm font-bold text-slate-900 dark:text-white hover:text-blue-600 transition-colors">+88 01335230170-81</a>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Pages switcher conditional block */}
      <div className={["post", "home", "about", "careers", "privacy", "terms", "team", "reading-list"].includes(activeTab) ? "w-full" : "max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 md:pb-8"}>
        {activeTab === "home" && (
          <HomePage 
            blogData={blogData}
            currentPosts={currentPosts}
            isLoadingPosts={isLoadingPosts}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            filteredPosts={filteredPosts}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            totalPages={totalPages}
            paginate={paginate}
            startDate={startDate}
            setStartDate={setStartDate}
            endDate={endDate}
            setEndDate={setEndDate}
            selectedTags={selectedTags}
            toggleTag={toggleTag}
            isSemanticOnly={isSemanticOnly}
            setIsSemanticOnly={setIsSemanticOnly}
            allTags={allTags}
            clearAllFilters={clearAllFilters}
            selectedLanguage={selectedLanguage}
            handleReadMore={handleReadMore}
            aiImages={aiImages}
            generatingIds={generatingIds}
            readingList={readingList}
            toggleReadingList={toggleReadingList}
            isNewsletterSubscribed={isNewsletterSubscribed}
            setIsNewsletterSubscribed={setIsNewsletterSubscribed}
            isMobileFiltersOpen={isMobileFiltersOpen}
            setIsMobileFiltersOpen={setIsMobileFiltersOpen}
            isReadabilityMode={isReadabilityMode}
          />
        )}

        {activeTab === "team" && (
          <Team />
        )}

        {activeTab === "careers" && (
          <Careers />
        )}

        {activeTab === "admin" && (
          <AdminPanel 
            customBlogPosts={customBlogPosts} 
            setCustomBlogPosts={setCustomBlogPosts}
            setActiveTab={setActiveTab}
            setSelectedPost={setSelectedPost}
            staticBlogData={staticBlogData}
          />
        )}

        {activeTab === "privacy" && <PrivacyPolicy />}
        {activeTab === "terms" && <TermsOfService />}
        {activeTab === "about" && <AboutUs />}

        {activeTab === "reading-list" && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 w-full">
            {/* Compact Hero Section */}
            <section className="relative py-16 md:py-20 overflow-hidden w-full bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 mb-12">
              <div className="absolute inset-0 z-0 opacity-40">
                <img 
                  src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1200" 
                  alt="Reading List" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-950/80 to-transparent" />
              </div>
              <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
              
              <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.h1 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-3xl md:text-4xl font-extrabold text-white mb-4 tracking-tight flex items-center justify-center gap-3"
                >
                  <Bookmark className="h-8 w-8 text-blue-400 fill-blue-500/20" />
                  Your Reading List
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-slate-300 text-sm md:text-base max-w-2xl mx-auto font-medium"
                >
                  Guides you've saved to read later. These are stored locally on your device for quick access.
                </motion.p>
              </div>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
              {readingList.length > 0 && (
                <div className="mb-8 flex justify-end">
                  <button 
                    onClick={() => {
                      if (window.confirm("Are you sure you want to clear your entire reading list?")) {
                        setReadingList([]);
                      }
                    }}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors border border-red-100 dark:border-red-900/30"
                  >
                    <RefreshCw className="h-4 w-4" /> Clear All
                  </button>
                </div>
              )}

              {readingList.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {blogData.filter(post => readingList.includes(post.id)).map((post, idx) => (
                    <motion.div 
                      key={post.id} 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      onClick={() => handleReadMore(post)} 
                      className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col group cursor-pointer"
                    >
                      <div className="h-48 w-full overflow-hidden border-b border-slate-100 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 transition-colors relative group/img">
                        <img 
                          src={aiImages[post.id]?.[0] || post.images[0]} 
                          alt={post.title} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/img:opacity-100 transition-opacity pointer-events-none" />
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleReadingList(post.id);
                          }}
                          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all duration-300 z-10 ${readingList.includes(post.id) ? 'bg-blue-600 text-white shadow-lg' : 'bg-white/80 dark:bg-slate-900/80 text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-900 shadow-sm'}`}
                          title={readingList.includes(post.id) ? "Remove from Reading List" : "Add to Reading List"}
                        >
                          <Bookmark className={`h-4 w-4 ${readingList.includes(post.id) ? 'fill-current' : ''}`} />
                        </button>
                      </div>
                      <div className="p-5 md:p-6 flex-grow">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <span className="inline-block px-3 py-1 bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400 text-[10px] sm:text-xs font-semibold rounded-full transition-colors">{post.category}</span>
                            {(post as any).searchType === 'semantic' && (
                              <span className="flex items-center gap-1 text-[8px] sm:text-[10px] font-bold text-indigo-500 uppercase tracking-tighter bg-indigo-50 dark:bg-indigo-950/30 px-2 py-0.5 rounded-full border border-indigo-100 dark:border-indigo-900/30 shadow-sm">
                                <Sparkles className="h-2.5 w-2.5" /> {(post as any).relevanceScore}% Match
                              </span>
                            )}
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-xs text-slate-400 dark:text-slate-500 flex items-center"><Clock className="h-3 w-3 mr-1" /> {post.readTime}</span>
                          </div>
                        </div>
                        <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white mb-3 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{post.title}</h3>
                        <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-3">{post.intro}</p>
                      </div>
                      <div className="px-5 md:px-6 py-4 bg-slate-50 dark:bg-slate-950/50 border-t border-slate-100 dark:border-slate-800 mt-auto flex items-center justify-between transition-colors">
                        <div className="flex items-center">
                          <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 font-bold text-xs mr-2 border border-slate-300 dark:border-slate-700 transition-colors overflow-hidden">
                            <img 
                              src={`https://picsum.photos/seed/${post.id}/100/100`} 
                              alt={post.author} 
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <div className="flex flex-col">
                            <span className="text-xs font-medium text-slate-900 dark:text-slate-200 line-clamp-1">{post.author}</span>
                            <span className="text-[10px] text-slate-500 dark:text-slate-500">{post.date}</span>
                          </div>
                        </div>
                        <div className="flex items-center text-blue-600 dark:text-blue-400 font-medium text-sm group-hover:text-blue-800 dark:group-hover:text-blue-300 transition pl-2">Read <ChevronRight className="h-4 w-4 ml-1" /></div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800">
                  <Bookmark className="h-16 w-16 text-slate-200 dark:text-slate-800 mx-auto mb-6" />
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Your list is empty</h3>
                  <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-xs mx-auto">
                    Bookmark guides you're interested in to see them here later.
                  </p>
                  <button 
                    onClick={() => navigate('/')}
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-200 dark:shadow-none"
                  >
                    Explore Legal Guides
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "post" && selectedPost && (
          <PostPage 
            selectedPost={selectedPost}
            selectedLanguage={selectedLanguage}
            setSelectedLanguage={setSelectedLanguage}
            aiImages={aiImages}
            generatingIds={generatingIds}
            quotaExceeded={quotaExceeded}
            isReadabilityMode={isReadabilityMode}
            readingList={readingList}
            toggleReadingList={toggleReadingList}
            postFaqs={postFaqs}
            isGeneratingFaqs={isGeneratingFaqs}
            isTranslating={isTranslating}
            dynamicTranslations={dynamicTranslations}
            bengaliTranslation={bengaliTranslation}
            simplifiedText={simplifiedText}
            isSimplifying={isSimplifying}
            showSimplified={showSimplified}
            setShowSimplified={setShowSimplified}
            activeSection={activeSection}
            activeToolkit={activeToolkit}
            setActiveToolkit={setActiveToolkit}
            planDetails={planDetails}
            setPlanDetails={setPlanDetails}
            actionPlan={actionPlan}
            setActionPlan={setActionPlan}
            isPlanning={isPlanning}
            handleActionPlan={handleActionPlan}
            draftPrompt={draftPrompt}
            setDraftPrompt={setDraftPrompt}
            draftResult={draftResult}
            setDraftResult={setDraftResult}
            isDrafting={isDrafting}
            handleDraftDocument={handleDraftDocument}
            reviewText={reviewText}
            setReviewText={setReviewText}
            reviewResult={reviewResult}
            setReviewResult={setReviewResult}
            isReviewing={isReviewing}
            handleReviewDocument={handleReviewDocument}
            prepDetails={prepDetails}
            setPrepDetails={setPrepDetails}
            prepResult={prepResult}
            setPrepResult={setPrepResult}
            isPrepping={isPrepping}
            handlePrepQuestions={handlePrepQuestions}
            shareCounts={shareCounts}
            executeShare={executeShare}
            isGeneratingRelated={isGeneratingRelated}
            aiRelatedArticles={aiRelatedArticles}
            handleGenerateAiImage={handleGenerateAiImage}
            handleReadMore={handleReadMore}
            handleBack={handleBack}
            relatedServices={relatedServices}
            currentAuthor={currentAuthor}
            aiInsight={aiInsight}
            isInsightLoading={isInsightLoading}
            getYouMayLikePosts={getYouMayLikePosts}
            isNewsletterSubscribed={isNewsletterSubscribed}
            setIsNewsletterSubscribed={setIsNewsletterSubscribed}
            blogData={blogData}
            setSearchQuery={setSearchQuery}
            switchLanguage={switchLanguage}
          />
        )}
      </div>

      {!isReadabilityMode && <Footer />}

      {/* ── Mobile Sticky Bottom Navigation Bar ── */}
      {!isReadabilityMode && (
        <nav className="fixed bottom-0 left-0 right-0 z-[55] md:hidden bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-t border-slate-200/80 dark:border-slate-800/80 shadow-[0_-4px_24px_rgba(0,0,0,0.08)] safe-area-inset-bottom">
          <div className="flex items-center justify-around px-2 py-2">
            <button
              onClick={() => { setSelectedCategory("All"); handleBack(); setCurrentPage(1); }}
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-2xl transition-all ${activeTab === 'home' && !selectedPost ? 'text-blue-600' : 'text-slate-500 dark:text-slate-400'}`}
            >
              <div className={`w-6 h-6 flex items-center justify-center ${activeTab === 'home' && !selectedPost ? 'scale-110' : ''} transition-transform`}>
                <Home className="h-5 w-5" />
              </div>
              <span className="text-[9px] font-bold uppercase tracking-wider">Home</span>
            </button>

            <button
              onClick={() => setIsSearchOpen(true)}
              className="flex flex-col items-center gap-1 px-3 py-2 rounded-2xl text-slate-500 dark:text-slate-400 transition-all"
            >
              <div className="w-6 h-6 flex items-center justify-center">
                <Search className="h-5 w-5" />
              </div>
              <span className="text-[9px] font-bold uppercase tracking-wider">Search</span>
            </button>

            <a
              href={`${mainAppUrl}/contact`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-1 -mt-4"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-xl shadow-blue-500/30 border-4 border-white dark:border-slate-900 transition-transform active:scale-95">
                <CalendarIcon className="h-6 w-6 text-white" />
              </div>
              <span className="text-[9px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mt-1">Consult</span>
            </a>

            <button
              onClick={() => { navigate('/reading-list'); }}
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-2xl transition-all relative ${activeTab === 'reading-list' ? 'text-blue-600' : 'text-slate-500 dark:text-slate-400'}`}
            >
              <div className="w-6 h-6 flex items-center justify-center">
                <Bookmark className="h-5 w-5" />
                {readingList.length > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-blue-600 text-white text-[8px] font-black rounded-full flex items-center justify-center">
                    {readingList.length > 9 ? '9+' : readingList.length}
                  </span>
                )}
              </div>
              <span className="text-[9px] font-bold uppercase tracking-wider">Saved</span>
            </button>

            <button
              onClick={() => navigate("/admin")}
              className="flex flex-col items-center gap-1 px-3 py-2 rounded-2xl text-slate-500 dark:text-slate-400 transition-all"
            >
              <div className="w-6 h-6 flex items-center justify-center">
                <PenTool className="h-5 w-5" />
              </div>
              <span className="text-[9px] font-bold uppercase tracking-wider">Write</span>
            </button>
          </div>
          <div className="h-safe-area-inset-bottom" />
        </nav>
      )}

      {/* Floating WhatsApp Widget */}
      <WhatsAppWidget />

      {/* Share Modal */}
      <AnimatePresence>
        {isShareModalOpen && sharingPost && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsShareModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-sm bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Share now</h3>
                  <button 
                    onClick={() => setIsShareModalOpen(false)}
                    className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
                  >
                    <X className="h-5 w-5 text-slate-500" />
                  </button>
                </div>
                
                <div className="mb-6 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <p className="text-sm font-bold text-slate-900 dark:text-white line-clamp-1 mb-1">{sharingPost.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{sharingPost.intro}</p>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <button 
                    onClick={() => executeShare('whatsapp', sharingPost)}
                    className="flex flex-col items-center gap-2 group"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-green-50 dark:bg-green-900/20 flex items-center justify-center text-green-600 group-hover:bg-green-600 group-hover:text-white transition-all duration-300">
                      <MessageCircle className="h-6 w-6" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">WhatsApp</span>
                  </button>

                  <button 
                    onClick={() => executeShare('facebook', sharingPost)}
                    className="flex flex-col items-center gap-2 group"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                      <Facebook className="h-6 w-6" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">Facebook</span>
                  </button>

                  <button 
                    onClick={() => executeShare('instagram', sharingPost)}
                    className="flex flex-col items-center gap-2 group"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-pink-50 dark:bg-pink-900/20 flex items-center justify-center text-pink-600 group-hover:bg-pink-600 group-hover:text-white transition-all duration-300">
                      <Instagram className="h-6 w-6" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">Instagram</span>
                  </button>
                  
                  <button 
                    onClick={() => executeShare('twitter', sharingPost)}
                    className="flex flex-col items-center gap-2 group"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-sky-50 dark:bg-sky-900/20 flex items-center justify-center text-sky-500 group-hover:bg-sky-500 group-hover:text-white transition-all duration-300">
                      <Twitter className="h-6 w-6" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">Twitter</span>
                  </button>

                  <button 
                    onClick={() => executeShare('mail', sharingPost)}
                    className="flex flex-col items-center gap-2 group"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 group-hover:bg-slate-900 dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-slate-900 transition-all duration-300">
                      <Mail className="h-6 w-6" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">Email</span>
                  </button>

                  <button 
                    onClick={() => executeShare('linkedin', sharingPost)}
                    className="flex flex-col items-center gap-2 group"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                      <Linkedin className="h-6 w-6" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">LinkedIn</span>
                  </button>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
                  <button 
                    onClick={() => executeShare('copy', sharingPost)}
                    className="w-full py-3 px-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-bold text-sm hover:opacity-90 transition-all flex items-center justify-center gap-2"
                  >
                    <Share2 className="h-4 w-4" />
                    Copy Share Link
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Request a Quote Modal */}
      <AnimatePresence>
        {isQuoteModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsQuoteModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800 max-h-[90vh] flex flex-col"
            >
              <div className="p-6 md:p-10 overflow-y-auto custom-scrollbar">
                <div className="flex items-center justify-between mb-8 sticky top-0 bg-white dark:bg-slate-900 z-10 pb-4 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600">
                      <FileSignature className="h-5 w-5 md:h-6 md:w-6" />
                    </div>
                    <div>
                      <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white m-0">Request a Quote</h2>
                      <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 m-0">Tell us about your legal needs</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setIsQuoteModalOpen(false)}
                    className="p-2 md:p-3 rounded-xl md:rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
                  >
                    <X className="h-5 w-5 md:h-6 md:w-6" />
                  </button>
                </div>

                <form className="space-y-6 pt-2" onSubmit={handleSubmitQuote}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Request Code</label>
                      <input 
                        readOnly
                        type="text" 
                        className="w-full px-4 py-3 md:px-5 md:py-4 bg-slate-100 dark:bg-slate-800/50 border-none rounded-xl md:rounded-2xl text-slate-500 dark:text-slate-400 font-mono text-sm cursor-not-allowed"
                        value={quoteForm.requestCode}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Date</label>
                      <input 
                        readOnly
                        type="date" 
                        className="w-full px-4 py-3 md:px-5 md:py-4 bg-slate-100 dark:bg-slate-800/50 border-none rounded-xl md:rounded-2xl text-slate-500 dark:text-slate-400 text-sm cursor-not-allowed"
                        value={quoteForm.date}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Service Head</label>
                      <select 
                        required
                        className="w-full px-4 py-3 md:px-5 md:py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-xl md:rounded-2xl text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all appearance-none text-sm"
                        value={quoteForm.serviceHead}
                        onChange={(e) => setQuoteForm({...quoteForm, serviceHead: e.target.value, subhead: ""})}
                      >
                        <option value="">Select Service Head</option>
                        {serviceCategories.map(cat => (
                          <option key={cat.head} value={cat.head}>{cat.head}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Subhead / Area</label>
                      <select 
                        required
                        disabled={!quoteForm.serviceHead}
                        className="w-full px-4 py-3 md:px-5 md:py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-xl md:rounded-2xl text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all appearance-none disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                        value={quoteForm.subhead}
                        onChange={(e) => setQuoteForm({...quoteForm, subhead: e.target.value})}
                      >
                        <option value="">Select Subhead</option>
                        {quoteForm.serviceHead && serviceCategories.find(c => c.head === quoteForm.serviceHead)?.subheads.map(sub => (
                          <option key={sub} value={sub}>{sub}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                      <input 
                        required
                        type="text" 
                        placeholder="John Doe"
                        className="w-full px-4 py-3 md:px-5 md:py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-xl md:rounded-2xl text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm"
                        value={quoteForm.name}
                        onChange={(e) => setQuoteForm({...quoteForm, name: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                      <input 
                        required
                        type="email" 
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 md:px-5 md:py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-xl md:rounded-2xl text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm"
                        value={quoteForm.email}
                        onChange={(e) => setQuoteForm({...quoteForm, email: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
                      <input 
                        required
                        type="tel" 
                        placeholder="+880 1XXX XXXXXX"
                        className="w-full px-4 py-3 md:px-5 md:py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-xl md:rounded-2xl text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm"
                        value={quoteForm.phone}
                        onChange={(e) => setQuoteForm({...quoteForm, phone: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Consultation Time</label>
                      <input 
                        required
                        type="datetime-local" 
                        className="w-full px-4 py-3 md:px-5 md:py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-xl md:rounded-2xl text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm"
                        value={quoteForm.preferredTime}
                        onChange={(e) => setQuoteForm({...quoteForm, preferredTime: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Legal Query / Requirements</label>
                    <textarea 
                      required
                      rows={3}
                      placeholder="Describe your legal situation..."
                      className="w-full px-4 py-3 md:px-5 md:py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-xl md:rounded-2xl text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none text-sm"
                      value={quoteForm.query}
                      onChange={(e) => setQuoteForm({...quoteForm, query: e.target.value})}
                    />
                  </div>

                  <button 
                    type="submit"
                    disabled={isSubmittingQuote || submitSuccess}
                    className={`w-full py-4 md:py-5 rounded-xl md:rounded-2xl font-black text-base md:text-lg transition-all shadow-xl flex items-center justify-center gap-3 ${
                      submitSuccess 
                        ? 'bg-green-500 text-white shadow-green-200' 
                        : 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-200 dark:shadow-none'
                    } disabled:opacity-70 disabled:cursor-not-allowed`}
                  >
                    {isSubmittingQuote ? (
                      <>
                        <Loader2 className="h-5 w-5 md:h-6 md:w-6 animate-spin" />
                        Submitting...
                      </>
                    ) : submitSuccess ? (
                      <>
                        <FileCheck className="h-5 w-5 md:h-6 md:w-6" />
                        Request Submitted!
                      </>
                    ) : (
                      <>
                        Submit Quote Request
                        <ChevronRight className="h-5 w-5 md:h-6 md:w-6" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Routes>
        <Route path="/careers" element={<div />} />
        <Route path="*" element={null} />
      </Routes>

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-24 right-6 w-12 h-12 bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 rounded-full shadow-2xl flex items-center justify-center z-50 border border-slate-200 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-slate-700 transition-all group"
            title="Scroll to Top"
          >
            <ArrowUp className="h-5 w-5 group-hover:-translate-y-1 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Share Toast */}
      <AnimatePresence>
        {showShareToast && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 px-6 py-3 bg-slate-900 text-white rounded-full shadow-xl z-[60] flex items-center gap-2 border border-slate-700"
          >
            <FileCheck className="h-4 w-4 text-green-400" />
            <span className="text-sm font-bold">Link & excerpt copied to clipboard!</span>
          </motion.div>
        )}
      </AnimatePresence>

      <SelectionTranslator />
    </div>
  );
}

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
