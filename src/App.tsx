import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Routes, Route, Link, useParams, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Helmet } from 'react-helmet-async';
import { 
  Search, 
  BookOpen, 
  X,
  MessageCircle,
  Zap,
  Menu,
  ArrowRight,
  ChevronDown,
  Scale,
  Calculator,
  Receipt,
  Building,
  PieChart,
  Users,
  GraduationCap,
  Sun,
  Moon,
  Home as HomeIcon,
  Briefcase,
  Phone,
} from 'lucide-react';
import { useTheme } from './theme';

// Data
import { blogData } from './data';

// Pages & Components (Lazy Loaded)
// Blog is now a standalone app — see e-lawyers-blog/
const TeamMemberPage = React.lazy(() => import('./components/TeamMemberPage'));
const Careers = React.lazy(() => import('./components/Careers'));
const Team = React.lazy(() => import('./Team'));
const PrivacyPolicy = React.lazy(() => import('./components/PrivacyPolicy'));
const TermsOfService = React.lazy(() => import('./components/TermsOfService'));
const AboutUs = React.lazy(() => import('./components/AboutUs'));
const Clients = React.lazy(() => import('./components/Clients'));
const HomePage = React.lazy(() => import('./components/Home'));
const Services = React.lazy(() => import('./components/Services'));
const ServicesCopy = React.lazy(() => import('./components/Services_copy'));
const ServicesTax = React.lazy(() => import('./components/Services_Tax'));
const ServicesVAT = React.lazy(() => import('./components/Services_VAT'));
const ServicesCorporate = React.lazy(() => import('./components/Services_Corporate'));
const ServicesFinance = React.lazy(() => import('./components/Services_Finance'));
const ServicesHR = React.lazy(() => import('./components/Services_HR'));
const ServicesAcademy = React.lazy(() => import('./components/Services_Academy'));
const ResourcesPage = React.lazy(() => import('./pages/ResourcesPage'));
const AcademyPage = React.lazy(() => import('./pages/AcademyPage'));
const AcademyLandingPage = React.lazy(() => import('./pages/AcademyLandingPage'));
const AcademyCourseDetailPage = React.lazy(() => import('./pages/AcademyCourseDetailPage'));
const AppointmentPage = React.lazy(() => import('./pages/Appointment/AppointmentPage'));
const AdminSubmissions = React.lazy(() => import('./pages/AdminSubmissions'));
const ServiceLandingPage = React.lazy(() => import('./pages/ServiceLandingPage'));
const TradeLicenseLandingPage = React.lazy(() => import('./pages/TradeLicenseLandingPage'));

// Widgets (Eagerly Loaded)
import WhatsAppWidget from './components/WhatsAppWidget';
import { GoogleAd } from './components/GoogleAd';
import Footer from './components/Footer';
import { trackPageView } from './lib/analytics';
import { captureAndStoreUTMs } from './lib/utm';

// Tool Pages (Lazy Loaded)
const BusinessSetupFinder = React.lazy(() => import('./pages/tools/BusinessSetupFinder'));
const TaxRateFinder = React.lazy(() => import('./pages/tools/TaxRateFinder'));
const VATRateFinder = React.lazy(() => import('./pages/tools/VATRateFinder'));
const TaxRebateCalculator = React.lazy(() => import('./pages/tools/TaxRebateCalculator'));
const TDSCalculator = React.lazy(() => import('./pages/tools/TDSCalculator'));
const PayrollCalculator = React.lazy(() => import('./pages/tools/PayrollCalculator'));
const RJSCDecDeadlineFinder = React.lazy(() => import('./pages/tools/RJSCDecDeadlineFinder'));
const TINRegistrationForm = React.lazy(() => import('./pages/tools/TINRegistrationForm'));

const Contact = React.lazy(() => import('./components/Contact'));

// Careers External Redirect Component
const CareersRedirect = () => {
  useEffect(() => {
    window.location.replace('https://blog.accounticca.com/Careers');
  }, []);
  return null;
};

// Blog Redirect — sends /blog (and /blog/*) to the standalone Compliance Hub blog
const BlogRedirect = () => {
  const location = useLocation();
  const blogUrl = (import.meta.env.VITE_BLOG_URL || 'https://blog.elawyersbd.com').replace(/\/+$/, '');
  useEffect(() => {
    const subPath = location.pathname.replace(/^\/blog\/?/i, '');
    const target = subPath ? `${blogUrl}/${subPath}${location.search}` : `${blogUrl}${location.search}`;
    window.location.replace(target);
  }, [blogUrl, location.pathname, location.search]);
  return null;
};

// Legacy Post Redirect — sends old /:slug links to the external blog
const LegacyPostRedirect = () => {
  const { slug } = useParams();
  const blogUrl = import.meta.env.VITE_BLOG_URL || 'https://blog.elawyersbd.com';
  useEffect(() => {
    if (slug) {
      window.location.replace(`${blogUrl}/post/${encodeURIComponent(slug)}`);
    } else {
      window.location.replace(blogUrl);
    }
  }, [slug, blogUrl]);
  return null;
};

// Team Redirect Component
const TeamRedirect = () => {
  const navigate = useNavigate();
  useEffect(() => {
    navigate('/our-team', { replace: true });
  }, [navigate]);
  return null;
};



export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const normalizedPath = location.pathname.replace(/\/+$/, '').toLowerCase();
  const isAdminRoute =
    normalizedPath === '/admin' || normalizedPath.startsWith('/admin/');
  const isStandaloneRoute =
    normalizedPath === '/trade-license-registration-in-bangladesh' || isAdminRoute;
  const isLightHero = location.pathname === '/';
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);

  const [isAboutDropdownOpen, setIsAboutDropdownOpen] = useState(false);
  const [isToolsDropdownOpen, setIsToolsDropdownOpen] = useState(false);
  const [isAcademyDropdownOpen, setIsAcademyDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Global Keyboard Shortcuts: Escape closes drawers/search, Ctrl+K/Cmd+K toggles search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
        return;
      }
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setIsMobileMenuOpen(false);
        setIsServicesDropdownOpen(false);
        setIsAboutDropdownOpen(false);
        setIsToolsDropdownOpen(false);
        setIsAcademyDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close mobile menu and track page view / UTM parameters on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
    trackPageView(location.pathname);
    captureAndStoreUTMs();
  }, [location.pathname, location.search]);

  const blogUrl = import.meta.env.VITE_BLOG_URL || 'https://blog.elawyersbd.com';
  const navLinks = [
    { name: 'Home', path: '/', external: false },
    { name: 'Blog', path: blogUrl, external: true },
    { name: 'Contact', path: '/contact', external: false },
  ];

  const aboutLinks = [
    { name: 'Firm', path: '/about-us', description: 'Our story, values & mission' },
    { name: 'Clients', path: '/our-clients', description: 'Who we work with & trust' },
    { name: 'Team', path: '/our-team', description: 'Meet our professional experts' },
  ];

  const toolsLinks = [
    { name: 'Business Setup Finder', path: '/tools/business-setup', description: 'Find the right legal structure', icon: Building },
    { name: 'Tax Rate Finder', path: '/tools/tax-rate', description: 'Check applicable tax rates', icon: Calculator },
    { name: 'VAT Rate Finder', path: '/tools/vat-rate', description: 'NBR-compliant VAT rates', icon: Receipt },
    { name: 'Tax Rebate Calculator', path: '/tools/tax-rebate', description: 'Estimate your eligible rebate', icon: PieChart },
    { name: 'TDS Calculator', path: '/tools/tds-calc', description: 'Tax Deducted at Source', icon: Calculator },
    { name: 'Payroll Calculator', path: '/tools/payroll-calc', description: 'Salary & deduction automation', icon: Users },
  ];

  const academyLinks = [
    { name: 'VAT Training', path: '/academy/vat-training', description: 'Professional VAT law & compliance', icon: Receipt },
    { name: 'Income Tax Course', path: '/academy/tax-course', description: 'Complete tax training program', icon: Calculator },
    { name: 'RJSC Program', path: '/academy/rjsc-program', description: 'Company compliance training', icon: Building },
    { name: 'Bar Council Prep', path: '/academy/bar-council-prep', description: 'Exam & licensing preparation', icon: GraduationCap },
    { name: 'Practical Accounting', path: '/academy/practical-accounting', description: 'Hands-on accounting skills', icon: PieChart },
    { name: 'MS Office Training', path: '/academy/ms-office', description: 'Excel & productivity tools', icon: GraduationCap },
  ];

  const serviceCategories = [
    { id: 'legal', name: 'Legal Services', icon: Scale, color: 'text-blue-600 bg-blue-50 dark:bg-blue-900/30' },
    { id: 'tax', name: 'Tax Services', icon: Calculator, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30' },
    { id: 'vat', name: 'VAT Services', icon: Receipt, color: 'text-purple-600 bg-purple-50 dark:bg-purple-900/30' },
    { id: 'corporate', name: 'Corporate Support', icon: Building, color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-900/30' },
    { id: 'finance', name: 'Finance & Accounting', icon: PieChart, color: 'text-amber-600 bg-amber-50 dark:bg-amber-900/30' },
    { id: 'hr', name: 'HR & Payroll', icon: Users, color: 'text-rose-600 bg-rose-50 dark:bg-rose-900/30' },
    { id: 'training', name: 'Training & Academy', icon: GraduationCap, color: 'text-cyan-600 bg-cyan-50 dark:bg-cyan-900/30' }
  ];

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

  const handleServiceClick = (hash: string) => {
    setIsServicesDropdownOpen(false);
    setIsMobileMenuOpen(false);
    const targetUrl = categoryUrlMap[hash] || `/services#${hash}`;
    navigate(targetUrl);
  };

  // Universal Search filtering across Services, Calculators/Tools, Academy, and Insights
  const searchResults = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) return null;

    const matchedServices = serviceCategories.filter(s => 
      s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q)
    );

    const matchedTools = toolsLinks.filter(t => 
      t.name.toLowerCase().includes(q) || t.description.toLowerCase().includes(q)
    );

    const matchedAcademy = academyLinks.filter(a => 
      a.name.toLowerCase().includes(q) || a.description.toLowerCase().includes(q)
    );

    const matchedBlogs = blogData.filter(p => 
      p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    ).slice(0, 4);

    const totalCount = matchedServices.length + matchedTools.length + matchedAcademy.length + matchedBlogs.length;

    return {
      services: matchedServices,
      tools: matchedTools,
      academy: matchedAcademy,
      blogs: matchedBlogs,
      totalCount,
    };
  }, [searchQuery, serviceCategories, toolsLinks, academyLinks]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-800 dark:text-slate-200 transition-colors duration-300">
      <Helmet>
        <title>E-Lawyers | Legal & Business Consultancy in Bangladesh</title>
        <meta name="description" content="E-Lawyers provides comprehensive legal, corporate, and tax solutions crafted for modern business needs. Expert legal and business consultancy in Bangladesh." />
      </Helmet>

      {/* --- Navigation --- */}
      {!isStandaloneRoute && (
      <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 flex justify-center ${isScrolled ? 'pt-3 px-4' : 'pt-0 px-0'}`}>
        <div className={`w-full transition-all duration-500 ${
          isScrolled 
            ? 'max-w-[95%] lg:max-w-[1300px] bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/50 dark:border-slate-800/50 rounded-2xl md:rounded-[2rem] shadow-xl shadow-slate-950/5 py-2 px-4 md:px-6' 
            : 'max-w-[1400px] mx-auto bg-transparent py-4 md:py-6 px-4 md:px-8 border-b border-transparent'
        }`}>
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 md:space-x-3 group/logo" aria-label="E-Lawyers Homepage">
              <div className="flex flex-col">
                <span className={`font-black tracking-tighter transition-all duration-300 ${isScrolled ? 'text-base sm:text-lg md:text-xl text-slate-900 dark:text-white' : 'text-base sm:text-xl md:text-2xl text-white'} leading-none`}>
                  E-LAWYERS
                </span>
                <span className={`text-[7.5px] sm:text-[9px] md:text-[10px] font-bold uppercase tracking-widest mt-0.5 transition-colors duration-300 ${isScrolled ? 'text-blue-600 dark:text-blue-400' : 'text-blue-400'}`}>
                  Legal &amp; Business Consultancy
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">

              {/* Services Dropdown */}
              <div 
                className="relative group/menu"
                onMouseEnter={() => {
                  setIsServicesDropdownOpen(true);
                  setHoveredPath('/services');
                }}
                onMouseLeave={() => {
                  setIsServicesDropdownOpen(false);
                  setHoveredPath(null);
                }}
              >
                <button 
                  aria-haspopup="true"
                  aria-expanded={isServicesDropdownOpen}
                  className={`relative px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-1.5 ${
                    location.pathname === '/services' 
                      ? (isScrolled ? 'text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-900/20' : 'text-white bg-white/10') 
                      : (isScrolled ? 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white' : 'text-slate-200 hover:text-white')
                  }`}
                  onClick={() => navigate('/services')}
                >
                  Services
                  <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${isServicesDropdownOpen ? 'rotate-180' : ''}`} />
                  {hoveredPath === '/services' && (
                    <motion.span
                      layoutId="nav-hover-pill"
                      className={`absolute inset-0 rounded-xl -z-10 ${isScrolled ? 'bg-slate-100 dark:bg-slate-800/60 border border-slate-200/50 dark:border-slate-750' : 'bg-white/10'}`}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
                
                <AnimatePresence>
                  {isServicesDropdownOpen && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[520px] bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl rounded-[2rem] shadow-2xl border border-slate-200/50 dark:border-slate-800/50 p-6 z-[110]"
                    >
                      <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-4 px-2">
                        Our Expertise
                      </p>
                      <div className="grid grid-cols-2 gap-3">
                        {serviceCategories.map((srv) => (
                          <button
                            key={srv.id}
                            onClick={() => handleServiceClick(srv.id)}
                            className="flex items-center gap-3 p-3 rounded-2xl text-left transition-all hover:bg-slate-50/80 dark:hover:bg-slate-800/50 border border-transparent hover:border-slate-100 dark:hover:border-slate-700/30 group/item hover:translate-x-1.5 duration-200"
                          >
                            <div className={`p-2 rounded-xl flex-shrink-0 transition-all group-hover/item:scale-110 group-hover/item:rotate-3 ${srv.color}`}>
                              <srv.icon className="h-4 w-4" />
                            </div>
                            <span className="text-sm font-bold leading-tight text-slate-900 dark:text-white group-hover/item:text-blue-600 dark:group-hover/item:text-blue-400 transition-colors">
                              {srv.name}
                            </span>
                          </button>
                        ))}
                      </div>
                      <div className="mt-5 pt-5 border-t border-slate-100 dark:border-slate-800">
                        <Link 
                          to="/services"
                          onClick={() => setIsServicesDropdownOpen(false)}
                          className="w-full flex items-center justify-center gap-2 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-md"
                        >
                          <ArrowRight className="h-4 w-4" /> View All Services
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* About Us Dropdown */}
              <div
                className="relative group/about"
                onMouseEnter={() => { setIsAboutDropdownOpen(true); setHoveredPath('/about'); }}
                onMouseLeave={() => { setIsAboutDropdownOpen(false); setHoveredPath(null); }}
              >
                <button
                  aria-haspopup="true"
                  aria-expanded={isAboutDropdownOpen}
                  className={`relative px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-1.5 ${
                    ['/about-us', '/our-team', '/our-clients'].includes(location.pathname)
                      ? (isScrolled ? 'text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-900/20' : 'text-white bg-white/10')
                      : (isScrolled ? 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white' : 'text-slate-200 hover:text-white')
                  }`}
                >
                  About Us
                  <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${isAboutDropdownOpen ? 'rotate-180' : ''}`} />
                  {hoveredPath === '/about' && (
                    <motion.span
                      layoutId="nav-hover-pill"
                      className={`absolute inset-0 rounded-xl -z-10 ${isScrolled ? 'bg-slate-100 dark:bg-slate-800/60 border border-slate-200/50 dark:border-slate-750' : 'bg-white/10'}`}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>

                <AnimatePresence>
                  {isAboutDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl rounded-[1.5rem] shadow-2xl border border-slate-200/50 dark:border-slate-800/50 p-4 z-[110]"
                    >
                      <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-3 px-2">About E-Lawyers</p>
                      <div className="flex flex-col gap-1">
                        {aboutLinks.map((item) => (
                          <Link
                            key={item.path}
                            to={item.path}
                            onClick={() => setIsAboutDropdownOpen(false)}
                            className="flex flex-col gap-0.5 p-3 rounded-2xl transition-all hover:bg-slate-50/80 dark:hover:bg-slate-800/50 border border-transparent hover:border-slate-100 dark:hover:border-slate-700/30 group/item hover:translate-x-1.5 duration-200"
                          >
                            <span className="text-sm font-black text-slate-900 dark:text-white group-hover/item:text-blue-600 dark:group-hover/item:text-blue-400 transition-colors">{item.name}</span>
                            <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">{item.description}</span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Tools Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => { setIsToolsDropdownOpen(true); setHoveredPath('/tools'); }}
                onMouseLeave={() => { setIsToolsDropdownOpen(false); setHoveredPath(null); }}
              >
                <button
                  aria-haspopup="true"
                  aria-expanded={isToolsDropdownOpen}
                  className={`relative px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-1.5 ${
                    location.pathname === '/resources'
                      ? (isScrolled ? 'text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-900/20' : 'text-white bg-white/10')
                      : (isScrolled ? 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white' : 'text-slate-200 hover:text-white')
                  }`}
                  onClick={() => navigate('/resources')}
                >
                  Tools
                  <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${isToolsDropdownOpen ? 'rotate-180' : ''}`} />
                  {hoveredPath === '/tools' && (
                    <motion.span layoutId="nav-hover-pill" className={`absolute inset-0 rounded-xl -z-10 ${isScrolled ? 'bg-slate-100 dark:bg-slate-800/60 border border-slate-200/50 dark:border-slate-750' : 'bg-white/10'}`} transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
                  )}
                </button>
                <AnimatePresence>
                  {isToolsDropdownOpen && (
                    <motion.div initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-80 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl rounded-[2rem] shadow-2xl border border-slate-200/50 dark:border-slate-800/50 p-5 z-[110]"
                    >
                      <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-3 px-2">Legal & Tax Tools</p>
                      <div className="grid grid-cols-1 gap-1">
                        {toolsLinks.map((item) => (
                          <Link key={item.name} to={item.path} onClick={() => setIsToolsDropdownOpen(false)}
                            className="flex items-center gap-3 p-2.5 rounded-xl transition-all hover:bg-slate-50/80 dark:hover:bg-slate-800/50 border border-transparent hover:border-slate-100 dark:hover:border-slate-700/30 group/item hover:translate-x-1.5 duration-200"
                          >
                            <div className="p-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 shrink-0 group-hover/item:scale-110 group-hover/item:rotate-3 transition-all">
                              <item.icon className="h-3.5 w-3.5" />
                            </div>
                            <div>
                              <div className="text-xs font-black text-slate-900 dark:text-white group-hover/item:text-emerald-600 dark:group-hover/item:text-emerald-400 transition-colors">{item.name}</div>
                              <div className="text-[10px] text-slate-400 dark:text-slate-500">{item.description}</div>
                            </div>
                          </Link>
                        ))}
                      </div>
                      <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                        <Link to="/resources" onClick={() => setIsToolsDropdownOpen(false)}
                          className="w-full flex items-center justify-center gap-2 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-black text-xs uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-md"
                        >
                          <ArrowRight className="h-3.5 w-3.5" /> View All Tools
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Academy Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => { setIsAcademyDropdownOpen(true); setHoveredPath('/academy-menu'); }}
                onMouseLeave={() => { setIsAcademyDropdownOpen(false); setHoveredPath(null); }}
              >
                <button
                  aria-haspopup="true"
                  aria-expanded={isAcademyDropdownOpen}
                  className={`relative px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-1.5 ${
                    location.pathname.startsWith('/academy')
                      ? (isScrolled ? 'text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-900/20' : 'text-white bg-white/10')
                      : (isScrolled ? 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white' : 'text-slate-200 hover:text-white')
                  }`}
                  onClick={() => navigate('/academy')}
                >
                  Academy
                  <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${isAcademyDropdownOpen ? 'rotate-180' : ''}`} />
                  {hoveredPath === '/academy-menu' && (
                    <motion.span layoutId="nav-hover-pill" className={`absolute inset-0 rounded-xl -z-10 ${isScrolled ? 'bg-slate-100 dark:bg-slate-800/60 border border-slate-200/50 dark:border-slate-750' : 'bg-white/10'}`} transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
                  )}
                </button>
                <AnimatePresence>
                  {isAcademyDropdownOpen && (
                    <motion.div initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-80 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl rounded-[2rem] shadow-2xl border border-slate-200/50 dark:border-slate-800/50 p-5 z-[110]"
                    >
                      <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-3 px-2">Training Programs</p>
                      <div className="grid grid-cols-1 gap-1">
                        {academyLinks.map((item) => (
                          <Link key={item.name} to={item.path} onClick={() => setIsAcademyDropdownOpen(false)}
                            className="flex items-center gap-3 p-2.5 rounded-xl transition-all hover:bg-slate-50/80 dark:hover:bg-slate-800/50 border border-transparent hover:border-slate-100 dark:hover:border-slate-700/30 group/item hover:translate-x-1.5 duration-200"
                          >
                            <div className="p-1.5 rounded-lg bg-cyan-50 dark:bg-cyan-950/30 text-cyan-600 dark:text-cyan-400 shrink-0 group-hover/item:scale-110 group-hover/item:rotate-3 transition-all">
                              <item.icon className="h-3.5 w-3.5" />
                            </div>
                            <div>
                              <div className="text-xs font-black text-slate-900 dark:text-white group-hover/item:text-cyan-600 dark:group-hover/item:text-cyan-400 transition-colors">{item.name}</div>
                              <div className="text-[10px] text-slate-400 dark:text-slate-500">{item.description}</div>
                            </div>
                          </Link>
                        ))}
                      </div>
                      <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                        <Link to="/academy" onClick={() => setIsAcademyDropdownOpen(false)}
                          className="w-full flex items-center justify-center gap-2 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-black text-xs uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-md"
                        >
                          <ArrowRight className="h-3.5 w-3.5" /> View All Courses
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {navLinks.slice(1).map((link) => link.external ? (
                <a
                  key={link.path}
                  href={link.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setHoveredPath(link.path)}
                  onMouseLeave={() => setHoveredPath(null)}
                  className={`relative px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                    isScrolled ? 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white' : 'text-slate-200 hover:text-white'
                  }`}
                >
                  {link.name}
                  {hoveredPath === link.path && (
                    <motion.span
                      layoutId="nav-hover-pill"
                      className={`absolute inset-0 rounded-xl -z-10 ${isScrolled ? 'bg-slate-100 dark:bg-slate-800/60 border border-slate-200/50 dark:border-slate-750' : 'bg-white/10'}`}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              ) : (
                <Link 
                  key={link.path}
                  to={link.path}
                  onMouseEnter={() => setHoveredPath(link.path)}
                  onMouseLeave={() => setHoveredPath(null)}
                  className={`relative px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                    location.pathname === link.path 
                      ? (isScrolled ? 'text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-900/20' : 'text-white bg-white/10') 
                      : (isScrolled ? 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white' : 'text-slate-200 hover:text-white')
                  }`}
                >
                  {link.name}
                  {hoveredPath === link.path && (
                    <motion.span
                      layoutId="nav-hover-pill"
                      className={`absolute inset-0 rounded-xl -z-10 ${isScrolled ? 'bg-slate-100 dark:bg-slate-800/60 border border-slate-200/50 dark:border-slate-750' : 'bg-white/10'}`}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              {/* Search Toggle */}
              <button 
                onClick={() => setIsSearchOpen(true)}
                className={`p-2.5 rounded-xl transition-all border hover:scale-105 active:scale-95 group/search ${
                  isScrolled 
                    ? 'bg-slate-100/50 dark:bg-slate-800/50 text-slate-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 border-transparent hover:border-blue-100 dark:hover:border-blue-900/50' 
                    : 'bg-white/10 text-slate-300 hover:text-blue-400 hover:bg-white/20 border-transparent hover:border-white/20'
                }`}
                aria-label="Search"
              >
                <Search className="h-5 w-5 group-hover/search:scale-110 transition-transform duration-300" />
              </button>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className={`p-2.5 rounded-xl transition-all border hover:scale-105 active:scale-95 group/theme ${
                  isScrolled 
                    ? 'bg-slate-100/50 dark:bg-slate-800/50 text-slate-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 border-transparent hover:border-blue-100 dark:hover:border-blue-900/50' 
                    : 'bg-white/10 text-slate-300 hover:text-blue-400 hover:bg-white/20 border-transparent hover:border-white/20'
                }`}
                aria-label="Toggle Theme"
              >
                {theme === 'dark' ? (
                  <Sun className="h-5 w-5 text-amber-500 fill-amber-500/20 group-hover/theme:animate-[spin_6s_linear_infinite] transition-all" />
                ) : (
                  <Moon className="h-5 w-5 text-slate-300 fill-slate-300/10 group-hover/theme:rotate-12 transition-all" />
                )}
              </button>
              
              {/* Client Portal Button with Shimmer Gradient */}
              <a 
                href="https://client.accounticca.com/login" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hidden md:flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 bg-[length:200%_auto] animate-gradient hover:scale-[1.03] active:scale-[0.98] text-white rounded-xl font-black text-sm transition-all shadow-xl shadow-blue-600/10 hover:shadow-indigo-500/20 group/erp"
              >
                Client Portal <ArrowRight className="h-4 w-4 text-white group-hover/erp:translate-x-0.5 transition-transform duration-300" />
              </a>

              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`lg:hidden p-2.5 rounded-xl transition-all hover:scale-105 active:scale-95 ${
                  isScrolled 
                    ? 'bg-slate-100/50 dark:bg-slate-800/50 text-slate-700 dark:text-white hover:bg-slate-200/50 dark:hover:bg-slate-700/50' 
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
                aria-label="Toggle Menu"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </nav>
      )}

      {/* --- Mobile Menu --- */}
      {!isStandaloneRoute && (
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
            className="fixed inset-0 z-[150] bg-white/95 dark:bg-slate-950/95 backdrop-blur-2xl lg:hidden overflow-y-auto"
          >
            <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Scale className="h-4 w-4 text-white" />
                </div>
                <span className="font-black text-slate-900 dark:text-white text-sm">E-LAWYERS</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={toggleTheme}
                  className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                  aria-label="Toggle Theme"
                >
                  {theme === 'dark' ? <Sun className="h-5 w-5 text-amber-500" /> : <Moon className="h-5 w-5 text-slate-600" />}
                </button>
                <button 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                  aria-label="Close navigation menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            
            <motion.div 
              variants={{
                hidden: { opacity: 0 },
                show: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.05,
                    delayChildren: 0.05
                  }
                }
              }}
              initial="hidden"
              animate="show"
              className="px-4 py-6 space-y-1"
            >
              <motion.div variants={{ hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0 } }}>
                <div>
                  <Link to="/services" onClick={() => setIsMobileMenuOpen(false)} className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-base font-bold transition-all ${
                    location.pathname.startsWith('/services') 
                      ? 'text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-900/20' 
                      : 'text-slate-900 dark:text-white hover:bg-blue-50/50 dark:hover:bg-blue-900/20'
                  }`}>
                    Services
                    {location.pathname.startsWith('/services') && <span className="ml-auto w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400" />}
                  </Link>
                  <div className="ml-4 pl-4 border-l-2 border-slate-100 dark:border-slate-800 space-y-0.5 mb-1">
                    {serviceCategories.map((srv) => (
                      <button
                        key={srv.id}
                        onClick={() => handleServiceClick(srv.id)}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-left w-full transition-all hover:bg-slate-50 dark:hover:bg-slate-850 active:bg-slate-100 dark:active:bg-slate-700"
                      >
                        <div className={`p-1.5 rounded-lg flex-shrink-0 ${srv.color}`}>
                          <srv.icon className="h-4 w-4" />
                        </div>
                        <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                          {srv.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* About Us mobile section */}
              <motion.div variants={{ hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0 } }}>
                <div>
                  <span className="flex items-center gap-3 px-4 py-3.5 rounded-xl text-base font-bold text-slate-900 dark:text-white">
                    About Us
                  </span>
                  <div className="ml-4 pl-4 border-l-2 border-slate-100 dark:border-slate-800 space-y-0.5 mb-1">
                    {aboutLinks.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex flex-col px-4 py-3 rounded-xl transition-all hover:bg-slate-50 dark:hover:bg-slate-800"
                      >
                        <span className="text-sm font-black text-slate-800 dark:text-white">{item.name}</span>
                        <span className="text-xs text-slate-400">{item.description}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Tools mobile section */}
              <motion.div variants={{ hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0 } }}>
                <div>
                  <Link to="/resources" onClick={() => setIsMobileMenuOpen(false)} className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-base font-bold transition-all ${
                    location.pathname === '/resources' || location.pathname.startsWith('/tools')
                      ? 'text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-900/20'
                      : 'text-slate-900 dark:text-white hover:bg-blue-50/50 dark:hover:bg-blue-900/20'
                  }`}>
                    Tools
                    {(location.pathname === '/resources' || location.pathname.startsWith('/tools')) && <span className="ml-auto w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400" />}
                  </Link>
                  <div className="ml-4 pl-4 border-l-2 border-slate-100 dark:border-slate-800 space-y-0.5 mb-1">
                    {toolsLinks.map((item) => (
                      <Link key={item.name} to={item.path} onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all hover:bg-slate-50 dark:hover:bg-slate-800"
                      >
                        <div className="p-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 shrink-0">
                          <item.icon className="h-3.5 w-3.5" />
                        </div>
                        <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{item.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Academy mobile section */}
              <motion.div variants={{ hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0 } }}>
                <div>
                  <Link to="/academy" onClick={() => setIsMobileMenuOpen(false)} className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-base font-bold transition-all ${
                    location.pathname.startsWith('/academy')
                      ? 'text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-900/20'
                      : 'text-slate-900 dark:text-white hover:bg-blue-50/50 dark:hover:bg-blue-900/20'
                  }`}>
                    Academy
                    {location.pathname.startsWith('/academy') && <span className="ml-auto w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400" />}
                  </Link>
                  <div className="ml-4 pl-4 border-l-2 border-slate-100 dark:border-slate-800 space-y-0.5 mb-1">
                    {academyLinks.map((item) => (
                      <Link key={item.name} to={item.path} onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all hover:bg-slate-50 dark:hover:bg-slate-800"
                      >
                        <div className="p-1.5 rounded-lg bg-cyan-50 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400 shrink-0">
                          <item.icon className="h-3.5 w-3.5" />
                        </div>
                        <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{item.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.div>

              {navLinks.slice(1).map((link) => (
                <motion.div key={link.path} variants={{ hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0 } }}>
                  {link.external ? (
                    <a
                      href={link.path}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-3.5 rounded-xl text-base font-bold text-slate-900 dark:text-white hover:bg-blue-50/50 dark:hover:bg-blue-900/20 transition-all"
                    >
                      {link.name}
                    </a>
                  ) : (
                    <Link 
                      to={link.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-3.5 rounded-xl text-base font-bold text-slate-900 dark:text-white hover:bg-blue-50/50 dark:hover:bg-blue-900/20 transition-all"
                    >
                      {link.name}
                    </Link>
                  )}
                </motion.div>
              ))}
              
              <motion.div variants={{ hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0 } }} className="pt-5 mt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                <a 
                  href="https://wa.me/8801313583838"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-black text-sm text-center flex items-center justify-center gap-2 transition-all active:scale-95 no-underline"
                >
                  <MessageCircle className="h-5 w-5" /> WhatsApp Us
                </a>
                <a 
                  href="https://client.accounticca.com/login" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl font-black text-sm text-center block transition-all shadow-lg shadow-blue-600/20 no-underline"
                >
                  Client Portal
                </a>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      )}

      {/* --- Main Content --- */}
      <main className="min-h-screen pb-[max(4.5rem,calc(4.5rem+env(safe-area-inset-bottom)))] lg:pb-0">
        <React.Suspense fallback={
          <div className="flex h-[80vh] items-center justify-center bg-slate-950">
            <div className="text-center flex flex-col items-center gap-4">
              <div className="relative flex h-14 w-14 items-center justify-center">
                <div className="absolute inset-0 rounded-full border-4 border-white/5 border-t-blue-500 animate-spin" />
                <span className="text-xl">⚖️</span>
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Loading Page...</p>
            </div>
          </div>
        }>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<Services />} />
            <Route path="/service/:slug" element={<ServiceLandingPage />} />
            <Route path="/services/LegalServices" element={<ServicesCopy />} />
            <Route path="/services/TaxServices" element={<ServicesTax />} />
            <Route path="/services/VATServices" element={<ServicesVAT />} />
            <Route path="/services/CorporateSupport" element={<ServicesCorporate />} />
            <Route path="/services/FinanceAccounting" element={<ServicesFinance />} />
            <Route path="/services/HR_Payroll" element={<ServicesHR />} />
            <Route path="/services/TrainingAcademy" element={<ServicesAcademy />} />
            {/* Blog is now standalone — see e-lawyers-blog/ */}
            <Route path="/our-team" element={<Team />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/our-clients" element={<Clients />} />
            <Route path="/careers" element={<CareersRedirect />} />
            <Route path="/careers/*" element={<CareersRedirect />} />
            <Route path="/Careers" element={<CareersRedirect />} />
            <Route path="/Careers/*" element={<CareersRedirect />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/academy" element={<AcademyPage />} />
            <Route path="/academy/tax-course" element={<AcademyLandingPage />} />
            <Route path="/academy/:courseSlug" element={<AcademyCourseDetailPage />} />
            
            {/* Tool Pages */}
            <Route path="/tools/business-setup" element={<BusinessSetupFinder />} />
            <Route path="/tools/tax-rate" element={<TaxRateFinder />} />
            <Route path="/tools/vat-rate" element={<VATRateFinder />} />
            <Route path="/tools/tax-rebate" element={<TaxRebateCalculator />} />
            <Route path="/tools/tds-calc" element={<TDSCalculator />} />
            <Route path="/tools/payroll-calc" element={<PayrollCalculator />} />
            <Route path="/tools/rjsc-deadline" element={<RJSCDecDeadlineFinder />} />
            <Route path="/tools/tin-registration" element={<TINRegistrationForm />} />

            <Route path="/admin" element={<AdminSubmissions />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/contact/*" element={<Contact />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/our-team/:name" element={<TeamMemberPage />} />
            <Route path="/team/:id" element={<TeamMemberPage />} />
            <Route path="/team" element={<TeamRedirect />} />
            <Route path="/Appointment" element={<Contact />} />
            <Route path="/appointment" element={<Contact />} />
            <Route path="/Appointment/*" element={<Contact />} />
            <Route path="/appointment/*" element={<Contact />} />
            <Route path="/trade-license-registration-in-bangladesh" element={<TradeLicenseLandingPage />} />
            <Route path="/service/trade-license-registration" element={<Navigate to="/trade-license-registration-in-bangladesh" replace />} />
            <Route path="/service/trade-license-registration-in-bangladesh" element={<Navigate to="/trade-license-registration-in-bangladesh" replace />} />
            <Route path="/blog" element={<BlogRedirect />} />
            <Route path="/blog/*" element={<BlogRedirect />} />
            {/* Legacy Redirects */}
            <Route path="/:slug" element={<LegacyPostRedirect />} />
          </Routes>
        </React.Suspense>
      </main>

      {/* --- Footer --- */}
      {!isStandaloneRoute && <Footer />}

      {/* --- Global Universal Search Modal --- */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => { if (e.target === e.currentTarget) setIsSearchOpen(false); }}
            className="fixed inset-0 z-[200] bg-slate-950/70 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              role="dialog"
              aria-modal="true"
              aria-label="Universal Search"
              className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-t-[2.5rem] sm:rounded-[2.5rem] shadow-2xl border border-slate-200/50 dark:border-slate-800 overflow-hidden max-h-[90vh] sm:max-h-[85vh] flex flex-col"
            >
              <div className="p-5 sm:p-7 border-b border-slate-100 dark:border-slate-800 shrink-0">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                      <Search className="h-4 w-4" />
                    </span>
                    <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">Universal Search</h3>
                  </div>
                  <button 
                    onClick={() => setIsSearchOpen(false)} 
                    className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    aria-label="Close search"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <div className="relative">
                  <Search className="absolute left-4 sm:left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input 
                    autoFocus
                    type="text" 
                    placeholder="Search services, tax calculators, RJSC, VAT, courses..."
                    className="w-full pl-12 sm:pl-14 pr-10 py-3.5 sm:py-4 bg-slate-100 dark:bg-slate-800/80 border border-slate-200/50 dark:border-slate-700/50 rounded-2xl text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-600 transition-all text-sm sm:text-base font-medium"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>

              <div className="p-5 sm:p-7 overflow-y-auto space-y-5">
                {searchResults ? (
                  searchResults.totalCount > 0 ? (
                    <div className="space-y-4">
                      {/* Services */}
                      {searchResults.services.length > 0 && (
                        <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">
                            Services ({searchResults.services.length})
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {searchResults.services.map((srv) => (
                              <button
                                key={srv.id}
                                onClick={() => {
                                  handleServiceClick(srv.id);
                                  setIsSearchOpen(false);
                                }}
                                className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 hover:bg-blue-50 dark:hover:bg-blue-900/20 border border-slate-100 dark:border-slate-800 transition-all text-left group"
                              >
                                <div className={`p-2 rounded-xl shrink-0 ${srv.color}`}>
                                  <srv.icon className="h-4 w-4" />
                                </div>
                                <div>
                                  <div className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                    {srv.name}
                                  </div>
                                  <span className="text-[10px] text-blue-600 font-semibold">View Service →</span>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Calculators / Tools */}
                      {searchResults.tools.length > 0 && (
                        <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">
                            Calculators &amp; Tools ({searchResults.tools.length})
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {searchResults.tools.map((t) => (
                              <button
                                key={t.path}
                                onClick={() => {
                                  navigate(t.path);
                                  setIsSearchOpen(false);
                                }}
                                className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 border border-slate-100 dark:border-slate-800 transition-all text-left group"
                              >
                                <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 shrink-0">
                                  <t.icon className="h-4 w-4" />
                                </div>
                                <div className="min-w-0">
                                  <div className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors truncate">
                                    {t.name}
                                  </div>
                                  <div className="text-xs text-slate-400 truncate">{t.description}</div>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Academy */}
                      {searchResults.academy.length > 0 && (
                        <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">
                            Training Academy ({searchResults.academy.length})
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {searchResults.academy.map((a) => (
                              <button
                                key={a.path}
                                onClick={() => {
                                  navigate(a.path);
                                  setIsSearchOpen(false);
                                }}
                                className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 hover:bg-cyan-50 dark:hover:bg-cyan-900/20 border border-slate-100 dark:border-slate-800 transition-all text-left group"
                              >
                                <div className="p-2 rounded-xl bg-cyan-50 dark:bg-cyan-900/30 text-cyan-600 shrink-0">
                                  <a.icon className="h-4 w-4" />
                                </div>
                                <div className="min-w-0">
                                  <div className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors truncate">
                                    {a.name}
                                  </div>
                                  <div className="text-xs text-slate-400 truncate">{a.description}</div>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Legal Insights */}
                      {searchResults.blogs.length > 0 && (
                        <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">
                            Legal Guides &amp; Insights ({searchResults.blogs.length})
                          </p>
                          <div className="space-y-1.5">
                            {searchResults.blogs.map((post) => (
                              <a
                                key={post.id}
                                href={`${blogUrl}/post/${encodeURIComponent(post.title)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setIsSearchOpen(false)}
                                className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 hover:bg-blue-50 dark:hover:bg-blue-900/20 border border-slate-100 dark:border-slate-800 transition-all group"
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <div className="p-1.5 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 shrink-0">
                                    <BookOpen className="h-4 w-4" />
                                  </div>
                                  <div className="min-w-0">
                                    <div className="text-sm font-bold text-slate-900 dark:text-white truncate">{post.title}</div>
                                    <div className="text-[10px] font-black text-blue-600/70 uppercase tracking-wider">{post.category}</div>
                                  </div>
                                </div>
                                <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all shrink-0 ml-2" />
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="text-center py-10">
                      <p className="text-slate-500 dark:text-slate-400 text-sm font-semibold">
                        No results found for &ldquo;{searchQuery}&rdquo;.
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        Try searching for Tax, VAT, Trade License, RJSC, or TDS Calculator.
                      </p>
                    </div>
                  )
                ) : (
                  <div>
                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Popular Searches</p>
                    <div className="flex flex-wrap gap-2">
                      {[
                        "Trade License",
                        "Tax Rate",
                        "VAT Services",
                        "Business Setup",
                        "TDS Calculator",
                        "Payroll Calculator",
                        "RJSC Company",
                        "Bar Council Prep"
                      ].map((tag) => (
                        <button
                          key={tag}
                          onClick={() => setSearchQuery(tag)}
                          className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold hover:bg-blue-50 dark:hover:bg-blue-900/30 hover:text-blue-600 dark:hover:text-blue-400 transition-all border border-transparent hover:border-blue-200 dark:hover:border-blue-800"
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- Intelligent WhatsApp Floating Widget --- */}
      {!isAdminRoute && <WhatsAppWidget />}

      {/* --- Sticky Bottom Navigation Bar (mobile only) --- */}
      {!isStandaloneRoute && (
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-[99] bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl border-t border-slate-200/80 dark:border-slate-800/60 shadow-[0_-4px_24px_rgba(0,0,0,0.08)] pb-[env(safe-area-inset-bottom)]">
          <div className="flex items-center justify-around px-2 py-1">
            {/* Home */}
            <Link
              to="/"
              className={`flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-all ${
                location.pathname === '/'
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <HomeIcon className="h-5 w-5" />
              <span className="text-[10px] font-bold">Home</span>
            </Link>

            {/* Services */}
            <Link
              to="/services"
              className={`flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-all ${
                location.pathname.startsWith('/services')
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <Briefcase className="h-5 w-5" />
              <span className="text-[10px] font-bold">Services</span>
            </Link>

            {/* Tools */}
            <Link
              to="/resources"
              className={`flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-all ${
                location.pathname === '/resources' || location.pathname.startsWith('/tools')
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <Calculator className="h-5 w-5" />
              <span className="text-[10px] font-bold">Tools</span>
            </Link>

            {/* Blog */}
            <a
              href={blogUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl text-slate-500 dark:text-slate-400 transition-all"
            >
              <BookOpen className="h-5 w-5" />
              <span className="text-[10px] font-bold">Blog</span>
            </a>

            {/* Contact */}
            <Link
              to="/contact"
              className={`flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-all ${
                location.pathname === '/contact'
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <Phone className="h-5 w-5" />
              <span className="text-[10px] font-bold">Contact</span>
            </Link>
          </div>
        </nav>
      )}
    </div>
  );
}