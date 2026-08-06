import React, { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { 
  Calculator, 
  ShieldCheck, 
  Zap, 
  ArrowRight,
  Building2,
  Percent,
  Receipt,
  Wallet,
  Calendar,
  ClipboardList,
  UserCheck,
  Globe2,
  Search,
  X,
  Star,
  TrendingUp,
  Users,
  CheckCircle2,
  Sparkles,
  Filter
} from 'lucide-react';

type Language = 'en' | 'bn';
type Category = 'all' | 'tax' | 'vat' | 'corporate' | 'payroll';

const ResourcesPage: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTool, setSelectedTool] = useState<string | null>(null);
  const navigate = useNavigate();

  const stats = [
    { value: '8+', label: { en: 'Smart Tools', bn: 'স্মার্ট টুলস' }, icon: Zap },
    { value: '1200+', label: { en: 'Users Monthly', bn: 'মাসিক ব্যবহারকারী' }, icon: Users },
    { value: '99%', label: { en: 'Accuracy Rate', bn: 'নির্ভুলতার হার' }, icon: Star },
    { value: '24/7', label: { en: 'Available', bn: 'উপলব্ধ' }, icon: TrendingUp },
  ];

  const categories = [
    { id: 'all' as Category, label: { en: 'All Tools', bn: 'সব টুলস' }, color: 'blue' },
    { id: 'tax' as Category, label: { en: 'Tax', bn: 'আয়কর' }, color: 'emerald' },
    { id: 'vat' as Category, label: { en: 'VAT', bn: 'ভ্যাট' }, color: 'purple' },
    { id: 'corporate' as Category, label: { en: 'Corporate', bn: 'কর্পোরেট' }, color: 'indigo' },
    { id: 'payroll' as Category, label: { en: 'Payroll', bn: 'পেরোল' }, color: 'rose' },
  ];

  const resources = [
    {
      id: 'setup-finder',
      category: 'corporate' as Category,
      icon: Building2,
      color: 'indigo',
      badge: { en: 'Popular', bn: 'জনপ্রিয়' },
      image: "https://images.unsplash.com/photo-1556761175-5973dc0f32d7?q=80&w=800&auto=format&fit=crop",
      title: { en: 'Business Setup Finder', bn: 'ব্যবসা স্থাপন ফাইন্ডার' },
      description: { en: 'Identify the right legal structure for your business in Bangladesh — sole proprietorship, partnership, limited company and more.', bn: 'বাংলাদেশে আপনার ব্যবসার জন্য সঠিক আইনি কাঠামো নির্ধারণ করুন।' },
      features: [
        { en: 'Compare business types', bn: 'ব্যবসার ধরন তুলনা করুন' },
        { en: 'Check eligibility instantly', bn: 'যোগ্যতা যাচাই করুন' },
        { en: 'Legal compliance ready', bn: 'আইনগত প্রস্তুতি' }
      ],
      users: '340+'
    },
    {
      id: 'tax-rate',
      category: 'tax' as Category,
      icon: Percent,
      color: 'emerald',
      badge: { en: 'Updated 2024', bn: '২০২৪ আপডেট' },
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=800&auto=format&fit=crop",
      title: { en: 'Tax Rate Finder', bn: 'ট্যাক্স রেট ফাইন্ডার' },
      description: { en: 'Check applicable income tax rates instantly with accurate, up-to-date slabs per the Income Tax Act 2023.', bn: 'সর্বশেষ আইন অনুযায়ী প্রযোজ্য আয়কর হার দ্রুত যাচাই করুন।' },
      features: [
        { en: 'Individual & corporate rates', bn: 'ব্যক্তি ও কোম্পানি হার' },
        { en: 'Updated 2023 tax slabs', bn: 'আপডেটেড স্ল্যাব' },
        { en: 'Instant results', bn: 'তাৎক্ষণিক ফলাফল' }
      ],
      users: '520+'
    },
    {
      id: 'vat-rate',
      category: 'vat' as Category,
      icon: Receipt,
      color: 'purple',
      badge: { en: 'NBR Compliant', bn: 'এনবিআর সম্মত' },
      image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=800&auto=format&fit=crop",
      title: { en: 'VAT Rate Finder', bn: 'ভ্যাট রেট ফাইন্ডার' },
      description: { en: 'Determine the correct VAT rate for your product or service per NBR rules and avoid costly penalties.', bn: 'এনবিআর নিয়ম অনুযায়ী পণ্য বা সেবার সঠিক ভ্যাট হার নির্ধারণ করুন।' },
      features: [
        { en: 'Standard & reduced rates', bn: 'স্ট্যান্ডার্ড ও রিডিউসড হার' },
        { en: 'Sector-wise classification', bn: 'সেক্টর ভিত্তিক' },
        { en: 'Avoid penalties', bn: 'জরিমানা এড়ান' }
      ],
      users: '280+'
    },
    {
      id: 'tax-rebate',
      category: 'tax' as Category,
      icon: Wallet,
      color: 'amber',
      badge: { en: 'Save More', bn: 'বেশি সাশ্রয়' },
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop",
      title: { en: 'Tax Rebate Calculator', bn: 'ট্যাক্স রিবেট ক্যালকুলেটর' },
      description: { en: 'Estimate your eligible tax rebate based on investment limits under the Income Tax Act 2023.', bn: 'বিনিয়োগ ও আইনগত সীমার ভিত্তিতে আপনার প্রাপ্য রিবেট হিসাব করুন।' },
      features: [
        { en: 'Investment limits check', bn: 'বিনিয়োগ সীমা যাচাই' },
        { en: 'Auto calculation', bn: 'স্বয়ংক্রিয় হিসাব' },
        { en: 'Tax saving insights', bn: 'ট্যাক্স সেভিং টিপস' }
      ],
      users: '190+'
    },
    {
      id: 'tds-calc',
      category: 'tax' as Category,
      icon: Calculator,
      color: 'blue',
      badge: { en: 'Contractor Ready', bn: 'কন্ট্রাক্টর রেডি' },
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop",
      title: { en: 'TDS Calculator', bn: 'টিডিএস ক্যালকুলেটর' },
      description: { en: 'Calculate Tax Deducted at Source as per applicable rules for contractors, rent, and other payments.', bn: 'প্রযোজ্য নিয়ম অনুযায়ী উৎসে কর কর্তন (TDS) হিসাব করুন।' },
      features: [
        { en: 'Contractor TDS', bn: 'কন্ট্রাক্টর টিডিএস' },
        { en: 'Rent deduction', bn: 'ভাড়া কর্তন' },
        { en: 'Monthly compliance ready', bn: 'মাসিক কমপ্লায়েন্স' }
      ],
      users: '210+'
    },
    {
      id: 'payroll-calc',
      category: 'payroll' as Category,
      icon: ClipboardList,
      color: 'rose',
      badge: { en: 'HR Essential', bn: 'এইচআর এসেনশিয়াল' },
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop",
      title: { en: 'Payroll Calculator', bn: 'পেরোল ক্যালকুলেটর' },
      description: { en: 'Automate salary and deduction calculations for employees including PF, insurance, and tax adjustments.', bn: 'কর্মীদের বেতন ও কর্তন স্বয়ংক্রিয়ভাবে হিসাব করুন।' },
      features: [
        { en: 'Gross to net salary', bn: 'গ্রস থেকে নেট' },
        { en: 'Tax adjustment', bn: 'ট্যাক্স সমন্বয়' },
        { en: 'PF & Insurance deduction', bn: 'PF ও বীমা কর্তন' }
      ],
      users: '160+'
    },
    {
      id: 'rjsc-deadline',
      category: 'corporate' as Category,
      icon: Calendar,
      color: 'cyan',
      badge: { en: 'Compliance Alert', bn: 'কমপ্লায়েন্স এলার্ট' },
      image: "https://images.unsplash.com/photo-1506784365847-bbad939e9335?q=80&w=800&auto=format&fit=crop",
      title: { en: 'RJSC Deadline Finder', bn: 'আরজেএসসি ডেডলাইন ফাইন্ডার' },
      description: { en: 'Track company return filing deadlines and stay ahead of RJSC compliance obligations.', bn: 'কমপ্লায়েন্স বজায় রাখতে কোম্পানি রিটার্ন ফাইলিং ডেডলাইন ট্র্যাক করুন।' },
      features: [
        { en: 'Annual return tracking', bn: 'বার্ষিক রিটার্ন ট্র্যাকিং' },
        { en: 'Compliance alerts', bn: 'কমপ্লায়েন্স সতর্কতা' },
        { en: 'Deadline reminders', bn: 'ডেডলাইন রিমাইন্ডার' }
      ],
      users: '145+'
    },
    {
      id: 'tin-reg',
      category: 'tax' as Category,
      icon: UserCheck,
      color: 'teal',
      badge: { en: 'Quick Process', bn: 'দ্রুত প্রক্রিয়া' },
      image: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?q=80&w=800&auto=format&fit=crop",
      title: { en: 'TIN Registration Form', bn: 'টিআইএন রেজিস্ট্রেশন ফর্ম' },
      description: { en: 'Obtain your e-TIN with an accurate, NBR-compliant application process — fast and error-free.', bn: 'এনবিআর সম্মতভাবে ই-টিআইএন আবেদন করুন।' },
      features: [
        { en: 'Online submission support', bn: 'অনলাইন সাবমিশন সহায়তা' },
        { en: 'Error-free process', bn: 'ত্রুটিমুক্ত প্রক্রিয়া' },
        { en: 'Quick approval path', bn: 'দ্রুত অনুমোদন' }
      ],
      users: '390+'
    }
  ];

  const colorMap: Record<string, { bg: string; text: string; border: string; badge: string }> = {
    blue:   { bg: 'bg-blue-50 dark:bg-blue-900/30',   text: 'text-blue-600 dark:text-blue-400',   border: 'border-blue-200 dark:border-blue-700',   badge: 'bg-blue-600' },
    emerald:{ bg: 'bg-emerald-50 dark:bg-emerald-900/30', text: 'text-emerald-600 dark:text-emerald-400', border: 'border-emerald-200 dark:border-emerald-700', badge: 'bg-emerald-600' },
    purple: { bg: 'bg-purple-50 dark:bg-purple-900/30', text: 'text-purple-600 dark:text-purple-400', border: 'border-purple-200 dark:border-purple-700', badge: 'bg-purple-600' },
    indigo: { bg: 'bg-indigo-50 dark:bg-indigo-900/30', text: 'text-indigo-600 dark:text-indigo-400', border: 'border-indigo-200 dark:border-indigo-700', badge: 'bg-indigo-600' },
    amber:  { bg: 'bg-amber-50 dark:bg-amber-900/30',  text: 'text-amber-600 dark:text-amber-400',  border: 'border-amber-200 dark:border-amber-700',  badge: 'bg-amber-500' },
    rose:   { bg: 'bg-rose-50 dark:bg-rose-900/30',    text: 'text-rose-600 dark:text-rose-400',    border: 'border-rose-200 dark:border-rose-700',    badge: 'bg-rose-600' },
    cyan:   { bg: 'bg-cyan-50 dark:bg-cyan-900/30',    text: 'text-cyan-600 dark:text-cyan-400',    border: 'border-cyan-200 dark:border-cyan-700',    badge: 'bg-cyan-600' },
    teal:   { bg: 'bg-teal-50 dark:bg-teal-900/30',    text: 'text-teal-600 dark:text-teal-400',    border: 'border-teal-200 dark:border-teal-700',    badge: 'bg-teal-600' },
  };

  const filteredResources = useMemo(() => {
    return resources.filter(r => {
      const matchesCategory = activeCategory === 'all' || r.category === activeCategory;
      const matchesSearch = r.title.en.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            r.description.en.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const selectedResource = resources.find(r => r.id === selectedTool);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 transition-colors duration-300">
      <Helmet>
        <title>Free Legal & Tax Tools Bangladesh | VAT Calculator, TDS, RJSC | E-Lawyers</title>
        <meta name="description" content="Access free legal and tax tools from E-Lawyers Bangladesh — VAT rate finder, income tax calculator, TDS calculator, RJSC deadline checker, payroll calculator, TIN registration, and more." />
        <meta name="keywords" content="free tax calculator Bangladesh, VAT rate finder Bangladesh, TDS calculator Bangladesh, RJSC deadline checker, payroll calculator Bangladesh, income tax tool Bangladesh, TIN registration Bangladesh" />
        <link rel="canonical" href="https://elawyersbd.com/resources" />
        <meta property="og:title" content="Free Legal & Tax Tools | E-Lawyers Bangladesh" />
        <meta property="og:description" content="Free VAT, TDS, income tax, RJSC, and payroll calculators for Bangladesh businesses. Accurate, NBR-compliant tools from E-Lawyers." />
        <meta property="og:url" content="https://elawyersbd.com/resources" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://elawyersbd.com/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Free Legal & Tax Tools Bangladesh | E-Lawyers" />
        <meta name="twitter:description" content="Use E-Lawyers' free online calculators for VAT, TDS, income tax, RJSC, and payroll in Bangladesh. Always up to date." />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          "name": "E-Lawyers Free Legal & Tax Tools",
          "description": "Free calculators and tools for tax, VAT, RJSC, and payroll compliance in Bangladesh.",
          "url": "https://elawyersbd.com/resources",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Business Setup Finder", "url": "https://elawyersbd.com/tools/business-setup" },
            { "@type": "ListItem", "position": 2, "name": "Tax Rate Finder", "url": "https://elawyersbd.com/tools/tax-rate" },
            { "@type": "ListItem", "position": 3, "name": "VAT Rate Finder", "url": "https://elawyersbd.com/tools/vat-rate" },
            { "@type": "ListItem", "position": 4, "name": "Tax Rebate Calculator", "url": "https://elawyersbd.com/tools/tax-rebate" },
            { "@type": "ListItem", "position": 5, "name": "TDS Calculator", "url": "https://elawyersbd.com/tools/tds-calc" },
            { "@type": "ListItem", "position": 6, "name": "Payroll Calculator", "url": "https://elawyersbd.com/tools/payroll-calc" },
            { "@type": "ListItem", "position": 7, "name": "RJSC Deadline Finder", "url": "https://elawyersbd.com/tools/rjsc-deadline" },
            { "@type": "ListItem", "position": 8, "name": "TIN Registration Form", "url": "https://elawyersbd.com/tools/tin-registration" }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://elawyersbd.com/" },
            { "@type": "ListItem", "position": 2, "name": "Resources & Tools", "item": "https://elawyersbd.com/resources" }
          ]
        })}</script>
      </Helmet>
      
      {/* Hero Section */}
      <section className="relative pt-28 pb-16 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1.05 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=2000" 
            alt="Tools Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-blue-950/80 to-slate-900/90 transition-colors duration-500"></div>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-500/15 rounded-full blur-3xl animate-pulse" style={{animationDelay:'1.2s'}} />
        </div>

        {/* Language Toggle */}
        <div className="absolute top-28 right-4 sm:right-8 z-20">
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md p-1.5 rounded-full border border-white/20">
            <Globe2 className="h-4 w-4 text-white/60 ml-2" />
            <button onClick={() => setLang('en')} className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${lang === 'en' ? 'bg-blue-600 text-white' : 'text-white/60 hover:text-white hover:bg-white/10'}`}>EN</button>
            <button onClick={() => setLang('bn')} className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${lang === 'bn' ? 'bg-blue-600 text-white' : 'text-white/60 hover:text-white hover:bg-white/10'}`}>BN</button>
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 mb-6 px-5 py-2 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-black tracking-[0.2em] uppercase"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Legal & Tax Toolkit
          </motion.div>
          
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter leading-tight drop-shadow-lg"
          >
            {lang === 'en' ? (<>Smart Legal <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-indigo-300">Tools</span></>) : 'আইনি টুলস ও রিসোর্স'}
          </motion.h1>
          
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-lg text-slate-300 max-w-2xl mx-auto font-light leading-relaxed mb-10 opacity-90"
          >
            {lang === 'en' 
              ? 'Powerful calculators and finders designed for tax professionals, business owners, and compliance officers in Bangladesh.'
              : 'বাংলাদেশে ট্যাক্স পেশাদার, ব্যবসায়ী এবং কমপ্লায়েন্স কর্মকর্তাদের জন্য শক্তিশালী ক্যালকুলেটর ও ফাইন্ডার।'}
          </motion.p>

          {/* Search Bar */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="max-w-xl mx-auto relative mb-12"
          >
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder={lang === 'en' ? 'Search tools… e.g. VAT, TDS, Payroll' : 'টুলস খুঁজুন…'}
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-14 pr-5 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm font-medium"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            )}
          </motion.div>

          {/* Stats Row */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
          >
            {stats.map((stat, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center backdrop-blur-sm">
                <div className="text-2xl font-black text-white mb-1">{stat.value}</div>
                <div className="text-xs text-slate-400 font-medium">{stat.label[lang]}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-16 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3 overflow-x-auto pb-1 scrollbar-hide">
            <Filter className="w-4 h-4 text-slate-400 shrink-0" />
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2 rounded-xl text-xs font-black uppercase tracking-widest whitespace-nowrap transition-all shrink-0 ${
                  activeCategory === cat.id
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat.label[lang]}
              </button>
            ))}
            {searchQuery && (
              <span className="ml-auto text-xs text-slate-400 shrink-0 font-medium">
                {filteredResources.length} {lang === 'en' ? 'results' : 'ফলাফল'}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {filteredResources.length === 0 ? (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="text-center py-24"
              >
                <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-slate-300 dark:text-slate-600" />
                </div>
                <p className="text-slate-500 dark:text-slate-400 font-medium">{lang === 'en' ? 'No tools found. Try a different search.' : 'কোন টুলস পাওয়া যায়নি।'}</p>
              </motion.div>
            ) : (
              <motion.div key="grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredResources.map((item, idx) => {
                  const colors = colorMap[item.color];
                  return (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ delay: idx * 0.04 }}
                      className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 hover:border-blue-400/40 dark:hover:border-blue-500/40 transition-all duration-500 flex flex-col group cursor-pointer"
                      onClick={() => setSelectedTool(item.id)}
                    >
                      {/* Image */}
                      <div className="h-44 relative overflow-hidden bg-slate-100 dark:bg-slate-800">
                        <img src={item.image} alt={item.title.en} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-90 group-hover:brightness-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
                        {/* Badge */}
                        <div className={`absolute top-4 left-4 px-3 py-1 rounded-lg text-[10px] font-black text-white uppercase tracking-widest ${colors.badge} shadow-lg`}>
                          {item.badge[lang]}
                        </div>
                        {/* Icon */}
                        <div className={`absolute top-4 right-4 w-10 h-10 ${colors.bg} backdrop-blur-md rounded-xl flex items-center justify-center ${colors.text} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                          <item.icon className="w-5 h-5" />
                        </div>
                        {/* Users count */}
                        <div className="absolute bottom-3 left-4 flex items-center gap-1.5">
                          <Users className="w-3 h-3 text-white/80" />
                          <span className="text-[10px] text-white/80 font-bold">{item.users} users</span>
                        </div>
                      </div>
                      
                      {/* Body */}
                      <div className="p-6 flex flex-col flex-grow">
                        <h3 className={`text-base font-black text-slate-900 dark:text-white mb-2 group-hover:${colors.text.split(' ')[0]} transition-colors leading-tight`}>
                          {item.title[lang]}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-5 line-clamp-2">
                          {item.description[lang]}
                        </p>
                        
                        <ul className="space-y-2 mb-6 flex-grow">
                          {item.features.map((feature, i) => (
                            <li key={i} className="flex items-center gap-2 text-[11px] font-bold text-slate-600 dark:text-slate-300">
                              <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${colors.text}`} />
                              {feature[lang]}
                            </li>
                          ))}
                        </ul>

                        <div className={`mt-auto pt-4 border-t border-slate-100 dark:border-slate-800`}>
                          <button className={`w-full py-3 rounded-xl text-xs font-black uppercase tracking-widest text-white ${colors.badge} hover:opacity-90 active:scale-95 transition-all shadow-md flex items-center justify-center gap-2`}>
                            {lang === 'en' ? 'Open Tool' : 'টুল খুলুন'} <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Tool Detail Modal */}
      <AnimatePresence>
        {selectedTool && selectedResource && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedTool(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl border border-slate-200 dark:border-slate-800 w-full max-w-lg overflow-hidden"
              onClick={e => e.stopPropagation()}
            >
              <div className="h-52 relative overflow-hidden">
                <img src={selectedResource.image} alt={selectedResource.title.en} className="w-full h-full object-cover brightness-75" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent"></div>
                <button onClick={() => setSelectedTool(null)} className="absolute top-5 right-5 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors">
                  <X className="w-5 h-5" />
                </button>
                <div className={`absolute bottom-5 left-5`}>
                  <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg ${colorMap[selectedResource.color].badge} text-white text-xs font-black mb-2`}>
                    <selectedResource.icon className="w-3.5 h-3.5" />
                    {selectedResource.badge[lang]}
                  </div>
                  <h3 className="text-xl font-black text-white">{selectedResource.title[lang]}</h3>
                </div>
              </div>
              <div className="p-8">
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-6">{selectedResource.description[lang]}</p>
                <div className="space-y-3 mb-8">
                  {selectedResource.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm font-bold text-slate-700 dark:text-slate-200">
                      <div className={`w-6 h-6 rounded-lg ${colorMap[selectedResource.color].bg} flex items-center justify-center ${colorMap[selectedResource.color].text}`}>
                        <ShieldCheck className="w-3.5 h-3.5" />
                      </div>
                      {f[lang]}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={() => {
                      const routeMap: Record<string, string> = {
                        'setup-finder': '/tools/business-setup',
                        'tax-rate': '/tools/tax-rate',
                        'vat-rate': '/tools/vat-rate',
                        'tax-rebate': '/tools/tax-rebate',
                        'tds-calc': '/tools/tds-calc',
                        'payroll-calc': '/tools/payroll-calc',
                        'rjsc-deadline': '/tools/rjsc-deadline',
                        'tin-reg': '/tools/tin-registration',
                      };
                      const path = routeMap[selectedResource.id] || '/contact';
                      navigate(path);
                    }}
                    className={`py-4 rounded-2xl text-sm font-black uppercase tracking-widest text-white ${colorMap[selectedResource.color].badge} hover:opacity-90 active:scale-95 transition-all shadow-lg flex items-center justify-center gap-2`}
                  >
                    {lang === 'en' ? 'Use Tool' : 'ব্যবহার করুন'} <Zap className="w-4 h-4" />
                  </button>
                  <button onClick={() => { setSelectedTool(null); navigate('/contact'); }}
                    className="py-4 rounded-2xl text-sm font-black uppercase tracking-widest bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 active:scale-95 transition-all"
                  >
                    {lang === 'en' ? 'Get Help' : 'সাহায্য নিন'}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA Section */}
      <section className="py-24 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500 rounded-full blur-[120px]"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-600 rounded-full blur-[120px]"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10 bg-white/5 backdrop-blur-2xl p-10 lg:p-16 rounded-[3rem] border border-white/10 shadow-2xl">
            <div className="max-w-2xl text-center lg:text-left">
              <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-black tracking-[0.2em] uppercase">
                <Sparkles className="w-3.5 h-3.5" /> Enterprise
              </div>
              <h2 className="text-3xl md:text-5xl font-black text-white mb-4 tracking-tighter">
                {lang === 'en' ? 'Need a Custom Tool?' : 'কাস্টম টুল দরকার?'}
              </h2>
              <p className="text-slate-400 text-lg">
                {lang === 'en'
                  ? 'Our engineering team can build tailored tax and compliance calculators for your specific enterprise workflow.'
                  : 'আমাদের টিম আপনার এন্টারপ্রাইজের জন্য কাস্টম ট্যাক্স ও কমপ্লায়েন্স ক্যালকুলেটর তৈরি করতে পারে।'}
              </p>
            </div>
            <button onClick={() => navigate('/contact')}
              className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-blue-600/30 flex items-center gap-3 shrink-0 text-sm"
            >
              {lang === 'en' ? 'Contact Our Team' : 'যোগাযোগ করুন'} <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ResourcesPage;
