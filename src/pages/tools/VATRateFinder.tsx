import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Search, RefreshCw, AlertTriangle, 
  ChevronLeft, ChevronRight, Calculator, ArrowUpDown,
  BookOpen, Info, ArrowLeft, ShieldCheck,
  ChevronUp, ChevronDown
} from 'lucide-react';
import { motion } from 'motion/react';
import { Helmet } from 'react-helmet-async';

export interface VatRate {
  id: string;
  supply: string;
  code: string;
  details: string;
  rate: string;
  vds: string;
  remarks: string;
}

const SHEET_URL = (import.meta as any).env.VITE_GOOGLE_SHEET_VAT_URL || '';

export const fetchVatRates = async (): Promise<VatRate[]> => {
  try {
    const response = await fetch(SHEET_URL);
    if (!response.ok) throw new Error('Failed to fetch VAT rates');
    
    const csvData = await response.text();
    const rows = csvData.split('\n').map(row => {
      // Simple CSV parser for quoted values
      const matches = row.match(/(".*?"|[^",\s]+)(?=\s*,|\s*$)/g);
      return matches ? matches.map(m => m.replace(/^"|"$/g, '')) : [];
    });

    // Skip header row
    const dataRows = rows.slice(1);

    return dataRows
      .filter(row => row.length >= 4) // Ensure enough columns
      .map((row, index) => ({
        id: `vat-${index}`,
        supply: row[0] || '',
        code: row[1] || '',
        details: row[2] || '',
        rate: row[3] || '',
        vds: row[4] || '',
        remarks: row[5] || '',
      }));
  } catch (error) {
    console.error('Error fetching VAT rates:', error);
    throw error;
  }
};

const ITEMS_PER_PAGE = 15;

export default function VATRateFinder() {
  const navigate = useNavigate();
  const [rates, setRates] = useState<VatRate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState<{ key: keyof VatRate; direction: 'asc' | 'desc' } | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const pollingRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const loadRates = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    setError(null);
    try {
      const data = await fetchVatRates();
      setRates(data);
    } catch (err) {
      if (!silent) setError('Failed to load VAT rates. Please check your connection or the source sheet.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadRates();
    pollingRef.current = setInterval(() => loadRates(true), 60000);
    return () => { if (pollingRef.current) clearInterval(pollingRef.current); };
  }, [loadRates]);

  const requestSort = (key: keyof VatRate) => {
    setSortConfig(prev =>
      prev?.key === key ? { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' } : { key, direction: 'asc' }
    );
    setCurrentPage(1);
  };

  const getSortIcon = (key: keyof VatRate) => {
    if (!sortConfig || sortConfig.key !== key) return <ArrowUpDown size={10} className="opacity-40 group-hover:opacity-100 transition-opacity" />;
    return sortConfig.direction === 'asc' ? <ChevronUp size={10} /> : <ChevronDown size={10} />;
  };

  const filteredRates = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    let result = !q ? rates : rates.filter(r =>
      r.details.toLowerCase().includes(q) ||
      r.code.toLowerCase().includes(q) ||
      r.supply.toLowerCase().includes(q) ||
      r.remarks.toLowerCase().includes(q)
    );
    if (sortConfig) {
      result.sort((a, b) => {
        const av = (a[sortConfig.key] || '') as string;
        const bv = (b[sortConfig.key] || '') as string;
        return sortConfig.direction === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av);
      });
    }
    return result;
  }, [rates, searchQuery, sortConfig]);

  const totalPages = Math.max(1, Math.ceil(filteredRates.length / ITEMS_PER_PAGE));
  const paginatedRates = filteredRates.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 transition-colors duration-300 pb-20 flex flex-col gap-8">
      <Helmet>
        <title>VAT Rate Finder Bangladesh | NBR VAT Rates 2026 - E-Lawyers</title>
        <meta name="description" content="Find NBR statutory VAT rates, exemptions, HS codes, and VDS applicability for products and services in Bangladesh." />
        <meta name="keywords" content="vat rate finder, NBR VAT rate, VAT rates Bangladesh, VDS applicability, HS code VAT Bangladesh" />
        <link rel="canonical" href="https://elawyersbd.com/tools/vat-rate" />
        <meta property="og:title" content="VAT Rate Finder Bangladesh | NBR VAT Rates 2026 - E-Lawyers" />
        <meta property="og:description" content="Find NBR statutory VAT rates, exemptions, HS codes, and VDS applicability for products and services in Bangladesh." />
        <meta property="og:url" content="https://elawyersbd.com/tools/vat-rate" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://elawyersbd.com/" },
            { "@type": "ListItem", "position": 2, "name": "Resources", "item": "https://elawyersbd.com/resources" },
            { "@type": "ListItem", "position": 3, "name": "VAT Rate Finder", "item": "https://elawyersbd.com/tools/vat-rate" }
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
            src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=2000" 
            alt="VAT Rate Finder" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-purple-950/80 to-slate-900/90 transition-colors duration-500"></div>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '36px 36px' }} />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 md:pt-10">
          {/* Breadcrumbs row */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-5 md:mb-12 pb-4 md:pb-6 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Link 
                to="/resources"
                className="group flex items-center gap-2 text-slate-300 hover:text-purple-300 transition-colors text-sm font-bold no-underline"
              >
                <div className="p-1.5 rounded-lg bg-white/10 border border-white/10 group-hover:border-purple-500/30 group-hover:bg-purple-500/10 transition-all">
                  <ArrowLeft size={14} className="text-white" />
                </div>
                <span>Back to Resources</span>
              </Link>
              <ChevronRight size={14} className="text-white/30" />
              <span className="hidden sm:inline text-slate-400 text-sm font-medium">VAT Rate Finder</span>
            </div>
          </div>
          
          {/* Tool Title & Category Badge */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 md:gap-8">
            <div className="flex flex-col items-start gap-4 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/15 border border-purple-400/25 text-purple-300 text-xs font-black tracking-[0.1em] uppercase backdrop-blur-sm">
                <Calculator size={12} className="text-purple-300" />
                <span>VAT Reference Tool</span>
              </div>
              
              <div className="space-y-3">
                <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
                  VAT Rate <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-purple-100">Finder</span>
                </h1>
                <p className="text-slate-300 text-sm sm:text-base font-light opacity-90 max-w-2xl leading-relaxed">
                  Check statutory NBR VAT rates, reduced rates, and exemptions per code/heading of the VAT Act.
                </p>
              </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-2 sm:gap-4 shrink-0 w-full md:w-auto justify-start md:justify-end">
              <button 
                onClick={() => loadRates()} 
                disabled={loading} 
                title="Refresh VAT Rates"
                className="flex items-center gap-2 px-5 py-3 text-white hover:text-purple-200 hover:bg-white/10 transition-all rounded-2xl bg-white/5 border border-white/10 active:scale-95 text-xs font-bold cursor-pointer"
              >
                <RefreshCw size={12} className={loading ? 'animate-spin' : ''} />
                <span>Refresh Data</span>
              </button>
              <a 
                href="https://elawyersbd.com/vat-calculator-bangladesh/" 
                target="_blank" 
                rel="noopener noreferrer" 
                title="View VAT Guide"
                className="flex items-center gap-2 px-5 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-2xl text-xs font-bold transition-all shadow-lg shadow-purple-500/20 active:scale-95 cursor-pointer no-underline"
              >
                <BookOpen size={12} />
                <span>VAT Guide</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 relative z-20 -mt-16 sm:-mt-20 flex flex-col gap-6">

      {/* Search & Filters */}
      <div className="relative group">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-indigo-500 dark:group-focus-within:text-indigo-400 transition-colors" />
        <input
          type="text"
          placeholder="Search by HS Code, Service Details, or Supply type..."
          value={searchQuery}
          onChange={e => { setSearchQuery(e.target.value); setCurrentPage(1); }}
          className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-purple-500/10 focus:border-purple-400 transition-all font-semibold"
        />
      </div>

      {/* Error State */}
      {error && (
        <div className="flex items-start gap-3 p-4 rounded-2xl bg-rose-50 border border-rose-100 dark:bg-rose-950/20 dark:border-rose-900/30">
          <AlertTriangle size={14} className="text-rose-500 mt-0.5 shrink-0" />
          <div>
            <p className="text-xs font-bold text-rose-800 dark:text-rose-200 mb-0.5">Failed to sync data</p>
            <p className="text-[11px] text-rose-750 dark:text-rose-450">{error}</p>
            <button onClick={() => loadRates()} className="text-[11px] font-bold text-rose-600 hover:underline mt-1 bg-transparent border-none cursor-pointer">Retry Sync</button>
          </div>
        </div>
      )}

      {/* Table Container */}
      <div className="w-full rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl shadow-slate-200/50 dark:shadow-none overflow-hidden border-separate">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-purple-600 text-white border-b border-purple-700">
                {[
                  { key: 'code', label: 'HS/Code', className: 'w-[15%]' },
                  { key: 'details', label: 'Service Details', className: 'w-[40%]' },
                  { key: 'rate', label: 'VAT Rate', className: 'w-[10%]' },
                  { key: 'vds', label: 'VDS', className: 'w-[10%]' },
                  { key: 'remarks', label: 'Remarks', className: 'w-[25%]' },
                ].map(({ key, label, className }) => (
                  <th 
                    key={key} 
                    onClick={() => requestSort(key as keyof VatRate)}
                    className={`px-6 py-4 text-[10px] font-black uppercase tracking-widest cursor-pointer group hover:bg-purple-700 transition-colors whitespace-nowrap ${className}`}
                  >
                    <div className="flex items-center gap-2">
                      {label} {getSortIcon(key as keyof VatRate)}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
              {loading ? (
                Array.from({ length: 8 }).map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <td key={j} className="px-6 py-4">
                        <div className="h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full w-full" />
                      </td>
                    ))}
                  </tr>
                ))
              ) : paginatedRates.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-24 text-center">
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }} 
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center gap-3"
                    >
                      <div className="h-16 w-16 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center">
                        <Calculator size={32} className="text-slate-205 dark:text-slate-700" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-800 dark:text-white">No results found</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Try searching for a different keyword or HS code.</p>
                      </div>
                    </motion.div>
                  </td>
                </tr>
              ) : (
                paginatedRates.map((rate) => (
                  <tr key={rate.id} className="group hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors font-medium">
                    <td className="px-6 py-4">
                      <span className="text-[10px] font-bold text-purple-600 bg-purple-50 dark:bg-purple-950/40 dark:text-purple-400 px-2.5 py-1 rounded-lg font-mono tracking-tight">
                        {rate.code || '—'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-xs font-bold text-slate-850 dark:text-slate-100 leading-relaxed capitalize">{rate.details}</span>
                        <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity">
                          Supply Type: {rate.supply}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-black ${rate.rate && parseFloat(rate.rate) > 0 ? 'text-purple-600 dark:text-purple-400' : 'text-slate-400 dark:text-slate-500 italic'}`}>
                        {rate.rate ? (parseFloat(rate.rate) * 100).toFixed(1) + '%' : 'Exempt'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5">
                        <div className={`h-1.5 w-1.5 rounded-full ${rate.vds && rate.vds.toLowerCase() === 'yes' ? 'bg-emerald-500' : 'bg-slate-350 dark:bg-slate-700'}`} />
                        <span className={`text-[11px] font-bold ${rate.vds && rate.vds.toLowerCase() === 'yes' ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-505 dark:text-slate-450'}`}>
                          {rate.vds || '—'}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-[10px] text-slate-550 dark:text-slate-400 leading-relaxed font-medium line-clamp-2 group-hover:line-clamp-none transition-all cursor-help" title={rate.remarks}>
                        {rate.remarks || '—'}
                      </p>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {!loading && filteredRates.length > 0 && (
          <div className="px-6 py-4 bg-slate-50/30 dark:bg-slate-900/50 border-t border-slate-100/50 dark:border-slate-800/50 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-[11px] text-slate-400 font-bold uppercase tracking-widest">
              Showing {((currentPage - 1) * ITEMS_PER_PAGE) + 1}–{Math.min(currentPage * ITEMS_PER_PAGE, filteredRates.length)} of {filteredRates.length} Entries
            </span>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => { setCurrentPage(p => Math.max(1, p - 1)); window.scrollTo(0, 0); }} 
                disabled={currentPage === 1} 
                title="Previous Page"
                className="p-2 rounded-xl text-slate-400 hover:bg-slate-105 hover:text-indigo-650 border border-transparent disabled:opacity-30 disabled:hover:bg-transparent transition-all shadow-sm active:scale-95 cursor-pointer bg-transparent"
              >
                <ChevronLeft size={16} />
              </button>
              
              <div className="flex items-center gap-1.5">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum = currentPage;
                  if (currentPage <= 3) pageNum = i + 1;
                  else if (currentPage >= totalPages - 2) pageNum = totalPages - 4 + i;
                  else pageNum = currentPage - 2 + i;
                  
                  if (pageNum < 1 || pageNum > totalPages) return null;
                  
                  return (
                    <button 
                      key={pageNum} 
                      onClick={() => { setCurrentPage(pageNum); window.scrollTo(0, 0); }}
                      className={`h-8 w-8 rounded-xl text-[10px] font-black transition-all active:scale-90 cursor-pointer ${
                        currentPage === pageNum 
                          ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30' 
                          : 'bg-white dark:bg-slate-900 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-100 dark:border-slate-800'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>

              <button 
                onClick={() => { setCurrentPage(p => Math.min(totalPages, p + 1)); window.scrollTo(0, 0); }} 
                disabled={currentPage === totalPages} 
                title="Next Page"
                className="p-2 rounded-xl text-slate-400 hover:bg-slate-105 hover:text-indigo-650 border border-transparent disabled:opacity-30 disabled:hover:bg-transparent transition-all shadow-sm active:scale-95 cursor-pointer bg-transparent"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Helpful Info Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-950/10 border border-purple-100 dark:border-purple-900/20 flex gap-4 items-start">
          <div className="h-8 w-8 rounded-lg bg-purple-600 flex items-center justify-center shrink-0">
            <Info size={16} className="text-white" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white">HS Code Reference</h4>
            <p className="text-[10px] text-slate-550 dark:text-slate-400 mt-1 leading-relaxed font-semibold">Search by Harmonized System (HS) codes to find specific tax obligations for your imports or exports.</p>
          </div>
        </div>
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/10 border border-emerald-100 dark:border-emerald-900/20 flex gap-4 items-start">
          <div className="h-8 w-8 rounded-lg bg-emerald-650 flex items-center justify-center shrink-0">
            <ShieldCheck size={16} className="text-white" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white">VDS Applicability</h4>
            <p className="text-[10px] text-slate-550 dark:text-slate-400 mt-1 leading-relaxed font-semibold">VAT Deducted at Source (VDS) status is indicated for each service. Ensure compliance with NBR regulations.</p>
          </div>
        </div>
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/10 border border-amber-100 dark:border-amber-900/20 flex gap-4 items-start">
          <div className="h-8 w-8 rounded-lg bg-amber-600 flex items-center justify-center shrink-0">
            <AlertTriangle size={16} className="text-white" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white">Exemption Notes</h4>
            <p className="text-[10px] text-slate-550 dark:text-slate-400 mt-1 leading-relaxed font-semibold">Hover over remarks to see detailed SRO exemptions and specific legal conditions for reduced rates.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
  );
}
