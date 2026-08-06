import React, { useState, useMemo } from 'react';
import { 
  Calculator, Info, AlertCircle, CheckCircle2, TrendingUp, DollarSign,
  User, MapPin, Percent, Download, Printer, ArrowLeft, ChevronRight, HelpCircle,
  ToggleLeft, ShieldAlert, Sparkles, Scale
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

export default function TaxRebateCalculator() {
  const [lang, setLang] = useState<'en' | 'bn'>('en');
  const [system, setSystem] = useState<'proposed' | 'previous'>('proposed');
  
  // Profile settings
  const [category, setCategory] = useState<'General' | 'Female' | 'Disabled' | 'FreedomFighter'>('General');
  const [dependents, setDependents] = useState<number>(0);
  const [isNewTaxpayer, setIsNewTaxpayer] = useState<boolean>(false);
  const [location, setLocation] = useState<'DhakaChattogram' | 'OtherCity' | 'NonCity'>('DhakaChattogram');
  
  // Income and Investments
  const [taxableIncome, setTaxableIncome] = useState<number>(800000);
  const [dps, setDps] = useState<number>(60000);
  const [insurance, setInsurance] = useState<number>(50000);
  const [stocks, setStocks] = useState<number>(100000);
  const [govSecurities, setGovSecurities] = useState<number>(150000);
  const [financialSchemes, setFinancialSchemes] = useState<number>(40000);
  const [providentFund, setProvidentFund] = useState<number>(0);
  const [donations, setDonations] = useState<number>(0);

  // Constants
  const CAPS = {
    dps: 120000,
    govSecurities: 500000,
    financialSchemes: 500000,
  };

  // 1. Proposed Framework Calculation (AY 2026-27)
  const resultsProposed = useMemo(() => {
    let thresholdBase = 375000;
    if (category === 'Female') thresholdBase = 425000;
    else if (category === 'Disabled') thresholdBase = 500000;
    else if (category === 'FreedomFighter') thresholdBase = 525000;

    const threshold = thresholdBase + dependents * 50000;
    let remainingIncome = taxableIncome;
    let grossTax = 0;
    const slabs = [];

    // Demographic Threshold
    const firstExemptAmount = Math.min(remainingIncome, threshold);
    slabs.push({
      label: `On Exemption Threshold`,
      description: `Demographic limit (incl. BDT ${(dependents * 50000).toLocaleString()} for dependents)`,
      taxableAmount: firstExemptAmount,
      rate: 0,
      liability: 0
    });
    remainingIncome -= firstExemptAmount;

    // Proposed slabs:
    // First BDT 3,75,000 @ 0% (after threshold)
    // Next BDT 3,00,000 @ 10%
    // Next BDT 4,00,000 @ 15%
    // Next BDT 5,00,000 @ 20%
    // Next BDT 20,00,000 @ 25%
    // Remaining @ 30%
    const config = [
      { limit: 375000, rate: 0.00, label: 'First BDT 3,75,000' },
      { limit: 300000, rate: 0.10, label: 'Next BDT 3,00,000' },
      { limit: 400000, rate: 0.15, label: 'Next BDT 4,00,000' },
      { limit: 500000, rate: 0.20, label: 'Next BDT 5,00,000' },
      { limit: 2000000, rate: 0.25, label: 'Next BDT 20,00,000' },
      { limit: Infinity, rate: 0.30, label: 'Remaining Balance' }
    ];

    for (const slab of config) {
      if (remainingIncome <= 0) break;
      const amountInSlab = Math.min(remainingIncome, slab.limit);
      const liability = amountInSlab * slab.rate;
      slabs.push({
        label: slab.label,
        description: `@${slab.rate * 100}% on BDT ${amountInSlab.toLocaleString()}`,
        taxableAmount: amountInSlab,
        rate: slab.rate * 100,
        liability: liability
      });
      grossTax += liability;
      remainingIncome -= amountInSlab;
    }

    // Apply Cappings to Investments
    const cappedDps = Math.min(dps, CAPS.dps);
    const cappedGov = Math.min(govSecurities, CAPS.govSecurities);
    const cappedFin = Math.min(financialSchemes, CAPS.financialSchemes);
    
    const actualInvestmentInputSum = cappedDps + insurance + stocks + cappedGov + cappedFin + providentFund + donations;
    const cappedTotalInvestment = Math.min(actualInvestmentInputSum, 750000); // Max Eligible investment is BDT 7.5 Lakh

    // Rebate Calculation
    const threePercentTaxable = taxableIncome * 0.03;
    const maxRebateLimit = 750000; // Rebate cap itself is also BDT 7.5 Lakh
    
    // Rebate rate is 10%
    const rebateFromInvestment = cappedTotalInvestment * 0.10;
    const rebate = Math.min(rebateFromInvestment, threePercentTaxable, maxRebateLimit);

    // Minimum Tax: BDT 1,000 for New Taxpayers, BDT 5,000 for General
    const minTax = isNewTaxpayer ? 1000 : 5000;

    let netTaxPayable = Math.max(0, grossTax - rebate);
    if (taxableIncome > threshold && netTaxPayable > 0 && netTaxPayable < minTax) {
      netTaxPayable = minTax;
    }

    const requiredInvestment = rebate > 0 ? Math.min(threePercentTaxable, maxRebateLimit) / 0.10 : 0;
    const shortfall = Math.max(0, requiredInvestment - actualInvestmentInputSum);
    const percentProgress = Math.min(100, (actualInvestmentInputSum / (requiredInvestment || 1)) * 100);

    return {
      threshold,
      grossTax,
      slabs,
      rebate,
      netTaxPayable,
      minTax,
      actualInvestment: actualInvestmentInputSum,
      cappedTotalInvestment,
      requiredInvestment,
      shortfall,
      percentProgress,
      isExceededDps: dps > CAPS.dps,
      isExceededGov: govSecurities > CAPS.govSecurities,
      isExceededFin: financialSchemes > CAPS.financialSchemes,
      isExceededTotal: actualInvestmentInputSum > 750000
    };
  }, [category, dependents, taxableIncome, isNewTaxpayer, dps, insurance, stocks, govSecurities, financialSchemes, providentFund, donations]);

  // 2. Previous Framework Calculation (AY 2025-26)
  const resultsPrevious = useMemo(() => {
    let thresholdBase = 350000;
    if (category === 'Female') thresholdBase = 400000;
    else if (category === 'Disabled') thresholdBase = 475000;
    else if (category === 'FreedomFighter') thresholdBase = 500000;

    const threshold = thresholdBase + dependents * 50000;
    let remainingIncome = taxableIncome;
    let grossTax = 0;
    const slabs = [];

    // Demographic Threshold
    const firstExemptAmount = Math.min(remainingIncome, threshold);
    slabs.push({
      label: `On Exemption Threshold`,
      description: `Demographic limit (incl. BDT ${(dependents * 50000).toLocaleString()} for dependents)`,
      taxableAmount: firstExemptAmount,
      rate: 0,
      liability: 0
    });
    remainingIncome -= firstExemptAmount;

    // Previous slabs:
    // Next 100,000 @ 5%
    // Next 400,000 @ 10%
    // Next 500,000 @ 15%
    // Next 500,000 @ 20%
    // Rest @ 25%
    const config = [
      { limit: 100000, rate: 0.05, label: 'Next BDT 1,00,000' },
      { limit: 400000, rate: 0.10, label: 'Next BDT 4,00,000' },
      { limit: 500000, rate: 0.15, label: 'Next BDT 5,00,000' },
      { limit: 500000, rate: 0.20, label: 'Next BDT 5,00,000' },
      { limit: Infinity, rate: 0.25, label: 'Remaining Balance' }
    ];

    for (const slab of config) {
      if (remainingIncome <= 0) break;
      const amountInSlab = Math.min(remainingIncome, slab.limit);
      const liability = amountInSlab * slab.rate;
      slabs.push({
        label: slab.label,
        description: `@${slab.rate * 100}% on BDT ${amountInSlab.toLocaleString()}`,
        taxableAmount: amountInSlab,
        rate: slab.rate * 100,
        liability: liability
      });
      grossTax += liability;
      remainingIncome -= amountInSlab;
    }

    // Apply Cappings to Investments (Previous System DPS also capped at BDT 1,20,000)
    const cappedDps = Math.min(dps, CAPS.dps);
    const cappedGov = Math.min(govSecurities, CAPS.govSecurities);
    const cappedFin = Math.min(financialSchemes, CAPS.financialSchemes);

    const actualInvestmentInputSum = cappedDps + insurance + stocks + cappedGov + cappedFin + providentFund + donations;
    const cappedTotalInvestment = Math.min(actualInvestmentInputSum, 1000000); // Previous max eligible investment BDT 10 Lakh

    // Rebate Calculation
    const threePercentTaxable = taxableIncome * 0.03;
    const maxRebateLimit = 1000000; // Rebate cap was BDT 10 Lakh
    
    // Rebate rate is 15%
    const rebateFromInvestment = cappedTotalInvestment * 0.15;
    const rebate = Math.min(rebateFromInvestment, threePercentTaxable, maxRebateLimit);

    // Minimum Tax: location based
    let minTax = 5000;
    if (location === 'OtherCity') minTax = 4000;
    else if (location === 'NonCity') minTax = 3000;

    let netTaxPayable = Math.max(0, grossTax - rebate);
    if (taxableIncome > threshold && netTaxPayable > 0 && netTaxPayable < minTax) {
      netTaxPayable = minTax;
    }

    const requiredInvestment = rebate > 0 ? Math.min(threePercentTaxable, maxRebateLimit) / 0.15 : 0;
    const shortfall = Math.max(0, requiredInvestment - actualInvestmentInputSum);
    const percentProgress = Math.min(100, (actualInvestmentInputSum / (requiredInvestment || 1)) * 100);

    return {
      threshold,
      grossTax,
      slabs,
      rebate,
      netTaxPayable,
      minTax,
      actualInvestment: actualInvestmentInputSum,
      cappedTotalInvestment,
      requiredInvestment,
      shortfall,
      percentProgress,
      isExceededDps: dps > CAPS.dps,
      isExceededGov: govSecurities > CAPS.govSecurities,
      isExceededFin: financialSchemes > CAPS.financialSchemes,
      isExceededTotal: actualInvestmentInputSum > 1000000
    };
  }, [category, dependents, taxableIncome, location, dps, insurance, stocks, govSecurities, financialSchemes, providentFund, donations]);

  const activeResults = system === 'proposed' ? resultsProposed : resultsPrevious;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-BD', {
      style: 'currency',
      currency: 'BDT',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getDifference = () => {
    const diffNet = resultsProposed.netTaxPayable - resultsPrevious.netTaxPayable;
    const diffRebate = resultsProposed.rebate - resultsPrevious.rebate;
    return { diffNet, diffRebate };
  };

  const comparisonDiff = getDifference();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 transition-colors duration-300 pb-20 flex flex-col gap-8">
      <Helmet>
        <title>Income Tax Rebate Calculator Bangladesh 2026 - E-Lawyers</title>
        <meta name="description" content="Calculate your eligible tax rebate on investments and donations in Bangladesh under the Income Tax Act 2023. Plan and optimize your tax liabilities." />
        <meta name="keywords" content="tax rebate calculator, investment tax rebate Bangladesh, income tax rebate calculator, NBR tax rebate, tax slab calculator Bangladesh" />
        <link rel="canonical" href="https://elawyersbd.com/tools/tax-rebate" />
        <meta property="og:title" content="Income Tax Rebate Calculator Bangladesh 2026 - E-Lawyers" />
        <meta property="og:description" content="Calculate your eligible tax rebate on investments and donations in Bangladesh under the Income Tax Act 2023." />
        <meta property="og:url" content="https://elawyersbd.com/tools/tax-rebate" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://elawyersbd.com/" },
            { "@type": "ListItem", "position": 2, "name": "Resources", "item": "https://elawyersbd.com/resources" },
            { "@type": "ListItem", "position": 3, "name": "Tax Rebate Calculator", "item": "https://elawyersbd.com/tools/tax-rebate" }
          ]
        })}</script>
      </Helmet>

      {/* Premium Hero Section */}
      <section className="relative py-12 md:py-20 lg:py-24 overflow-hidden w-full print:hidden">
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1.05 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000" 
            alt="Tax Rebate Calculator" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-amber-950/80 to-slate-900/90 transition-colors duration-500"></div>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-600/15 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '36px 36px' }} />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 md:pt-10">
          {/* Breadcrumbs row */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-5 md:mb-12 pb-4 md:pb-6 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Link 
                to="/resources"
                className="group flex items-center gap-2 text-slate-300 hover:text-amber-300 transition-colors text-sm font-bold no-underline"
              >
                <div className="p-1.5 rounded-lg bg-white/10 border border-white/10 group-hover:border-amber-500/30 group-hover:bg-amber-500/10 transition-all">
                  <ArrowLeft size={14} className="text-white" />
                </div>
                <span>Back to Resources</span>
              </Link>
              <ChevronRight size={14} className="text-white/30" />
              <span className="hidden sm:inline text-slate-400 text-sm font-medium">AY 2026-27 Tax Rebate Calculator</span>
            </div>
          </div>
          
          {/* Tool Title & Category Badge */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 md:gap-8">
            <div className="flex flex-col items-start gap-4 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/25 text-amber-300 text-xs font-black tracking-[0.1em] uppercase backdrop-blur-sm">
                <Percent size={12} className="text-amber-300" />
                <span>Tax Rebate Calculator Upgrade</span>
              </div>
              
              <div className="space-y-3">
                <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
                  AY 2026-27 <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-100">Tax Rebate &amp; Slab Calculator</span>
                </h1>
                <p className="text-slate-300 text-sm sm:text-base font-light opacity-90 max-w-2xl leading-relaxed">
                  Evaluate individual tax rebates and progressive slabs under the proposed FY2026-27 budget compared against the previous tax structure.
                </p>
              </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-2 sm:gap-4 shrink-0 w-full md:w-auto justify-start md:justify-end">
              <button 
                onClick={() => window.print()}
                className="inline-flex items-center justify-center p-3 text-white hover:text-amber-300 hover:bg-white/10 transition-all rounded-2xl bg-white/5 border border-white/10 active:scale-95 shadow-sm cursor-pointer animate-in fade-in"
                title="Print Report"
              >
                <Printer size={18} />
              </button>
              <button 
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-amber-600 hover:bg-amber-500 text-white rounded-2xl text-sm font-bold transition-all shadow-lg shadow-amber-500/20 active:scale-95 cursor-pointer no-underline animate-in fade-in"
              >
                <Download size={16} className="shrink-0" />
                <span>Export PDF Report</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* System Framework Selector Toggle */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 relative z-20 -mt-8 sm:-mt-12">
        <div className="p-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl max-w-2xl mx-auto flex items-center justify-between gap-2">
          <button
            onClick={() => setSystem('previous')}
            className={`flex-1 text-center py-3.5 px-4 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              system === 'previous'
                ? 'bg-slate-100 dark:bg-slate-850 text-amber-600 dark:text-amber-400 border border-slate-200 dark:border-slate-850 shadow-inner'
                : 'text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            Previous System (AY 2025-26)
          </button>
          <button
            onClick={() => setSystem('proposed')}
            className={`flex-1 text-center py-3.5 px-4 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              system === 'proposed'
                ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/20'
                : 'text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <span className="flex items-center justify-center gap-1.5">
              <Sparkles size={12} className="animate-pulse text-amber-200" />
              Proposed FY2026-27 Framework
            </span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Profile & Investment Inputs */}
        <div className="lg:col-span-5 space-y-8 print:hidden">
          
          {/* 1. Taxpayer Profile */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[2rem] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 md:p-8 shadow-sm space-y-6"
          >
            <h2 className="text-sm font-extrabold text-slate-800 dark:text-white flex items-center gap-2">
              <User size={18} className="text-amber-500" />
              1. Taxpayer Profile
            </h2>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Demographics Status</label>
                <select 
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  title="Demographics Category"
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-850 border border-slate-250 dark:border-slate-800 rounded-xl font-bold text-slate-850 dark:text-white outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all appearance-none"
                >
                  <option value="General">General Taxpayer (Men under 65)</option>
                  <option value="Female">Women and Senior Citizens (65+)</option>
                  <option value="Disabled">Third-Gender / Differently-Abled</option>
                  <option value="FreedomFighter">Freedom Fighters &amp; July Warriors</option>
                </select>
              </div>

              {/* Disabled Dependents count */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center pl-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Disabled Dependents</label>
                  <span className="text-[9px] font-bold text-slate-450 italic">+BDT 50,000 exemption per child</span>
                </div>
                <input 
                  type="number"
                  min="0"
                  max="10"
                  value={dependents}
                  onChange={(e) => setDependents(Math.max(0, parseInt(e.target.value) || 0))}
                  placeholder="0"
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-850 border border-slate-250 dark:border-slate-800 rounded-xl font-bold text-slate-850 dark:text-white outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                />
              </div>

              {/* Toggle for location vs new taxpayer selection depending on system */}
              {system === 'previous' ? (
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Location</label>
                  <div className="relative">
                    <select 
                      value={location}
                      onChange={(e) => setLocation(e.target.value as any)}
                      title="Location"
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-850 border border-slate-250 dark:border-slate-800 rounded-xl font-bold text-slate-850 dark:text-white outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all appearance-none"
                    >
                      <option value="DhakaChattogram">Dhaka/Chattogram City Corp (Min BDT 5,000)</option>
                      <option value="OtherCity">Other City Corp (Min BDT 4,000)</option>
                      <option value="NonCity">Non-City Area (Min BDT 3,000)</option>
                    </select>
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-850/50 border border-slate-200 dark:border-slate-800 rounded-xl transition-all">
                  <input
                    type="checkbox"
                    id="new-taxpayer"
                    checked={isNewTaxpayer}
                    onChange={(e) => setIsNewTaxpayer(e.target.checked)}
                    className="w-4.5 h-4.5 text-amber-500 rounded focus:ring-amber-500/20"
                  />
                  <label htmlFor="new-taxpayer" className="flex flex-col cursor-pointer select-none">
                    <span className="text-xs font-bold text-slate-850 dark:text-white">Are you a New Taxpayer?</span>
                    <span className="text-[9px] text-slate-450 font-medium">Reduces minimum tax threshold to BDT 1,000</span>
                  </label>
                </div>
              )}

              <div className="space-y-1.5">
                <div className="flex justify-between items-center pl-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Taxable Annual Income</label>
                  <div className="group relative cursor-pointer">
                    <HelpCircle size={14} className="text-slate-400" />
                    <div className="absolute bottom-full right-0 mb-2 w-56 bg-slate-800 text-white text-[10px] p-2.5 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-20 font-medium leading-relaxed shadow-lg">
                      Your gross annual taxable income (after standard exclusions like 1/3 of salary or BDT 3,50,000, whichever is lower, is deducted for salary workers).
                    </div>
                  </div>
                </div>
                <div className="relative">
                  <input 
                    type="number"
                    value={taxableIncome || ''}
                    onChange={(e) => setTaxableIncome(parseFloat(e.target.value) || 0)}
                    placeholder="0"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-850 border border-slate-250 dark:border-slate-800 rounded-xl font-mono text-base font-bold text-slate-850 dark:text-white outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                  />
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                </div>
              </div>
            </div>
          </motion.section>

          {/* 2. Investments */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-[2rem] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 md:p-8 shadow-sm space-y-6"
          >
            <h2 className="text-sm font-extrabold text-slate-800 dark:text-white flex items-center gap-2">
              <TrendingUp size={18} className="text-amber-500" />
              2. Annual Investments
            </h2>

            <div className="space-y-5">
              {/* DPS Input */}
              <div className="space-y-1">
                <div className="flex justify-between items-baseline pl-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Deposit Pension Scheme (DPS)</label>
                  {dps > CAPS.dps && (
                    <span className="text-[8px] font-black text-amber-500 bg-amber-500/10 px-1.5 py-0.5 rounded flex items-center gap-0.5 animate-pulse">
                      <AlertCircle size={8} /> Capped at BDT 1,20k
                    </span>
                  )}
                </div>
                <div className="relative">
                  <input 
                    type="number"
                    value={dps || ''}
                    onChange={(e) => setDps(parseFloat(e.target.value) || 0)}
                    placeholder="0"
                    className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-855 border rounded-xl font-mono text-sm font-bold text-slate-850 dark:text-white outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all ${dps > CAPS.dps ? 'border-amber-500' : 'border-slate-250 dark:border-slate-800'}`}
                  />
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                </div>
              </div>

              {/* Life Insurance */}
              <div className="space-y-1">
                <div className="flex justify-between items-baseline pl-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Life Insurance Premium</label>
                  <span className="text-[8px] font-bold text-slate-450 italic">Up to 10% of policy value</span>
                </div>
                <div className="relative">
                  <input 
                    type="number"
                    value={insurance || ''}
                    onChange={(e) => setInsurance(parseFloat(e.target.value) || 0)}
                    placeholder="0"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-855 border border-slate-250 dark:border-slate-800 rounded-xl font-mono text-sm font-bold text-slate-850 dark:text-white outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                  />
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                </div>
              </div>

              {/* Stocks Market */}
              <div className="space-y-1">
                <div className="flex justify-between items-baseline pl-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Stock Market (Listed Securities)</label>
                  <span className="text-[8px] font-bold text-slate-450 italic">No category sub-limit</span>
                </div>
                <div className="relative">
                  <input 
                    type="number"
                    value={stocks || ''}
                    onChange={(e) => setStocks(parseFloat(e.target.value) || 0)}
                    placeholder="0"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-855 border border-slate-250 dark:border-slate-800 rounded-xl font-mono text-sm font-bold text-slate-850 dark:text-white outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                  />
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                </div>
              </div>

              {/* Government Securities */}
              <div className="space-y-1">
                <div className="flex justify-between items-baseline pl-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Gov Securities (Bonds/Sanchayapatra)</label>
                  {govSecurities > CAPS.govSecurities && (
                    <span className="text-[8px] font-black text-amber-500 bg-amber-500/10 px-1.5 py-0.5 rounded flex items-center gap-0.5 animate-pulse">
                      <AlertCircle size={8} /> Capped at BDT 5,00k
                    </span>
                  )}
                </div>
                <div className="relative">
                  <input 
                    type="number"
                    value={govSecurities || ''}
                    onChange={(e) => setGovSecurities(parseFloat(e.target.value) || 0)}
                    placeholder="0"
                    className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-855 border rounded-xl font-mono text-sm font-bold text-slate-850 dark:text-white outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all ${govSecurities > CAPS.govSecurities ? 'border-amber-500' : 'border-slate-250 dark:border-slate-800'}`}
                  />
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                </div>
              </div>

              {/* Financial Schemes */}
              <div className="space-y-1">
                <div className="flex justify-between items-baseline pl-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Financial Schemes (Mutual Funds/ETFs)</label>
                  {financialSchemes > CAPS.financialSchemes && (
                    <span className="text-[8px] font-black text-amber-500 bg-amber-500/10 px-1.5 py-0.5 rounded flex items-center gap-0.5 animate-pulse">
                      <AlertCircle size={8} /> Capped at BDT 5,00k
                    </span>
                  )}
                </div>
                <div className="relative">
                  <input 
                    type="number"
                    value={financialSchemes || ''}
                    onChange={(e) => setFinancialSchemes(parseFloat(e.target.value) || 0)}
                    placeholder="0"
                    className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-855 border rounded-xl font-mono text-sm font-bold text-slate-850 dark:text-white outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all ${financialSchemes > CAPS.financialSchemes ? 'border-amber-500' : 'border-slate-250 dark:border-slate-800'}`}
                  />
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                </div>
              </div>

              {/* Provident Fund */}
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Provident Fund Contribution</label>
                <div className="relative">
                  <input 
                    type="number"
                    value={providentFund || ''}
                    onChange={(e) => setProvidentFund(parseFloat(e.target.value) || 0)}
                    placeholder="0"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-855 border border-slate-250 dark:border-slate-800 rounded-xl font-mono text-sm font-bold text-slate-850 dark:text-white outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                  />
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                </div>
              </div>

              {/* Donations */}
              <div className="space-y-1">
                <div className="flex justify-between items-baseline pl-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Donations &amp; Welfare (Charitable)</label>
                  <span className="text-[8px] font-bold text-slate-450 italic">
                    {system === 'proposed' ? 'Expanded (11 new orgs)' : 'Standard list'}
                  </span>
                </div>
                <div className="relative">
                  <input 
                    type="number"
                    value={donations || ''}
                    onChange={(e) => setDonations(parseFloat(e.target.value) || 0)}
                    placeholder="0"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-855 border border-slate-250 dark:border-slate-800 rounded-xl font-mono text-sm font-bold text-slate-850 dark:text-white outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                  />
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                </div>
              </div>
            </div>
          </motion.section>
        </div>

        {/* Right Column: Rebate Calculations & Optimization Output */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* COMPARATIVE ANALYSIS SUMMARY PANEL */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[2rem] border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 md:p-8 shadow-xl space-y-6 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full blur-xl pointer-events-none" />
            <h3 className="font-extrabold text-slate-800 dark:text-white text-base flex items-center gap-2">
              <Scale size={18} className="text-indigo-500" />
              Comparative Analysis: Budget FY2026-27 Impact
            </h3>

            <div className="grid grid-cols-3 gap-2 text-center text-xs font-black uppercase tracking-wider pb-3 border-b border-slate-100 dark:border-slate-800 text-slate-400">
              <div className="text-left pl-1">Metrics</div>
              <div>AY 2025-26 (Old)</div>
              <div className="text-amber-500">AY 2026-27 (New)</div>
            </div>

            <div className="space-y-4 font-semibold text-xs text-slate-700 dark:text-slate-350">
              <div className="grid grid-cols-3 gap-2 py-0.5 items-center">
                <div className="text-left font-bold text-slate-800 dark:text-slate-200 pl-1">Tax-Free Limit</div>
                <div className="font-mono">{formatCurrency(resultsPrevious.threshold)}</div>
                <div className="font-mono text-amber-600 dark:text-amber-400">{formatCurrency(resultsProposed.threshold)}</div>
              </div>

              <div className="grid grid-cols-3 gap-2 py-0.5 items-center">
                <div className="text-left font-bold text-slate-800 dark:text-slate-200 pl-1">Gross Tax Liability</div>
                <div className="font-mono">{formatCurrency(resultsPrevious.grossTax)}</div>
                <div className="font-mono text-amber-600 dark:text-amber-400">{formatCurrency(resultsProposed.grossTax)}</div>
              </div>

              <div className="grid grid-cols-3 gap-2 py-0.5 items-center">
                <div className="text-left font-bold text-slate-800 dark:text-slate-200 pl-1">Max Rebate Limit</div>
                <div className="font-mono">BDT 10,00,000</div>
                <div className="font-mono text-amber-600 dark:text-amber-400">BDT 7,50,000</div>
              </div>

              <div className="grid grid-cols-3 gap-2 py-0.5 items-center">
                <div className="text-left font-bold text-slate-800 dark:text-slate-200 pl-1">Rebate Rate</div>
                <div className="font-mono">15%</div>
                <div className="font-mono text-amber-600 dark:text-amber-400">10%</div>
              </div>

              <div className="grid grid-cols-3 gap-2 py-0.5 items-center">
                <div className="text-left font-bold text-slate-800 dark:text-slate-200 pl-1">Tax Rebate Saved</div>
                <div className="font-mono">{formatCurrency(resultsPrevious.rebate)}</div>
                <div className="font-mono text-amber-600 dark:text-amber-400">{formatCurrency(resultsProposed.rebate)}</div>
              </div>

              <div className="grid grid-cols-3 gap-2 py-0.5 items-center">
                <div className="text-left font-bold text-slate-800 dark:text-slate-200 pl-1">Net Tax Payable</div>
                <div className="font-mono">{formatCurrency(resultsPrevious.netTaxPayable)}</div>
                <div className="font-mono text-amber-600 dark:text-amber-400">{formatCurrency(resultsProposed.netTaxPayable)}</div>
              </div>
            </div>

            {/* Impact badge */}
            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
              {comparisonDiff.diffNet > 0 ? (
                <div className="p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/30 rounded-2xl flex gap-3 items-start">
                  <ShieldAlert size={18} className="text-amber-600 shrink-0 mt-0.5" />
                  <p className="text-xs text-amber-900/90 dark:text-amber-300 leading-relaxed font-semibold">
                    Under the proposed FY2026-27 framework, your net payable tax increases by <span className="font-black text-amber-700 dark:text-amber-200">{formatCurrency(comparisonDiff.diffNet)}</span> due to the lowered rebate rate (10%) and adjusted progressive tax brackets.
                  </p>
                </div>
              ) : comparisonDiff.diffNet < 0 ? (
                <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-250 dark:border-emerald-900/30 rounded-2xl flex gap-3 items-start">
                  <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                  <p className="text-xs text-emerald-900/90 dark:text-emerald-300 leading-relaxed font-semibold">
                    Great news! Under the proposed FY2026-27 framework, your net payable tax is reduced by <span className="font-black text-emerald-700 dark:text-emerald-250">{formatCurrency(Math.abs(comparisonDiff.diffNet))}</span> primarily because of the expanded demographic exemptions and slabs.
                  </p>
                </div>
              ) : (
                <div className="p-4 bg-indigo-50 dark:bg-indigo-950/15 border border-indigo-200 dark:border-indigo-900/30 rounded-2xl flex gap-3 items-start">
                  <Info size={18} className="text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                  <p className="text-xs text-indigo-900/80 dark:text-indigo-300 leading-relaxed font-semibold">
                    Your net payable tax remains unchanged under both frameworks.
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Main Selected Rebate Output Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-amber-600 rounded-[2.5rem] p-8 text-white shadow-2xl shadow-amber-500/10 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-amber-400/20 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-8">
                <span className="text-amber-100 text-xs font-bold uppercase tracking-widest">
                  {system === 'proposed' ? 'AY 2026-27 Proposed Rebate' : 'AY 2025-26 Previous Rebate'}
                </span>
                <div className="p-2.5 bg-white/10 rounded-xl backdrop-blur-md">
                  <Percent size={20} />
                </div>
              </div>
              
              <div className="mb-8">
                <h3 className="text-4xl sm:text-6xl font-black tracking-tighter mb-1.5">
                  {formatCurrency(activeResults.rebate)}
                </h3>
                <p className="text-amber-100 text-[11px] font-semibold">
                  {system === 'proposed' ? '10% rebate rate applied' : '15% rebate rate applied'}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/10">
                <div>
                  <p className="text-amber-200 text-[9px] uppercase font-bold tracking-wider mb-1">Capped Investment</p>
                  <p className="text-xl font-bold">{formatCurrency(activeResults.cappedTotalInvestment)}</p>
                </div>
                <div>
                  <p className="text-amber-200 text-[9px] uppercase font-bold tracking-wider mb-1">Net Tax Payable</p>
                  <p className="text-xl font-bold">{formatCurrency(activeResults.netTaxPayable)}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Investment Progress Tracker */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[2.2rem] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 md:p-8 shadow-sm space-y-6"
          >
            <h3 className="font-extrabold text-slate-800 dark:text-white text-base">Investment Rebate Progress</h3>
            
            <div className="space-y-4">
              <div className="relative pt-1">
                <div className="flex justify-between text-xs font-bold text-slate-400 mb-2">
                  <span>REBATE PROGRESS</span>
                  <span>{activeResults.percentProgress.toFixed(0)}%</span>
                </div>
                <div className="h-3.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${activeResults.percentProgress}%` }}
                    className={`h-full rounded-full transition-all duration-500 ${activeResults.percentProgress >= 100 ? 'bg-emerald-500' : 'bg-amber-500'}`}
                  />
                </div>
                <div className="flex justify-between text-xs text-slate-400 font-bold pt-2 pl-0.5">
                  <span>Actual: {formatCurrency(activeResults.actualInvestment)}</span>
                  <span>Target: {formatCurrency(activeResults.requiredInvestment)}</span>
                </div>
              </div>

              {activeResults.shortfall > 0 ? (
                <div className="p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/30 rounded-2xl flex gap-3 items-start">
                  <Info size={18} className="text-amber-600 shrink-0 mt-0.5" />
                  <p className="text-xs text-amber-900/80 dark:text-amber-300 leading-relaxed font-semibold">
                    You have an investment shortfall of <span className="font-black text-amber-700 dark:text-amber-200">{formatCurrency(activeResults.shortfall)}</span>. Invest this amount to maximize your tax savings.
                  </p>
                </div>
              ) : (
                <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-250 dark:border-emerald-900/30 rounded-2xl flex gap-3 items-start">
                  <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                  <p className="text-xs text-emerald-900/80 dark:text-emerald-300 leading-relaxed font-semibold">
                    Congratulations! You have fully optimized your tax investments to claim the maximum possible rebate.
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Capping Alerts Panel */}
          {(activeResults.isExceededDps || activeResults.isExceededGov || activeResults.isExceededFin || activeResults.isExceededTotal) && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-amber-50/50 dark:bg-amber-950/10 rounded-[2rem] border border-amber-200 dark:border-amber-900/30 p-6 space-y-3"
            >
              <h4 className="text-xs font-black text-amber-800 dark:text-amber-400 flex items-center gap-1.5">
                <AlertCircle size={14} />
                Exceeded Investment Category Limits
              </h4>
              <ul className="text-[11px] text-slate-500 dark:text-slate-400 space-y-1.5 list-disc list-inside pl-1 font-semibold leading-relaxed">
                {activeResults.isExceededDps && (
                  <li>Your DPS Investment exceeds BDT {CAPS.dps.toLocaleString()}. Only BDT {CAPS.dps.toLocaleString()} is eligible for tax credit.</li>
                )}
                {activeResults.isExceededGov && (
                  <li>Your Government Securities Investment exceeds BDT {CAPS.govSecurities.toLocaleString()}. Only BDT {CAPS.govSecurities.toLocaleString()} is eligible.</li>
                )}
                {activeResults.isExceededFin && (
                  <li>Your Financial Schemes Investment exceeds BDT {CAPS.financialSchemes.toLocaleString()}. Only BDT {CAPS.financialSchemes.toLocaleString()} is eligible.</li>
                )}
                {activeResults.isExceededTotal && (
                  <li>Your total investments exceed the ceiling limit (BDT {system === 'proposed' ? '7.5 Lakh' : '10 Lakh'}). Excess investments will not yield further credit.</li>
                )}
              </ul>
            </motion.div>
          )}

          {/* Optimized Scenario Calculator Card */}
          {activeResults.shortfall > 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-indigo-50 dark:bg-indigo-950/15 rounded-[2.2rem] border-2 border-indigo-200 dark:border-indigo-900/30 p-6 md:p-8 shadow-sm space-y-4"
            >
              <h3 className="text-indigo-900 dark:text-indigo-400 font-black text-sm flex items-center gap-2">
                <TrendingUp size={18} />
                If you invest the remaining target shortfall...
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-indigo-100 dark:border-indigo-850">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Additional Tax Saved</span>
                  <span className="text-lg font-black text-emerald-600">
                    +{formatCurrency(activeResults.shortfall * (system === 'proposed' ? 0.10 : 0.15))}
                  </span>
                </div>
                <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-indigo-100 dark:border-indigo-850">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Optimized Net Tax</span>
                  <span className="text-lg font-black text-indigo-600">
                    {formatCurrency(Math.max(0, activeResults.grossTax - Math.min(activeResults.threePercentTaxable, activeResults.requiredInvestment * (system === 'proposed' ? 0.10 : 0.15))))}
                  </span>
                </div>
              </div>
            </motion.div>
          )}

          {/* Tax Slabs applied table */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[2.2rem] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-850/50">
              <h3 className="font-extrabold text-slate-800 dark:text-white text-sm">Tax Calculation Breakdown</h3>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="flex justify-between items-center text-xs font-semibold text-slate-500 pb-2 border-b border-slate-50 dark:border-slate-850">
                <span>Tax Slabs Applied</span>
                <span>Tax Liability</span>
              </div>
              <div className="space-y-3 font-semibold text-xs text-slate-700 dark:text-slate-350">
                {activeResults.slabs.map((slab, idx) => (
                  <div key={idx} className="flex justify-between items-start">
                    <div className="flex flex-col">
                      <span>{slab.label}</span>
                      <span className="text-[9px] text-slate-450">{slab.description}</span>
                    </div>
                    <span className="font-bold text-slate-800 dark:text-white">{formatCurrency(slab.liability)}</span>
                  </div>
                ))}
              </div>
              
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3 font-bold text-xs text-slate-900 dark:text-white">
                <div className="flex justify-between">
                  <span>Gross Tax Liability</span>
                  <span>{formatCurrency(activeResults.grossTax)}</span>
                </div>
                <div className="flex justify-between text-indigo-600 dark:text-indigo-400">
                  <span>Investment Rebate Applied</span>
                  <span>-{formatCurrency(activeResults.rebate)}</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-slate-100 dark:border-slate-850 text-sm font-black">
                  <span>Net Tax Payable</span>
                  <span className="text-amber-600">{formatCurrency(activeResults.netTaxPayable)}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Rebate Details Info */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[2.2rem] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 md:p-8 shadow-sm space-y-4 text-xs leading-relaxed"
          >
            <h3 className="font-extrabold text-slate-800 dark:text-white text-sm flex items-center gap-2">
              <Info size={16} className="text-amber-500" />
              Tax Rebate Law &amp; Regulations (Part 3, Sixth Schedule)
            </h3>
            <ul className="space-y-2.5 list-disc list-inside font-medium text-slate-500 pl-1">
              <li>
                Rebate is calculated at a flat rate of <span className="font-bold text-slate-700 dark:text-slate-350">{system === 'proposed' ? '10%' : '15%'}</span> of your eligible investments.
              </li>
              <li>
                The maximum allowable investment eligible for credit is capped at <span className="font-bold text-slate-700 dark:text-slate-350">BDT {system === 'proposed' ? '7.5 Lakh (Proposed)' : '10 Lakh (Previous)'}</span>.
              </li>
              <li>
                The overall tax rebate is limited to the lowest of:
                <ol className="list-decimal pl-5 mt-1 space-y-1 font-medium">
                  <li>3% of total taxable income.</li>
                  <li>{system === 'proposed' ? '10%' : '15%'} of actual eligible investment.</li>
                  <li>BDT {system === 'proposed' ? '7,50,000' : '10,00,000'}.</li>
                </ol>
              </li>
              <li>
                Charitable giving is extended to 11 additional organizations (diabetes, autism, specialized hospitals) under the proposed FY2026-27 rules.
              </li>
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Print Styles */}
      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
          nav, header, button, aside, .print\\:hidden { display: none !important; }
          body { background: white !important; margin: 0; padding: 0; font-size: 12px; }
          .shadow-2xl, .shadow-xl, .shadow-sm, .shadow-md, .shadow-lg { box-shadow: none !important; border: 1px solid #e2e8f0 !important; }
          .bg-gradient-to-br, .bg-amber-600, .bg-slate-900 { background: white !important; color: black !important; }
          .text-white { color: black !important; }
          .text-slate-800, .text-slate-500, .text-slate-400 { color: black !important; }
          .grid { display: block !important; }
          .flex-col { gap: 10px; }
          .lg\\:col-span-12, .lg\\:col-span-5, .lg\\:col-span-7 { display: block !important; width: 100% !important; margin-bottom: 20px; }
          .mt-8, .pt-8, .mt-4, .pt-10 { margin-top: 10px; padding-top: 10px; }
        }
      ` }} />
    </div>
  );
}
