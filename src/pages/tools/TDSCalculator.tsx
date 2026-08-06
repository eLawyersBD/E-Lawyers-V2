import React, { useState, useMemo } from 'react';
import { 
  Calculator, 
  Percent, 
  Hash, 
  ArrowRightLeft, 
  Info, 
  Copy,
  Check,
  RefreshCw,
  TrendingUp,
  Receipt,
  ChevronRight,
  ArrowLeft,
  ShieldAlert,
  Globe
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Helmet } from 'react-helmet-async';

type CalcMode = 'INCLUDING' | 'EXCLUDING' | 'WITHOUT';

interface CalcResult {
  unitPrice: number;
  vatAmount: number;
  taxAmount: number;
  totalPrice: number;
  netPrice: number;
  totalVat: number;
  totalTax: number;
  grandTotal: number;
}

export default function TDSCalculator() {
  const [lang, setLang] = useState<'en' | 'bn'>('en');
  const [mode, setMode] = useState<CalcMode>('INCLUDING');
  const [inputValue, setInputValue] = useState<string>('100000');
  const [vatRate, setVatRate] = useState<string>('7.5');
  const [taxRate, setTaxRate] = useState<string>('10');
  const [qty, setQty] = useState<string>('1');
  
  // NBR Assistant States
  const [useNbrAssistant, setUseNbrAssistant] = useState<boolean>(true);
  const [category, setCategory] = useState<string>('professional');
  const [hasTin, setHasTin] = useState<boolean>(true);

  const [copied, setCopied] = useState(false);

  // Determine TDS rates based on Bangladesh NBR tax law
  const getBaseRate = (cat: string, amt: number): number => {
    switch (cat) {
      case 'contractor':
        if (amt <= 5000000) return 3; // Up to 50 Lakh: 3%
        if (amt <= 20000000) return 4; // 50 Lakh to 2 Crore: 4%
        return 5; // Above 2 Crore: 5%
      case 'rent':
        return 5; // Rent: 5%
      case 'professional':
        return 10; // Professional/Technical: 10%
      case 'commission':
        return 10; // Commission/Brokerage: 10%
      case 'royalty':
        return 10; // Royalty: 10%
      default:
        return 10;
    }
  };

  // Sync NBR Assistant rate to the editable Tax Rate field
  useMemo(() => {
    if (useNbrAssistant) {
      const amt = parseFloat(inputValue) || 0;
      const base = getBaseRate(category, amt);
      const applied = hasTin ? base : base * 1.5;
      setTaxRate(applied.toString());
    }
  }, [useNbrAssistant, category, hasTin, inputValue]);

  const results = useMemo((): CalcResult => {
    const val = parseFloat(inputValue) || 0;
    const vr = (parseFloat(vatRate) || 0) / 100;
    const tr = (parseFloat(taxRate) || 0) / 100;
    const q = parseFloat(qty) || 1;

    let unitPrice = 0;
    let vatAmount = 0;
    let taxAmount = 0;
    let totalPrice = 0;
    let netPrice = 0;

    if (mode === 'INCLUDING') {
      // Input includes both VAT & AIT/TDS
      totalPrice = val;
      // Formula: totalPrice = unitPrice * (1 + vr + tr)
      const basePrice = totalPrice / (1 + vr + tr);
      vatAmount = basePrice * vr;
      taxAmount = basePrice * tr;
      unitPrice = basePrice;
      netPrice = basePrice; // Base price is Net Price before taxes
    } else if (mode === 'EXCLUDING') {
      // Input is base price (excluding VAT, before TDS is deducted)
      unitPrice = val;
      vatAmount = unitPrice * vr;
      taxAmount = unitPrice * tr;
      totalPrice = unitPrice + vatAmount; // Total transaction value
      netPrice = unitPrice - taxAmount; // Net payout to supplier
    } else {
      // Input is the Net Payout (without Tax & VAT)
      netPrice = val;
      // Formula: netPrice = unitPrice * (1 - tr)
      const basePrice = netPrice / (1 - tr);
      vatAmount = basePrice * vr;
      taxAmount = basePrice * tr;
      unitPrice = basePrice;
      totalPrice = basePrice + vatAmount;
    }

    return {
      unitPrice,
      vatAmount,
      taxAmount,
      totalPrice,
      netPrice,
      totalVat: vatAmount * q,
      totalTax: taxAmount * q,
      grandTotal: totalPrice * q
    };
  }, [mode, inputValue, vatRate, taxRate, qty]);

  const handleCopy = () => {
    const text = lang === 'en' ? `
TDS & VAT Calculation Report (NBR Compliant)
--------------------------------------------
Calculation Mode: ${mode}
Payment Category: ${useNbrAssistant ? category.toUpperCase() : 'MANUAL'}
Recipient TIN Status: ${useNbrAssistant ? (hasTin ? 'Valid e-TIN' : 'No e-TIN (50% Penalty)') : 'N/A'}
Gross Amount: BDT ${results.totalPrice.toFixed(2)}
VAT Rate: ${vatRate}% (BDT ${results.totalVat.toFixed(2)})
TDS Rate: ${taxRate}% (BDT ${results.totalTax.toFixed(2)})
Quantity: ${qty}
Net Payout Amount: BDT ${(results.netPrice * (parseFloat(qty) || 1)).toFixed(2)}
Grand Total (Incl. VAT): BDT ${results.grandTotal.toFixed(2)}
    `.trim() : `
টিডিএস ও ভ্যাট হিসাব রিপোর্ট (এনবিআর অনুবর্তী)
--------------------------------------------
হিসাবের মোড: ${mode === 'INCLUDING' ? 'কর ও ভ্যাটসহ' : mode === 'EXCLUDING' ? 'ভ্যাট ছাড়া' : 'নেট পরিশোধযোগ্য'}
ব্যয়ের খাত: ${useNbrAssistant ? category : 'ম্যানুয়াল'}
আয়কর স্ট্যাটাস: ${useNbrAssistant ? (hasTin ? 'বৈধ ই-টিআইএন' : 'টিআইএন ছাড়া (৫০% জরিমানা)') : 'প্রযোজ্য নয়'}
মোট মূল্য: BDT ${results.totalPrice.toFixed(2)}
ভ্যাট হার: ${vatRate}% (BDT ${results.totalVat.toFixed(2)})
উৎসে কর কর্তন (TDS): ${taxRate}% (BDT ${results.totalTax.toFixed(2)})
পরিমাণ: ${qty}
নেট পরিশোধযোগ্য পরিমাণ: BDT ${(results.netPrice * (parseFloat(qty) || 1)).toFixed(2)}
সর্বমোট মূল্য (ভ্যাটসহ): BDT ${results.grandTotal.toFixed(2)}
    `.trim();

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const reset = () => {
    setInputValue('100000');
    setVatRate('7.5');
    setTaxRate('10');
    setQty('1');
    setCategory('professional');
    setHasTin(true);
    setUseNbrAssistant(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 transition-colors duration-300 pb-20 flex flex-col gap-12">
      <Helmet>
        <title>{lang === 'en' ? 'TDS & VAT Calculator Bangladesh | NBR TDS Calculator 2026' : 'টিডিএস ও ভ্যাট ক্যালকুলেটর | উৎসে কর কর্তন হিসাব ২০২৬'}</title>
        <meta name="description" content={lang === 'en' ? 'Calculate Tax Deducted at Source (TDS) & VAT under Bangladesh NBR regulations. Supports different payment categories (contracts, rent, professional services).' : 'বাংলাদেশ এনবিআর নিয়মাবলী অনুযায়ী উৎসে কর কর্তন (টিডিএস) ও ভ্যাট হিসাব করুন। ঠিকাদার, বাড়ি ভাড়া, পেশাদার সেবাসহ বিভিন্ন খাতের জন্য প্রযোজ্য।'} />
        <meta name="keywords" content="TDS calculator Bangladesh, AIT calculator Bangladesh, NBR TDS rates, tax deducted at source, VAT and TDS calculator, BD tax calculator" />
        <link rel="canonical" href="https://elawyersbd.com/tools/tds-calc" />
        <meta property="og:title" content={lang === 'en' ? 'TDS & VAT Calculator Bangladesh | E-Lawyers' : 'টিডিএস ও ভ্যাট ক্যালকুলেটর | ই-লয়ার্স'} />
        <meta property="og:description" content={lang === 'en' ? 'Calculate NBR-compliant TDS & VAT for contracts, rent, professional fees in Bangladesh.' : 'বাংলাদেশে চুক্তিনামা, ভাড়া, ও পেশাদার ফি-র জন্য এনবিআর-অনুমোদিত টিডিএস ও ভ্যাট হিসাব করুন।'} />
        <meta property="og:url" content="https://elawyersbd.com/tools/tds-calc" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://elawyersbd.com/" },
            { "@type": "ListItem", "position": 2, "name": "Resources", "item": "https://elawyersbd.com/resources" },
            { "@type": "ListItem", "position": 3, "name": "TDS & VAT Calculator", "item": "https://elawyersbd.com/tools/tds-calc" }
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
            src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=2000" 
            alt="TDS & VAT Calculator" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-blue-950/80 to-slate-900/90 transition-colors duration-500"></div>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '36px 36px' }} />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 md:pt-10">
          {/* Breadcrumbs & Language Switcher row */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-5 md:mb-12 pb-4 md:pb-6 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Link 
                to="/resources"
                className="group flex items-center gap-2 text-slate-300 hover:text-blue-300 transition-colors text-sm font-bold no-underline"
              >
                <div className="p-1.5 rounded-lg bg-white/10 border border-white/10 group-hover:border-blue-500/30 group-hover:bg-blue-500/10 transition-all">
                  <ArrowLeft size={14} className="text-white" />
                </div>
                <span>{lang === 'en' ? 'Back to Resources' : 'রিসোর্সে ফিরে যান'}</span>
              </Link>
              <ChevronRight size={14} className="text-white/30" />
              <span className="hidden sm:inline text-slate-400 text-sm font-medium">
                {lang === 'en' ? 'TDS & VAT Calculator' : 'টিডিএস ও ভ্যাট ক্যালকুলেটর'}
              </span>
            </div>
            
            {/* Language Selector */}
            <div className="flex p-1 rounded-xl bg-white/10 border border-white/10 backdrop-blur-md shadow-sm">
              <button 
                type="button"
                onClick={() => setLang('en')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  lang === 'en' 
                    ? 'bg-blue-600 text-white shadow-md' 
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
                    ? 'bg-blue-600 text-white shadow-md' 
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
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/15 border border-blue-400/25 text-blue-300 text-xs font-black tracking-[0.1em] uppercase backdrop-blur-sm">
                <Calculator size={12} className="text-blue-300" />
                <span>{lang === 'en' ? 'NBR Compliance' : 'এনবিআর কর নির্দেশিকা'}</span>
              </div>
              
              <div className="space-y-3">
                <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
                  TDS & VAT <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-blue-100">Calculator</span>
                </h1>
                <p className="text-slate-300 text-sm sm:text-base font-light opacity-90 max-w-2xl leading-relaxed">
                  {lang === 'en' 
                    ? 'Accurate computation for VAT and Income Tax (TDS/AIT) based on NBR schedules and rules.'
                    : 'এনবিআর নির্ধারিত বিধি ও নির্দেশিকা অনুযায়ী ভ্যাট এবং উৎসে আয়কর (টিডিএস) হিসাবের জন্য সঠিক ক্যালকুলেটর।'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-4 shrink-0 w-full md:w-auto justify-start md:justify-end">
              <button 
                type="button"
                onClick={reset} 
                className="flex items-center gap-2 px-5 py-3 text-white hover:text-blue-200 hover:bg-white/10 transition-all rounded-2xl bg-white/5 border border-white/10 active:scale-95 text-xs font-bold cursor-pointer"
              >
                <RefreshCw size={12} />
                <span>{lang === 'en' ? 'Reset Fields' : 'রিসেট করুন'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 relative z-20 -mt-16 sm:-mt-20 flex flex-col gap-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
          
          {/* Left Column: Inputs & Assistant */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* NBR Tax Rate Assistant */}
            <section className="rounded-[2rem] border border-slate-200/80 dark:border-slate-800/80 bg-white/40 dark:bg-slate-900/40 backdrop-blur-2xl p-6 shadow-sm space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-2">
                  <ShieldAlert size={14} className="text-blue-500" />
                  {lang === 'en' ? '1. NBR Tax Assistant' : '১. এনবিআর কর অ্যাসিস্ট্যান্ট'}
                </h2>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    {lang === 'en' ? 'Use Assistant' : 'সহকারী ব্যবহার করুন'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setUseNbrAssistant(!useNbrAssistant)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 focus:outline-none ${
                      useNbrAssistant ? 'bg-blue-600' : 'bg-slate-200 dark:bg-slate-700'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ${
                        useNbrAssistant ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {useNbrAssistant ? (
                  <motion.div
                    key="nbr-assistant"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4 overflow-hidden"
                  >
                    <div>
                      <label className="block text-xs font-bold text-slate-550 dark:text-slate-400 mb-2">
                        {lang === 'en' ? 'Payment Category' : 'পেমেন্ট বা ব্যয়ের খাত'}
                      </label>
                      <select
                        value={category}
                        onChange={e => setCategory(e.target.value)}
                        className="w-full px-4 py-3 bg-white/70 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-semibold appearance-none"
                      >
                        <option value="professional">{lang === 'en' ? 'Professional / Technical Service (Sec 86)' : 'পেশাদার ও কারিগরি সেবা (ধারা ৮৬)'}</option>
                        <option value="contractor">{lang === 'en' ? 'Contractor / Goods Supply (Sec 89)' : 'কন্ট্রাক্টর / পণ্য সরবরাহ (ধারা ৮৯)'}</option>
                        <option value="rent">{lang === 'en' ? 'House Rent / Office Rent (Sec 74)' : 'বাড়ি বা অফিস ভাড়া (ধারা ৭৪)'}</option>
                        <option value="commission">{lang === 'en' ? 'Commission / Brokerage (Sec 93)' : 'কমিশন / ব্রোকারেজ (ধারা ৯৩)'}</option>
                        <option value="royalty">{lang === 'en' ? 'Royalty / Tech Know-how (Sec 87)' : 'রয়্যালটি ও টেকনিক্যাল নো-হাউ (ধারা ৮৭)'}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-550 dark:text-slate-400 mb-2">
                        {lang === 'en' ? 'Recipient TIN Status' : 'গ্রহীতার টিআইএন (TIN) স্ট্যাটাস'}
                      </label>
                      <div className="flex gap-4">
                        <button
                          type="button"
                          onClick={() => setHasTin(true)}
                          className={`flex-1 py-3 rounded-xl font-bold transition-all border-2 text-xs cursor-pointer ${
                            hasTin 
                              ? 'border-blue-600 bg-blue-500/5 text-blue-700 dark:text-blue-400 dark:border-blue-500' 
                              : 'border-slate-200 dark:border-slate-800 text-slate-400 bg-transparent'
                          }`}
                        >
                          {lang === 'en' ? 'Valid e-TIN Submitted' : 'বৈধ ই-টিআইএন রয়েছে'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setHasTin(false)}
                          className={`flex-1 py-3 rounded-xl font-bold transition-all border-2 text-xs cursor-pointer ${
                            !hasTin 
                              ? 'border-blue-600 bg-blue-500/5 text-blue-700 dark:text-blue-400 dark:border-blue-500' 
                              : 'border-slate-200 dark:border-slate-800 text-slate-400 bg-transparent'
                          }`}
                        >
                          {lang === 'en' ? 'No e-TIN (50% Penalty)' : 'টিআইএন নেই (৫০% জরিমানা)'}
                        </button>
                      </div>
                    </div>

                    {!hasTin && (
                      <div className="p-4 rounded-xl border border-rose-500/20 bg-rose-500/5 flex gap-3 items-start animate-in fade-in duration-300">
                        <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                        <p className="text-[10px] text-rose-700 dark:text-rose-450 leading-relaxed font-semibold">
                          {lang === 'en' 
                            ? 'NBR Rules mandate a 50% penalty increase on the base rate when valid proof of e-TIN or tax return submission is unavailable.'
                            : 'এনবিআর নিয়ম অনুযায়ী, ই-টিআইএন বা আয়কর রিটার্ন দাখিলের প্রমাণ না থাকলে মূল করের হারের ওপর অতিরিক্ত ৫০% জরিমানা কর দিতে হবে।'}
                        </p>
                      </div>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key="manual-rates"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="p-4 rounded-xl bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800/80 flex gap-3 items-start"
                  >
                    <Info className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                    <p className="text-[11px] text-slate-500 dark:text-slate-405 leading-relaxed font-semibold">
                      {lang === 'en'
                        ? 'NBR Assistant is currently disabled. You can manually adjust the VAT and Tax/TDS rates below.'
                        : 'এনবিআর অ্যাসিস্ট্যান্ট নিষ্ক্রিয় রয়েছে। আপনি নিচে ম্যানুয়ালি পছন্দমতো ভ্যাট এবং ট্যাক্স/টিডিএস হার দিতে পারবেন।'}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </section>

            {/* Input Values */}
            <section className="rounded-[2rem] border border-slate-200/80 dark:border-slate-800/80 bg-white/40 dark:bg-slate-900/40 backdrop-blur-2xl p-6 shadow-sm space-y-5">
              <h2 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <Hash size={14} className="text-blue-500" />
                {lang === 'en' ? '2. Input Values' : '২. ইনপুট মানসমূহ'}
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-550 dark:text-slate-400 mb-2">
                    {mode === 'INCLUDING' ? (lang === 'en' ? 'Gross Amount (Incl. VAT & Tax)' : 'সর্বমোট টাকা (ভ্যাট ও ট্যাক্স সহ)') : 
                     mode === 'EXCLUDING' ? (lang === 'en' ? 'Base Amount (Excl. VAT, Before Tax)' : 'ভিত্তি মূল্য (ভ্যাট ছাড়া, কর কর্তনের আগে)') : 
                     (lang === 'en' ? 'Net Payout (Supplier Payout)' : 'নেট মূল্য (সব কর্তনের পর)')}
                  </label>
                  <input
                    type="number"
                    value={inputValue}
                    onChange={e => setInputValue(e.target.value)}
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl py-3 px-4 font-bold text-lg text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
                    placeholder="0.00"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-555 dark:text-slate-400 mb-2">
                      {lang === 'en' ? 'VAT Rate (%)' : 'ভ্যাট হার (%)'}
                    </label>
                    <input
                      type="number"
                      value={vatRate}
                      onChange={e => setVatRate(e.target.value)}
                      className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl py-3 px-4 font-semibold text-sm text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-555 dark:text-slate-400 mb-2">
                      {lang === 'en' ? 'TDS/Tax Rate (%)' : 'টিডিএস/ট্যাক্স হার (%)'}
                    </label>
                    <input
                      type="number"
                      value={taxRate}
                      disabled={useNbrAssistant}
                      onChange={e => setTaxRate(e.target.value)}
                      className={`w-full border rounded-xl py-3 px-4 font-semibold text-sm outline-none transition-all ${
                        useNbrAssistant 
                          ? 'bg-slate-50 dark:bg-slate-800/50 border-slate-100 dark:border-slate-800 text-slate-400 dark:text-slate-500' 
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-555 dark:text-slate-400 mb-2">
                    {lang === 'en' ? 'Quantity' : 'পরিমাণ'}
                  </label>
                  <input
                    type="number"
                    value={qty}
                    onChange={e => setQty(e.target.value)}
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl py-3 px-4 font-semibold text-sm text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
                    min="1"
                  />
                </div>
              </div>
            </section>

            {/* Calculation Mode */}
            <section className="rounded-[2rem] border border-slate-200/80 dark:border-slate-800/80 bg-white/40 dark:bg-slate-900/40 backdrop-blur-2xl p-6 shadow-sm">
              <h2 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                <ArrowRightLeft size={14} className="text-blue-500" />
                {lang === 'en' ? '3. Calculation Mode' : '৩. হিসাবের মোড'}
              </h2>
              
              <div className="space-y-2">
                {[
                  { id: 'INCLUDING', label_en: 'Including Tax & VAT', label_bn: 'কর ও ভ্যাট সহ', desc_en: 'Input matches total payment', desc_bn: 'ইনপুট মোট পরিশোধের সমতুল্য' },
                  { id: 'EXCLUDING', label_en: 'Excluding VAT (Base Price)', label_bn: 'ভ্যাট ছাড়া (মূল দাম)', desc_en: 'Base price before VAT and TDS deductions', desc_bn: 'ভ্যাট ও উৎসে কর কর্তনের আগের দাম' },
                  { id: 'WITHOUT', label_en: 'Net Price (Supplier Payout)', label_bn: 'নেট মূল্য (সরবরাহকারীর পাওনা)', desc_en: 'Supplier takes home this exact net amount', desc_bn: 'সরবরাহকারী কর বাদ দিয়ে এই অর্থ পাবেন' }
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMode(m.id as CalcMode)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-300 group flex items-center justify-between ${
                      mode === m.id 
                        ? 'border-blue-500 bg-blue-500/5 dark:bg-blue-950/20 shadow-sm' 
                        : 'border-slate-100 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-900 bg-white/40 dark:bg-slate-900/40'
                    }`}
                  >
                    <div>
                      <div className={`font-bold text-xs mb-0.5 transition-colors ${mode === m.id ? 'text-blue-600 dark:text-blue-400' : 'text-slate-700 dark:text-slate-300'}`}>
                        {lang === 'en' ? m.label_en : m.label_bn}
                      </div>
                      <div className="text-[10px] font-medium text-slate-400 dark:text-slate-500">
                        {lang === 'en' ? m.desc_en : m.desc_bn}
                      </div>
                    </div>
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${
                      mode === m.id ? 'border-blue-500 bg-blue-500' : 'border-slate-200 dark:border-slate-700'
                    }`}>
                      {mode === m.id && <Check size={10} className="text-white" />}
                    </div>
                  </button>
                ))}
              </div>
            </section>
          </div>
          
          {/* Right Column: Results */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Output Display Card */}
            <section className="rounded-[2.5rem] border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900 p-8 shadow-sm flex flex-col justify-between">
              
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-2">
                  <Receipt size={14} className="text-blue-500" />
                  {lang === 'en' ? '4. Calculation Results' : '৪. হিসাবের ফলাফল'}
                </h2>
                <button 
                  type="button"
                  onClick={handleCopy}
                  className="flex items-center gap-2 px-4 py-2 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700 rounded-xl text-xs font-bold transition-all active:scale-95 cursor-pointer"
                >
                  {copied ? <Check size={13} className="text-green-500" /> : <Copy size={13} className="text-blue-500" />}
                  <span>{copied ? (lang === 'en' ? 'Copied' : 'কপি হয়েছে') : (lang === 'en' ? 'Copy Report' : 'রিপোর্ট কপি করুন')}</span>
                </button>
              </div>

              <div className="space-y-6">
                
                {/* Total Payable Main Card */}
                <div className="relative rounded-3xl p-8 text-white overflow-hidden shadow-md">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-indigo-700" />
                  <div className="absolute top-0 right-0 p-8 opacity-10 rotate-12">
                    <Calculator size={140} />
                  </div>
                  <div className="relative z-10">
                    <p className="text-blue-100 text-xs font-bold uppercase tracking-widest mb-3">
                      {lang === 'en' ? 'Grand Total (Incl. VAT & Tax)' : 'সর্বমোট প্রদেয় মূল্য (ভ্যাট ও ট্যাক্স সহ)'}
                    </p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl opacity-75 font-semibold">BDT</span>
                      <span className="text-4xl sm:text-5xl font-black tracking-tight">
                        {results.grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Sub-totals Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-white/60 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-800 shadow-sm group hover:border-blue-200 dark:hover:border-blue-900 transition-colors">
                    <p className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1">
                      {lang === 'en' ? 'Total VAT Amount' : 'মোট ভ্যাট পরিমাণ'}
                    </p>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-[10px] text-slate-400 font-bold">BDT</span>
                      <span className="text-2xl font-black text-slate-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {results.totalVat.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 rounded-2xl bg-white/60 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-800 shadow-sm group hover:border-blue-200 dark:hover:border-blue-900 transition-colors">
                    <p className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1">
                      {lang === 'en' ? 'Total Tax (TDS)' : 'মোট কর কর্তন (টিডিএস)'}
                    </p>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-[10px] text-slate-400 font-bold">BDT</span>
                      <span className="text-2xl font-black text-slate-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {results.totalTax.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Detailed Breakdown List */}
                <div className="space-y-1 bg-slate-50/50 dark:bg-slate-900/30 p-3 rounded-2xl border border-slate-200/50 dark:border-slate-800/50">
                  {[
                    { 
                      label: lang === 'en' ? 'Unit Price (Excl. VAT)' : 'ইউনিট মূল্য (ভ্যাট ছাড়া)', 
                      value: results.unitPrice, 
                      color: 'text-slate-700 dark:text-slate-300' 
                    },
                    { 
                      label: lang === 'en' ? 'VAT per Unit' : 'প্রতি ইউনিটে ভ্যাট', 
                      value: results.vatAmount, 
                      color: 'text-blue-600 dark:text-blue-400', 
                      prefix: '+' 
                    },
                    { 
                      label: lang === 'en' ? 'Tax (TDS) per Unit' : 'প্রতি ইউনিটে কর (TDS)', 
                      value: results.taxAmount, 
                      color: 'text-indigo-600 dark:text-indigo-400', 
                      prefix: '-' 
                    },
                    { 
                      label: lang === 'en' ? 'Net Price (Supplier Payout)' : 'নেট মূল্য (সরবরাহকারীর পরিশোধ)', 
                      value: results.netPrice, 
                      color: 'text-emerald-600 dark:text-emerald-400', 
                      isBold: true 
                    }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/50 dark:hover:bg-slate-900/50 transition-colors">
                      <span className="text-xs font-bold text-slate-500 dark:text-slate-400">{item.label}</span>
                      <div className={`text-sm font-black ${item.color} flex items-center gap-1`}>
                        <span className="text-[9px] opacity-60">BDT</span>
                        <span>{item.prefix}{item.value.toFixed(2)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Info Message Footer */}
            <div className="mt-8">
              <div className="bg-blue-50/40 dark:bg-blue-950/10 rounded-2xl p-4 border border-blue-100/50 dark:border-blue-950 flex gap-3.5 items-start">
                <div className="p-1.5 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-400 shrink-0">
                  <Info size={16} />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-blue-950 dark:text-blue-300 mb-0.5">
                    {lang === 'en' ? 'Calculation Methodology' : 'হিসাব প্রণালী'}
                  </p>
                  <p className="text-[10px] font-semibold text-blue-800/90 dark:text-blue-400/80 leading-relaxed">
                    {mode === 'INCLUDING' 
                      ? (lang === 'en' 
                          ? 'VAT is computed on base price excluding VAT. Tax (TDS) is calculated on the same base price.' 
                          : 'ভ্যাট নির্ধারণ করা হয় ভ্যাট ব্যতীত বেস মূল্যের ওপর। আয়কর (TDS) একই বেস মূল্যের ওপর কাটা হয়।')
                      : mode === 'EXCLUDING' 
                      ? (lang === 'en' 
                          ? 'VAT and Tax (TDS) are calculated based on the base price provided.' 
                          : 'ভ্যাট এবং ট্যাক্স সরাসরি প্রদত্ত বেস মূল্যের ওপর হিসাব করা হয়।')
                      : (lang === 'en' 
                          ? 'The values are back-calculated such that: Net Price = Total Price - VAT - Tax.' 
                          : 'নেট মূল্যের ওপর ভিত্তি করে বিপরীত হিসাব: নেট মূল্য = মোট মূল্য - ভ্যাট - ট্যাক্স।')
                    }
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}