import React, { useState, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { 
  Play, 
  Star,
  CheckCircle2, 
  BookOpen, 
  Clock, 
  Award,
  Video,
  Users,
  Receipt,
  Wallet,
  Building2,
  ShieldCheck,
  Calculator,
  ClipboardList,
  X,
  Globe2,
  ArrowRight,
  GraduationCap,
  Sparkles,
  ExternalLink,
  Zap,
  TrendingUp,
  Target,
  BadgeCheck
} from 'lucide-react';

type Language = 'en' | 'bn';

// Animated stat counter
const AnimatedStat: React.FC<{ value: string; label: string }> = ({ value, label }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  return (
    <div ref={ref} className="text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ type: 'spring', stiffness: 200, damping: 14 }}
        className="text-4xl md:text-5xl font-black text-white mb-1"
      >{value}</motion.div>
      <div className="text-xs font-black uppercase tracking-[0.18em] text-blue-200/70">{label}</div>
    </div>
  );
};

const AcademyPage: React.FC = () => {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [lang, setLang] = useState<Language>('en');
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const navigate = useNavigate();
  const lmsUrl = import.meta.env.VITE_LMS_URL || 'http://localhost:3003';

  const t = {
    title: { en: 'E-Lawyers Academy', bn: 'ই-লয়ার্স একাডেমি' },
    subtitle: { en: 'Academy', bn: 'একাডেমি' },
    tagline: { 
      en: "Take the first step toward legal awareness with E-Lawyers' trusted tutors, both online and offline.",
      bn: 'ই-লয়ার্সের বিশ্বস্ত টিউটরদের সাথে অনলাইন এবং অফলাইনে আইনি সচেতনতার দিকে প্রথম পদক্ষেপ নিন।'
    },
    description: { 
      en: "Our training programs are thoughtfully designed to deliver in-depth theoretical knowledge along with hands-on practical skills across diverse areas of law and taxation. Whether you are an aspiring lawyer, entrepreneur, finance professional, or accounting practitioner, our specialized courses are tailored to strengthen your expertise.",
      bn: "আমাদের প্রশিক্ষণ প্রোগ্রামগুলো আইন এবং ট্যাক্সেশনের বিভিন্ন ক্ষেত্রে গভীর তাত্ত্বিক জ্ঞান এবং ব্যবহারিক দক্ষতা প্রদানের জন্য ডিজাইন করা হয়েছে।"
    },
    featuredTitle: { en: 'Professional Academic Courses', bn: 'পেশাদার একাডেমিক কোর্সসমূহ' },
    featuredSubtitle: { en: 'Practical Legal, Tax & Accounting Training Programs', bn: 'ব্যবহারিক আইনি, ট্যাক্স এবং অ্যাকাউন্টিং প্রশিক্ষণ প্রোগ্রাম' }
  };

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
      Icon: Building2,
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
    },
    {
      slug: 'tax-course',
      title: { en: 'Personal Income Tax (Recorded)', bn: 'ব্যক্তিগত আয়কর (রেকর্ডেড)' },
      subtitle: { en: 'Self-Paced Learning', bn: 'নিজের গতিতে শেখা' },
      image: "https://images.unsplash.com/photo-1434626881859-194d67b2b86f?q=80&w=800&auto=format&fit=crop",
      Icon: BookOpen,
      category: 'online',
      gradient: 'from-fuchsia-600 to-purple-700',
      accent: 'fuchsia',
      accentLight: 'bg-fuchsia-50 dark:bg-fuchsia-900/30',
      accentText: 'text-fuchsia-600 dark:text-fuchsia-400',
      accentBorder: 'border-fuchsia-200 dark:border-fuchsia-800',
      price: { en: '৳1,000', bn: '৳১,০০০' },
      originalPrice: { en: '৳3,000', bn: '৳৩,০০০' },
      badge: { en: '🔥 Best Value', bn: '🔥 সেরা মূল্য' },
      features: [
        { en: 'Tax Basics', bn: 'ট্যাক্স বেসিক' },
        { en: 'Income Sources', bn: 'আয়ের উৎসসমূহ' },
        { en: 'Exemptions', bn: 'অব্যাহতিসমূহ' },
        { en: 'Return Completion', bn: 'রিটার্ন পূরণ' },
        { en: 'Mistake Avoidance', bn: 'ভুল এড়ানো' }
      ]
    }
  ];

  const filteredCourses = activeFilter === 'all' 
    ? academicCourses 
    : academicCourses.filter(c => c.category === activeFilter);

  const benefits = [
    { icon: Video, title: { en: 'Expert-led Video', bn: 'বিশেষজ্ঞের ভিডিও' }, color: 'text-blue-400' },
    { icon: Award, title: { en: 'Certificates', bn: 'সার্টিফিকেট' }, color: 'text-amber-400' },
    { icon: Clock, title: { en: 'Lifetime Access', bn: 'আজীবন অ্যাক্সেস' }, color: 'text-emerald-400' },
    { icon: BookOpen, title: { en: 'Resources', bn: 'রিসোর্স' }, color: 'text-purple-400' }
  ];

  const testimonialVideos = [
    "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1289755342457988%2F&show_text=false&width=269&t=0",
    "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F2498574307182468%2F&show_text=false&width=269&t=0"
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 transition-colors duration-300">
      <Helmet>
        <title>E-Lawyers Academy | Legal, Tax & VAT Training Courses in Bangladesh</title>
        <meta name="description" content="Join E-Lawyers Academy for professional training in Income Tax, VAT, RJSC, Bar Council Exam, Accounting, and MS Office. Expert-led courses in Dhaka, Bangladesh — online and offline." />
        <meta name="keywords" content="legal training Bangladesh, income tax course Dhaka, VAT training Bangladesh, RJSC training, bar council exam preparation, accounting course Bangladesh, E-Lawyers Academy" />
        <link rel="canonical" href="https://elawyersbd.com/academy" />
        <meta property="og:title" content="E-Lawyers Academy | Legal, Tax & VAT Training in Bangladesh" />
        <meta property="og:description" content="Professional legal, tax, VAT, and accounting courses in Bangladesh. Learn from experienced practitioners at E-Lawyers Academy." />
        <meta property="og:url" content="https://elawyersbd.com/academy" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://elawyersbd.com/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="E-Lawyers Academy | Legal & Tax Courses Bangladesh" />
        <meta name="twitter:description" content="Boost your career with E-Lawyers Academy's professional training in tax, VAT, RJSC, and legal practice in Bangladesh." />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          "name": "E-Lawyers Academy",
          "description": "Professional training programs in legal, tax, VAT, RJSC, and accounting for individuals and businesses in Bangladesh.",
          "url": "https://elawyersbd.com/academy",
          "parentOrganization": { "@type": "LegalService", "name": "E-Lawyers", "url": "https://elawyersbd.com" },
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "G-5, BTI Centara Grand, 144-144/1 Green Road, Panthapath",
            "addressLocality": "Dhaka",
            "postalCode": "1205",
            "addressCountry": "BD"
          },
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Legal & Tax Training Courses",
            "itemListElement": [
              { "@type": "Course", "name": "Professional VAT Training", "description": "Learn VAT law, BIN registration, Mushak forms, and monthly return filing.", "provider": { "@type": "Organization", "name": "E-Lawyers Academy" } },
              { "@type": "Course", "name": "Income Tax Course", "description": "Complete income tax training covering tax law basics, return preparation, and e-return filing.", "provider": { "@type": "Organization", "name": "E-Lawyers Academy" } },
              { "@type": "Course", "name": "RJSC Training Program", "description": "Company registration, annual returns, and RJSC compliance training.", "provider": { "@type": "Organization", "name": "E-Lawyers Academy" } },
              { "@type": "Course", "name": "Bar Council Preparation", "description": "Bar council exam preparation covering syllabus, MCQ practice, and exam strategy.", "provider": { "@type": "Organization", "name": "E-Lawyers Academy" } }
            ]
          }
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://elawyersbd.com/" },
            { "@type": "ListItem", "position": 2, "name": "Academy", "item": "https://elawyersbd.com/academy" }
          ]
        })}</script>
      </Helmet>
      
      {/* ============ HERO ============ */}
      <section className="relative py-24 md:py-36 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1.05 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=2000" 
            alt="Academy Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/97 via-blue-950/85 to-indigo-950/90" />
          {/* Animated orbs */}
          <div className="absolute top-1/4 left-[10%] w-[32rem] h-[32rem] bg-blue-600/15 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-1/4 right-[10%] w-72 h-72 bg-indigo-500/20 rounded-full blur-[80px] animate-pulse" style={{animationDelay:'1.5s'}} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[20rem] bg-blue-900/20 rounded-full blur-[100px]" />
        </div>
        
        {/* Language Toggle */}
        <div className="absolute top-28 right-4 sm:right-8 z-20">
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md p-1.5 rounded-full border border-white/20">
            <Globe2 className="h-4 w-4 text-white/70 ml-2" />
            <button 
              onClick={() => setLang('en')}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${lang === 'en' ? 'bg-blue-600 text-white shadow-md' : 'text-white/70 hover:text-white hover:bg-white/10'}`}
            >EN</button>
            <button 
              onClick={() => setLang('bn')}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${lang === 'bn' ? 'bg-blue-600 text-white shadow-md' : 'text-white/70 hover:text-white hover:bg-white/10'}`}
            >BN</button>
          </div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 mb-6 px-5 py-2 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-black tracking-[0.2em] uppercase"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {t.subtitle[lang]}
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter leading-[1.05] drop-shadow-lg"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-indigo-200 to-purple-300">
                {t.title[lang]}
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="italic text-blue-200/90 mb-5 max-w-2xl mx-auto text-lg font-medium"
            >{t.tagline[lang]}</motion.p>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="text-base text-slate-300 font-light leading-relaxed mb-12 opacity-90 max-w-3xl mx-auto"
            >
              {t.description[lang]}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-14"
            >
              <button
                onClick={() => { const el = document.getElementById('courses-section'); el?.scrollIntoView({ behavior: 'smooth' }); }}
                className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-blue-600/40 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <GraduationCap className="w-5 h-5" /> {lang === 'en' ? 'Browse Courses' : 'কোর্স দেখুন'}
              </button>
              <button
                onClick={() => navigate('/resources')}
                className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-2xl font-black text-sm uppercase tracking-widest backdrop-blur-md hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <Zap className="w-5 h-5" /> {lang === 'en' ? 'Smart Tools' : 'স্মার্ট টুলস'}
              </button>
            </motion.div>

            {/* Benefits row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 border-t border-white/10"
            >
              {benefits.map((b, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.08 }}
                  className="flex flex-col items-center gap-3 group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center group-hover:bg-white/20 group-hover:border-white/25 transition-all duration-300">
                    <b.icon className={`w-6 h-6 ${b.color}`} />
                  </div>
                  <span className="text-xs font-black uppercase tracking-widest text-slate-300">{b.title[lang]}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ============ STATS BANNER ============ */}
      <section className="py-16 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full" style={{backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px'}} />
        </div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16">
            <AnimatedStat value="1200+" label={lang === 'en' ? 'Students Trained' : 'প্রশিক্ষিত শিক্ষার্থী'} />
            <AnimatedStat value="9+" label={lang === 'en' ? 'Courses Offered' : 'কোর্সসমূহ'} />
            <AnimatedStat value="98%" label={lang === 'en' ? 'Satisfaction Rate' : 'সন্তুষ্টির হার'} />
            <AnimatedStat value="5★" label={lang === 'en' ? 'Average Rating' : 'গড় রেটিং'} />
          </div>
        </div>
      </section>

      {/* ============ BEST SELLER FEATURED ============ */}
      <section className="py-24 bg-slate-100 dark:bg-slate-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-slate-900 rounded-[3rem] overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row items-stretch"
          >
            <div className="lg:w-1/2 p-10 md:p-16 flex flex-col justify-center">
              <div className="inline-block bg-gradient-to-r from-orange-500 to-rose-500 text-white text-[10px] font-black px-5 py-2 rounded-xl mb-8 uppercase tracking-widest w-fit shadow-lg shadow-orange-500/30">
                🔥 Best Seller
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white mb-6 leading-tight tracking-tighter">
                {lang === 'en' ? "Personal Income Tax e-Return Course (Recorded)" : "ব্যক্তিগত আয়কর e-Return কোর্স (Recorded)"}
              </h2>
              <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                {lang === 'en' 
                  ? "Learn step-by-step how to prepare and submit Income Tax Returns in Bangladesh with real-life examples — according to the Income Tax Act 2023."
                  : "এখন নিজেই শিখুন কিভাবে বাংলাদেশে Income Tax Return প্রস্তুত ও জমা দিতে হয়। বাস্তব উদাহরণসহ ধাপে ধাপে সম্পূর্ণ প্র্যাকটিক্যাল ট্রেনিং — আয়কর আইন ২০২৩ অনুযায়ী।"}
              </p>
              
              <div className="grid grid-cols-3 gap-4 mb-8 p-5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-700">
                {[
                  { icon: Users, label: 'Students', val: '1200+', color: 'text-blue-600 dark:text-blue-400' },
                  { icon: Clock, label: 'Duration', val: '3+ hrs', color: 'text-indigo-600 dark:text-indigo-400' },
                  { icon: BookOpen, label: 'Lessons', val: '25', color: 'text-purple-600 dark:text-purple-400' }
                ].map((s, i) => (
                  <div key={i} className="text-center">
                    <s.icon className={`w-5 h-5 inline mb-1.5 ${s.color}`} />
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{s.label}</div>
                    <div className="text-lg font-black text-slate-900 dark:text-white">{s.val}</div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-5 mb-8">
                <div className="flex flex-col">
                  <span className="text-slate-400 line-through font-bold text-lg">৳3,000</span>
                  <span className="text-5xl font-black text-red-500 leading-none">৳1,000</span>
                </div>
                <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 px-4 py-2 rounded-xl text-xs font-black border border-red-200 dark:border-red-800 uppercase tracking-widest">
                  67% Off
                </div>
              </div>

              <div className="flex items-center gap-1 mb-8">
                {[1,2,3,4,5].map(i => <Star key={i} className="h-5 w-5 text-amber-400 fill-amber-400" />)}
                <span className="text-sm text-slate-400 font-semibold ml-2">(1,200+ students)</span>
              </div>

              <a 
                href={`${lmsUrl}/courses/income-tax-personal/`} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 px-8 rounded-2xl font-black hover:from-blue-500 hover:to-indigo-500 transition-all text-center uppercase tracking-widest shadow-xl shadow-blue-600/30 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
              >
                Enroll Now <ArrowRight className="w-5 h-5" />
              </a>
            </div>
            <div className="lg:w-1/2 min-h-[400px] bg-slate-200 dark:bg-slate-800 relative">
              <iframe 
                title="Income Tax Course Video" 
                src="https://www.youtube.com/embed/M9_c-aMeVkc" 
                className="absolute inset-0 w-full h-full"
                allowFullScreen
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============ PROFESSIONAL COURSES GRID ============ */}
      <section id="courses-section" className="py-24 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-12">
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
              className="text-3xl md:text-6xl font-black text-slate-900 dark:text-white mb-4 tracking-tighter"
            >{t.featuredTitle[lang]}</motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-slate-500 dark:text-slate-400 font-medium max-w-2xl mx-auto mb-6"
            >{t.featuredSubtitle[lang]}</motion.p>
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
              {filteredCourses.map((course, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.06 }}
                  className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col group h-full cursor-pointer"
                  onClick={() => navigate(`/academy/${course.slug}`)}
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
                      <course.Icon className="w-5 h-5 text-white" />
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
                    <h3 className={`text-base font-black text-slate-900 dark:text-white mb-3 group-hover:${course.accentText.split(' ')[0].replace('text-', 'text-')} transition-colors leading-snug`}>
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
                        onClick={(e) => { e.stopPropagation(); navigate(`/academy/${course.slug}`); }}
                        className={`py-3 rounded-xl text-[10px] font-black uppercase tracking-widest text-white bg-gradient-to-r ${course.gradient} hover:opacity-90 active:scale-95 transition-all shadow-md flex items-center justify-center gap-1.5`}
                      >
                        <ArrowRight className="w-3 h-3" /> {lang === 'en' ? 'Details' : 'বিস্তারিত'}
                      </button>
                      <button 
                        onClick={(e) => { e.stopPropagation(); window.location.href = lmsUrl; }}
                        className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-200 dark:hover:bg-slate-700 active:scale-95 transition-all"
                      >
                        {lang === 'en' ? 'Enroll' : 'ভর্তি'}
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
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
                ? 'Looking for legal calculators, VAT finders & tax tools?' 
                : 'ভ্যাট, ট্যাক্স ও আইনি ক্যালকুলেটর খুঁজছেন?'}
            </p>
            <button
              onClick={() => navigate('/resources')}
              className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-black uppercase tracking-widest text-sm hover:from-indigo-500 hover:to-blue-500 hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-indigo-600/30"
            >
              <Target className="w-5 h-5" />
              {lang === 'en' ? 'Explore Smart Legal Tools' : 'স্মার্ট লিগ্যাল টুলস দেখুন'}
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* ============ VIDEO MODAL ============ */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md"
            onClick={() => setActiveVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-slate-900 rounded-[2rem] overflow-hidden w-full max-w-4xl aspect-video shadow-2xl relative border border-slate-700/50"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-4 right-4 z-10 p-2 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white/20 transition"
                onClick={() => setActiveVideo(null)}
              >
                <X className="w-6 h-6" />
              </button>
              <iframe
                src={activeVideo}
                className="w-full h-full"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ============ SUCCESS STORIES ============ */}
      <section className="py-24 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 mb-4 px-5 py-2 rounded-full bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-800/50 text-amber-600 dark:text-amber-400 text-xs font-black tracking-[0.2em] uppercase"
            >
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              Testimonials
            </motion.div>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-4 tracking-tighter">Success Stories</h2>
            <p className="text-lg text-slate-500 dark:text-slate-400 font-medium max-w-xl mx-auto">Hear from our students and professionals who achieved mastery with E-Lawyers.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Testimonial Videos */}
            <div>
              <div className="bg-slate-50 dark:bg-slate-800 p-8 rounded-[2.5rem] border border-slate-200 dark:border-slate-700 h-full">
                <h3 className="text-slate-900 dark:text-white font-black text-xl mb-6 text-center">Video Testimonials</h3>
                <div className="flex flex-col md:flex-row gap-6">
                  {testimonialVideos.map((videoSrc, i) => (
                    <div 
                      key={i} 
                      className="flex-1 aspect-[9/16] bg-slate-200 dark:bg-slate-700 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-600 shadow-xl relative cursor-pointer group"
                      onClick={() => setActiveVideo(videoSrc)}
                    >
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 bg-white/95 dark:bg-slate-900/95 rounded-full flex items-center justify-center text-blue-600 shadow-lg group-hover:scale-110 transition-transform border border-white/20">
                          <Play className="w-8 h-8 fill-blue-600" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Facebook Posts */}
            <div>
              <div className="bg-slate-50 dark:bg-slate-800 p-8 rounded-[2.5rem] border border-slate-200 dark:border-slate-700 h-full">
                <h3 className="text-slate-900 dark:text-white font-black text-xl mb-6 text-center">Regulatory Updates & Feed</h3>
                <div className="space-y-6 overflow-y-auto max-h-[600px] pr-2">
                  <div className="bg-white dark:bg-slate-700 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-600 shadow-sm">
                    <iframe 
                      src="https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Felawyerssbd%2Fposts%2Fpfbid0Qf5VzJ5fhUqbFEwt9KUeYmd8xSzbo8eQwUUv53wnarJmnnjBB42NX262nDZCN476l&show_text=true&width=500" 
                      title="Facebook post 1"
                      className="w-full min-h-[300px]"
                      allowFullScreen
                    />
                  </div>
                  <div className="bg-white dark:bg-slate-700 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-600 shadow-sm">
                    <iframe 
                      src="https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fekrram%2Fposts%2Fpfbid0mjuMpLD4p6qbVygk8tnEu42VuyjmWZj4jUAV7eG6n62imYoet76kimGVCYthhJ7Ul&show_text=true&width=500"
                      title="Facebook post 2"
                      className="w-full min-h-[300px]"
                      allowFullScreen
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ WHY CHOOSE US ============ */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tighter mb-3">Why E-Lawyers Academy?</h2>
            <p className="text-slate-500 dark:text-slate-400 font-medium max-w-xl mx-auto">We combine professional expertise with practical training to deliver real-world results.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: BadgeCheck, title: { en: 'Certified Trainers', bn: 'সার্টিফাইড প্রশিক্ষক' }, desc: { en: 'Learn from practicing lawyers, CA professionals & tax experts.', bn: 'অভিজ্ঞ আইনজীবী, সিএ ও ট্যাক্স বিশেষজ্ঞদের কাছে শিখুন।' }, gradient: 'from-blue-600 to-indigo-600' },
              { icon: TrendingUp, title: { en: 'Career Impact', bn: 'ক্যারিয়ার প্রভাব' }, desc: { en: '95% of our graduates report career advancement within 6 months.', bn: '৯৫% গ্র্যাজুয়েট ৬ মাসের মধ্যে ক্যারিয়ারে উন্নতি করেছেন।' }, gradient: 'from-emerald-600 to-teal-600' },
              { icon: Zap, title: { en: 'Practical Focus', bn: 'ব্যবহারিক ফোকাস' }, desc: { en: 'Hands-on exercises, real filings, and live Q&A in every course.', bn: 'প্রতিটি কোর্সে হাতে-কলমে অনুশীলন ও লাইভ প্রশ্নোত্তর।' }, gradient: 'from-amber-500 to-orange-600' },
              { icon: Award, title: { en: 'Certificate Issued', bn: 'সার্টিফিকেট প্রদান' }, desc: { en: 'Industry-recognized certificates upon successful course completion.', bn: 'কোর্স সম্পন্নের পর শিল্প-স্বীকৃত সার্টিফিকেট প্রদান।' }, gradient: 'from-purple-600 to-violet-700' }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-500 group"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-white mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon className="w-7 h-7" />
                </div>
                <h3 className="text-base font-black text-slate-900 dark:text-white mb-3">{item.title[lang]}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">{item.desc[lang]}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CORPORATE TRAINING CTA ============ */}
      <section className="py-24 bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -top-40 -right-40 w-[30rem] h-[30rem] bg-blue-500 rounded-full blur-[120px]" />
          <div className="absolute -bottom-40 -left-40 w-[30rem] h-[30rem] bg-indigo-600 rounded-full blur-[120px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-white/5 backdrop-blur-2xl p-12 lg:p-20 rounded-[3rem] border border-white/10 shadow-2xl text-center">
            <div className="w-20 h-20 bg-blue-600/20 border border-blue-500/30 rounded-3xl flex items-center justify-center mx-auto mb-8">
              <Award className="h-10 w-10 text-blue-400" />
            </div>
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-black tracking-[0.2em] uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              Enterprise Training
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tighter">Need Corporate Training?</h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-12">
              We provide customized training solutions for law firms, accounting practices, and corporate houses across Bangladesh. Flexible schedules, expert trainers, and tailored curricula.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => navigate('/contact')}
                className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-blue-600/30 inline-flex items-center gap-3 text-sm"
              >
                Request a Proposal <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => navigate('/resources')}
                className="bg-white/10 border border-white/20 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-white/20 hover:scale-105 active:scale-95 transition-all inline-flex items-center gap-3 text-sm backdrop-blur-md"
              >
                <Zap className="w-5 h-5" /> {lang === 'en' ? 'Try Our Tools' : 'টুলস ব্যবহার করুন'}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AcademyPage;
