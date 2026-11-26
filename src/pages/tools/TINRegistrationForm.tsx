import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { submitWebsiteRequest, maskSensitiveId } from '../../lib/websiteRequestIntake';
import { 
  UserCheck, 
  ArrowRight, 
  CheckCircle2, 
  User, 
  MapPin, 
  Briefcase, 
  Globe, 
  Info, 
  Send, 
  RotateCcw, 
  AlertTriangle, 
  Mail, 
  Phone, 
  CreditCard,
  ArrowLeft,
  ChevronRight,
  ShieldCheck,
  Undo,
  Loader2
} from 'lucide-react';

interface TINFormData {
  taxpayerType: string;
  name: string;
  nid: string;
  phone: string;
  email: string;
  district: string;
  incomeSource: string;
  businessName: string;
}

const STORAGE_KEY = 'tinRegistrationFormData';

export default function TINRegistrationForm() {
  const lmsUrl = '/academy';
  const [lang, setLang] = useState<'en' | 'bn'>('en');
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<TINFormData>({
    taxpayerType: 'Individual (Bangladeshi)',
    name: '',
    nid: '',
    phone: '',
    email: '',
    district: '',
    incomeSource: 'Service/Salary',
    businessName: ''
  });
  
  const [declaration, setDeclaration] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [applicationNumber, setApplicationNumber] = useState('');
  
  const [isInitialized, setIsInitialized] = useState(false);
  const [showRestorePrompt, setShowRestorePrompt] = useState(false);
  const [savedDataToRestore, setSavedDataToRestore] = useState<{ formData: TINFormData; declaration: boolean } | null>(null);

  // Input Masking & State Update
  const handleInputChange = (field: keyof TINFormData, value: string) => {
    let masked = value;
    if (field === 'phone') {
      masked = masked.replace(/\D/g, '').slice(0, 11);
      if (masked.length >= 1 && masked[0] !== '0') masked = '';
      else if (masked.length >= 2 && masked[1] !== '1') masked = '0';
      else if (masked.length >= 3 && !/^[3-9]$/.test(masked[2])) masked = '01';
    } else if (field === 'nid') {
      masked = masked.replace(/\D/g, '').slice(0, 17);
    }
    
    setFormData(prev => ({ ...prev, [field]: masked }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  // Step Validation
  const validateStep = () => {
    const newErrors: Record<string, string> = {};
    if (step === 2) {
      if (!formData.name.trim()) {
        newErrors.name = lang === 'en' ? 'Full name is required' : 'পূর্ণ নাম আবশ্যক';
      }
      if (!formData.nid.trim()) {
        newErrors.nid = lang === 'en' ? 'NID/Passport number is required' : 'এনআইডি বা পাসপোর্ট নম্বর আবশ্যক';
      } else if (formData.nid.length < 10) {
        newErrors.nid = lang === 'en' ? 'Enter a valid NID (10-17 digits)' : 'সকিক এনআইডি লিখুন (১০-১৭ ডিজিট)';
      }
      if (!formData.phone.trim()) {
        newErrors.phone = lang === 'en' ? 'Mobile number is required' : 'মোবাইল নম্বর আবশ্যক';
      } else if (!/^01[3-9][0-9]{8}$/.test(formData.phone)) {
        newErrors.phone = lang === 'en' ? 'Enter a valid 11-digit mobile number' : 'সঠিক ১১-ডিজিটের মোবাইল নম্বর লিখুন';
      }
      if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = lang === 'en' ? 'Enter a valid email address' : 'সঠিক ইমেইল ঠিকানা লিখুন';
      }
    } else if (step === 3) {
      if (!formData.district) {
        newErrors.district = lang === 'en' ? 'District is required' : 'জেলা নির্বাচন আবশ্যক';
      }
      if (formData.incomeSource === 'Business' && !formData.businessName.trim()) {
        newErrors.businessName = lang === 'en' ? 'Business name is required' : 'ব্যবসায়িক প্রতিষ্ঠানের নাম আবশ্যক';
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep()) {
      setStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    setStep(prev => prev - 1);
  };

  // Load draft data on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object' && 'formData' in parsed) {
          const hasData = Object.values(parsed.formData).some((v: any) => v.trim() !== '') || parsed.declaration;
          if (hasData) {
            setSavedDataToRestore(parsed);
            setShowRestorePrompt(true);
          } else {
            setIsInitialized(true);
          }
        } else {
          setIsInitialized(true);
        }
      } catch (e) {
        console.error("Failed to parse saved TIN form draft data", e);
        setIsInitialized(true);
      }
    } else {
      setIsInitialized(true);
    }
  }, []);

  // Save draft dynamically
  useEffect(() => {
    if (isInitialized && step <= 3) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ formData, declaration }));
    }
  }, [formData, declaration, isInitialized, step]);

  const handleRestore = () => {
    if (savedDataToRestore) {
      setFormData(savedDataToRestore.formData);
      setDeclaration(savedDataToRestore.declaration);
    }
    setShowRestorePrompt(false);
    setIsInitialized(true);
  };

  const handleDiscard = () => {
    localStorage.removeItem(STORAGE_KEY);
    setShowRestorePrompt(false);
    setIsInitialized(true);
  };

  // Progress Bar percentage
  const progressPercent = useMemo(() => {
    let fields = ['taxpayerType', 'name', 'nid', 'phone', 'district', 'incomeSource'];
    if (formData.incomeSource === 'Business') {
      fields.push('businessName');
    }
    let filled = fields.filter(f => formData[f as keyof TINFormData]?.trim() !== '').length;
    if (declaration) filled += 1;
    const total = fields.length + 1;
    return Math.round((filled / total) * 100);
  }, [formData, declaration]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep()) return;

    if (!declaration) {
      alert(lang === 'en' ? 'Please accept the declaration checklist.' : 'অনুগ্রহ করে ঘোষণাটি স্বীকার করুন।');
      return;
    }

    setIsSubmitting(true);
    const refId = `EL-TIN-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;

    const submissionData = {
      applicationNumber: refId,
      timestamp: new Date().toISOString(),
      formType: 'TIN Registration',
      ...formData,
      declaration
    };

    try {
      const scriptURL = (import.meta as any).env.VITE_GOOGLE_SCRIPT_URL || '';
      if (scriptURL) {
        await fetch(scriptURL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(submissionData),
        });
      }

      // Sync to unified intake & Notion (with masked NID for privacy)
      submitWebsiteRequest({
        requestId: refId,
        requestType: 'TIN Registration',
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: `e-TIN Registration (${formData.taxpayerType})`,
        message: `Online e-TIN registration request submitted (${refId}).`,
        extraFields: {
          'Application Number': refId,
          'Taxpayer Type': formData.taxpayerType,
          'NID (Masked)': maskSensitiveId(formData.nid),
          District: formData.district,
          'Income Source': formData.incomeSource,
          ...(formData.businessName ? { 'Business Name': formData.businessName } : {}),
        },
      }).catch((err) => console.warn('TIN intake sync notice:', err));

      setTimeout(() => {
        setIsSubmitting(false);
        setApplicationNumber(refId);
        setStep(4); // Success screen
        localStorage.removeItem(STORAGE_KEY);
      }, 1500);
    } catch (err) {
      console.error('Error submitting TIN application:', err);
      setIsSubmitting(false);
      alert(lang === 'en' ? 'Failed to submit application. Please try again.' : 'আবেদন জমা দিতে ব্যর্থ হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।');
    }
  };

  const handleReset = () => {
    if (window.confirm(lang === 'en' ? 'Are you sure you want to reset the form? All entered information will be lost.' : 'আপনি কি নিশ্চিত যে ফর্মটি রিসেট করতে চান? সব তথ্য মুছে যাবে।')) {
      setFormData({
        taxpayerType: 'Individual (Bangladeshi)',
        name: '',
        nid: '',
        phone: '',
        email: '',
        district: '',
        incomeSource: 'Service/Salary',
        businessName: ''
      });
      setDeclaration(false);
      setErrors({});
      localStorage.removeItem(STORAGE_KEY);
      setStep(1);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 transition-colors duration-300 pb-20 flex flex-col gap-12">
      <Helmet>
        <title>{lang === 'en' ? 'e-TIN Registration Portal Bangladesh | Apply for TIN Online' : 'ই-টিআইএন রেজিস্ট্রেশন পোর্টাল | অনলাইনে টিআইএন আবেদন করুন'}</title>
        <meta name="description" content={lang === 'en' ? 'Apply for NBR e-TIN registration online in Bangladesh. Fast, error-free digital application support for individuals, partnership firms, and companies.' : 'বাংলাদেশে অনলাইনে এনবিআর ই-টিআইএন রেজিস্ট্রেশনের জন্য আবেদন করুন। ব্যক্তি, অংশীদারি প্রতিষ্ঠান এবং লিমিটেড কোম্পানির জন্য দ্রুত ও নির্ভুল আবেদন সহায়তা।'} />
        <meta name="keywords" content="e-TIN registration Bangladesh, apply TIN online BD, taxpayer identification number Bangladesh, NBR TIN application online" />
        <link rel="canonical" href="https://elawyersbd.com/tools/tin-registration" />
        <meta property="og:title" content={lang === 'en' ? 'e-TIN Registration Portal Bangladesh | E-Lawyers' : 'ই-টিআইএন রেজিস্ট্রেশন পোর্টাল | ই-লয়ার্স'} />
        <meta property="og:description" content={lang === 'en' ? 'Easy NBR e-TIN application portal. Quick digital submission for individuals, firms, and companies in Bangladesh.' : 'সহজ এনবিআর ই-টিআইএন আবেদন পোর্টাল। ব্যক্তি, অংশীদারি প্রতিষ্ঠান এবং কোম্পানির জন্য দ্রুত ডিজিটাল সাবমিশন।'} />
        <meta property="og:url" content="https://elawyersbd.com/tools/tin-registration" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://elawyersbd.com/" },
            { "@type": "ListItem", "position": 2, "name": "Resources", "item": "https://elawyersbd.com/resources" },
            { "@type": "ListItem", "position": 3, "name": "TIN Registration", "item": "https://elawyersbd.com/tools/tin-registration" }
          ]
        })}</script>
      </Helmet>

      {/* Premium Hero Section */}
      <section className="relative py-12 md:py-24 lg:py-28 overflow-hidden w-full">
        {/* Background & Overlays */}
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1.05 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1554224154-26032ffc0d07?q=80&w=2000" 
            alt="TIN Registration" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-teal-950/80 to-slate-900/90 transition-colors duration-500"></div>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-600/15 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '36px 36px' }} />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 md:pt-10">
          {/* Breadcrumbs & Language Switcher row */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-5 md:mb-12 pb-4 md:pb-6 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Link 
                to="/resources"
                className="group flex items-center gap-2 text-slate-300 hover:text-teal-300 transition-colors text-sm font-bold no-underline"
              >
                <div className="p-1.5 rounded-lg bg-white/10 border border-white/10 group-hover:border-teal-500/30 group-hover:bg-teal-500/10 transition-all">
                  <ArrowLeft size={14} className="text-white" />
                </div>
                <span>{lang === 'en' ? 'Back to Resources' : 'রিসোর্সে ফিরে যান'}</span>
              </Link>
              <ChevronRight size={14} className="text-white/30" />
              <span className="hidden sm:inline text-slate-400 text-sm font-medium">
                {lang === 'en' ? 'TIN Registration' : 'টিআইএন রেজিস্ট্রেশন'}
              </span>
            </div>
            
            {/* Language Selector */}
            <div className="flex p-1 rounded-xl bg-white/10 border border-white/10 backdrop-blur-md shadow-sm">
              <button 
                type="button"
                onClick={() => setLang('en')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  lang === 'en' 
                    ? 'bg-teal-600 text-white shadow-md' 
                    : 'text-white/60 hover:text-white'
                }`}
              >
                English
              </button>
              <button 
                type="button"
                onClick={() => setLang('bn')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  lang === 'bn' 
                    ? 'bg-teal-600 text-white shadow-md' 
                    : 'text-white/60 hover:text-white'
                }`}
              >
                বাংলা
              </button>
            </div>
          </div>
          
          {/* Tool Title & Category Badge */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 md:gap-8">
            <div className="flex flex-col items-start gap-4 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-500/15 border border-teal-400/25 text-teal-300 text-xs font-black tracking-[0.1em] uppercase backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
                <span>{lang === 'en' ? 'NBR e-TIN Portal' : 'এনবিআর ই-টিআইএন পোর্টাল'}</span>
              </div>
              
              <div className="space-y-3">
                <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
                  {lang === 'en' ? (
                    <>Apply for NBR <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-teal-100">e-TIN Registration</span></>
                  ) : (
                    <>এনবিআর <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-teal-100">ই-টিআইএন আবেদন পোর্টাল</span></>
                  )}
                </h1>
                <p className="text-slate-300 text-sm sm:text-base font-light opacity-90 max-w-2xl leading-relaxed">
                  {lang === 'en' 
                    ? 'Submit your applicant details to obtain a verified Taxpayer Identification Number complying with Bangladesh NBR rules.'
                    : 'বাংলাদেশ এনবিআর নীতিমালা মেনে ভেরিফাইড করদাতা সনাক্তকরণ নম্বর (e-TIN) পেতে আবেদন করুন।'
                  }
                </p>
              </div>
            </div>
            
            {step <= 3 && (
              <button 
                type="button"
                onClick={handleReset}
                className="px-5 py-3 text-white hover:text-teal-200 hover:bg-white/10 transition-all rounded-2xl bg-white/5 border border-white/10 active:scale-95 text-xs font-bold flex items-center gap-2 cursor-pointer shrink-0 w-full md:w-auto justify-center"
              >
                <RotateCcw size={15} />
                <span>{lang === 'en' ? 'Reset Form' : 'রিসেট করুন'}</span>
              </button>
            )}
          </div>
          
          {/* Form Fill Progress */}
          {step <= 3 && (
            <div className="mt-8 space-y-2 max-w-2xl">
              <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-[0.2em] text-slate-300">
                <span>{lang === 'en' ? 'Filling Progress' : 'পূরণ অগ্রগতি'}</span>
                <span>{progressPercent}%</span>
              </div>
              <div className="h-3 w-full bg-white/10 rounded-full overflow-hidden p-0.5 border border-white/5">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercent}%` }}
                  className="h-full bg-gradient-to-r from-teal-400 to-teal-600 rounded-full shadow-lg shadow-teal-500/20"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Restore Draft Modal Overlay */}
      <AnimatePresence>
        {showRestorePrompt && savedDataToRestore && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-white dark:bg-slate-900 rounded-[2rem] max-w-md w-full p-8 shadow-2xl border border-slate-200/80 dark:border-slate-800"
            >
              <div className="flex items-center gap-3 text-teal-600 dark:text-teal-400 mb-4">
                <Undo className="w-6 h-6 animate-pulse" />
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {lang === 'en' ? 'Restore Draft?' : 'খসড়া পুনরুদ্ধার করবেন?'}
                </h3>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-6 font-medium">
                {lang === 'en' 
                  ? 'We found a saved draft of your TIN application. Would you like to restore it and continue from where you left off?' 
                  : 'আমরা আপনার টিআইএন আবেদনের একটি সংরক্ষিত খসড়া পেয়েছি। আপনি কি এটি পুনরুদ্ধার করে কাজ চালিয়ে যেতে চান?'}
              </p>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handleRestore}
                  className="flex-1 py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-bold transition-all shadow-md active:scale-95 cursor-pointer"
                >
                  {lang === 'en' ? 'Restore' : 'পুনরুদ্ধার করুন'}
                </button>
                <button
                  type="button"
                  onClick={handleDiscard}
                  className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-350 hover:bg-slate-200 dark:hover:bg-slate-750 rounded-xl font-bold transition-all active:scale-95 cursor-pointer"
                >
                  {lang === 'en' ? 'Discard' : 'মুছে ফেলুন'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 relative z-20 -mt-16 sm:-mt-20">
        {/* Step Indicator dots */}
        {step <= 3 && (
          <div className="flex items-center justify-between max-w-sm mx-auto mb-10 px-4 bg-white/60 dark:bg-slate-900/60 backdrop-blur-md py-3.5 rounded-2xl border border-slate-200/50 dark:border-slate-850 shadow-sm">
            {[1, 2, 3].map(num => (
              <div key={num} className="flex items-center flex-1 last:flex-initial">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-xs transition-all ${
                  step === num ? 'bg-teal-650 text-white ring-4 ring-teal-500/10' :
                  step > num ? 'bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400 border border-teal-200/50' :
                  'bg-slate-100 text-slate-500 dark:bg-slate-850 dark:text-slate-400'
                }`}>
                  {num}
                </div>
                {num < 3 && (
                  <div className={`h-0.5 flex-1 mx-3 rounded-full ${step > num ? 'bg-teal-600' : 'bg-slate-250 dark:bg-slate-850'}`} />
                )}
              </div>
            ))}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 md:p-12 shadow-[0_10px_40px_rgba(0,0,0,0.02)] border border-slate-200/60 dark:border-slate-850/80">
            <AnimatePresence mode="wait">
              {/* Step 1: Type Selection */}
              {step === 1 && (
                <motion.div 
                  key="step-1"
                  initial={{ opacity: 0, x: -10 }} 
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                    <UserCheck className="text-teal-600 dark:text-teal-450 w-5 h-5" />
                    {lang === 'en' ? 'Select Taxpayer Type' : 'করদাতার ধরণ নির্বাচন করুন'}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { title: 'Individual (Bangladeshi)', desc: 'For resident citizens holding a valid National ID.', descBn: 'জাতীয় পরিচয়পত্রধারী বাংলাদেশি নাগরিকদের জন্য।' },
                      { title: 'Individual (Foreigner)', desc: 'For foreign nationals working or earning in Bangladesh.', descBn: 'বাংলাদেশে কার্যরত বা আয়ের উৎস আছে এমন বিদেশীদের জন্য।' },
                      { title: 'Partnership Firm', desc: 'Registered or unregistered partnership firms.', descBn: 'নিবন্ধিত বা অনিবন্ধিত অংশীদারি ব্যবসা প্রতিষ্ঠানের জন্য।' },
                      { title: 'Company', desc: 'Private or Public Limited Company registered with RJSC.', descBn: 'আরজেএসসি নিবন্ধিত প্রাইভেট বা পাবলিক লিমিটেড কোম্পানির জন্য।' }
                    ].map(opt => (
                      <button
                        key={opt.title}
                        type="button"
                        onClick={() => handleInputChange('taxpayerType', opt.title)}
                        className={`p-6 rounded-2xl text-left border-2 transition-all duration-300 group cursor-pointer ${
                          formData.taxpayerType === opt.title 
                            ? 'border-teal-650 bg-teal-500/5 dark:bg-teal-950/20' 
                            : 'border-slate-100 dark:border-slate-800/80 hover:border-teal-500/50 bg-white/40 dark:bg-slate-900/40'
                        }`}
                      >
                        <div className={`font-bold text-base mb-2 transition-colors ${formData.taxpayerType === opt.title ? 'text-teal-600 dark:text-teal-400 font-extrabold' : 'text-slate-900 dark:text-white'}`}>
                          {opt.title}
                        </div>
                        <div className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed font-semibold">
                          {lang === 'en' ? opt.desc : opt.descBn}
                        </div>
                      </button>
                    ))}
                  </div>
                  <div className="mt-8 flex justify-end">
                    <button 
                      type="button"
                      onClick={nextStep} 
                      className="px-6 py-3.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md shadow-teal-600/10 active:scale-95"
                    >
                      {lang === 'en' ? 'Continue' : 'পরবর্তী ধাপ'} <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Personal Details */}
              {step === 2 && (
                <motion.div 
                  key="step-2"
                  initial={{ opacity: 0, x: -10 }} 
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-2">
                      <User className="text-teal-650 w-5 h-5" />
                      {lang === 'en' ? 'Applicant Information' : 'আবেদনকারীর বিবরণ'}
                    </h3>
                    <p className="text-slate-400 dark:text-slate-500 text-xs font-semibold">
                      {lang === 'en' ? 'Please provide accurate details matching your official documents.' : 'দয়া করে অফিসিয়াল সনদের সাথে মিল রেখে সঠিক তথ্য দিন।'}
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-slate-550 dark:text-slate-450 mb-2">
                        {lang === 'en' ? 'Full Name (As in NID)' : 'পূর্ণ নাম (এনআইডি অনুযায়ী)'}
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={formData.name}
                          onChange={e => handleInputChange('name', e.target.value)}
                          className="w-full pl-10 pr-4 py-3 bg-white/60 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-550 transition-all font-semibold"
                        />
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                      </div>
                      {errors.name && <p className="text-rose-500 text-[10px] mt-1 font-bold uppercase tracking-wider">{errors.name}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-550 dark:text-slate-450 mb-2">
                        {lang === 'en' ? 'NID / Passport Number' : 'এনআইডি / পাসপোর্ট নম্বর'}
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={formData.nid}
                          onChange={e => handleInputChange('nid', e.target.value)}
                          className="w-full pl-10 pr-4 py-3 bg-white/60 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-550 transition-all font-semibold"
                        />
                        <CreditCard className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                      </div>
                      {errors.nid && <p className="text-rose-500 text-[10px] mt-1 font-bold uppercase tracking-wider">{errors.nid}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-550 dark:text-slate-450 mb-2">
                        {lang === 'en' ? 'Mobile Number' : 'মোবাইল নম্বর'}
                      </label>
                      <div className="relative">
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={e => handleInputChange('phone', e.target.value)}
                          placeholder="e.g. 01712345678"
                          className="w-full pl-10 pr-4 py-3 bg-white/60 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-550 transition-all font-semibold"
                        />
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                      </div>
                      {errors.phone && <p className="text-rose-500 text-[10px] mt-1 font-bold uppercase tracking-wider">{errors.phone}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-550 dark:text-slate-450 mb-2">
                        {lang === 'en' ? 'Email Address' : 'ইমেইল এড্রেস'}
                      </label>
                      <div className="relative">
                        <input
                          type="email"
                          value={formData.email}
                          onChange={e => handleInputChange('email', e.target.value)}
                          className="w-full pl-10 pr-4 py-3 bg-white/60 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-550 transition-all font-semibold"
                        />
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                      </div>
                      {errors.email && <p className="text-rose-500 text-[10px] mt-1 font-bold uppercase tracking-wider">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="mt-8 flex justify-between">
                    <button 
                      type="button"
                      onClick={prevStep} 
                      className="px-5 py-3.5 rounded-xl font-bold text-slate-550 dark:text-slate-350 hover:bg-slate-105 dark:hover:bg-slate-850 transition-all cursor-pointer border border-transparent bg-transparent"
                    >
                      {lang === 'en' ? 'Back' : 'পূর্ববর্তী ধাপ'}
                    </button>
                    <button 
                      type="button"
                      onClick={nextStep} 
                      className="px-6 py-3.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md shadow-teal-600/10 active:scale-95"
                    >
                      {lang === 'en' ? 'Continue' : 'পরবর্তী ধাপ'} <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Income & Location */}
              {step === 3 && (
                <motion.div 
                  key="step-3"
                  initial={{ opacity: 0, x: -10 }} 
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                    <MapPin className="text-teal-650 w-5 h-5" />
                    {lang === 'en' ? 'Source of Income & Location' : 'আয়ের উৎস ও এলাকা বিবরণ'}
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-slate-550 dark:text-slate-450 mb-2">
                        {lang === 'en' ? 'District / City Corporation' : 'জেলা / সিটি কর্পোরেশন'}
                      </label>
                      <select
                        value={formData.district}
                        onChange={e => handleInputChange('district', e.target.value)}
                        className="w-full px-4 py-3 bg-white/70 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-550 transition-all font-semibold appearance-none"
                      >
                        <option value="">{lang === 'en' ? 'Select District' : 'জেলা নির্বাচন করুন'}</option>
                        <option value="Dhaka">Dhaka</option>
                        <option value="Chattogram">Chattogram</option>
                        <option value="Sylhet">Sylhet</option>
                        <option value="Rajshahi">Rajshahi</option>
                        <option value="Khulna">Khulna</option>
                        <option value="Barishal">Barishal</option>
                        <option value="Rangpur">Rangpur</option>
                        <option value="Mymensingh">Mymensingh</option>
                      </select>
                      {errors.district && <p className="text-rose-500 text-[10px] mt-1 font-bold uppercase tracking-wider">{errors.district}</p>}
                    </div>
                    
                    <div>
                      <label className="block text-xs font-bold text-slate-550 dark:text-slate-450 mb-2">
                        {lang === 'en' ? 'Primary Income Source' : 'প্রধান আয়ের উৎস'}
                      </label>
                      <select
                        value={formData.incomeSource}
                        onChange={e => handleInputChange('incomeSource', e.target.value)}
                        className="w-full px-4 py-3 bg-white/70 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-550 transition-all font-semibold appearance-none"
                      >
                        <option value="Service/Salary">{lang === 'en' ? 'Service / Salary' : 'চাকরি / বেতন'}</option>
                        <option value="Profession">{lang === 'en' ? 'Profession (Doctor, Lawyer, Engineer)' : 'পেশা (চিকিৎসক, আইনজীবী, প্রকৌশলী)'}</option>
                        <option value="Business">{lang === 'en' ? 'Business / Retail' : 'ব্যবসা / খুচরা বিক্রয়'}</option>
                        <option value="House Property">{lang === 'en' ? 'House Property Rent' : 'বাড়ি ভাড়া'}</option>
                      </select>
                    </div>

                    {formData.incomeSource === 'Business' && (
                      <div className="md:col-span-2 animate-in fade-in duration-300">
                        <label className="block text-xs font-bold text-slate-550 dark:text-slate-450 mb-2">
                          {lang === 'en' ? 'Trade Name / Business Entity Name' : 'ট্রেড নাম / ব্যবসায়িক প্রতিষ্ঠানের নাম'}
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            value={formData.businessName}
                            onChange={e => handleInputChange('businessName', e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-white/60 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-550 transition-all font-semibold"
                          />
                          <Briefcase className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        </div>
                        {errors.businessName && <p className="text-rose-500 text-[10px] mt-1 font-bold uppercase tracking-wider">{errors.businessName}</p>}
                      </div>
                    )}
                  </div>

                  <div className="pt-6 border-t border-slate-200/50 dark:border-slate-800/50">
                    <div className="flex items-start gap-3 p-4 bg-teal-500/5 rounded-xl border border-teal-500/10 mb-6">
                      <input
                        type="checkbox"
                        id="declaration-cb"
                        className="mt-1 w-4 h-4 rounded border-slate-200/80 bg-transparent text-teal-650 focus:ring-teal-500/30 shrink-0"
                        checked={declaration}
                        onChange={(e) => setDeclaration(e.target.checked)}
                      />
                      <label htmlFor="declaration-cb" className="text-xs font-bold leading-relaxed text-slate-600 dark:text-slate-350 cursor-pointer">
                        {lang === 'en' 
                          ? 'I hereby declare that all the information provided in this TIN registration application is true, accurate, and complete in all aspects.'
                          : 'আমি ঘোষণা করছি যে এই টিআইএন রেজিস্ট্রেশন আবেদনে প্রদত্ত সকল তথ্য আমার জ্ঞানমতে সত্য, সঠিক এবং সম্পূর্ণ।'}
                      </label>
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <button 
                      type="button"
                      onClick={prevStep} 
                      className="px-5 py-3.5 rounded-xl font-bold text-slate-555 dark:text-slate-355 hover:bg-slate-105 dark:hover:bg-slate-850 transition-all cursor-pointer border border-transparent bg-transparent"
                    >
                      {lang === 'en' ? 'Back' : 'পূর্ববর্তী ধাপ'}
                    </button>
                    <button 
                      type="submit"
                      disabled={isSubmitting}
                      className={`px-6 py-3.5 bg-gradient-to-r from-teal-600 to-indigo-650 text-white rounded-xl font-black transition-all flex items-center gap-2 cursor-pointer shadow-md shadow-teal-500/15 ${
                        isSubmitting ? 'opacity-75 cursor-not-allowed' : 'hover:scale-[1.02] active:scale-95'
                      }`}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          <span>{lang === 'en' ? 'Processing...' : 'প্রক্রিয়াকরণ হচ্ছে...'}</span>
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          <span>{lang === 'en' ? 'Submit Application' : 'আবেদন জমা দিন'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 4: Success State */}
              {step === 4 && (
                <motion.div 
                  key="step-4"
                  initial={{ opacity: 0, scale: 0.98 }} 
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                  className="text-center py-6"
                >
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-emerald-100 dark:bg-emerald-950/30 rounded-full mb-6 text-emerald-600 dark:text-emerald-450 border border-emerald-200/50 dark:border-emerald-900/30 shadow-md">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  
                  <h3 className="text-2xl font-black text-slate-905 dark:text-white mb-3">
                    {lang === 'en' ? 'Application Received Successfully!' : 'আবেদন সফলভাবে গৃহীত হয়েছে!'}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm max-w-lg mx-auto mb-8 font-medium leading-relaxed">
                    {lang === 'en' 
                      ? 'Your digital TIN request has been securely processed. An E-Lawyers tax professional will review and submit your documents to NBR and contact you shortly.' 
                      : 'আপনার ডিজিটাল টিআইএন রিকোয়েস্ট সফলভাবে জমা হয়েছে। আমাদের ট্যাক্স বিশেষজ্ঞ এটি এনবিআর-এ সাবমিট করবেন এবং শীঘ্রই আপনার সাথে যোগাযোগ করবেন।'}
                  </p>

                  {/* Summary Statement Panel */}
                  <div className="bg-slate-50 dark:bg-slate-950/50 rounded-3xl p-6 text-left max-w-md mx-auto mb-8 space-y-4 text-xs font-bold border border-slate-200/50 dark:border-slate-900 shadow-inner">
                    <div className="flex justify-between border-b border-slate-205 dark:border-slate-900 pb-2">
                      <span className="text-slate-400 dark:text-slate-500">{lang === 'en' ? 'Reference Number:' : 'রেফারেন্স নম্বর:'}</span>
                      <span className="font-mono text-teal-600 dark:text-teal-400 font-extrabold">{applicationNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400 dark:text-slate-500">{lang === 'en' ? 'Applicant Name:' : 'আবেদনকারীর নাম:'}</span>
                      <span className="text-slate-850 dark:text-slate-200">{formData.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400 dark:text-slate-500">{lang === 'en' ? 'Taxpayer Type:' : 'করদাতার ধরণ:'}</span>
                      <span className="text-slate-850 dark:text-slate-200">{formData.taxpayerType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400 dark:text-slate-500">{lang === 'en' ? 'Mobile Number:' : 'মোবাইল নম্বর:'}</span>
                      <span className="text-slate-850 dark:text-slate-200">{formData.phone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400 dark:text-slate-500">{lang === 'en' ? 'District:' : 'জেলা:'}</span>
                      <span className="text-slate-850 dark:text-slate-200">{formData.district}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button 
                      type="button"
                      onClick={() => {
                        setFormData({
                          taxpayerType: 'Individual (Bangladeshi)',
                          name: '',
                          nid: '',
                          phone: '',
                          email: '',
                          district: '',
                          incomeSource: 'Service/Salary',
                          businessName: ''
                        });
                        setDeclaration(false);
                        setStep(1);
                      }} 
                      className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-750 transition-colors cursor-pointer"
                    >
                      {lang === 'en' ? 'Apply for Another' : 'নতুন আবেদন করুন'}
                    </button>
                    <a 
                      href={lmsUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-white bg-teal-600 hover:bg-teal-700 transition-all text-center no-underline shadow-lg shadow-teal-500/20 active:scale-95"
                    >
                      {lang === 'en' ? 'Check Application Status' : 'আবেদনের স্ট্যাটাস দেখুন'}
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </form>
      </div>

      {/* Helpful compliance notices */}
      {step <= 3 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto w-full">
          <div className="p-5 rounded-2xl bg-teal-500/5 dark:bg-teal-950/10 border border-teal-500/10 dark:border-teal-900/20 flex gap-4 items-start">
            <div className="h-8 w-8 rounded-lg bg-teal-600 flex items-center justify-center shrink-0">
              <Info size={16} className="text-white" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                {lang === 'en' ? 'Mandatory NID' : 'জাতীয় পরিচয়পত্র আবশ্যক'}
              </h4>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed font-semibold">
                {lang === 'en' 
                  ? 'A valid 10, 13, or 17 digit NID number matching NBR verification registers is required for instant approval.'
                  : 'তাৎক্ষণিক ই-টিআইএন অনুমোদনের জন্য এনবিআর ভেরিফিকেশন খাতার সাথে মিলে এমন সঠিক এনআইডি থাকা আবশ্যক।'}
              </p>
            </div>
          </div>
          <div className="p-5 rounded-2xl bg-indigo-500/5 dark:bg-indigo-950/10 border border-indigo-500/10 dark:border-indigo-900/20 flex gap-4 items-start">
            <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center shrink-0">
              <ShieldCheck size={16} className="text-white" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                {lang === 'en' ? 'Safe and Secure' : 'নিরাপদ এবং সুরক্ষিত'}
              </h4>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed font-semibold">
                {lang === 'en' 
                  ? 'Your NID credentials, personal data, and details are secured and transmitted using encrypted channels.'
                  : 'আপনার জাতীয় পরিচয়পত্র, ফোন নম্বর ও ইমেইল এড্রেস সম্পূর্ণ নিরাপদভাবে সুরক্ষিত চ্যানেলে পরিচালনা করা হয়।'}
              </p>
            </div>
          </div>
          <div className="p-5 rounded-2xl bg-amber-500/5 dark:bg-amber-950/10 border border-amber-500/10 dark:border-amber-900/20 flex gap-4 items-start">
            <div className="h-8 w-8 rounded-lg bg-amber-600 flex items-center justify-center shrink-0">
              <AlertTriangle size={16} className="text-white" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                {lang === 'en' ? 'Double TIN Warning' : 'দ্বৈত টিআইএন সতর্কতা'}
              </h4>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed font-semibold">
                {lang === 'en' 
                  ? 'Creating more than one e-TIN for the same individual is a punishable offense under NBR Tax laws.'
                  : 'এনবিআর কর আইন অনুযায়ী এক ব্যক্তির জন্য একাধিক ই-টিআইএন তৈরি করা দণ্ডনীয় অপরাধ।'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
