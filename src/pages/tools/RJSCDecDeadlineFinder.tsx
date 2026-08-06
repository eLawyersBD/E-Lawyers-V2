import React, { useState, useMemo } from 'react';
import { 
  Calendar, FileText, AlertCircle, Info, Building2, User, 
  Mail, Phone, Clock, Download, ArrowLeft, ChevronRight,
  TrendingUp, PieChart, Briefcase, Layout
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

// --- Inline Date Helpers (Vanilla equivalents of date-fns) ---
const differenceInDays = (dLeft: Date, dRight: Date): number => {
  const utc1 = Date.UTC(dLeft.getFullYear(), dLeft.getMonth(), dLeft.getDate());
  const utc2 = Date.UTC(dRight.getFullYear(), dRight.getMonth(), dRight.getDate());
  return Math.floor((utc1 - utc2) / (1000 * 60 * 60 * 24));
};

const addMonths = (date: Date, months: number): Date => {
  const d = new Date(date.getTime());
  d.setMonth(d.getMonth() + months);
  return d;
};

const addDays = (date: Date, days: number): Date => {
  const d = new Date(date.getTime());
  d.setDate(d.getDate() + days);
  return d;
};

const subDays = (date: Date, days: number): Date => addDays(date, -days);

const startOfMonth = (date: Date): Date => {
  return new Date(date.getFullYear(), date.getMonth(), 1);
};

const endOfMonth = (date: Date): Date => {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0);
};

const getYear = (date: Date): number => date.getFullYear();

const isAfter = (date1: Date, date2: Date): boolean => {
  return date1.getTime() > date2.getTime();
};

const isBefore = (date1: Date, date2: Date): boolean => {
  return date1.getTime() < date2.getTime();
};

const parseISO = (dateStr: string): Date => {
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day);
};

const isValid = (date: Date): boolean => {
  return date instanceof Date && !isNaN(date.getTime());
};

const endOfQuarter = (date: Date): Date => {
  const qEndMonth = Math.floor(date.getMonth() / 3) * 3 + 2;
  return new Date(date.getFullYear(), qEndMonth + 1, 0);
};

const format = (date: Date, fmt: string): string => {
  const pad = (n: number) => n.toString().padStart(2, '0');
  const monthsShort = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthsFull = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  
  if (fmt === 'dd-MMM-yyyy HH:mm:ss') {
    return `${pad(date.getDate())}-${monthsShort[date.getMonth()]}-${date.getFullYear()} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
  }
  if (fmt === 'dd MMMM yyyy') {
    return `${pad(date.getDate())} ${monthsFull[date.getMonth()]} ${date.getFullYear()}`;
  }
  if (fmt === 'dd MMM yyyy') {
    return `${pad(date.getDate())} ${monthsShort[date.getMonth()]} ${date.getFullYear()}`;
  }
  if (fmt === 'dd MMM yy') {
    return `${pad(date.getDate())} ${monthsShort[date.getMonth()]} ${date.getFullYear().toString().slice(-2)}`;
  }
  if (fmt === 'yyyy') {
    return `${date.getFullYear()}`;
  }
  return date.toLocaleDateString();
};

// --- Service Helper Inlined ---
const APPS_SCRIPT_URL = (import.meta as any).env.VITE_APPS_SCRIPT_RJSC_URL || '';

const submitRjscDeadlineData = async (data: string[]): Promise<void> => {
  if (!APPS_SCRIPT_URL) {
    console.warn('[rjscService] VITE_APPS_SCRIPT_RJSC_URL not set.');
    return;
  }
  
  await fetch(APPS_SCRIPT_URL, {
    method: 'POST',
    body: JSON.stringify({ action: 'create', values: data }),
  });
};

interface ClientInfo {
  name: string;
  companyName: string;
  email: string;
  incorporationNo: string;
  clientCode: string;
  mobile: string;
  incorporationDate: string;
  position: string;
  lastAgmDate: string;
}

interface Deadline {
  label: string;
  date: Date;
  penalty: string;
  note?: string;
  meaning?: string;
}

interface YearDeadlines {
  year: number;
  audit: Deadline;
  agm: Deadline;
  rjsc: Deadline;
  tax: Deadline;
}

export default function RJSCDecDeadlineFinder() {
  const [clientInfo, setClientInfo] = useState<ClientInfo>({
    name: '', companyName: '', email: '', incorporationNo: '',
    clientCode: '', mobile: '', incorporationDate: '2024-10-31',
    position: '', lastAgmDate: '',
  });

  const [fyEndMonth, setFyEndMonth] = useState(5);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    setHasSubmitted(true);
    setIsSubmitting(true);
    
    try {
      const payload = [
        format(new Date(), 'dd-MMM-yyyy HH:mm:ss'),
        clientInfo.companyName,
        clientInfo.incorporationNo,
        clientInfo.clientCode,
        clientInfo.incorporationDate,
        fyEndMonth === 5 ? 'June' : 'December',
        clientInfo.name,
        clientInfo.mobile,
        clientInfo.email,
        clientInfo.position,
        clientInfo.lastAgmDate || 'N/A'
      ];
      await submitRjscDeadlineData(payload);
    } catch (error) {
      console.error('Failed to submit to Google Sheet:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setClientInfo(prev => ({ ...prev, [name]: value }));
    setHasSubmitted(false);
  };

  const deadlines = useMemo(() => {
    if (!clientInfo.incorporationDate) return null;
    const incDate = parseISO(clientInfo.incorporationDate);
    if (!isValid(incDate)) return null;

    const lastAgm = clientInfo.lastAgmDate ? parseISO(clientInfo.lastAgmDate) : null;
    const paidUpDeadline = addMonths(incDate, 3);

    let startFyEnd = new Date(getYear(incDate), fyEndMonth, 30);
    if (isAfter(incDate, startFyEnd)) startFyEnd = addMonths(startFyEnd, 12);
    startFyEnd = endOfMonth(startFyEnd);

    let effectiveFirstFyEnd = startFyEnd;
    if (lastAgm) {
      let potentialFyEnd = new Date(getYear(lastAgm), fyEndMonth, 30);
      potentialFyEnd = endOfMonth(potentialFyEnd);
      if (isAfter(potentialFyEnd, lastAgm)) {
        potentialFyEnd = addMonths(potentialFyEnd, -12);
        potentialFyEnd = endOfMonth(potentialFyEnd);
      }
      effectiveFirstFyEnd = addMonths(potentialFyEnd, 12);
      effectiveFirstFyEnd = endOfMonth(effectiveFirstFyEnd);
    }

    const calculateYearly = (fyEnd: Date, yearIndex: number, prevAgmDate: Date | null): YearDeadlines => {
      const nineMonthDeadline = endOfMonth(addMonths(fyEnd, 9));
      let limitDate = prevAgmDate ? addMonths(prevAgmDate, 15) : addMonths(incDate, 18);
      let agmDeadline = isBefore(nineMonthDeadline, limitDate) ? nineMonthDeadline : limitDate;
      let agmNote = "";

      if (yearIndex === 1 && prevAgmDate) {
        const C1 = addDays(addMonths(effectiveFirstFyEnd, 21), 1);
        const C2_raw = addMonths(prevAgmDate, 15);
        const C2 = isAfter(C2_raw, C1) ? C1 : C2_raw;
        const C3 = addMonths(prevAgmDate, 12);
        const dates = [C1, C2, C3];
        const maxC = dates.reduce((a, b) => isAfter(a, b) ? a : b);
        const maxYear = getYear(maxC);
        const lastFyYear = getYear(effectiveFirstFyEnd);
        
        if (maxYear - lastFyYear === 1) {
          agmDeadline = maxC;
          agmNote = "2nd Year Rule: Max of conditions (Year Diff 1)";
        } else if (maxYear - lastFyYear === 2) {
          agmDeadline = C3;
          agmNote = "2nd Year Rule: 12 months from 1st AGM (Year Diff 2)";
        }
      }

      if (yearIndex === 0) {
        if (lastAgm) {
          agmDeadline = lastAgm;
          agmNote = "Fixed by Client";
        } else {
          agmNote = isBefore(nineMonthDeadline, limitDate) ? "9 months after FY end (Earlier)" : "18 months after Inc (Earlier)";
        }
      } else if (prevAgmDate) {
        agmNote = isBefore(nineMonthDeadline, limitDate) ? "9 months after FY end" : `15 months after prev AGM: ${format(limitDate, 'dd MMM yy')}`;
      }
      
      const taxDate = addMonths(fyEnd, 9);
      taxDate.setDate(15);

      const auditOption1 = subDays(agmDeadline, 21);
      const auditOption2 = subDays(taxDate, 1);
      const auditDate = isBefore(auditOption1, auditOption2) ? auditOption1 : auditOption2;
      const rjscDate = addDays(agmDeadline, 21);

      return {
        year: yearIndex + 1,
        audit: { 
          label: 'Annual Audit', 
          date: auditDate, 
          penalty: 'High court permission required after deadline', 
          note: isBefore(auditOption1, auditOption2) ? "21 days before AGM" : "1 day before Tax Return",
          meaning: 'Independent examination of the final financial statements of the company.'
        },
        agm: { 
          label: 'AGM', 
          date: agmDeadline, 
          penalty: 'Penalty per day as per RJSC policy', 
          note: agmNote,
          meaning: 'Annual General Meeting where stakeholders assess company performance.'
        },
        rjsc: { 
          label: 'RJSC Return', 
          date: rjscDate, 
          penalty: 'Late filing fees apply',
          meaning: 'Filing annual financial and structural updates to the Registrar of Joint Stock Companies.'
        },
        tax: { 
          label: 'Tax Return', 
          date: taxDate, 
          penalty: 'Penalty & Interest apply',
          meaning: 'Submitting annual statement of income, expenses, and profit to the National Board of Revenue (NBR).'
        },
      };
    };

    const year1 = calculateYearly(effectiveFirstFyEnd, 0, lastAgm);
    const year2 = calculateYearly(addMonths(effectiveFirstFyEnd, 12), 1, year1.agm.date);
    const year3 = calculateYearly(addMonths(effectiveFirstFyEnd, 24), 2, year2.agm.date);

    const firstVat = addMonths(startOfMonth(incDate), 1);
    firstVat.setDate(15);
    const firstQuarterly = addMonths(startOfMonth(incDate), 3);
    firstQuarterly.setDate(15);

    return {
      paidUpDeadline,
      firstFyEnd: effectiveFirstFyEnd,
      yearly: [year1, year2, year3],
      monthly: {
        vat: { label: 'Monthly VAT Return', date: firstVat, penalty: 'BDT 2000/per month' },
        withholding: { label: 'Quarterly Withholding Return', date: firstQuarterly, penalty: 'Minimum 1,000' }
      }
    };
  }, [clientInfo.incorporationDate, clientInfo.lastAgmDate, fyEndMonth]);

  const summaryData = useMemo(() => {
    if (!deadlines) return null;
    const now = new Date(2026, 2, 23);

    const currentYear = deadlines.yearly.find(y => isAfter(y.tax.date, now)) || deadlines.yearly[0];
    const yearlyDeadlines = [
      { ...currentYear.audit, type: 'Audit' },
      { ...currentYear.agm, type: 'AGM' },
      { ...currentYear.rjsc, type: 'RJSC' },
      { ...currentYear.tax, type: 'Tax' }
    ].filter(d => isAfter(d.date, now)).sort((a, b) => a.date.getTime() - b.date.getTime());

    const nextYearly = yearlyDeadlines[0];
    const yearlyDays = nextYearly ? differenceInDays(nextYearly.date, now) : 0;

    const fifteenthCurrent = new Date(now.getFullYear(), now.getMonth(), 15);
    const fifteenthNext = addMonths(fifteenthCurrent, 1);
    
    const vatDaysPassed = now.getDate() > 15 ? now.getDate() - 15 : 0;
    const vatDaysRemaining = now.getDate() <= 15 ? 15 - now.getDate() : differenceInDays(fifteenthNext, now);

    const quarterEnd = endOfQuarter(now);
    const withholdingDaysRemaining = differenceInDays(quarterEnd, now);

    return {
      currentYear: currentYear.year,
      nextYearly: nextYearly ? { ...nextYearly, days: yearlyDays } : null,
      monthly: {
        vat: { passed: vatDaysPassed, remaining: vatDaysRemaining, isOverdue: now.getDate() > 15 },
        withholding: { remaining: withholdingDaysRemaining }
      }
    };
  }, [deadlines]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 transition-colors duration-300 pb-20 flex flex-col gap-12">
      <Helmet>
        <title>RJSC Compliance Deadline Finder | Company Filing Calendar Bangladesh - E-Lawyers</title>
        <meta name="description" content="Check and track joint stock company compliance deadlines in Bangladesh. Find key dates for Annual General Meeting (AGM), Audit, RJSC returns, and NBR tax filing." />
        <meta name="keywords" content="RJSC deadline finder, company compliance calendar Bangladesh, AGM deadline RJSC, annual return filing date, RJSC return penalty" />
        <link rel="canonical" href="https://elawyersbd.com/tools/rjsc-deadline" />
        <meta property="og:title" content="RJSC Compliance Deadline Finder | E-Lawyers" />
        <meta property="og:description" content="Calculate and monitor RJSC company return filing deadlines, audit, and AGM dates for your company in Bangladesh." />
        <meta property="og:url" content="https://elawyersbd.com/tools/rjsc-deadline" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://elawyersbd.com/" },
            { "@type": "ListItem", "position": 2, "name": "Resources", "item": "https://elawyersbd.com/resources" },
            { "@type": "ListItem", "position": 3, "name": "RJSC Deadline Finder", "item": "https://elawyersbd.com/tools/rjsc-deadline" }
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
            src="https://images.unsplash.com/photo-1506784365847-bbad939e9335?q=80&w=2000" 
            alt="RJSC Deadline Finder" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-cyan-950/80 to-slate-900/90 transition-colors duration-500"></div>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-600/15 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '36px 36px' }} />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 md:pt-10">
          {/* Breadcrumbs row */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-5 md:mb-12 pb-4 md:pb-6 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Link 
                to="/resources"
                className="group flex items-center gap-2 text-slate-300 hover:text-cyan-300 transition-colors text-sm font-bold no-underline"
              >
                <div className="p-1.5 rounded-lg bg-white/10 border border-white/10 group-hover:border-cyan-500/30 group-hover:bg-cyan-500/10 transition-all">
                  <ArrowLeft size={14} className="text-white" />
                </div>
                <span>Back to Resources</span>
              </Link>
              <ChevronRight size={14} className="text-white/30" />
              <span className="hidden sm:inline text-slate-400 text-sm font-medium">RJSC Deadline Finder</span>
            </div>
          </div>
          
          {/* Tool Title & Category Badge */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 md:gap-8">
            <div className="flex flex-col items-start gap-4 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/15 border border-cyan-400/25 text-cyan-300 text-xs font-black tracking-[0.1em] uppercase backdrop-blur-sm">
                <Calendar size={12} className="text-cyan-300" />
                <span>Compliance Tracker</span>
              </div>
              
              <div className="space-y-3">
                <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
                  RJSC <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-cyan-100">Deadline</span> Finder
                </h1>
                <p className="text-slate-300 text-sm sm:text-base font-light opacity-90 max-w-2xl leading-relaxed">
                  Professional compliance schedule tracker for Audit, AGM, Tax and RJSC Returns ensuring zero miscalculations.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-4 shrink-0 w-full md:w-auto justify-start md:justify-end">
              <button 
                type="button"
                onClick={() => {
                  setClientInfo({
                    name: '', companyName: '', email: '', incorporationNo: '',
                    clientCode: '', mobile: '', incorporationDate: '2024-10-31',
                    position: '', lastAgmDate: '',
                  });
                  setFyEndMonth(5);
                  setHasSubmitted(false);
                }} 
                className="px-5 py-3 text-white hover:text-cyan-200 hover:bg-white/10 transition-all rounded-2xl bg-white/5 border border-white/10 active:scale-95 text-xs font-bold cursor-pointer"
              >
                <span>Reset Fields</span>
              </button>
              <button 
                type="button"
                onClick={() => window.print()} 
                className="flex items-center gap-2 px-5 py-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded-2xl text-xs font-bold transition-all shadow-lg shadow-cyan-500/20 active:scale-95 cursor-pointer no-underline"
              >
                <Download size={12} />
                <span>Export PDF</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 relative z-20 -mt-16 sm:-mt-20 flex flex-col gap-6">

      {/* Filing Portal Banner - Linked to contact in V1 */}
      <div className="rounded-[2rem] border border-cyan-200/60 dark:border-cyan-800/40 bg-gradient-to-r from-cyan-50/70 dark:from-cyan-950/20 to-sky-50/50 dark:to-slate-900/30 p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-cyan-600 text-white rounded-2xl shadow-md">
            <Building2 size={24} />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-800 dark:text-white">Need help tracking & submitting your filings?</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Get professional support from our corporate lawyers to manage RJSC compliance schedules, prepare Board resolutions, and sync filings.</p>
          </div>
        </div>
        <Link to="/contact" className="px-5 py-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-black uppercase tracking-wider transition-all shadow-md hover:shadow-lg active:scale-95 shrink-0 no-underline">
          Get Corporate Assistance
        </Link>
      </div>

      {/* Main Two Column Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 relative z-10">
        
        {/* Left Form Column */}
        <div className="xl:col-span-5 flex flex-col gap-6">
          <div className="bg-white dark:bg-slate-900 rounded-[2rem] shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] dark:shadow-none border border-slate-100 dark:border-slate-800 overflow-hidden relative">
            <div className="h-1.5 w-full bg-gradient-to-r from-cyan-500 via-purple-500 to-sky-400"></div>
            
            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2.5 bg-cyan-50 text-cyan-600 rounded-xl"><Building2 size={20} /></div>
                <h2 className="font-extrabold text-slate-800 text-lg">Company Info</h2>
              </div>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Company Name</label>
                  <div className="relative">
                    <input name="companyName" value={clientInfo.companyName} onChange={handleInputChange} placeholder="Enter company name" className="w-full pl-11 pr-4 py-3.5 bg-slate-50/50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all text-sm font-bold text-slate-800 outline-none placeholder:font-semibold placeholder:text-slate-400" />
                    <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Inc. No</label>
                    <input name="incorporationNo" value={clientInfo.incorporationNo} onChange={handleInputChange} placeholder="Reg #" className="w-full px-4 py-3.5 bg-slate-50/50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all text-sm font-bold text-slate-800 outline-none placeholder:font-semibold placeholder:text-slate-400" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Client Code</label>
                    <input name="clientCode" value={clientInfo.clientCode} onChange={handleInputChange} placeholder="Code" className="w-full px-4 py-3.5 bg-slate-50/50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all text-sm font-bold text-slate-800 outline-none placeholder:font-semibold placeholder:text-slate-400" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Inc. Date</label>
                    <input type="date" name="incorporationDate" value={clientInfo.incorporationDate} onChange={handleInputChange} title="Incorporation Date" className="w-full px-4 py-3.5 bg-slate-50/50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all text-sm font-bold text-slate-800 outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">FY End Month</label>
                    <select value={fyEndMonth} onChange={(e) => { setFyEndMonth(parseInt(e.target.value)); setHasSubmitted(false); }} title="Financial Year End Month" className="w-full px-4 py-3.5 bg-slate-50/50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all text-sm font-bold text-slate-800 outline-none appearance-none">
                      <option value={5}>June</option>
                      <option value={11}>December</option>
                    </select>
                  </div>
                </div>

                <div className="py-2"><div className="border-t border-slate-100"></div></div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Contact Person</label>
                  <div className="relative">
                    <input name="name" value={clientInfo.name} onChange={handleInputChange} placeholder="Full Name" className="w-full pl-11 pr-4 py-3.5 bg-slate-50/50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all text-sm font-bold text-slate-800 outline-none placeholder:font-semibold placeholder:text-slate-400" />
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Mobile</label>
                    <div className="relative">
                      <input type="tel" name="mobile" value={clientInfo.mobile} onChange={handleInputChange} placeholder="01XXX-XXXXXX" title="Mobile Number" className="w-full pl-11 pr-4 py-3.5 bg-slate-50/50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all text-sm font-bold text-slate-800 outline-none" />
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Email</label>
                    <div className="relative">
                      <input type="email" name="email" value={clientInfo.email} onChange={handleInputChange} placeholder="example@mail.com" title="Email Address" className="w-full pl-11 pr-4 py-3.5 bg-slate-50/50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all text-sm font-bold text-slate-800 outline-none" />
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Position</label>
                    <select name="position" value={clientInfo.position} onChange={handleInputChange} title="Select Position" className="w-full px-4 py-3.5 bg-slate-50/50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all text-sm font-bold text-slate-800 outline-none appearance-none">
                      <option value="">Select Position</option>
                      <option value="Chairman">Chairman</option>
                      <option value="Director">Director</option>
                    </select>
                  </div>
                  <div className="space-y-2 p-4 bg-cyan-50/70 rounded-2xl border border-cyan-100 flex flex-col justify-center overflow-hidden relative">
                    <label className="text-[10px] font-black text-cyan-600 uppercase tracking-widest mb-1.5 flex items-center justify-between">
                      Last AGM Date {clientInfo.lastAgmDate && <span className="bg-cyan-600 text-white px-2 py-0.5 rounded text-[8px] absolute top-3 right-3 shadow-sm">Fixed</span>}
                    </label>
                    <input type="date" name="lastAgmDate" value={clientInfo.lastAgmDate} onChange={handleInputChange} title="Last AGM Date" className="w-full bg-transparent border-none text-sm font-black text-cyan-950 focus:outline-none focus:ring-0 p-0" />
                  </div>
                </div>

              </div>

              <div className="mt-8 pt-8 border-t border-slate-100">
                <AnimatePresence>
                  {hasSubmitted && !isSubmitting && (
                    <motion.div initial={{ opacity: 0, height: 0, marginBottom: 0 }} animate={{ opacity: 1, height: 'auto', marginBottom: 20 }} exit={{ opacity: 0, height: 0, marginBottom: 0 }} className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3 shadow-sm">
                      <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center animate-bounce shadow-md"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg></div>
                      <span className="text-emerald-800 text-xs font-bold leading-snug">Calculations Synced Successfully<br/><span className="text-emerald-600 font-semibold">with Central Sheet Database</span></span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button onClick={handleSubmit} disabled={isSubmitting} className={`w-full flex items-center justify-center gap-3 py-4 rounded-2xl font-black uppercase tracking-widest text-xs transition-all ${isSubmitting ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-slate-900 hover:bg-cyan-600 text-white shadow-xl hover:-translate-y-0.5 hover:shadow-cyan-500/30 active:translate-y-0'}`}>
                  {isSubmitting ? <><div className="w-4 h-4 rounded-full border-[3px] border-slate-300 border-t-slate-500 animate-spin" />Processing...</> : 'Compute Deadlines & Sync Data'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Dashboard Column */}
        <div className="xl:col-span-7 flex flex-col gap-6">
          
          {summaryData && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 sm:grid-cols-2 gap-6 h-auto">
              
              {/* Highlight Card: Next Milestone */}
              <div className="bg-cyan-600 rounded-[2rem] p-8 shadow-xl shadow-cyan-600/20 text-white relative overflow-hidden flex flex-col justify-between group h-full">
                <div className="absolute -top-20 -right-20 w-48 h-48 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-700"></div>
                
                <div className="relative z-10 flex flex-col h-full justify-between gap-6">
                  <div className="flex justify-between items-start">
                    <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md border border-white/20"><TrendingUp size={24} /></div>
                    <span className="text-[9px] uppercase tracking-[0.2em] font-black bg-white/10 px-3 py-1.5 rounded-full backdrop-blur-md border border-white/20">Urgent Milestone</span>
                  </div>
                  
                  <div>
                    <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 leading-none">
                      {summaryData.nextYearly ? summaryData.nextYearly.type : "All Set"}
                    </h3>
                    <div className="flex items-end justify-between mt-6">
                      <div className="flex flex-col">
                        <p className="text-cyan-200 text-[10px] uppercase font-black tracking-widest mb-1">Target Date</p>
                        <p className="text-white text-sm sm:text-base font-bold bg-white/10 px-3 py-1.5 rounded-lg w-max">
                          {summaryData.nextYearly ? format(summaryData.nextYearly.date, 'dd MMMM yyyy') : "Done"}
                        </p>
                      </div>
                      {summaryData.nextYearly && (
                        <div className="text-right flex flex-col items-end">
                           <div className="text-5xl lg:text-6xl font-black leading-none bg-clip-text text-transparent bg-gradient-to-br from-white to-cyan-200">
                            {summaryData.nextYearly.days}
                          </div>
                          <div className="text-[10px] uppercase tracking-[0.2em] text-cyan-300 font-black mt-1">Days Left</div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Monthly Info Cards Stacked */}
              <div className="flex flex-col gap-6 h-full">
                 {/* VAT Card */}
                 <div className="flex-1 bg-white rounded-[2rem] p-6 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] border border-slate-100 flex items-center justify-between group hover:border-cyan-100 transition-colors">
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-1.5"><PieChart size={14}/> VAT Return</p>
                      <p className="text-xl sm:text-2xl font-black text-slate-800">{deadlines ? format(deadlines.monthly.vat.date, 'dd MMM yyyy') : '--'}</p>
                      <p className="text-[11px] text-rose-500 font-bold mt-1.5 bg-rose-50 px-2 py-1 rounded inline-block">Penalty: {deadlines?.monthly.vat.penalty || '--'}</p>
                    </div>
                    <div className="h-[72px] w-[72px] rounded-full border-[5px] border-cyan-50 flex flex-col items-center justify-center shrink-0 shadow-inner group-hover:border-cyan-100 transition-colors">
                      <span className="text-2xl font-black text-cyan-600 leading-none">{summaryData.monthly.vat.remaining}</span>
                      <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest mt-0.5">Days</span>
                    </div>
                 </div>
                 
                 {/* Withholding Card */}
                 <div className="flex-1 bg-white rounded-[2rem] p-6 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] border border-slate-100 flex items-center justify-between group hover:border-sky-100 transition-colors">
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-1.5"><Layout size={14}/> Withholding</p>
                      <p className="text-xl sm:text-2xl font-black text-slate-800">{deadlines ? format(deadlines.monthly.withholding.date, 'dd MMM yyyy') : '--'}</p>
                      <p className="text-[11px] text-sky-600 font-bold mt-1.5 bg-sky-50 px-2 py-1 rounded inline-block">Penalty: {deadlines?.monthly.withholding.penalty || '--'}</p>
                    </div>
                    <div className="h-[72px] w-[72px] rounded-full border-[5px] border-sky-50 flex flex-col items-center justify-center shrink-0 shadow-inner group-hover:border-sky-100 transition-colors">
                      <span className="text-2xl font-black text-sky-600 leading-none">{summaryData.monthly.withholding.remaining}</span>
                      <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest mt-0.5">Days</span>
                    </div>
                 </div>
              </div>

            </motion.div>
          )}

          {/* Quick Dates & Alert Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full font-sans">
            
            <div className="bg-slate-900 rounded-[2rem] p-8 border border-slate-800 flex flex-col justify-center relative overflow-hidden group hover:border-slate-700 transition-all">
               <div className="absolute top-0 right-0 w-32 h-32 bg-slate-800/50 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-cyan-900/40 transition-colors"></div>
               <div className="relative z-10">
                 <div className="flex items-center gap-3 mb-8">
                   <div className="p-2 bg-slate-800 rounded-lg"><Clock size={16} className="text-cyan-400"/></div>
                   <h2 className="text-white font-black text-sm uppercase tracking-widest">Initial Milestones</h2>
                 </div>
                 <div className="space-y-6">
                   <div className="flex justify-between items-center border-b border-slate-800 pb-5">
                     <div className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Paid Up Capital</div>
                     <div className="text-white font-mono font-bold bg-slate-800 px-3 py-1 rounded-md text-sm">{deadlines ? format(deadlines.paidUpDeadline, 'dd MMM yyyy') : '--'}</div>
                   </div>
                   <div className="flex justify-between items-center">
                     <div className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Next FY End</div>
                     <div className="text-white font-mono font-bold bg-slate-800 px-3 py-1 rounded-md text-sm">{deadlines ? format(deadlines.firstFyEnd, 'dd MMM yyyy') : '--'}</div>
                   </div>
                 </div>
               </div>
            </div>

            <div className="bg-amber-50 rounded-[2rem] p-8 border border-amber-200 flex flex-col relative overflow-hidden h-full group hover:bg-amber-100/50 transition-colors">
               <AlertCircle size={120} className="absolute -bottom-10 -right-10 text-amber-500 opacity-[0.03] group-hover:scale-110 transition-transform duration-700" />
               <h3 className="text-amber-900 font-extrabold mb-6 flex items-center gap-2.5 tracking-tight"><AlertCircle size={20} className="text-amber-600"/> Compliance Alerts</h3>
               <ul className="space-y-4 mb-8 flex-1">
                 {["DVC without Audit is Invalid (ICAB)", "Submit Return within 30 days of AGM", "Late filing leads to strikes & penalties"].map((str, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="mt-1 w-5 h-5 rounded-full bg-amber-200 text-amber-700 flex items-center justify-center shrink-0 shadow-sm"><span className="text-[10px] font-black">✓</span></div>
                      <span className="text-xs font-bold text-amber-900/80 leading-relaxed">{str}</span>
                    </li>
                 ))}
               </ul>
               <a href="https://elawyersbd.com/rjsc-return-submission" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between w-full px-5 py-3.5 bg-white border-2 border-amber-500 hover:bg-amber-500 hover:text-white text-amber-700 font-black rounded-xl text-xs uppercase tracking-widest transition-all focus:scale-95 shadow-sm group/btn">
                 <span>View Full Guide</span>
                 <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
               </a>
            </div>

          </div>

        </div>
      </div>

      {/* 3-Year Roadmap Responsive Table/Cards */}
      <div className="mt-4 border-t border-slate-100 pt-10">
        <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden">
           <div className="px-6 py-6 sm:px-10 sm:py-8 border-b border-slate-100 bg-slate-50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center gap-4">
                <div className="p-3.5 bg-cyan-600 text-white rounded-2xl shadow-lg shadow-cyan-600/20"><FileText size={22}/></div>
                <div>
                  <h2 className="text-lg sm:text-xl font-extrabold text-slate-800 tracking-tight">3-Year Setup Roadmap</h2>
                  <p className="text-[10px] text-slate-505 font-black uppercase tracking-widest mt-1">Strategic Compliance Calendar</p>
                </div>
              </div>
              <div className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2.5 shadow-sm"><span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span> Compliance Active</div>
           </div>
           
           <div className="overflow-x-auto w-full pb-2">
             <table className="w-full min-w-[800px]">
                <thead>
                  <tr className="bg-cyan-600 text-white border-b border-cyan-700">
                    <th className="py-6 px-8 text-left text-[11px] font-black uppercase tracking-widest w-[28%]">Requirement</th>
                    {deadlines?.yearly.map((y, i) => (
                      <th key={i} className="py-6 px-8 text-center border-l border-cyan-500/30 w-[24%]">
                        <div className="text-[10px] uppercase tracking-widest text-cyan-200 font-black mb-1">Phase {y.year}</div>
                        <div className="text-xl font-extrabold">Year {y.year}</div>
                        <div className="inline-block mt-2 bg-white/10 text-white px-2.5 py-1 rounded border border-white/20 text-[10px] font-black shadow-sm">FY {format(addMonths(deadlines.firstFyEnd, i * 12), 'yyyy')}</div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[ 
                    { key: 'audit', lbl: 'Annual Audit', icon: FileText, text: 'text-cyan-600', bg: 'bg-cyan-50 border-cyan-100' },
                    { key: 'agm', lbl: 'Annual Gen. Meeting', icon: Calendar, text: 'text-rose-600', bg: 'bg-rose-50 border-rose-100' },
                    { key: 'rjsc', lbl: 'RJSC Submission', icon: Building2, text: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-100' },
                    { key: 'tax', lbl: 'Corporate Tax', icon: TrendingUp, text: 'text-sky-600', bg: 'bg-sky-50 border-sky-100' }
                  ].map((row, rI) => (
                    <tr key={rI} className="group hover:bg-slate-50 transition-colors">
                      <td className="py-7 px-8 bg-slate-50/20 group-hover:bg-transparent">
                        <div className="flex items-center gap-4">
                          <div className={`p-3 rounded-xl border ${row.bg} ${row.text} shadow-sm group-hover:scale-110 transition-transform`}><row.icon size={20}/></div>
                          <span className="font-extrabold text-slate-700 text-sm tracking-tight">{row.lbl}</span>
                        </div>
                      </td>
                      {deadlines?.yearly.map((y, yI) => {
                        const dl = y[row.key as keyof YearDeadlines] as Deadline;
                        return (
                           <td key={yI} className="py-7 px-8 relative text-center border-l border-slate-100">
                             <div className="font-mono font-bold text-slate-800 text-[15px] mb-2 bg-white border border-slate-200 rounded-lg px-3 py-1.5 shadow-sm inline-block">{format(dl.date, 'dd MMM yyyy')}</div>
                             {dl.note && <div className="text-[9px] font-black text-cyan-400 bg-cyan-50 border border-cyan-100/50 rounded p-1.5 mx-auto w-max max-w-full truncate uppercase tracking-widest">{dl.note}</div>}
                           </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
             </table>
           </div>
        </div>
      </div>
      
      </div>

      {/* Print Styles Wrapper inside standard Tailwind config using style block */}
      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
          nav, header, button, aside, .print\\:hidden { display: none !important; }
          body { background: white !important; margin: 0; padding: 0; font-size: 12px; }
          .shadow-2xl, .shadow-xl, .shadow-sm, .shadow-md, .shadow-lg { box-shadow: none !important; border: 1px solid #e2e8f0 !important; }
          .bg-gradient-to-br, .bg-slate-900, .bg-cyan-600 { background: white !important; color: black !important; }
          .text-white { color: black !important; }
          .text-slate-800, .text-slate-500, .text-slate-400 { color: black !important; }
          .overflow-x-auto { overflow: visible !important; }
          table { width: 100% !important; border-collapse: collapse; margin-top: 20px; }
          th, td { border: 1px solid #ddd; padding: 8px; }
          .grid { display: block !important; }
          .flex-col { gap: 10px; }
          .xl\\:col-span-12, .xl\\:col-span-5, .xl\\:col-span-7 { display: block !important; width: 100% !important; margin-bottom: 20px; }
          .mt-8, .pt-8, .mt-4, .pt-10 { margin-top: 10px; padding-top: 10px; }
        }
      ` }} />
    </div>
  );
}

