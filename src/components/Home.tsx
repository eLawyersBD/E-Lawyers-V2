import React, { useState, useEffect, useRef } from 'react';
import {
  Building,
  Scale,
  ShieldCheck,
  FileText,
  ArrowRight,
  CheckCircle2,
  Users,
  Briefcase,
  Star,
  Award,
  BookOpen,
  GraduationCap,
  Calculator,
  Receipt,
  FileCheck,
  Video,
  Send,
  ExternalLink,
  MessageCircle,
  MessageSquare,
  PhoneCall,
  Calendar,
  ChevronRight,
  ChevronDown,
  Sparkles,
  Zap,
  PieChart,
  Globe2,
  ListChecks,
  Heart,
  TrendingUp,
  Shield,
  Clock,
  BadgeCheck,
  Landmark,
  BarChart3,
  BriefcaseBusiness,
  FileStack,
  UserCheck,
  Wallet,
  Play,
  ChevronLeft,
  X,
  ClipboardList,
  Rocket,
  Server,
  Monitor,
  Database,
  CreditCard,
  Mail,
} from 'lucide-react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { blogDataRaw, blogData } from '../data';

// --- Types ---
interface InvestorRecommendation {
  intent: string;
  recommendation: string;
}

const investorData: Record<string, InvestorRecommendation[]> = {
  "Bangladeshi Individual": [
    { intent: "Start a small shop/service", recommendation: "Sole Proprietorship" },
    { intent: "Start with partners", recommendation: "Partnership Firm" },
    { intent: "Small company with one person", recommendation: "One Person Company (OPC)" },
    { intent: "Standard private company", recommendation: "Private Limited Company (LLC)" }
  ],
  "Bangladeshi Company": [
    { intent: "New subsidiary", recommendation: "Subsidiary Private Limited Company" },
    { intent: "Joint venture", recommendation: "JV Company" }
  ],
  "Foreign Individual": [
    { intent: "Start a business in BD", recommendation: "100% Foreign Owned Private Limited Company" },
    { intent: "Representative presence", recommendation: "Liaison Office" },
    { intent: "Trading/Manufacturing", recommendation: "Branch Office" }
  ],
  "Foreign Company": [
    { intent: "Manufacturing/Operation", recommendation: "Branch Office" },
    { intent: "Marketing/Liaison", recommendation: "Liaison Office" },
    { intent: "Subsidiary company", recommendation: "100% Foreign Owned Private Limited Company" }
  ]
};

// --- Animated Counter Hook ---
function useAnimatedCounter(target: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return { count, ref };
}

const filters = [
  { id: 'all', label: { en: 'All Courses', bn: 'সব কোর্স' } },
  { id: 'tax', label: { en: 'Tax & VAT', bn: 'ট্যাক্স ও ভ্যাট' } },
  { id: 'legal', label: { en: 'Legal', bn: 'আইন' } },
  { id: 'accounting', label: { en: 'Accounting', bn: 'অ্যাকাউন্টিং' } },
  { id: 'corporate', label: { en: 'Corporate', bn: 'কর্পোরেট' } },
  { id: 'online', label: { en: 'Online/Live', bn: 'অনলাইন/লাইভ' } },
];

const academicCourses = [
  {
    slug: 'vat-training',
    title: { en: 'Professional VAT Training', bn: 'প্রফেশনাল ভ্যাট ট্রেনিং' },
    subtitle: { en: 'VAT Law & Compliance', bn: 'ভ্যাট আইন ও কমপ্লায়েন্স' },
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=800&auto=format&fit=crop",
    Icon: Receipt,
    category: 'tax',
    gradient: 'from-purple-600 to-violet-700',
    accent: 'purple',
    accentLight: 'bg-purple-50 dark:bg-purple-900/30',
    accentText: 'text-purple-600 dark:text-purple-400',
    accentBorder: 'border-purple-200 dark:border-purple-800',
    price: { en: '৳3,500', bn: '৳৩,৫০০' },
    originalPrice: { en: '৳6,000', bn: '৳৬,০০০' },
    badge: { en: 'Most Popular', bn: 'সর্বাধিক জনপ্রিয়' },
    features: [
      { en: 'VAT Act Overview', bn: 'ভ্যাট আইন ওভারভিউ' },
      { en: 'BIN Registration', bn: 'বিন রেজিস্ট্রেশন' },
      { en: 'Mushak Forms', bn: 'মুশক ফরমসমূহ' },
      { en: 'Monthly Return Filing', bn: 'মাসিক রিটার্ন দাখিল' },
      { en: 'Audit Preparation', bn: 'অডিট প্রস্তুতি' }
    ]
  },
  {
    slug: 'tax-course',
    title: { en: 'Income Tax Course', bn: 'ইনকাম ট্যাক্স কোর্স' },
    subtitle: { en: 'Complete Tax Training', bn: 'সম্পূর্ণ ট্যাক্স ট্রেনিং' },
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=800&auto=format&fit=crop",
    Icon: Wallet,
    category: 'tax',
    gradient: 'from-emerald-600 to-teal-700',
    accent: 'emerald',
    accentLight: 'bg-emerald-50 dark:bg-emerald-900/30',
    accentText: 'text-emerald-600 dark:text-emerald-400',
    accentBorder: 'border-emerald-200 dark:border-emerald-800',
    price: { en: '৳4,500', bn: '৳৪,৫০০' },
    originalPrice: { en: '৳8,000', bn: '৳৮,০০০' },
    badge: { en: 'High Demand', bn: 'উচ্চ চাহিদা' },
    features: [
      { en: 'Tax Law Basics', bn: 'ট্যাক্স আইন বেসিক' },
      { en: 'Income Categories', bn: 'আয়ের খাতসমূহ' },
      { en: 'Deductions & Exemptions', bn: 'ছাড় ও অব্যাহতি' },
      { en: 'Return Preparation', bn: 'রিটার্ন প্রস্তুতি' },
      { en: 'e-Return Filing', bn: 'ই-রিটার্ন দাখিল' }
    ]
  },
  {
    slug: 'rjsc-program',
    title: { en: 'RJSC Training Program', bn: 'আরজেএসসি ট্রেনিং প্রোগ্রাম' },
    subtitle: { en: 'Company Compliance', bn: 'কোম্পানি কমপ্লায়েন্স' },
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop",
    Icon: Building,
    category: 'corporate',
    gradient: 'from-indigo-600 to-blue-700',
    accent: 'indigo',
    accentLight: 'bg-indigo-50 dark:bg-indigo-900/30',
    accentText: 'text-indigo-600 dark:text-indigo-400',
    accentBorder: 'border-indigo-200 dark:border-indigo-800',
    price: { en: '৳3,000', bn: '৳৩,০০০' },
    originalPrice: { en: '৳5,000', bn: '৳৫,০০০' },
    badge: { en: 'Corporate', bn: 'কর্পোরেট' },
    features: [
      { en: 'Company Registration', bn: 'কোম্পানি রেজিস্ট্রেশন' },
      { en: 'Annual Returns', bn: 'বার্ষিক রিটার্ন' },
      { en: 'Director Changes', bn: 'পরিচালক পরিবর্তন' },
      { en: 'Documentation', bn: 'ডকুমেন্টেশন' },
      { en: 'Penalty Avoidance', bn: 'জরিমানা এড়ানো' }
    ]
  },
  {
    slug: 'bar-council-prep',
    title: { en: 'Bar Council Preparation', bn: 'বার কাউন্সিল প্রস্তুতি' },
    subtitle: { en: 'Exam & Licensing', bn: 'পরীক্ষা ও লাইসেন্সিং' },
    image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=800&auto=format&fit=crop",
    Icon: ShieldCheck,
    category: 'legal',
    gradient: 'from-amber-600 to-orange-700',
    accent: 'amber',
    accentLight: 'bg-amber-50 dark:bg-amber-900/30',
    accentText: 'text-amber-600 dark:text-amber-400',
    accentBorder: 'border-amber-200 dark:border-amber-800',
    price: { en: '৳5,000', bn: '৳৫,০০০' },
    originalPrice: { en: '৳10,000', bn: '৳১০,০০০' },
    badge: { en: 'Law Exam Prep', bn: 'আইন পরীক্ষা' },
    features: [
      { en: 'Syllabus Coverage', bn: 'সিলেবাস কভার' },
      { en: 'Legal Reasoning', bn: 'লিগ্যাল রিজনিং' },
      { en: 'MCQ Practice', bn: 'এমসিকিউ প্র্যাকটিস' },
      { en: 'Written Guidance', bn: 'লিখিত নির্দেশনা' },
      { en: 'Exam Strategy', bn: 'পরীক্ষার কৌশল' }
    ]
  },
  {
    slug: 'practical-accounting',
    title: { en: 'Practical Accounting', bn: 'প্র্যাকটিক্যাল অ্যাকাউন্টিং' },
    subtitle: { en: 'Hands-on Training', bn: 'হাতে-কলমে প্রশিক্ষণ' },
    image: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?q=80&w=800&auto=format&fit=crop",
    Icon: Calculator,
    category: 'accounting',
    gradient: 'from-blue-600 to-cyan-700',
    accent: 'blue',
    accentLight: 'bg-blue-50 dark:bg-blue-900/30',
    accentText: 'text-blue-600 dark:text-blue-400',
    accentBorder: 'border-blue-200 dark:border-blue-800',
    price: { en: '৳4,000', bn: '৳৪,০০০' },
    originalPrice: { en: '৳7,000', bn: '৳৭,০০০' },
    badge: { en: 'Hands-on', bn: 'হাতে-কলমে' },
    features: [
      { en: 'Journal Entries', bn: 'জার্নাল এন্ট্রি' },
      { en: 'Ledger Posting', bn: 'লেজার পোস্টিং' },
      { en: 'Trial Balance', bn: 'ট্রায়াল ব্যালেন্স' },
      { en: 'Financial Statements', bn: 'আর্থিক বিবরণী' },
      { en: 'Software Basics', bn: 'সফটওয়্যার বেসিক' }
    ]
  },
  {
    slug: 'ms-office',
    title: { en: 'MS Office Training', bn: 'এমএস অফিস ট্রেনিং' },
    subtitle: { en: 'Excel & Productivity', bn: 'এক্সেল ও প্রোডাক্টিভিটি' },
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800&auto=format&fit=crop",
    Icon: ClipboardList,
    category: 'accounting',
    gradient: 'from-rose-600 to-pink-700',
    accent: 'rose',
    accentLight: 'bg-rose-50 dark:bg-rose-900/30',
    accentText: 'text-rose-600 dark:text-rose-400',
    accentBorder: 'border-rose-200 dark:border-rose-800',
    price: { en: '৳2,500', bn: '৳২,৫০০' },
    originalPrice: { en: '৳4,000', bn: '৳৪,০০০' },
    badge: { en: 'Office Skills', bn: 'অফিস দক্ষতা' },
    features: [
      { en: 'Word Essentials', bn: 'ওয়ার্ড এসেনশিয়াল' },
      { en: 'Excel Formulas', bn: 'এক্সেল ফর্মুলা' },
      { en: 'Pivot Tables', bn: 'পিভট টেবিল' },
      { en: 'PowerPoint Design', bn: 'পাওয়ারপয়েন্ট ডিজাইন' },
      { en: 'Practical Tasks', bn: 'ব্যবহারিক কাজ' }
    ]
  },
  {
    slug: 'high-court-prep',
    title: { en: 'High Court Preparation', bn: 'হাই কোর্ট প্রস্তুতি' },
    subtitle: { en: 'Legal Practice Ready', bn: 'আইনি অনুশীলনের প্রস্তুতি' },
    image: "https://images.unsplash.com/photo-1505664173691-a28156db1b24?q=80&w=800&auto=format&fit=crop",
    Icon: GraduationCap,
    category: 'legal',
    gradient: 'from-slate-700 to-slate-900',
    accent: 'slate',
    accentLight: 'bg-slate-100 dark:bg-slate-800',
    accentText: 'text-slate-600 dark:text-slate-300',
    accentBorder: 'border-slate-200 dark:border-slate-700',
    price: { en: '৳6,000', bn: '৳৬,০০০' },
    originalPrice: { en: '৳12,000', bn: '৳১২,০০০' },
    badge: { en: 'Premium', bn: 'প্রিমিয়াম' },
    features: [
      { en: 'Procedure Basics', bn: 'পদ্ধতিগত বেসিক' },
      { en: 'Case Study', bn: 'কেস স্টাডি' },
      { en: 'Drafting Skills', bn: 'ড্রাফটিং দক্ষতা' },
      { en: 'Advocacy Practice', bn: 'অ্যাডভোকেসি প্র্যাকটিস' },
      { en: 'Exam Preparation', bn: 'পরীক্ষার প্রস্তুতি' }
    ]
  },
  {
    slug: 'tax-live',
    title: { en: 'Online Income Tax (Live)', bn: 'অনলাইন ইনকাম ট্যাক্স (লাইভ)' },
    subtitle: { en: 'Interactive Live Class', bn: 'ইন্টারেক্টিভ লাইভ ক্লাস' },
    image: "https://images.unsplash.com/photo-1588196749597-9ff04639428b?q=80&w=800&auto=format&fit=crop",
    Icon: Video,
    category: 'online',
    gradient: 'from-cyan-600 to-sky-700',
    accent: 'cyan',
    accentLight: 'bg-cyan-50 dark:bg-cyan-900/30',
    accentText: 'text-cyan-600 dark:text-cyan-400',
    accentBorder: 'border-cyan-200 dark:border-cyan-800',
    price: { en: '৳5,000', bn: '৳৫,০০০' },
    originalPrice: { en: '৳9,000', bn: '৳৯,০০০' },
    badge: { en: '🔴 Live', bn: '🔴 লাইভ' },
    features: [
      { en: 'Live Sessions', bn: 'লাইভ সেশন' },
      { en: 'Real Examples', bn: 'বাস্তব উদাহরণ' },
      { en: 'Q&A Support', bn: 'প্রশ্নোত্তর সহায়তা' },
      { en: 'Practical Filing', bn: 'ব্যবহারিক ফাইলিং' },
      { en: 'Certificate', bn: 'সার্টিফিকেট' }
    ]
  }
];

const Home: React.FC = () => {
  const navigate = useNavigate();
  
  const categoryUrlMap: Record<string, string> = {
    legal: "/services/LegalServices",
    tax: "/services/TaxServices",
    vat: "/services/VATServices",
    corporate: "/services/CorporateSupport",
    finance: "/services/FinanceAccounting",
    hr: "/services/HR_Payroll",
    training: "/services/TrainingAcademy",
    academy: "/services/TrainingAcademy"
  };
  
  const getServiceUrl = (hash: string) => categoryUrlMap[hash] || `/services#${hash}`;
  const [investorType, setInvestorType] = useState<string>("");
  const [businessIntent, setBusinessIntent] = useState<string>("");
  const [recommendation, setRecommendation] = useState<string>("");
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [lang, setLang] = useState<'en' | 'bn'>('en');

  // Satisfaction Album State
  const satisfactionImages = [
    "https://i.ibb.co/k2NgvXfP/1.png",
    "https://i.ibb.co/vxTjL0Lw/2.png",
    "https://i.ibb.co/sv3gkNNL/3.png",
    "https://i.ibb.co/hbH4yW7/4.png",
    "https://i.ibb.co/rfbtgvM3/5.png",
    "https://i.ibb.co/LhdvjLXq/6.png",
    "https://i.ibb.co/v4Q00xMz/7.png"
  ];
  const [activeAlbumIdx, setActiveAlbumIdx] = useState(0);
  const [modalImage, setModalImage] = useState<string | null>(null);

  const nextAlbumImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveAlbumIdx((prev) => (prev + 1) % satisfactionImages.length);
  };

  const prevAlbumImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveAlbumIdx((prev) => (prev - 1 + satisfactionImages.length) % satisfactionImages.length);
  };

  const handleInvestorTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setInvestorType(e.target.value);
    setBusinessIntent("");
    setRecommendation("");
  };

  const handleBusinessIntentChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const intent = e.target.value;
    setBusinessIntent(intent);
    const rec = investorData[investorType]?.find(item => item.intent === intent);
    setRecommendation(rec ? rec.recommendation : "");
  };

  const blogUrl = import.meta.env.VITE_BLOG_URL || 'http://localhost:3005';
  const lmsUrl = import.meta.env.VITE_LMS_URL || 'http://localhost:3003';
  const recentPosts = blogData.slice(0, 4);

  // Testimonials
  const testimonials = [
    {
      name: "Mahbubur Rahman",
      role: "CEO, TechBridge BD",
      quote: "E-Lawyers handled our entire company incorporation with BIDA approvals seamlessly. Exceptional professionalism and speed.",
      rating: 5,
      industry: "Technology"
    },
    {
      name: "Farzana Akhter",
      role: "Director, Apex Trading",
      quote: "Their tax and VAT advisory saved us millions in compliance costs. The team's expertise is unmatched in Bangladesh.",
      rating: 5,
      industry: "Import-Export"
    },
    {
      name: "Rahul Sharma",
      role: "Country Head, InnovateTech India",
      quote: "Setting up our Bangladesh subsidiary was effortless with E-Lawyers. They guided every step from RJSC to BIDA registration.",
      rating: 5,
      industry: "Foreign Investment"
    },
  ];

  // Auto-rotate testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial(p => (p + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  // Animated counters
  const { count: clientCount, ref: clientRef } = useAnimatedCounter(500);
  const { count: caseCount, ref: caseRef } = useAnimatedCounter(1000);
  const { count: serviceCount, ref: serviceRef } = useAnimatedCounter(105);
  const { count: yearCount, ref: yearRef } = useAnimatedCounter(6);

  const filteredCourses = activeFilter === 'all' 
    ? academicCourses 
    : academicCourses.filter(c => c.category === activeFilter);

  return (
    <div className="w-full bg-white dark:bg-slate-950 text-slate-900 dark:text-white font-sans overflow-hidden">
      <Helmet>
        <title>E-Lawyers | Top Legal, Tax, VAT &amp; RJSC Consultants in Bangladesh</title>
        <meta name="description" content="E-Lawyers is Bangladesh's premier legal &amp; business consultancy firm in Dhaka. Expert corporate lawyers, income tax consultants, VAT advisors, RJSC &amp; BIDA registration. 500+ clients served." />
        <meta name="keywords" content="Lawyer Bangladesh, Legal Consultant Dhaka, Tax Consultant Bangladesh, Income Tax Return Service Bangladesh, VAT Consultant Bangladesh, RJSC Registration, Company Registration Bangladesh, Corporate Lawyer Dhaka, Accounting Service Bangladesh, BIDA Registration, Audit Firm Bangladesh" />
        <link rel="canonical" href="https://elawyersbd.com" />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="E-Lawyers" />
        <meta property="og:title" content="E-Lawyers | Top Legal, Tax, VAT &amp; RJSC Consultants in Bangladesh" />
        <meta property="og:description" content="Bangladesh's premier legal &amp; business consultancy. Expert lawyers, tax consultants, VAT advisors &amp; RJSC specialists. Book a free consultation today." />
        <meta property="og:url" content="https://elawyersbd.com" />
        <meta property="og:image" content="https://elawyersbd.com/favicon.png" />
        <meta property="og:image:width" content="512" />
        <meta property="og:image:height" content="512" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:locale:alternate" content="bn_BD" />
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@elawyersbd" />
        <meta name="twitter:title" content="E-Lawyers | Legal, Tax, VAT &amp; RJSC Consultants Bangladesh" />
        <meta name="twitter:description" content="Bangladesh's premier legal &amp; business consultancy. 500+ clients. Expert tax consultants, VAT advisors &amp; corporate lawyers in Dhaka." />
        <meta name="twitter:image" content="https://elawyersbd.com/favicon.png" />
        {/* Geo / Local SEO */}
        <meta name="geo.region" content="BD-13" />
        <meta name="geo.placename" content="Dhaka, Bangladesh" />
        <meta name="geo.position" content="23.7476;90.3922" />
        <meta name="ICBM" content="23.7476, 90.3922" />
      </Helmet>



      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-[90vh] flex items-start lg:items-center justify-center pt-16 pb-0 overflow-hidden">
        {/* Layered background */}
        <div className="absolute inset-0 z-0">
          <motion.img
            initial={{ scale: 1.1 }}
            animate={{ scale: 1.05 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=60&w=1600&fm=webp"
            alt="E-Lawyers Corporate Office Dhaka Bangladesh"
            className="w-full h-full object-cover"
            width="1600"
            height="900"
            fetchPriority="high"
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/92 via-blue-950/78 to-slate-950/88" />
          <div className="absolute top-[-10%] left-[-5%] w-[700px] h-[700px] bg-blue-700/20 rounded-full blur-[130px] animate-[pulse_6s_ease-in-out_infinite]" />
          <div className="absolute bottom-[-15%] right-[-5%] w-[600px] h-[600px] bg-indigo-600/15 rounded-full blur-[120px] animate-[pulse_8s_ease-in-out_infinite]" style={{ animationDelay: '2s' }} />
          <div className="absolute top-[30%] right-[15%] w-[400px] h-[400px] bg-cyan-600/10 rounded-full blur-[100px] animate-[pulse_10s_ease-in-out_infinite]" style={{ animationDelay: '4s' }} />
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(99,102,241,1) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white dark:from-slate-950 to-transparent z-[5]" />
        </div>

        {/* Main Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-6 sm:pt-8 pb-16 sm:pb-24">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-20">

            {/* LEFT: Copy & CTAs */}
            <div className="flex-1 text-center lg:text-left">

              {/* Trust badge */}
              <motion.div
                initial={{ opacity: 0, y: -16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 mb-5 sm:mb-7 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full border border-blue-500/30 bg-blue-500/10 backdrop-blur-md shadow-lg shadow-blue-500/10"
              >
                <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5 bg-emerald-400" />
                </span>
                <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-blue-400" />
                <span className="text-[10px] sm:text-xs font-black text-blue-300 uppercase tracking-[0.15em] sm:tracking-[0.2em]">Bangladesh's Premier Legal &amp; Business Consultancy</span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.15 }}
                className="text-[25px] sm:text-[41px] lg:text-[61px] xl:text-[82px] font-black leading-[1.05] tracking-tighter mb-4 sm:mb-6 text-white"
              >
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400">
                  E-Lawyers
                </span>
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-200 to-slate-400 text-xl sm:text-2xl lg:text-4xl font-bold">
                  Legal, Tax, VAT &amp; RJSC Consultants
                </span>
              </motion.h1>

              {/* Sub-headline */}
              <motion.p
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-sm sm:text-base lg:text-xl text-slate-300/90 mb-7 sm:mb-10 max-w-2xl font-medium leading-relaxed"
              >
                Precision-driven legal, tax, VAT, and corporate solutions — empowering businesses and individuals across Bangladesh with clarity, compliance, and confidence.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.45 }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center lg:items-start gap-3 mb-7 sm:mb-10"
              >
                <button
                  onClick={() => navigate('/contact?tab=consultation')}
                  id="hero-book-consultation"
                  className="relative w-full sm:w-auto group overflow-hidden px-6 sm:px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-black rounded-2xl text-base transition-all shadow-2xl shadow-blue-600/30 flex items-center justify-center gap-3 active:scale-95"
                >
                  <span className="absolute inset-0 bg-white/10 translate-x-[-110%] skew-x-[-20deg] group-hover:translate-x-[110%] transition-transform duration-700 ease-out" />
                  <Calendar className="h-5 w-5 flex-shrink-0" />
                  Book a Consultation
                </button>
                <button
                  onClick={() => navigate('/services')}
                  id="hero-explore-services"
                  className="w-full sm:w-auto px-6 sm:px-8 py-4 bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/20 hover:border-white/40 text-white font-black rounded-2xl text-base transition-all flex items-center justify-center gap-3 active:scale-95"
                >
                  <ArrowRight className="h-5 w-5 flex-shrink-0" />
                  Explore Services
                </button>
              </motion.div>

              {/* Trust Stats Strip */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex items-center justify-center lg:justify-start gap-5 sm:gap-8 flex-wrap mb-8 sm:mb-0"
              >
                {[
                  { value: '500+', label: 'Happy Clients' },
                  { value: '6+', label: 'Yrs Experience' },
                  { value: '1000+', label: 'Cases Won' },
                  { value: '105+', label: 'Services' },
                ].map((stat, i) => (
                  <div key={i} className="flex flex-col items-center lg:items-start">
                    <span className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-none">{stat.value}</span>
                    <span className="text-[10px] sm:text-xs font-semibold text-slate-400 uppercase tracking-widest mt-0.5">{stat.label}</span>
                  </div>
                ))}
                <div className="h-8 w-px bg-slate-700" />
                <div className="flex flex-col items-center lg:items-start">
                  <div className="flex gap-0.5 mb-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] sm:text-xs font-semibold text-slate-400 uppercase tracking-widest">Top Rated</span>
                </div>
              </motion.div>

              {/* Mobile service chips */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.75 }}
                className="lg:hidden mt-6 flex flex-wrap gap-2 justify-center"
              >
                {[
                  { label: 'Legal Services', color: 'bg-blue-500/15 border-blue-400/25 text-blue-300', Icon: Scale },
                  { label: 'Tax & VAT', color: 'bg-emerald-500/15 border-emerald-400/25 text-emerald-300', Icon: Calculator },
                  { label: 'Corporate', color: 'bg-indigo-500/15 border-indigo-400/25 text-indigo-300', Icon: Briefcase },
                  { label: 'RJSC & BIDA', color: 'bg-rose-500/15 border-rose-400/25 text-rose-300', Icon: ShieldCheck },
                ].map(({ label, color, Icon }) => (
                  <button
                    key={label}
                    onClick={() => navigate('/services')}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-xs font-bold backdrop-blur-sm transition-all active:scale-95 ${color}`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {label}
                  </button>
                ))}
              </motion.div>
            </div>

            {/* RIGHT: Service Cards Grid */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="flex-1 relative hidden lg:block"
            >
              <div className="absolute inset-4 bg-gradient-to-tr from-blue-600/20 via-indigo-600/15 to-transparent rounded-[4rem] blur-3xl" />
              <div className="relative z-10 grid grid-cols-2 gap-5 p-4">
                {/* Column 1 */}
                <div className="space-y-5 pt-10">
                  {([
                    { icon: Scale, iconCls: 'text-blue-400', bgCls: 'bg-blue-500/20 border-blue-400/20 group-hover:bg-blue-500/30', glowCls: 'bg-blue-500/10', borderHover: 'hover:border-blue-400/40', title: 'Legal Excellence', desc: 'Expert litigation and advisory for all legal needs.', hash: 'legal', subject: 'Legal Services' },
                    { icon: Briefcase, iconCls: 'text-indigo-400', bgCls: 'bg-indigo-500/20 border-indigo-400/20 group-hover:bg-indigo-500/30', glowCls: 'bg-indigo-500/10', borderHover: 'hover:border-indigo-400/40', title: 'Business Strategy', desc: 'Optimizing your corporate structure for growth.', hash: 'corporate', subject: 'Corporate Support' },
                  ] as const).map(({ icon: Icon, iconCls, bgCls, glowCls, borderHover, title, desc, hash, subject }) => (
                    <motion.div
                      key={title}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.7 }}
                      onClick={() => navigate(getServiceUrl(hash))}
                      className={`relative bg-white/8 backdrop-blur-xl p-6 rounded-[2rem] shadow-2xl border border-white/10 ${borderHover} hover:bg-white/12 hover:shadow-[0_0_40px_rgba(59,130,246,0.18)] hover:scale-[1.03] hover:-translate-y-1.5 transition-all duration-300 cursor-pointer group overflow-hidden`}
                    >
                      <div className={`absolute top-0 right-0 w-24 h-24 ${glowCls} rounded-full blur-2xl group-hover:w-32 group-hover:h-32 transition-all duration-500`} />
                      <div className={`w-12 h-12 rounded-2xl ${bgCls} border flex items-center justify-center mb-4 group-hover:scale-110 transition-all duration-300`}>
                        <Icon className={`h-6 w-6 ${iconCls}`} />
                      </div>
                      <h4 className="font-black text-base mb-1.5 text-white">{title}</h4>
                      <p className="text-xs text-slate-400 leading-relaxed mb-4">{desc}</p>
                      <div className="flex items-center gap-3 pt-3 border-t border-white/10 text-xs">
                        <button onClick={(e) => { e.stopPropagation(); navigate(getServiceUrl(hash)); }} className="text-blue-300 hover:text-white font-bold transition-colors flex items-center gap-0.5">
                          Details <ChevronRight className="h-3 w-3" />
                        </button>
                        <span className="text-white/20">|</span>
                        <button onClick={(e) => { e.stopPropagation(); navigate(`/contact?subject=${encodeURIComponent(subject)}`); }} className="text-emerald-400 hover:text-emerald-300 font-bold transition-colors">Consult</button>
                      </div>
                    </motion.div>
                  ))}
                </div>
                {/* Column 2 */}
                <div className="flex flex-col gap-5">
                  {([
                    { icon: Calculator, iconCls: 'text-emerald-400', bgCls: 'bg-emerald-500/20 border-emerald-400/20 group-hover:bg-emerald-500/30', glowCls: 'bg-emerald-500/10', borderHover: 'hover:border-emerald-400/40', title: 'Tax & VAT', desc: 'Precision compliance and strategic tax planning.', hash: 'tax', subject: 'Tax Services' },
                    { icon: ShieldCheck, iconCls: 'text-rose-400', bgCls: 'bg-rose-500/20 border-rose-400/20 group-hover:bg-rose-500/30', glowCls: 'bg-rose-500/10', borderHover: 'hover:border-rose-400/40', title: 'RJSC & BIDA', desc: 'Hassle-free company registration and approvals.', hash: 'corporate', subject: 'Corporate Support' },
                  ] as const).map(({ icon: Icon, iconCls, bgCls, glowCls, borderHover, title, desc, hash, subject }) => (
                    <motion.div
                      key={title}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.8 }}
                      onClick={() => navigate(getServiceUrl(hash))}
                      className={`relative bg-white/8 backdrop-blur-xl p-6 rounded-[2rem] shadow-2xl border border-white/10 ${borderHover} hover:bg-white/12 hover:scale-[1.03] hover:-translate-y-1.5 transition-all duration-300 cursor-pointer group overflow-hidden`}
                    >
                      <div className={`absolute top-0 right-0 w-24 h-24 ${glowCls} rounded-full blur-2xl group-hover:w-32 group-hover:h-32 transition-all duration-500`} />
                      <div className={`w-12 h-12 rounded-2xl ${bgCls} border flex items-center justify-center mb-4 group-hover:scale-110 transition-all duration-300`}>
                        <Icon className={`h-6 w-6 ${iconCls}`} />
                      </div>
                      <h4 className="font-black text-base mb-1.5 text-white">{title}</h4>
                      <p className="text-xs text-slate-400 leading-relaxed mb-4">{desc}</p>
                      <div className="flex items-center gap-3 pt-3 border-t border-white/10 text-xs">
                        <button onClick={(e) => { e.stopPropagation(); navigate(getServiceUrl(hash)); }} className="text-blue-300 hover:text-white font-bold transition-colors flex items-center gap-0.5">
                          Details <ChevronRight className="h-3 w-3" />
                        </button>
                        <span className="text-white/20">|</span>
                        <button onClick={(e) => { e.stopPropagation(); navigate(`/contact?subject=${encodeURIComponent(subject)}`); }} className="text-emerald-400 hover:text-emerald-300 font-bold transition-colors">Consult</button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>


      {/* ===== ANIMATED STATS SECTION ===== */}
      <section className="py-12 sm:py-16 bg-gradient-to-br from-blue-600 via-indigo-700 to-blue-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 25% 25%, white 1px, transparent 1px), radial-gradient(circle at 75% 75%, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-10">
            {[
              { ref: clientRef, count: clientCount, suffix: '+', label: 'Happy Clients', icon: UserCheck, desc: 'Trusted by leading businesses' },
              { ref: caseRef, count: caseCount, suffix: '+', label: 'Cases Handled', icon: FileStack, desc: 'Legal & compliance matters' },
              { ref: serviceRef, count: serviceCount, suffix: '+', label: 'Services Offered', icon: BriefcaseBusiness, desc: 'Comprehensive solutions' },
              { ref: yearRef, count: yearCount, suffix: '+', label: 'Years of Excellence', icon: Award, desc: 'Proven track record' },
            ].map(({ ref, count, suffix, label, icon: Icon, desc }, i) => (
              <motion.div
                key={i}
                ref={ref as React.RefObject<HTMLDivElement>}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center group"
              >
                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-white/20 group-hover:scale-110 transition-all duration-300 border border-white/10">
                  <Icon className="h-7 w-7 text-white" />
                </div>
                <div className="text-4xl sm:text-5xl font-black mb-1 tabular-nums">
                  {count}{suffix}
                </div>
                <div className="text-base font-black text-blue-100 mb-1">{label}</div>
                <div className="text-xs text-blue-200/60 font-medium">{desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SERVICES GRID ===== */}
      <section className="py-12 sm:py-16 md:py-24 bg-slate-50/50 dark:bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] dark:from-slate-900 dark:via-slate-950 dark:to-slate-950 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-600/5 dark:bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <div className="inline-flex items-center gap-2 mb-3 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/50 text-blue-600 dark:text-blue-400 text-xs font-black tracking-widest uppercase">
              <Sparkles className="h-3.5 w-3.5 animate-pulse" />
              Our Practice Areas
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-4 text-slate-900 dark:text-white leading-none">
              Dedicated <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">Professional Solutions</span>
            </h2>
            <p className="text-sm sm:text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto px-2 sm:px-0 font-medium">
              End-to-end legal, tax, and business consultancy — all under one roof, tailored to your growth.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {[
              {
                icon: PieChart,
                title: "Finance & Accounting",
                desc: "Streamline finances with expert accounting, tax planning, and payroll services.",
                color: "indigo",
                hash: "finance",
                badge: "Most Popular",
                image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=800&auto=format&fit=crop",
                features: ["Expert bookkeeping", "Tax planning", "Payroll services"],
                clients: "120+ clients"
              },
              {
                icon: Scale,
                title: "Legal Services",
                desc: "Comprehensive legal solutions for all personal and corporate legal needs.",
                color: "blue",
                hash: "legal",
                badge: "",
                image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=800&auto=format&fit=crop",
                features: ["Civil & criminal cases", "Land disputes", "Contract drafting"],
                clients: "200+ cases"
              },
              {
                icon: Receipt,
                title: "Tax & VAT Management",
                desc: "Simplify compliance, minimize liabilities, and optimize VAT with experts.",
                color: "emerald",
                hash: "tax",
                badge: "",
                image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop",
                features: ["TDS/TIN/VAT filing", "eReturn support", "Audit assistance"],
                clients: "300+ filings"
              },
              {
                icon: Building,
                title: "RJSC Services",
                desc: "Efficient company registration, returns, and compliance support in BD.",
                color: "amber",
                hash: "corporate",
                badge: "",
                image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop",
                features: ["Company registration", "Annual returns", "Compliance alerts"],
                clients: "180+ companies"
              },
              {
                icon: Briefcase,
                title: "Corporate Support",
                desc: "Strategic business setup and corporate legal assistance for rapid growth.",
                color: "violet",
                hash: "corporate",
                badge: "",
                image: "https://images.unsplash.com/photo-1556761175-5973dc0f32d7?q=80&w=800&auto=format&fit=crop",
                features: ["Business setup", "RJSC & BIDA", "Corporate governance"],
                clients: "90+ startups"
              },
              {
                icon: Globe2,
                title: "BIDA & Foreign Invest.",
                desc: "Hassle-free BIDA registrations and work permits for foreign investors.",
                color: "rose",
                hash: "corporate",
                badge: "Foreign Friendly",
                image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=800&auto=format&fit=crop",
                features: ["BIDA registration", "Work permit", "Foreign subsidiary"],
                clients: "50+ investors"
              },
              {
                icon: Users,
                title: "HR & Payroll",
                desc: "Seamless human resource management and customized payroll compliance.",
                color: "cyan",
                hash: "finance",
                badge: "New",
                image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=800&auto=format&fit=crop",
                features: ["Payroll processing", "Attendance tracking", "Labor compliance"],
                clients: "60+ businesses"
              },
              {
                icon: GraduationCap,
                title: "Training & Academy",
                desc: "Professional development courses and certification workshops in tax, VAT, and law.",
                color: "purple",
                hash: "academy",
                badge: "Academy",
                image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=800&auto=format&fit=crop",
                features: ["Income Tax Course", "VAT Deep Dive", "Bar Exam Prep"],
                clients: "150+ students"
              }
            ].map((service, idx) => {
              const Icon = service.icon;
              const cMap: Record<string, { iconBg: string; iconText: string; badgeBg: string; btnCls: string; check: string }> = {
                indigo: { iconBg: 'bg-indigo-50/90', iconText: 'text-indigo-600', badgeBg: 'bg-indigo-600', btnCls: 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/30', check: 'text-indigo-500' },
                blue:   { iconBg: 'bg-blue-50/90',   iconText: 'text-blue-600',   badgeBg: 'bg-blue-600',   btnCls: 'bg-blue-600 hover:bg-blue-700 shadow-blue-500/30',   check: 'text-blue-500' },
                emerald:{ iconBg: 'bg-emerald-50/90', iconText: 'text-emerald-600',badgeBg: 'bg-emerald-600',btnCls: 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/30',check:'text-emerald-500'},
                amber:  { iconBg: 'bg-amber-50/90',   iconText: 'text-amber-600',  badgeBg: 'bg-amber-500',  btnCls: 'bg-amber-500 hover:bg-amber-600 shadow-amber-400/30',   check: 'text-amber-500' },
                violet: { iconBg: 'bg-violet-50/90',  iconText: 'text-violet-600', badgeBg: 'bg-violet-600', btnCls: 'bg-violet-600 hover:bg-violet-700 shadow-violet-500/30', check: 'text-violet-500' },
                rose:   { iconBg: 'bg-rose-50/90',    iconText: 'text-rose-600',   badgeBg: 'bg-rose-600',   btnCls: 'bg-rose-600 hover:bg-rose-700 shadow-rose-500/30',   check: 'text-rose-500' },
                cyan:   { iconBg: 'bg-cyan-50/90',   iconText: 'text-cyan-600',   badgeBg: 'bg-cyan-600',   btnCls: 'bg-cyan-600 hover:bg-cyan-700 shadow-cyan-500/30',   check: 'text-cyan-500' },
                purple: { iconBg: 'bg-purple-50/90', iconText: 'text-purple-600', badgeBg: 'bg-purple-600', btnCls: 'bg-purple-600 hover:bg-purple-700 shadow-purple-500/30', check: 'text-purple-500' },
              };
              const c = cMap[service.color];
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.06 }}
                  className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 hover:border-blue-300/40 dark:hover:border-blue-600/30 transition-all duration-500 flex flex-col group cursor-pointer"
                  onClick={() => navigate(getServiceUrl(service.hash))}
                >
                  {/* Card Image */}
                  <div className="h-44 relative overflow-hidden">
                    <img
                      src={service.image.replace('q=80', 'q=55').replace('w=800', 'w=600') + '&fm=webp'}
                      alt={`${service.title} — E-Lawyers Bangladesh`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-90 group-hover:brightness-105"
                      loading="lazy"
                      width="600"
                      height="176"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/65 via-transparent to-transparent" />
                    {service.badge && (
                      <div className={`absolute top-4 left-4 px-3 py-1 rounded-lg text-[10px] font-black text-white uppercase tracking-widest ${c.badgeBg} shadow-lg`}>
                        {service.badge}
                      </div>
                    )}
                    <div className={`absolute top-4 right-4 w-10 h-10 ${c.iconBg} backdrop-blur-md rounded-xl flex items-center justify-center ${c.iconText} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="absolute bottom-3 left-4 flex items-center gap-1.5">
                      <Users className="w-3 h-3 text-white/80" />
                      <span className="text-[10px] text-white/80 font-bold">{service.clients}</span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-base font-black text-slate-900 dark:text-white mb-2 leading-tight">
                      {service.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-4 line-clamp-2">
                      {service.desc}
                    </p>
                    <ul className="space-y-2 mb-5 flex-grow">
                      {service.features.map((f, i) => (
                        <li key={i} className="flex items-center gap-2 text-[11px] font-bold text-slate-600 dark:text-slate-300">
                          <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${c.check}`} />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800">
                      <button
                        onClick={(e) => { e.stopPropagation(); navigate(getServiceUrl(service.hash)); }}
                        className={`w-full py-3 rounded-xl text-xs font-black uppercase tracking-widest text-white ${c.btnCls} active:scale-95 transition-all shadow-lg flex items-center justify-center gap-2`}
                      >
                        Explore <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* View All Services CTA */}
          <div className="mt-10 text-center">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/services')}
              className="inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-black rounded-2xl shadow-xl shadow-blue-600/20 hover:shadow-blue-600/30 transition-all text-sm sm:text-base"
            >
              <Sparkles className="h-5 w-5" />
              View All 105+ Services
              <ArrowRight className="h-5 w-5" />
            </motion.button>
          </div>
        </div>
      </section>

      {/* ===== INVESTOR SUPPORT SECTION ===== */}
      <section className="py-12 sm:py-16 md:py-24 bg-white dark:bg-slate-950 overflow-hidden relative">
        <div className="absolute right-0 top-0 w-1/3 h-full bg-blue-600/5 blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-center">
            <div className="flex-1 w-full">
              <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/50 text-indigo-600 dark:text-indigo-400 text-xs font-black tracking-widest uppercase">
                <Building className="h-3.5 w-3.5" />
                Business Setup Finder
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black mb-4 sm:mb-6 leading-tight text-slate-900 dark:text-white tracking-tight">
                Company Formation &amp; <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">Business Support Services</span> in Bangladesh
              </h2>
              <p className="text-sm sm:text-lg text-slate-600 dark:text-slate-300 mb-4 font-medium">
                Planning to Start a Business in Bangladesh? We help you choose the right business structure.
              </p>
              <p className="text-sm sm:text-base font-medium text-slate-500 dark:text-slate-400 mb-6 border-l-4 border-blue-600 pl-4 italic">
                বাংলাদেশে ব্যবসা শুরু করার পরিকল্পনা করছেন? আপনার প্রয়োজন অনুযায়ী সঠিক ব্যবসায়িক কাঠামো বেছে নিতে আমরা সাহায্য করতে পারি।
              </p>

              <div className="bg-slate-50/50 dark:bg-slate-900/40 backdrop-blur-xl p-6 sm:p-10 rounded-[2.5rem] border border-slate-200 dark:border-slate-800/80 shadow-inner">
                <div className="space-y-5">
                  <div className="relative">
                    <label className="block text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2 sm:mb-3">Select Type of Investor</label>
                    <div className="relative">
                      <select
                        value={investorType}
                        onChange={handleInvestorTypeChange}
                        className="w-full p-3.5 sm:p-4 pr-10 bg-white dark:bg-slate-900/80 dark:border-slate-800 rounded-2xl border border-slate-200 font-bold focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm sm:text-base text-slate-800 dark:text-white appearance-none cursor-pointer"
                      >
                        <option value="" className="dark:bg-slate-900">-- Select Investor Type --</option>
                        {Object.keys(investorData).map(type => <option key={type} value={type} className="dark:bg-slate-900">{type}</option>)}
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                        <ChevronDown className="h-5 w-5 text-slate-400" />
                      </div>
                    </div>
                  </div>

                  <AnimatePresence>
                    {investorType && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="relative">
                        <label className="block text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2 sm:mb-3">Select Business Intent</label>
                        <div className="relative">
                          <select
                            value={businessIntent}
                            onChange={handleBusinessIntentChange}
                            className="w-full p-3.5 sm:p-4 pr-10 bg-white dark:bg-slate-900/80 dark:border-slate-800 rounded-2xl border border-slate-200 font-bold focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm sm:text-base text-slate-800 dark:text-white appearance-none cursor-pointer"
                          >
                            <option value="" className="dark:bg-slate-900">-- Select Business Intent --</option>
                            {investorData[investorType].map(item => <option key={item.intent} value={item.intent} className="dark:bg-slate-900">{item.intent}</option>)}
                          </select>
                          <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                            <ChevronDown className="h-5 w-5 text-slate-400" />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <AnimatePresence>
                    {recommendation && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95, y: 10 }}
                        className="p-6 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[2rem] text-white shadow-xl shadow-blue-500/20 border border-blue-400/20 relative overflow-hidden"
                      >
                        <div className="absolute right-0 top-0 w-24 h-24 bg-white/10 rounded-full blur-xl pointer-events-none" />
                        <div className="flex items-center gap-2 mb-3 text-blue-100 uppercase tracking-widest text-[10px] font-black">
                          <Zap className="h-4 w-4 fill-white animate-pulse" /> Recommended Structure
                        </div>
                        <h4 className="text-xl sm:text-2xl font-black mb-3">{recommendation}</h4>
                        <div className="space-y-2 border-t border-white/20 pt-3">
                          <div className="flex items-center gap-2 text-xs text-blue-100 font-medium">
                            <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0" /> Tailored setup advisory included
                          </div>
                          <div className="flex items-center gap-2 text-xs text-blue-100 font-medium">
                            <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0" /> Full BIDA &amp; RJSC document checklist
                          </div>
                        </div>
                        <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap gap-2">
                          <button
                            onClick={() => navigate(getServiceUrl('corporate'))}
                            className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
                          >
                            <Building className="h-3.5 w-3.5" /> Service Details
                          </button>
                          <button
                            onClick={() => navigate(`/contact?subject=Setup%20of%20${encodeURIComponent(recommendation)}&message=I%20would%20like%20to%20consult%20on%20setting%20up%20a%20${encodeURIComponent(recommendation)}%20in%20Bangladesh.`)}
                            className="px-4 py-2 bg-white text-blue-600 hover:bg-blue-50 text-xs font-black rounded-xl flex items-center gap-1.5 transition-all shadow-md cursor-pointer"
                          >
                            <Calendar className="h-3.5 w-3.5" /> Book Consultation
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
                    <a
                      href={recommendation ? `https://wa.me/8801313583838?text=Hello%2C%20I%20want%20to%20consult%20about%20setting%20up%20a%20${encodeURIComponent(recommendation)}%20in%20Bangladesh.` : "https://wa.me/8801313583838"}
                      target="_blank" rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 sm:gap-3 p-4 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-2xl transition-all shadow-lg active:scale-95 text-sm sm:text-base no-underline"
                    >
                      <MessageCircle className="h-5 w-5 flex-shrink-0" /> WhatsApp Us
                    </a>
                    <button
                      onClick={() => navigate(recommendation ? `/contact?subject=Setup%20of%20${encodeURIComponent(recommendation)}` : '/contact')}
                      className="flex items-center justify-center gap-2 sm:gap-3 p-4 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-2xl transition-all shadow-lg active:scale-95 text-sm sm:text-base cursor-pointer"
                    >
                      <Users className="h-5 w-5 flex-shrink-0" /> Meet a Consultant
                    </button>
                  </div>
                </div>
              </div>

              {/* Link to full business setup tool */}
              <button
                onClick={() => navigate('/tools/business-setup')}
                className="mt-4 flex items-center gap-2 text-sm font-bold text-blue-600 dark:text-blue-400 hover:gap-3 transition-all"
              >
                <Zap className="h-4 w-4" />
                Try the full Business Setup Finder Tool
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 relative hidden md:block">
              <div className="absolute inset-0 bg-blue-600/10 rounded-[3rem] blur-2xl transform -rotate-6" />
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800"
                alt="Corporate Office"
                className="relative z-10 rounded-[3rem] shadow-2xl object-cover h-[500px] w-full border-8 border-white dark:border-slate-900"
              />
              {/* Floating badge */}
              <div className="absolute bottom-8 left-8 z-20 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl p-4 flex items-center gap-3 border border-slate-100 dark:border-slate-800">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <BadgeCheck className="h-5 w-5 text-white" />
                </div>
                <div>
                  <div className="text-xs font-black text-slate-900 dark:text-white">100% Compliance</div>
                  <div className="text-[10px] text-slate-400 font-medium">Guaranteed accuracy</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TOOLS & RESOURCES ===== */}
      <section className="py-12 sm:py-16 md:py-24 bg-slate-50/50 dark:bg-slate-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <div className="inline-flex items-center gap-2 mb-3 px-4 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/50 text-emerald-600 dark:text-emerald-400 text-xs font-black tracking-widest uppercase">
              <Calculator className="h-3.5 w-3.5" />
              Free Legal & Tax Tools
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 text-slate-900 dark:text-white tracking-tight leading-none">
              Essential <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-blue-600 dark:from-emerald-400 dark:to-blue-400">Resources &amp; Calculators</span>
            </h2>
            <p className="text-sm sm:text-lg text-slate-500 dark:text-slate-400 max-w-3xl mx-auto px-2 sm:px-0 font-medium">
              Free legal and financial calculators to help you plan with precision and stay fully compliant.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {[
              {
                icon: TrendingUp,
                color: "blue",
                badge: "Tax Tool",
                title: "Tax Rebate Calculator",
                desc: "Maximize your tax rebate under the 6th Schedule, Part 3 of the Income Tax Act 2023.",
                path: "/tools/tax-rebate",
                image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop",
                features: ["Investment limits check", "Auto calculation", "Tax saving insights"],
                users: "190+"
              },
              {
                icon: Wallet,
                color: "emerald",
                badge: "Payroll Tool",
                title: "TDS Calculator",
                desc: "Calculate Tax Deducted at Source correctly. Ensure timely deposit by 25th of every month.",
                path: "/tools/tds-calc",
                image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop",
                features: ["Contractor TDS", "Rent deduction", "Monthly compliance ready"],
                users: "210+"
              },
              {
                icon: Calculator,
                color: "rose",
                badge: "HR Tool",
                title: "Payroll Calculator",
                desc: "Automate salary computation, deductions, and net pay for your entire workforce.",
                path: "/tools/payroll-calc",
                image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop",
                features: ["Gross to net salary", "Tax adjustment", "PF & Insurance deduction"],
                users: "160+"
              },
              {
                icon: Receipt,
                color: "violet",
                badge: "VAT Tool",
                title: "VAT Rate Finder",
                desc: "Find NBR-compliant VAT rates for any product or service category in Bangladesh.",
                path: "/tools/vat-rate",
                image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=800&auto=format&fit=crop",
                features: ["Standard & reduced rates", "Sector-wise classification", "Avoid penalties"],
                users: "280+"
              },
              {
                icon: Landmark,
                color: "cyan",
                badge: "Compliance Tool",
                title: "RJSC Deadline Finder",
                desc: "Track annual return filing deadlines and RJSC submission dates for your company.",
                path: "/tools/rjsc-deadline",
                image: "https://images.unsplash.com/photo-1506784365847-bbad939e9335?q=80&w=800&auto=format&fit=crop",
                features: ["Annual return tracking", "Compliance alerts", "Deadline reminders"],
                users: "145+"
              },
              {
                icon: BarChart3,
                color: "amber",
                badge: "Tax Tool",
                title: "Tax Rate Finder",
                desc: "Check applicable income tax rates for individuals, companies, and entities in BD.",
                path: "/tools/tax-rate",
                image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=800&auto=format&fit=crop",
                features: ["Individual & corporate rates", "Updated 2023 slabs", "Instant results"],
                users: "520+"
              },
              {
                icon: Building,
                color: "indigo",
                badge: "Popular",
                title: "Business Setup Finder",
                desc: "Identify the right legal structure for your business in Bangladesh — sole proprietorship, partnership, limited company and more.",
                path: "/tools/business-setup",
                image: "https://images.unsplash.com/photo-1556761175-5973dc0f32d7?q=80&w=800&auto=format&fit=crop",
                features: ["Compare business types", "Check eligibility instantly", "Legal compliance ready"],
                users: "340+"
              },
              {
                icon: UserCheck,
                color: "teal",
                badge: "Quick Process",
                title: "TIN Registration Form",
                desc: "Obtain your e-TIN with an accurate, NBR-compliant application process — fast and error-free.",
                path: "/tools/tin-registration",
                image: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?q=80&w=800&auto=format&fit=crop",
                features: ["Online submission support", "Error-free process", "Quick approval path"],
                users: "390+"
              }
            ].map((tool, idx) => {
              const Icon = tool.icon;
              const cMap: Record<string, { iconBg: string; iconText: string; badgeBg: string; btnCls: string; check: string }> = {
                blue:   { iconBg: 'bg-blue-50/90',   iconText: 'text-blue-600',   badgeBg: 'bg-blue-600',   btnCls: 'bg-blue-600 hover:bg-blue-700 shadow-blue-500/30',   check: 'text-blue-500' },
                emerald:{ iconBg: 'bg-emerald-50/90', iconText: 'text-emerald-600',badgeBg: 'bg-emerald-600',btnCls: 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/30',check:'text-emerald-500'},
                rose:   { iconBg: 'bg-rose-50/90',   iconText: 'text-rose-600',   badgeBg: 'bg-rose-600',   btnCls: 'bg-rose-600 hover:bg-rose-700 shadow-rose-500/30',   check: 'text-rose-500' },
                violet: { iconBg: 'bg-violet-50/90', iconText: 'text-violet-600', badgeBg: 'bg-violet-600', btnCls: 'bg-violet-600 hover:bg-violet-700 shadow-violet-500/30', check: 'text-violet-500' },
                cyan:   { iconBg: 'bg-cyan-50/90',   iconText: 'text-cyan-600',   badgeBg: 'bg-cyan-600',   btnCls: 'bg-cyan-600 hover:bg-cyan-700 shadow-cyan-500/30',   check: 'text-cyan-500' },
                amber:  { iconBg: 'bg-amber-50/90',  iconText: 'text-amber-600',  badgeBg: 'bg-amber-500',  btnCls: 'bg-amber-500 hover:bg-amber-600 shadow-amber-400/30',  check: 'text-amber-500' },
                indigo: { iconBg: 'bg-indigo-50/90', iconText: 'text-indigo-600', badgeBg: 'bg-indigo-600', btnCls: 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/30', check: 'text-indigo-500' },
                teal:   { iconBg: 'bg-teal-50/90',   iconText: 'text-teal-600',   badgeBg: 'bg-teal-600',   btnCls: 'bg-teal-600 hover:bg-teal-700 shadow-teal-500/30',   check: 'text-teal-500' },
              };
              const c = cMap[tool.color];
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.06 }}
                  className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 hover:border-emerald-300/40 dark:hover:border-emerald-600/30 transition-all duration-500 flex flex-col group cursor-pointer"
                  onClick={() => navigate(tool.path)}
                >
                  {/* Card Image */}
                  <div className="h-44 relative overflow-hidden">
                    <img
                      src={tool.image.includes('unsplash.com') ? tool.image.replace('q=80', 'q=55').replace('w=800', 'w=600') + '&fm=webp' : tool.image}
                      alt={`${tool.title} — Free Legal Tool by E-Lawyers Bangladesh`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-90 group-hover:brightness-105"
                      loading="lazy"
                      width="600"
                      height="176"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/65 via-transparent to-transparent" />
                    <div className={`absolute top-4 left-4 px-3 py-1 rounded-lg text-[10px] font-black text-white uppercase tracking-widest ${c.badgeBg} shadow-lg`}>
                      {tool.badge}
                    </div>
                    <div className={`absolute top-4 right-4 w-10 h-10 ${c.iconBg} backdrop-blur-md rounded-xl flex items-center justify-center ${c.iconText} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="absolute bottom-3 left-4 flex items-center gap-1.5">
                      <Users className="w-3 h-3 text-white/80" />
                      <span className="text-[10px] text-white/80 font-bold">{tool.users} users</span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-base font-black text-slate-900 dark:text-white mb-2 leading-tight">
                      {tool.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-4 line-clamp-2">
                      {tool.desc}
                    </p>
                    <ul className="space-y-2 mb-5 flex-grow">
                      {tool.features.map((f, i) => (
                        <li key={i} className="flex items-center gap-2 text-[11px] font-bold text-slate-600 dark:text-slate-300">
                          <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${c.check}`} />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800">
                      <button
                        onClick={(e) => { e.stopPropagation(); navigate(tool.path); }}
                        className={`w-full py-3 rounded-xl text-xs font-black uppercase tracking-widest text-white ${c.btnCls} active:scale-95 transition-all shadow-lg flex items-center justify-center gap-2`}
                      >
                        Open Tool <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <button
              onClick={() => navigate('/resources')}
              className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-black rounded-2xl hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all text-sm"
            >
              View All Tools &amp; Resources <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ============================================================
           eLawyers BD — Digital Income Tax Act 2023 Portal Promo
           ============================================================ */}
      <section className="itp-promo" aria-labelledby="itp-promo-title">
        <div className="itp-promo__inner">

          {/* ================= LEFT ================= */}
          <div className="itp-promo__content">

            <p className="itp-promo__eyebrow">
              <span className="itp-pulse" aria-hidden="true"></span>
              New · eLawyers BD Release
            </p>

            <h2 className="itp-promo__title" id="itp-promo-title">
              Digital Income Tax Act 2023 Portal{' '}
              <span className="itp-accent">বাংলা &amp; English</span>
            </h2>

            <p className="itp-promo__lede">
              Read the complete <strong>Income Tax Act, 2023</strong> in Bangla and English — side by side,
              fully searchable, and available offline.{' '}
              <span className="bn">পুরো আইন এখন আপনার হাতের মুঠোয় — দুই ভাষায়, পাশাপাশি।</span>
            </p>

            <ul className="itp-features">
              <li className="itp-feature">
                <span className="itp-feature__icon" aria-hidden="true">
                  {/* language / globe */}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18Z" />
                  </svg>
                </span>
                <span className="itp-feature__text">
                  <span className="itp-feature__title">Bilingual Section Reading</span>
                  <span className="itp-feature__desc">Every section in authentic <span className="bn">বাংলা</span> and official English.</span>
                </span>
              </li>

              <li className="itp-feature">
                <span className="itp-feature__icon" aria-hidden="true">
                  {/* split columns */}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="7.5" height="16" rx="1.6" />
                    <rect x="13.5" y="4" width="7.5" height="16" rx="1.6" />
                  </svg>
                </span>
                <span className="itp-feature__text">
                  <span className="itp-feature__title">Parallel Legal Comparison</span>
                  <span className="itp-feature__desc">Bangla &amp; English clause-by-clause, side by side.</span>
                </span>
              </li>

              <li className="itp-feature">
                <span className="itp-feature__icon" aria-hidden="true">
                  {/* search */}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="6.5" />
                    <path d="m16 16 4.5 4.5" />
                  </svg>
                </span>
                <span className="itp-feature__text">
                  <span className="itp-feature__title">Instant Search</span>
                  <span className="itp-feature__desc">Blazing-fast lookup across all 25 Parts &amp; 345+ sections.</span>
                </span>
              </li>

              <li className="itp-feature">
                <span className="itp-feature__icon" aria-hidden="true">
                  {/* bookmark */}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6.5 3.5h11a1 1 0 0 1 1 1v16l-6.5-4-6.5 4v-16a1 1 0 0 1 1-1Z" />
                  </svg>
                </span>
                <span className="itp-feature__text">
                  <span className="itp-feature__title">Offline Highlight &amp; Bookmarks</span>
                  <span className="itp-feature__desc">Mark clauses, save sections — works without internet.</span>
                </span>
              </li>
            </ul>

            <div className="itp-cta-row">
              <a
                className="itp-cta"
                href="https://incometaxact.elawyersbd.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Explore Income Tax Act 2023 — opens in a new tab"
              >
                Explore Income Tax Act 2023
                <span className="itp-cta__arrow" aria-hidden="true">↗</span>
              </a>

              <p className="itp-cta-note">
                <span><strong>Free to use</strong> · No sign-up required</span>
                <span className="bn">সম্পূর্ণ বিনামূল্যে · রেজিস্ট্রেশন লাগবে না</span>
              </p>
            </div>

          </div>

          {/* ================= RIGHT: preview ================= */}
          <div className="itp-preview-wrap" aria-hidden="true">
            <div className="itp-preview">

              <div className="itp-preview__bar">
                <span className="itp-preview__dot"></span>
                <span className="itp-preview__dot"></span>
                <span className="itp-preview__dot"></span>
                <span className="itp-preview__url">incometaxact.elawyersbd.com</span>
              </div>

              <div className="itp-preview__body">

                <div className="itp-preview__chips">
                  <span className="itp-chip">Part I</span>
                  <span className="itp-chip">Chapter 1</span>
                  <span className="itp-chip itp-chip--gold">Section 2</span>
                </div>

                <div className="itp-preview__cols">
                  <div className="itp-col itp-col--bn">
                    <span className="itp-col__label">বাংলা</span>
                    <p className="itp-col__text">
                      এই আইনে, বিষয় বা প্রসঙ্গের বিপরীতে অন্যরূপ না থাকলে,—{' '}
                      <span className="itp-hl">“আয়” অর্থ</span> অর্থবছরে অর্জিত যেকোনো লাভ বা মুনাফা।
                    </p>
                  </div>

                  <div className="itp-col itp-col--en">
                    <span className="itp-col__label">English</span>
                    <p className="itp-col__text">
                      In this Act, unless there is anything repugnant in the subject or context,—{' '}
                      <span className="itp-hl">“income” means</span> any profit or gain arising in an income year.
                    </p>
                  </div>
                </div>

                <div className="itp-preview__footer">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6.5 3.5h11a1 1 0 0 1 1 1v16l-6.5-4-6.5 4v-16a1 1 0 0 1 1-1Z" />
                  </svg>
                  Bookmarked · Highlighted · Saved offline
                </div>

              </div>
            </div>

            <div className="itp-float-badge">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="6.5" />
                <path d="m16 16 4.5 4.5" />
              </svg>
              345+ sections <span>indexed</span>
            </div>
          </div>

        </div>

        {/* ================= STAT STRIP ================= */}
        <div className="itp-stats">
          <div className="itp-stat">
            <span className="itp-stat__num">25</span>
            <span className="itp-stat__label">Parts</span>
          </div>
          <div className="itp-stat">
            <span className="itp-stat__num">345+</span>
            <span className="itp-stat__label">Sections</span>
          </div>
          <div className="itp-stat">
            <span className="itp-stat__num">2</span>
            <span className="itp-stat__label">Languages</span>
          </div>
          <div className="itp-stat">
            <span className="itp-stat__num">100%</span>
            <span className="itp-stat__label">Offline Ready</span>
          </div>
        </div>

      </section>

      {/* ============================================================
           CAREERS HIGHLIGHT SECTION — E-Lawyers
           Placed after Essential Resources & Calculators Section
           ============================================================ */}
      <section className="careers-section py-10 sm:py-14 px-4 bg-[#f3f6f9] dark:bg-slate-900/60 transition-colors">
        <div className="max-w-6xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-[#c7a76b]/50 bg-gradient-to-br from-[#0b1726] via-[#10243a] to-[#16445a]">

            {/* Ambient glows */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#c7a76b]/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-400/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 p-6 sm:p-8 lg:p-10">
              <div className="flex flex-col lg:flex-row lg:items-center gap-8">

                {/* ==================== LEFT: Copy + CTA ==================== */}
                <div className="lg:w-[52%]">

                  {/* Hiring Badge */}
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-[11px] font-bold uppercase tracking-wider mb-4">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span>We&apos;re Hiring · 4 Career Tracks Open</span>
                  </div>

                  {/* Heading */}
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white leading-[1.15] mb-3">
                    Build Your Career at{' '}
                    <span className="bg-gradient-to-r from-[#ddc38f] via-[#c7a76b] to-[#ddc38f] bg-clip-text text-transparent">
                      E-Lawyers
                    </span>
                  </h2>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-5 max-w-md">
                    Join a premier corporate legal &amp; business consultancy in Dhaka. 4 career
                    tracks now open for fresh graduates &amp; experienced professionals.
                  </p>

                  {/* CTA Buttons */}
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href="https://blog.accounticca.com/Careers"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-[#c7a76b] via-[#d5b67b] to-[#c7a76b] hover:from-[#d5b67b] hover:to-[#c7a76b] text-[#10243a] font-black text-sm rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <span>Explore All Careers</span>
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 5l7 7-7 7" />
                      </svg>
                    </a>
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="9" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
                      </svg>
                      Deadline: Oct 31, 2026
                    </span>
                  </div>
                </div>

                {/* ==================== RIGHT: 4 Role Mini-Cards ==================== */}
                <div className="lg:w-[48%]">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">

                    {/* Role 1: MTO */}
                    <a
                      href="https://blog.accounticca.com/Careers"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 p-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-amber-400/60 backdrop-blur-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#10243a] to-[#1c3c5d] flex items-center justify-center shrink-0 shadow-sm">
                        <svg className="w-5 h-5 text-amber-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l2.4 5.5 5.9.5-4.5 3.9 1.4 5.8L12 15.8l-5.2 3 1.4-5.8L3.7 9l5.9-.5L12 3z" />
                        </svg>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-white truncate">MTO Trainee</div>
                        <div className="text-[11px] text-[#ddc38f] font-semibold truncate">Multiple Openings</div>
                      </div>
                      <svg className="w-3.5 h-3.5 text-white/30 group-hover:text-[#ddc38f] group-hover:translate-x-0.5 transition-all shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 5l7 7-7 7" />
                      </svg>
                    </a>

                    {/* Role 2: Sales & Marketing */}
                    <a
                      href="https://blog.accounticca.com/Careers"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 p-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-emerald-400/60 backdrop-blur-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-700 to-teal-900 flex items-center justify-center shrink-0 shadow-sm">
                        <svg className="w-5 h-5 text-emerald-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 17l6-6 4 4 8-8M21 7v6h-6" />
                        </svg>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-white truncate">Sales &amp; Marketing</div>
                        <div className="text-[11px] text-[#ddc38f] font-semibold truncate">Multiple Openings</div>
                      </div>
                      <svg className="w-3.5 h-3.5 text-white/30 group-hover:text-[#ddc38f] group-hover:translate-x-0.5 transition-all shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 5l7 7-7 7" />
                      </svg>
                    </a>

                    {/* Role 3: Accountant */}
                    <a
                      href="https://blog.accounticca.com/Careers"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 p-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-400/60 backdrop-blur-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#167d83] to-[#0c4e52] flex items-center justify-center shrink-0 shadow-sm">
                        <svg className="w-5 h-5 text-emerald-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <rect x="2" y="7" width="20" height="14" rx="2" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
                        </svg>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-white truncate">Accountant</div>
                        <div className="text-[11px] text-[#ddc38f] font-semibold truncate">২ জন (Accounts Division)</div>
                      </div>
                      <svg className="w-3.5 h-3.5 text-white/30 group-hover:text-[#ddc38f] group-hover:translate-x-0.5 transition-all shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 5l7 7-7 7" />
                      </svg>
                    </a>

                    {/* Role 4: Customer Care */}
                    <a
                      href="https://blog.accounticca.com/Careers"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 p-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#c7a76b] backdrop-blur-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#c7a76b] to-[#9e7a33] flex items-center justify-center shrink-0 shadow-sm">
                        <svg className="w-5 h-5 text-[#10243a]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 18v-6a9 9 0 0118 0v6M21 19a2 2 0 01-2 2h-1v-6h3v4zM3 19a2 2 0 002 2h1v-6H3v4z" />
                        </svg>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-white truncate">Customer Care</div>
                        <div className="text-[11px] text-[#ddc38f] font-semibold truncate">২ জন (Female Only)</div>
                      </div>
                      <svg className="w-3.5 h-3.5 text-white/30 group-hover:text-[#ddc38f] group-hover:translate-x-0.5 transition-all shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 5l7 7-7 7" />
                      </svg>
                    </a>

                  </div>
                </div>
              </div>

              {/* ==================== Bottom Strip ==================== */}
              <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="flex items-center gap-1.5 text-slate-300 font-medium">
                  <svg className="w-3.5 h-3.5 text-[#c7a76b]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" />
                    <circle cx="12" cy="11" r="3" />
                  </svg>
                  Panthapath, Dhaka · Full-Time In-Person Positions
                </span>
                <a
                  href="https://blog.accounticca.com/Careers"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#ddc38f] font-bold hover:text-white flex items-center gap-1 transition-colors"
                >
                  Already applied? Check Status
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </a>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ===== ACCOUNTICA CLOUD ERP PROMO BANNER ===== */}
      <section className="py-10 sm:py-14 bg-white dark:bg-slate-950 relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute -left-32 top-0 w-[500px] h-[300px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute -right-32 bottom-0 w-[400px] h-[300px] bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative rounded-[2rem] overflow-hidden border border-slate-200/70 dark:border-slate-800 shadow-xl dark:shadow-none bg-gradient-to-br from-slate-50 via-white to-blue-50/40 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900"
          >
            {/* Corner decorations */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-blue-100/60 to-transparent dark:from-blue-900/20 dark:to-transparent rounded-bl-[6rem] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-indigo-100/40 to-transparent dark:from-indigo-900/10 dark:to-transparent pointer-events-none" />

            <div className="flex flex-col lg:flex-row items-stretch">
              {/* Left: Text Content */}
              <div className="flex-1 p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
                {/* Badges row */}
                <div className="flex flex-wrap items-center gap-3 mb-5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-600 text-white text-[10px] font-black uppercase tracking-[0.18em] rounded-full shadow-md shadow-blue-600/20">
                    <Rocket className="h-3 w-3" />
                    Special Offer
                  </span>
                  <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em]">
                    Smart Business Automation
                  </span>
                </div>

                {/* Heading */}
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white leading-tight mb-4 tracking-tight">
                  ACCOUNTICA Cloud ERP
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
                    | Complete Business Automation Solution
                  </span>
                </h2>

                {/* Description */}
                <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-6 max-w-lg">
                  Manage your business inventory, accounting, HRMS, payroll, and office email in one central dashboard. Try the live demo instantly without installation.
                </p>

                {/* Feature pills */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {[
                    { icon: Database, label: 'Inventory & Procurement' },
                    { icon: Users, label: 'HRM & Payroll' },
                    { icon: CreditCard, label: 'Accounting & Finance' },
                    { icon: Mail, label: 'AI Office Email' },
                  ].map(({ icon: Icon, label }) => (
                    <span key={label} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[11px] font-bold rounded-xl border border-slate-200 dark:border-slate-700">
                      <Icon className="h-3 w-3 text-blue-500" />
                      {label}
                    </span>
                  ))}
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-wrap items-center gap-3">
                  <motion.a
                    href="https://erp.elawyersbd.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-black text-sm rounded-2xl shadow-lg shadow-blue-600/25 transition-all"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Explore Details
                  </motion.a>
                  <motion.a
                    href="https://erp.elawyersbd.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-transparent border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 font-black text-sm rounded-2xl transition-all"
                  >
                    Try Live Demo 🚀
                  </motion.a>
                </div>

                {/* Trust strip */}
                <div className="flex flex-wrap items-center gap-4 mt-6 pt-6 border-t border-slate-100 dark:border-slate-800">
                  {[
                    { label: 'Cloud-Based', color: 'text-blue-600' },
                    { label: 'No Installation', color: 'text-emerald-600' },
                    { label: 'Multi-Branch', color: 'text-violet-600' },
                    { label: 'AI Integrated', color: 'text-amber-600' },
                  ].map(({ label, color }) => (
                    <div key={label} className="flex items-center gap-1.5">
                      <CheckCircle2 className={`h-3.5 w-3.5 ${color}`} />
                      <span className="text-[11px] font-bold text-slate-600 dark:text-slate-400">{label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Dashboard Mockup */}
              <div className="lg:w-[460px] xl:w-[520px] flex-shrink-0 relative bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center p-8 min-h-[280px] lg:min-h-[auto]">
                {/* Grid dots background */}
                <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

                {/* Floating glow orbs */}
                <div className="absolute top-6 right-6 w-24 h-24 bg-blue-500/30 rounded-full blur-2xl animate-pulse" />
                <div className="absolute bottom-6 left-6 w-20 h-20 bg-indigo-500/20 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }} />

                {/* Mock Dashboard Card */}
                <div className="relative z-10 w-full max-w-sm">
                  {/* Header bar */}
                  <div className="bg-slate-800/90 backdrop-blur-sm rounded-t-2xl px-4 py-3 flex items-center gap-3 border-b border-slate-700/50">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    </div>
                    <div className="flex-1 bg-slate-700/60 rounded-md px-3 py-1 text-[10px] text-slate-400 font-mono">
                      erp.elawyersbd.com
                    </div>
                    <Monitor className="h-3.5 w-3.5 text-slate-500" />
                  </div>

                  {/* Dashboard body */}
                  <div className="bg-slate-900/95 backdrop-blur-sm rounded-b-2xl p-4 border border-slate-700/40 border-t-0">
                    {/* Top stats row */}
                    <div className="grid grid-cols-3 gap-2 mb-3">
                      {[
                        { label: 'Revenue', value: '৳8.2M', color: 'from-blue-500 to-blue-600', textColor: 'text-blue-400' },
                        { label: 'Invoices', value: '1,247', color: 'from-emerald-500 to-emerald-600', textColor: 'text-emerald-400' },
                        { label: 'Payroll', value: '৳3.6M', color: 'from-violet-500 to-violet-600', textColor: 'text-violet-400' },
                      ].map(stat => (
                        <div key={stat.label} className="bg-slate-800/70 rounded-xl p-2 text-center">
                          <div className={`text-sm font-black ${stat.textColor}`}>{stat.value}</div>
                          <div className="text-[9px] text-slate-500 font-bold mt-0.5">{stat.label}</div>
                        </div>
                      ))}
                    </div>

                    {/* Module icons */}
                    <div className="grid grid-cols-4 gap-2 mb-3">
                      {[
                        { icon: Database, label: 'Inventory', color: 'bg-blue-500/20 text-blue-400' },
                        { icon: Users, label: 'HRMS', color: 'bg-emerald-500/20 text-emerald-400' },
                        { icon: CreditCard, label: 'Finance', color: 'bg-violet-500/20 text-violet-400' },
                        { icon: Mail, label: 'AI Mail', color: 'bg-amber-500/20 text-amber-400' },
                      ].map(mod => (
                        <div key={mod.label} className="flex flex-col items-center gap-1">
                          <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${mod.color}`}>
                            <mod.icon className="h-3.5 w-3.5" />
                          </div>
                          <span className="text-[8px] text-slate-500 font-bold text-center leading-tight">{mod.label}</span>
                        </div>
                      ))}
                    </div>

                    {/* Bar chart skeleton */}
                    <div className="flex items-end gap-1.5 h-12 px-1">
                      {[45, 65, 40, 80, 55, 70, 90, 60, 75, 50, 85, 68].map((h, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-t-sm opacity-80"
                          style={{
                            height: `${h}%`,
                            background: i % 3 === 0 ? '#3b82f6' : i % 3 === 1 ? '#6366f1' : '#334155',
                          }}
                        />
                      ))}
                    </div>

                    {/* Footer label */}
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-[9px] text-slate-600 font-bold uppercase tracking-widest">ACCOUNTICA ERP</span>
                      <span className="text-[9px] text-blue-500 font-bold">erp.elawyersbd.com</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== PROFESSIONAL COURSES GRID ===== */}
      <section id="courses-section" className="py-12 sm:py-16 md:py-24 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-12 relative">
            {/* Language Toggle local to this section */}
            <div className="absolute -top-4 right-4 z-20 flex items-center gap-1.5 bg-slate-100 dark:bg-slate-900/50 backdrop-blur-md p-1 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <Globe2 className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400 ml-1.5" />
              <button 
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-black transition-all ${lang === 'en' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}`}
              >EN</button>
              <button 
                onClick={() => setLang('bn')}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-black transition-all ${lang === 'bn' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}`}
              >BN</button>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 mb-4 px-5 py-2 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800/50 text-blue-600 dark:text-blue-400 text-xs font-black tracking-[0.2em] uppercase"
            >
              <GraduationCap className="w-3.5 h-3.5" />
              Our Programs
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-4 tracking-tighter"
            >
              {lang === 'en' ? 'Professional Academic Courses' : 'পেশাদার একাডেমিক কোর্সসমূহ'}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-sm sm:text-base text-slate-500 dark:text-slate-400 font-medium max-w-2xl mx-auto mb-6"
            >
              {lang === 'en' 
                ? 'Practical Legal, Tax & Accounting Training Programs' 
                : 'ব্যবহারিক আইনি, ট্যাক্স এবং অ্যাকাউন্টিং প্রশিক্ষণ প্রোগ্রাম'}
            </motion.p>
            {/* Link to resources */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
            >
              <button
                onClick={() => navigate('/resources')}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-black uppercase tracking-widest hover:bg-indigo-500 hover:scale-105 active:scale-95 transition-all shadow-lg shadow-indigo-600/25"
              >
                <Zap className="w-4 h-4" />
                {lang === 'en' ? 'Also try our Smart Legal Tools' : 'স্মার্ট লিগ্যাল টুলস ব্যবহার করুন'}
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          </div>

          {/* Filter Pills */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-3 justify-center mb-12"
          >
            {filters.map(f => (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                  activeFilter === f.id
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 scale-105'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400'
                }`}
              >
                {f.label[lang]}
              </button>
            ))}
          </motion.div>

          {/* 4-Column Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filteredCourses.map((course, idx) => {
                const CourseIcon = course.Icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.06 }}
                    className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col group h-full cursor-pointer"
                    onClick={() => navigate('/academy')}
                  >
                    {/* Card Image */}
                    <div className="h-48 relative overflow-hidden bg-slate-100 dark:bg-slate-800">
                      <img 
                        src={course.image} 
                        alt={course.title.en} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-90 group-hover:brightness-105"
                      />
                      {/* Gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent" />
                      {/* Badge */}
                      <div className={`absolute top-4 left-4 px-3 py-1.5 rounded-lg text-[10px] font-black text-white uppercase tracking-widest bg-gradient-to-r ${course.gradient} shadow-lg`}>
                        {course.badge[lang]}
                      </div>
                      {/* Colorful icon badge */}
                      <div className={`absolute top-4 right-4 w-11 h-11 rounded-xl flex items-center justify-center bg-gradient-to-br ${course.gradient} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        <CourseIcon className="w-5 h-5 text-white" />
                      </div>
                      {/* Category pill */}
                      <div className="absolute bottom-3 left-4">
                        <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md ${course.accentLight} ${course.accentText} border ${course.accentBorder}`}>
                          {course.subtitle[lang]}
                        </span>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-6 flex flex-col flex-grow">
                      <h3 className={`text-base font-black text-slate-900 dark:text-white mb-3 group-hover:${course.accentText.split(' ')[0]} transition-colors leading-snug`}>
                        {course.title[lang]}
                      </h3>
                      
                      <div className="flex items-baseline gap-2 mb-4">
                        <span className="text-2xl font-black text-slate-900 dark:text-white">{course.price[lang]}</span>
                        <span className="text-sm font-medium text-slate-400 line-through">{course.originalPrice[lang]}</span>
                      </div>

                      <ul className="space-y-2.5 mb-6 flex-grow">
                        {course.features.map((f, i) => (
                          <li key={i} className="flex items-center gap-2.5 text-[11px] font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wide">
                            <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${course.accentText}`} />
                            {f[lang]}
                          </li>
                        ))}
                      </ul>

                      {/* CTA Buttons */}
                      <div className="grid grid-cols-2 gap-2.5 pt-5 border-t border-slate-100 dark:border-slate-800 mt-auto">
                        <button
                          onClick={(e) => { e.stopPropagation(); navigate('/academy'); }}
                          className={`py-3 rounded-xl text-[10px] font-black uppercase tracking-widest text-white bg-gradient-to-r ${course.gradient} hover:opacity-90 active:scale-95 transition-all shadow-md flex items-center justify-center gap-1.5`}
                        >
                          <ArrowRight className="w-3 h-3" /> {lang === 'en' ? 'Details' : 'বিস্তারিত'}
                        </button>
                        <button 
                          onClick={(e) => { e.stopPropagation(); navigate('/academy'); }}
                          className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-200 dark:hover:bg-slate-700 active:scale-95 transition-all"
                        >
                          {lang === 'en' ? 'Enroll' : 'ভর্তি'}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {/* View All Resources CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <p className="text-slate-500 dark:text-slate-400 font-medium mb-6 text-sm">
              {lang === 'en' 
                ? 'Looking for professional courses in Income Tax, VAT, RJSC and more?' 
                : 'ইনকাম ট্যাক্স, ভ্যাট, আরজেএসসি এবং আরও অনেক কিছুর প্রফেশনাল কোর্স খুঁজছেন?'}
            </p>
            <button
              onClick={() => navigate('/academy')}
              className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-black uppercase tracking-widest text-sm hover:from-indigo-500 hover:to-blue-500 hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-indigo-600/30"
            >
              <GraduationCap className="w-5 h-5" />
              {lang === 'en' ? 'Explore E-Lawyers Academy' : 'ই-লয়ার্স একাডেমি দেখুন'}
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="py-12 sm:py-16 md:py-24 bg-slate-950 text-white overflow-hidden relative border-t border-slate-900">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-10 sm:mb-14 md:mb-20">
            <div className="inline-flex items-center gap-2 mb-3 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-black tracking-widest uppercase">
              <Zap className="h-3.5 w-3.5 text-blue-400" />
              Our Core Strengths
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black mb-4 tracking-tight text-white">
              Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">E-Lawyers</span>
            </h2>
            <p className="text-sm sm:text-xl text-slate-300 max-w-2xl mx-auto font-light px-2 sm:px-0 opacity-90 leading-relaxed">
              Trusted by 500+ clients across Bangladesh and internationally for reliable, expert legal and financial guidance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
            {[
              { icon: Users, title: "Experienced Professionals", desc: "Qualified lawyers, tax advisors, and accountants with international credentials and 10+ years of practice." },
              { icon: ListChecks, title: "105+ Services", desc: "A complete range of legal, tax, VAT, and accounting solutions — all under one roof, one team." },
              { icon: Heart, title: "Client-Centric", desc: "Tailored strategies built around each client's unique requirements, budget, and growth goals." },
              { icon: Shield, title: "100% Compliance", desc: "Every solution is structured to meet NBR, RJSC, and BIDA requirements with zero risk exposure." },
              { icon: Clock, title: "Fast Turnaround", desc: "We deliver company incorporations, tax filings, and legal opinions within industry-leading timelines." },
              { icon: Globe2, title: "Foreign Investment Ready", desc: "Specialized support for foreign investors — from visa advisory to 100% foreign-owned subsidiary setup." },
            ].map((reason, idx) => {
              const Icon = reason.icon;
              const num = String(idx + 1).padStart(2, '0');
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  whileHover={{ y: -4, scale: 1.01 }}
                  className="flex gap-4 sm:gap-6 bg-slate-900/40 backdrop-blur-xl border border-slate-800/80 p-6 sm:p-8 rounded-[2rem] hover:border-blue-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/5 relative overflow-hidden group"
                >
                  <div className="absolute right-4 top-4 text-4xl sm:text-5xl font-black text-slate-800/20 group-hover:text-blue-500/10 transition-colors pointer-events-none select-none">
                    {num}
                  </div>
                  <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                    <Icon className="h-6 w-6 sm:h-7 sm:w-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-xl font-black mb-2 text-white group-hover:text-blue-400 transition-colors">{reason.title}</h3>
                    <p className="text-slate-400 leading-relaxed text-xs sm:text-sm font-medium">{reason.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== CLIENT TESTIMONIALS ===== */}
      <section className="py-12 sm:py-16 md:py-24 bg-white dark:bg-slate-950 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-transparent to-indigo-50/30 dark:from-blue-950/10 dark:to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 mb-3 px-4 py-1.5 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-100 dark:border-amber-900/50 text-amber-600 dark:text-amber-400 text-xs font-black tracking-widest uppercase">
              <Star className="h-3.5 w-3.5 fill-amber-500" />
              Client Testimonials
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 text-slate-900 dark:text-white tracking-tight leading-none">
              Trusted by <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-500">500+ Clients</span>
            </h2>
            <p className="text-sm sm:text-lg text-slate-500 dark:text-slate-400 max-w-xl mx-auto font-medium">
              What our clients say about working with E-Lawyers.
            </p>
          </div>

          <div className="max-w-3xl mx-auto relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.98 }}
                transition={{ duration: 0.4 }}
                className="bg-slate-50 dark:bg-slate-900/60 backdrop-blur-xl rounded-[2.5rem] p-8 sm:p-12 shadow-2xl border border-slate-100 dark:border-slate-800 relative overflow-hidden"
              >
                <div className="absolute top-6 left-8 text-7xl text-blue-200 dark:text-slate-800 font-serif opacity-60 leading-none">"</div>
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-lg sm:text-xl text-slate-700 dark:text-slate-200 font-medium leading-relaxed mb-8 relative z-10 italic">
                  "{testimonials[activeTestimonial].quote}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-black text-lg">
                    {testimonials[activeTestimonial].name[0]}
                  </div>
                  <div>
                    <div className="font-black text-slate-900 dark:text-white">{testimonials[activeTestimonial].name}</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">{testimonials[activeTestimonial].role}</div>
                  </div>
                  <span className="ml-auto text-[10px] font-black uppercase tracking-widest px-2 py-1 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 rounded-full border border-blue-100 dark:border-blue-900/50">
                    {testimonials[activeTestimonial].industry}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-3 mt-8">
              <button
                onClick={() => setActiveTestimonial(p => (p - 1 + testimonials.length) % testimonials.length)}
                className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all text-slate-400"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTestimonial(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${i === activeTestimonial ? 'bg-blue-600 w-8' : 'bg-slate-300 dark:bg-slate-700 w-2'}`}
                />
              ))}
              <button
                onClick={() => setActiveTestimonial(p => (p + 1) % testimonials.length)}
                className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all text-slate-400"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Link to clients page */}
          <div className="mt-10 text-center">
            <button
              onClick={() => navigate('/our-clients')}
              className="inline-flex items-center gap-2 text-sm font-black text-blue-600 dark:text-blue-400 hover:gap-3 transition-all"
            >
              <Users className="h-4 w-4" />
              Meet All Our Clients
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ===== TEAM SECTION ===== */}
      <section className="py-16 sm:py-24 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 mb-3 px-4 py-1.5 rounded-full bg-violet-50 dark:bg-violet-950/40 border border-violet-100 dark:border-violet-900/50 text-violet-600 dark:text-violet-400 text-xs font-black tracking-widest uppercase">
              <GraduationCap className="h-3.5 w-3.5" />
              Leadership
            </div>
            <h2 className="text-3xl sm:text-4xl font-black mb-3 sm:mb-4 text-slate-900 dark:text-white">Management &amp; Our Team</h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
              Highly qualified lawyers, tax advisors, and business professionals dedicated to your success.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
            {[
              {
                name: "Ekramul Islam Khandaker",
                role: "Co-Founder & Managing Partner",
                image: "https://elawyersbd.com/wp-content/uploads/2024/12/10.png",
                quote: "E-Lawyers provides expert financial and legal support across borders, delivering tailored solutions to ensure your enterprise's success.",
                specialty: "Corporate & Tax Law"
              },
              {
                name: "Advocate Anamul Haque",
                role: "Founding Member",
                image: "https://elawyersbd.com/wp-content/uploads/2024/12/11.png",
                quote: "E-Lawyers provides comprehensive expertise in financial and legal sectors, delivering a full range of support services globally.",
                specialty: "Legal & Litigation"
              }
            ].map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white dark:bg-slate-950 rounded-[3rem] overflow-hidden flex flex-col md:flex-row border border-slate-100 dark:border-slate-800 shadow-xl hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="md:w-2/5 h-72 md:h-auto overflow-hidden relative">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm rounded-xl px-3 py-1.5">
                    <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 dark:text-blue-400">{member.specialty}</span>
                  </div>
                </div>
                <div className="md:w-3/5 p-8 sm:p-10 flex flex-col justify-center">
                  <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-2">{member.role}</span>
                  <h3 className="text-xl sm:text-2xl font-black mb-6 text-slate-900 dark:text-white">{member.name}</h3>
                  <div className="relative">
                    <span className="absolute -top-6 -left-4 text-6xl text-blue-200 dark:text-slate-800 font-serif opacity-50">"</span>
                    <p className="text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed relative z-10 italic">
                      {member.quote}
                    </p>
                  </div>
                  <button
                    onClick={() => navigate('/our-team')}
                    className="mt-6 self-start flex items-center gap-2 text-xs font-black text-blue-600 dark:text-blue-400 hover:gap-3 transition-all"
                  >
                    View Full Profile <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/our-team')}
              className="px-10 py-5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black rounded-2xl text-base hover:shadow-2xl transition-all shadow-xl active:scale-95 flex items-center gap-3 mx-auto"
            >
              <Users className="h-5 w-5" />
              Meet Our Full Team
            </motion.button>
          </div>
        </div>
      </section>

      {/* ===== APPOINTMENT SECTION ===== */}
      <section className="py-16 sm:py-24 bg-white dark:bg-slate-950 relative overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-gradient-to-br from-slate-50 to-white dark:from-slate-900 dark:to-slate-900/80 rounded-[3rem] border border-slate-200/60 dark:border-slate-800/80 shadow-2xl overflow-hidden">
            <div className="flex flex-col lg:flex-row items-stretch">

              {/* Left Block — colored gradient panel */}
              <div className="lg:w-[45%] bg-gradient-to-br from-blue-600 via-indigo-700 to-blue-800 p-8 sm:p-12 flex flex-col justify-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none" />
                <span className="inline-block px-4 py-1.5 rounded-full bg-white/15 border border-white/20 text-blue-100 text-[10px] font-black uppercase tracking-widest mb-5 w-fit backdrop-blur-sm">
                  Consultation Options
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-4 leading-tight">
                  Book an Appointment
                  <br />
                  <span className="text-blue-200">with E-Lawyers</span>
                </h3>
                <p className="text-blue-100/85 leading-relaxed font-medium text-sm mb-4">
                  Schedule a professional legal or business consultation — online or in-person. Our expert team is ready to assist you.
                </p>
                <p className="text-blue-200/70 text-xs border-l-2 border-white/20 pl-3 italic">
                  পেশাদার আইনি ও ব্যবসায়িক পরামর্শের জন্য অ্যাপয়েন্টমেন্ট বুক করুন।
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {['Free First Consultation', 'Expert Advisors', 'Same-Day Response'].map(feat => (
                    <div key={feat} className="flex items-center gap-1.5 text-[11px] font-bold text-blue-200">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                      {feat}
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Block — options */}
              <div className="lg:w-[55%] p-8 sm:p-12 flex flex-col gap-4 justify-center">
                <p className="text-xs font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-2">Choose how to connect</p>

                {/* Option 1: Calendar */}
                <div 
                  onClick={() => navigate('/contact?tab=consultation')}
                  className="group flex items-center gap-4 p-5 bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 hover:shadow-xl hover:border-blue-300 dark:hover:border-blue-600/50 border-l-4 border-l-blue-500 cursor-pointer hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="p-3 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 rounded-xl shrink-0 group-hover:scale-110 transition-transform">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div className="text-left flex-1">
                    <span className="text-sm font-black text-blue-600 dark:text-blue-400 block">Book an Appointment</span>
                    <span className="text-[11px] text-slate-400 font-medium">Schedule an online or in-person consultation</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
                </div>

                {/* Option 2: Request */}
                <div 
                  onClick={() => navigate('/contact?tab=inquiry')}
                  className="group flex items-center gap-4 p-5 bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 hover:shadow-xl hover:border-orange-300 dark:hover:border-orange-600/50 border-l-4 border-l-orange-500 cursor-pointer hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="p-3 bg-orange-50 dark:bg-orange-950/40 text-orange-500 dark:text-orange-400 rounded-xl shrink-0 group-hover:scale-110 transition-transform">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="text-left flex-1">
                    <span className="text-sm font-black text-orange-500 dark:text-orange-400 block">Request a Service</span>
                    <span className="text-[11px] text-slate-400 font-medium">Submit a detailed inquiry to our expert team</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-300 group-hover:text-orange-500 group-hover:translate-x-1 transition-all" />
                </div>

                {/* Option 3: WhatsApp */}
                <a 
                  href="https://wa.me/8801313583838"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 p-5 bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 hover:shadow-xl hover:border-emerald-300 dark:hover:border-emerald-600/50 border-l-4 border-l-emerald-500 hover:-translate-y-1 transition-all duration-300 no-underline"
                >
                  <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-500 dark:text-emerald-400 rounded-xl shrink-0 group-hover:scale-110 transition-transform">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div className="text-left flex-1">
                    <span className="text-sm font-black text-emerald-600 dark:text-emerald-400 block">Chat on WhatsApp</span>
                    <span className="text-[11px] text-slate-400 font-medium">Get an instant response from our team</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-300 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
                </a>

                {/* Option 4: Phone */}
                <a 
                  href="tel:+8801335230170"
                  className="group flex items-center gap-4 p-5 bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 hover:shadow-xl hover:border-violet-300 dark:hover:border-violet-600/50 border-l-4 border-l-violet-500 hover:-translate-y-1 transition-all duration-300 no-underline"
                >
                  <div className="p-3 bg-violet-50 dark:bg-violet-950/40 text-violet-500 dark:text-violet-400 rounded-xl shrink-0 group-hover:scale-110 transition-transform">
                    <PhoneCall className="h-5 w-5" />
                  </div>
                  <div className="text-left flex-1">
                    <span className="text-sm font-black text-violet-600 dark:text-violet-400 block">Call Us Directly</span>
                    <span className="text-[11px] text-slate-400 font-medium">+88 01335-230170 — Available 24/7</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-300 group-hover:text-violet-500 group-hover:translate-x-1 transition-all" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== BLOG / INSIGHTS ===== */}
      <section className="py-16 sm:py-24 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 mb-3 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/50 text-blue-600 dark:text-blue-400 text-xs font-black tracking-widest uppercase">
                <BookOpen className="h-3.5 w-3.5" />
                Legal Insights
              </div>
              <h2 className="text-3xl sm:text-4xl font-black mb-2 text-slate-900 dark:text-white tracking-tight">Regulatory Updates &amp; Legal Guides</h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Stay ahead with the latest legal and financial developments in Bangladesh.</p>
            </div>
            <button
              onClick={() => window.open(blogUrl, '_blank', 'noopener,noreferrer')}
              className="shrink-0 flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-black rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 text-sm"
            >
              View All Insights <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {recentPosts.map((post, idx) => (
              <motion.div
                key={post.id || idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                whileHover={{ y: -6 }}
                className="group cursor-pointer bg-white dark:bg-slate-950/60 rounded-[2rem] overflow-hidden border border-slate-100 dark:border-slate-800 shadow-lg hover:shadow-2xl transition-all duration-300"
                onClick={() => window.open(`${blogUrl}/post/${encodeURIComponent(post.title)}`, '_blank', 'noopener,noreferrer')}
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={post.images?.[0]}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      if (post.images?.[1] && target.src !== post.images[1]) {
                        target.src = post.images[1];
                      }
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent" />
                  <span className="absolute top-3 left-3 text-[9px] font-black uppercase tracking-widest bg-blue-600 text-white px-2.5 py-1 rounded-full">
                    {post.category}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-tight line-clamp-2 text-slate-900 dark:text-white">{post.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-3">{post.intro}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-400">March 10, 2026</span>
                    <span className="text-[10px] font-black text-blue-600 dark:text-blue-400 flex items-center gap-0.5">
                      Read <ChevronRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="py-12 sm:py-16 md:py-24 bg-white dark:bg-slate-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-blue-600 via-indigo-900 to-slate-950 rounded-[2.5rem] sm:rounded-[4rem] p-8 sm:p-12 md:p-16 text-center text-white relative overflow-hidden shadow-2xl border border-blue-500/20">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none animate-pulse" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDelay: '2s' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/[0.02] rounded-full border border-white/5" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-center lg:text-left relative z-10">
              {/* Left Column: Text & Actions */}
              <div className="lg:col-span-6 flex flex-col items-center lg:items-start">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 mb-6 px-5 py-2 rounded-full bg-white/10 border border-white/20 text-blue-200 text-xs font-black tracking-widest uppercase backdrop-blur-sm w-fit">
                  <Sparkles className="h-4 w-4 text-amber-300" />
                  Start Your Journey Today
                </div>

                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black mb-3 sm:mb-4 tracking-tight leading-tight">
                  Ready to Secure Your <br className="hidden sm:block" />Legal Future?
                </h2>
                <p className="text-xs sm:text-sm text-blue-100/85 mb-5 sm:mb-6 max-w-lg font-medium">
                  Join 500+ businesses that trust E-Lawyers for their legal, tax, and financial security in Bangladesh.
                </p>

                {/* Quick features */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-6">
                  {['Free Consultation', 'Fast Turnaround', 'Guaranteed Compliance', '24/7 Support'].map((feat) => (
                    <div key={feat} className="flex items-center gap-1.5 text-[11px] font-bold text-blue-200">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                      {feat}
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3 w-full">
                  <button
                    onClick={() => navigate('/contact')}
                    className="w-full sm:w-auto px-5 py-3 bg-white text-blue-600 font-black rounded-xl text-xs sm:text-sm shadow-xl hover:shadow-white/10 hover:scale-105 transition-all active:scale-95 hover:-translate-y-0.5 cursor-pointer"
                  >
                    Get a Free Consultation
                  </button>
                  <a
                    href="https://wa.me/8801313583838"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-black rounded-xl text-xs sm:text-sm shadow-xl hover:scale-105 transition-all active:scale-95 flex items-center justify-center gap-2 no-underline"
                  >
                    <MessageCircle className="h-4 w-4" /> WhatsApp Now
                  </a>
                  <button
                    onClick={() => navigate('/services')}
                    className="w-full sm:w-auto px-5 py-3 bg-white/10 border border-white/20 hover:bg-white/15 text-white font-black rounded-xl text-xs sm:text-sm transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" /> View Services
                  </button>
                </div>
              </div>

              {/* Right Column: Album Stack */}
              <div className="lg:col-span-6 flex flex-col items-center select-none">
                <div 
                  onClick={() => setModalImage(satisfactionImages[activeAlbumIdx])}
                  className="relative w-full max-w-[340px] sm:max-w-[420px] lg:max-w-[480px] aspect-video group cursor-zoom-in mb-6"
                >
                  {/* Background Stack Cards */}
                  <div className="absolute inset-0 bg-slate-200/10 border-2 border-white/20 rounded-2xl shadow-md rotate-6 translate-x-2 translate-y-3 pointer-events-none transition-transform duration-300 group-hover:rotate-12" />
                  <div className="absolute inset-0 bg-slate-100/10 border-2 border-white/30 rounded-2xl shadow-lg -rotate-3 -translate-x-1 translate-y-2 pointer-events-none transition-transform duration-300 group-hover:-rotate-6" />
                  
                  {/* Top Active Card */}
                  <div className="relative w-full h-full bg-slate-900 border-4 border-white rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 group-hover:scale-[1.02] flex items-center justify-center">
                    <img 
                      src={satisfactionImages[activeAlbumIdx]} 
                      className="w-full h-full object-contain pointer-events-none select-none" 
                      alt="Stories of Satisfaction" 
                    />
                  </div>
                </div>

                {/* Album stack Controls */}
                <div className="flex items-center gap-4">
                  <button 
                    onClick={prevAlbumImage}
                    className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-all cursor-pointer active:scale-95"
                    title="Previous Image"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <span className="text-xs font-black tracking-widest text-blue-200 uppercase">
                    Satisfied Clients ({activeAlbumIdx + 1}/{satisfactionImages.length})
                  </span>
                  <button 
                    onClick={nextAlbumImage}
                    className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-all cursor-pointer active:scale-95"
                    title="Next Image"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Album Zoom Modal */}
      <AnimatePresence>
        {modalImage && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalImage(null)}
              className="fixed inset-0 bg-slate-950/90 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-slate-900 w-full max-w-4xl max-h-[85vh] rounded-3xl overflow-hidden border border-slate-800 shadow-2xl flex flex-col z-10"
            >
              {/* Header */}
              <div className="p-4 border-b border-slate-800 flex justify-between items-center text-white bg-slate-950/60 select-none">
                <span className="text-xs font-black tracking-wider uppercase">Stories of Satisfaction ({activeAlbumIdx + 1}/{satisfactionImages.length})</span>
                <button
                  onClick={() => setModalImage(null)}
                  className="p-2 hover:bg-slate-800 rounded-full transition-colors cursor-pointer text-slate-400 hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Image Area */}
              <div className="flex-1 overflow-auto p-4 flex items-center justify-center bg-slate-950">
                <img
                  src={modalImage}
                  alt="Client Review Fullscreen"
                  className="max-w-full max-h-[60vh] object-contain rounded-lg shadow-inner"
                />
              </div>

              {/* Footer / Navigation */}
              <div className="p-4 border-t border-slate-800 bg-slate-950/60 flex justify-between items-center select-none">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    const prevIdx = (activeAlbumIdx - 1 + satisfactionImages.length) % satisfactionImages.length;
                    setActiveAlbumIdx(prevIdx);
                    setModalImage(satisfactionImages[prevIdx]);
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-850 hover:bg-slate-800 text-white border border-slate-800 font-bold text-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <ChevronLeft size={16} /> Previous
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    const nextIdx = (activeAlbumIdx + 1) % satisfactionImages.length;
                    setActiveAlbumIdx(nextIdx);
                    setModalImage(satisfactionImages[nextIdx]);
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-850 hover:bg-slate-800 text-white border border-slate-800 font-bold text-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  Next <ChevronRight size={16} />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Home;
