import React, { useState } from 'react';
import { 
  Building2, Wand2, Calculator, ChevronRight, 
  CheckCircle2, AlertCircle, Calendar, MessageSquare, Globe, User
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const ENTITIES = [
  { id: 'sole', name: 'Sole Proprietorship', basePrice: 5000 },
  { id: 'partnership', name: 'Partnership Firm', basePrice: 8000 },
  { id: 'private', name: 'Private Limited Company', basePrice: 15000 },
  { id: 'opc', name: 'One-Person Company - OPC', basePrice: 25000 },
  { id: 'foreign', name: 'Foreign Branch/Liaison Office', basePrice: 50000 },
];

const ADDONS = [
  { id: 'trade', label: 'Trade License Processing', price: 4000 },
  { id: 'vat', label: 'VAT Registration / BIN', price: 3000 },
  { id: 'tin', label: 'e-TIN Registration', price: 1000 },
];

const RECOMMENDATIONS: Record<string, any> = {
  "Bangladeshi Individual": [
    { 
      intent: "Requires limited liability", 
      entity: "Private Limited Company", 
      explanation: "A Private Limited Company protects your personal assets and provides a credible framework for investors.",
      link: "#",
      features: ["Investor credibility", "Asset protection", "Scalable structure"]
    },
    { 
      intent: "Does not require limited liability, operates alone", 
      entity: "Sole Proprietorship", 
      explanation: "Best for small businesses run by one person with low cost. Owner has full control but personal liability.",
      link: "#",
      features: ["Low cost", "Full control", "Fast setup"]
    },
    { 
      intent: "Does not require limited liability, operates with partners", 
      entity: "Partnership Firm", 
      explanation: "Suitable when multiple people operate together. Easy to start, but partners have personal liability.",
      link: "#",
      features: ["Shared responsibility", "Easier funding", "Simple registration"]
    }
  ],
  "Bangladeshi Company": [
    { 
      intent: "Corporate investment in Bangladesh", 
      entity: "Private Limited Company", 
      explanation: "One legal entity investing in another must operate through a corporate structure under company law.",
      link: "#",
      features: ["Inter-company structure", "Tax efficiency", "Legal compliance"]
    }
  ],
  "Foreign Individual": [
    { 
      intent: "Entering Bangladesh market", 
      entity: "Private Limited Company", 
      explanation: "Foreign investors need a registered company to legally operate, open bank accounts, and repatriate profits.",
      link: "#",
      features: ["100% foreign ownership possible", "Full profit repatriation", "BIDA support"]
    }
  ],
  "Foreign Company": [
    { 
      intent: "Fully commercial operation", 
      entity: "Private Limited Company", 
      explanation: "If earning revenue locally, a subsidiary company is required for taxation, contracts, and commercial transactions.",
      link: "#",
      features: ["Local revenue generation", "Separate legal entity", "Tax compliance"]
    },
    { 
      intent: "Cost center with local income", 
      entity: "Branch Office", 
      explanation: "Suitable when the parent company operates directly in Bangladesh and receives local payments.",
      link: "#",
      features: ["Commercial activity", "Direct parent control", "BIDA approval"]
    },
    { 
      intent: "Cost center with no local income", 
      entity: "Liaison Office", 
      explanation: "Used only for communication or marketing. Cannot generate income locally.",
      link: "#",
      features: ["Market promotion", "Communication hub", "Tax neutral"]
    }
  ]
};

const BusinessSetupTools: React.FC = () => {
  const lmsUrl = import.meta.env.VITE_LMS_URL || 'https://academy.elawyersbd.com';
  // Recommendation State
  const [investorType, setInvestorType] = useState<string>('');
  const [businessIntent, setBusinessIntent] = useState<string>('');
  
  // Calculator State
  const [selectedEntityId, setSelectedEntityId] = useState<string>('');
  const [selectedAddons, setSelectedAddons] = useState<Set<string>>(new Set());

  const handleAddonToggle = (id: string) => {
    const next = new Set(selectedAddons);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelectedAddons(next);
  };

  const totalPrice = (ENTITIES.find(e => e.id === selectedEntityId)?.basePrice || 0) +
    ADDONS.filter(a => selectedAddons.has(a.id)).reduce((acc, a) => acc + a.price, 0);

  const currentRecommendation = investorType && businessIntent 
    ? RECOMMENDATIONS[investorType]?.find((r: any) => r.intent === businessIntent)
    : null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Entity Recommendation Tool */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[2.5rem] border border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-slate-900/60 backdrop-blur-2xl p-8 flex flex-col gap-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)]"
      >
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-teal-100 text-teal-600 border border-teal-200">
            <Wand2 size={20} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Entity Recommendation Tool</h3>
            <p className="text-xs text-slate-505 font-medium italic">Find the right structure for your venture</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] px-1 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-teal-500" />
              Who are you? (Investor Profile)
            </label>
            <div className="grid grid-cols-2 gap-3">
              {Object.keys(RECOMMENDATIONS).map(type => (
                <button
                  key={type}
                  onClick={() => { setInvestorType(type); setBusinessIntent(''); }}
                  className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all gap-2 text-center ${
                    investorType === type
                      ? 'bg-teal-600 text-white border-teal-600 shadow-md transform scale-[1.02]'
                      : 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-teal-200 dark:hover:border-teal-700 hover:bg-teal-50/30 dark:hover:bg-teal-900/20'
                  }`}
                >
                  {type.includes('Foreign') ? <Globe size={18} /> : <User size={18} />}
                  <span className="text-[11px] font-bold leading-tight">{type}</span>
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence>
            {investorType && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-2"
              >
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] px-1 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                  What is your primary goal?
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {RECOMMENDATIONS[investorType].map((r: any) => (
                    <button
                      key={r.intent}
                      onClick={() => setBusinessIntent(r.intent)}
                      className={`flex items-center gap-3 p-4 rounded-xl border transition-all text-left group ${
                        businessIntent === r.intent
                          ? 'bg-teal-55/70 border-teal-300 ring-1 ring-teal-500/20'
                          : 'bg-white/50 border-slate-100 text-slate-700 hover:border-teal-200 hover:bg-white'
                      }`}
                    >
                      <div className={`p-1.5 rounded-lg transition-colors ${
                        businessIntent === r.intent ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-400 group-hover:bg-teal-100 group-hover:text-teal-600'
                      }`}>
                        <ChevronRight size={14} className={businessIntent === r.intent ? '' : 'text-slate-300'} />
                      </div>
                      <span className={`text-[13px] font-bold ${businessIntent === r.intent ? 'text-teal-900' : 'text-slate-700'}`}>
                        {r.intent}
                      </span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait">
          {currentRecommendation ? (
            <motion.div 
              key={`${investorType}-${businessIntent}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="mt-2 p-6 rounded-3xl bg-teal-600 text-white shadow-xl shadow-teal-200 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 -mr-8 -mt-8 w-24 h-24 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-all duration-500" />
              
              <div className="relative z-10 space-y-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest opacity-80 mb-1">Recommended Structure</p>
                  <h4 className="text-xl font-black tracking-tight">{currentRecommendation.entity}</h4>
                </div>
                
                <p className="text-sm font-medium leading-relaxed opacity-90">
                  {currentRecommendation.explanation}
                </p>

                <div className="pt-4 border-t border-white/20">
                  <ul className="space-y-2">
                    {currentRecommendation.features.map((f: string, i: number) => (
                      <li key={i} className="flex items-center gap-2 text-xs font-bold">
                        <CheckCircle2 size={12} className="text-teal-200" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-2 pt-2">
                  <a href="https://wa.me/8801313583838" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold transition-all shadow-md active:scale-95">
                    <MessageSquare size={14} />
                    WhatsApp
                  </a>
                  <a href={`${lmsUrl}/meetingtag`} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-white text-teal-600 rounded-xl text-xs font-bold transition-all shadow-md active:scale-95">
                    <Calendar size={14} />
                    Consultant
                  </a>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="mt-2 flex-1 flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-slate-200 rounded-3xl opacity-60">
              <Building2 size={32} className="text-slate-300 mb-2" />
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Awaiting Selections</p>
            </div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Registration Cost Estimator */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-[2.5rem] border border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-slate-900/60 backdrop-blur-2xl p-8 flex flex-col gap-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)]"
      >
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-teal-100 text-teal-600 border border-teal-200">
            <Calculator size={20} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Cost Estimator</h3>
            <p className="text-xs text-slate-505 font-medium italic">Estimated setup fees & compliance</p>
          </div>
        </div>

        <div className="space-y-4 flex-1">
          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] px-1 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-teal-500" />
              Select Entity Type
            </label>
            <div className="grid grid-cols-1 gap-2.5">
              {ENTITIES.map(e => (
                <button
                  key={e.id}
                  onClick={() => setSelectedEntityId(e.id)}
                  className={`flex items-center justify-between px-5 py-4 rounded-2xl border transition-all group ${
                    selectedEntityId === e.id
                      ? 'bg-teal-50 dark:bg-teal-950/30 border-teal-500 ring-2 ring-teal-500/20 shadow-md transform scale-[1.01]'
                      : 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-teal-200 dark:hover:border-teal-700 hover:bg-teal-50/10 dark:hover:bg-teal-900/20'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-1.5 rounded-lg transition-colors ${
                      selectedEntityId === e.id ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-400 group-hover:bg-teal-100 group-hover:text-teal-600'
                    }`}>
                      <Building2 size={16} />
                    </div>
                    <span className={`text-[13px] font-bold ${selectedEntityId === e.id ? 'text-teal-950' : 'text-slate-800'}`}>
                      {e.name}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className={`text-xs font-mono font-black ${selectedEntityId === e.id ? 'text-teal-700' : 'text-slate-400'}`}>
                      BDT {e.basePrice.toLocaleString()}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <label className="text-[10px] font-bold text-slate-700 uppercase tracking-widest px-1">Required Addons</label>
            <div className="grid grid-cols-1 gap-2">
              {ADDONS.map(addon => (
                <button
                  key={addon.id}
                  onClick={() => handleAddonToggle(addon.id)}
                  className={`flex items-center justify-between px-4 py-3 rounded-2xl border transition-all text-xs font-bold ${
                    selectedAddons.has(addon.id)
                      ? 'bg-teal-600 text-white border-teal-600 shadow-md translate-x-1'
                      : 'bg-white/60 dark:bg-slate-800/60 border-slate-100 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-teal-200 dark:hover:border-teal-700'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {selectedAddons.has(addon.id) ? <CheckCircle2 size={14} /> : <div className="w-3.5 h-3.5 rounded-full border border-slate-300" />}
                    <span>{addon.label}</span>
                  </div>
                  <span className={selectedAddons.has(addon.id) ? 'opacity-80' : 'text-slate-400'}>+ BDT {addon.price.toLocaleString()}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-auto pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-end justify-between mb-4 px-2">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Estimated Cost</p>
              <h4 className="text-3xl font-black text-teal-700 dark:text-teal-400 tracking-tighter">
                BDT {totalPrice.toLocaleString()}
              </h4>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100 uppercase tracking-tighter">Consultancy Incl.</p>
            </div>
          </div>
          
          <div className="bg-amber-50/60 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/40 rounded-2xl p-4 flex gap-3">
            <AlertCircle size={14} className="text-amber-600 mt-0.5 shrink-0" />
            <p className="text-[10px] text-amber-900 leading-relaxed font-medium">
              *Estimate covers legal & consultancy fees. Government challan fees and city corp taxes vary based on authorized capital and location.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Detailed Business Structures & Checklists */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="lg:col-span-2 rounded-[2.5rem] border border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-slate-900/60 backdrop-blur-2xl p-8 flex flex-col gap-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)]"
      >
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-teal-100 text-teal-600 border border-teal-200">
            <Building2 size={20} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Detailed Business Structures & Checklists</h3>
            <p className="text-xs text-slate-505 font-medium italic">Legal basis, compliance & registration steps</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              title: "1. Sole Proprietorship",
              content: [
                { label: "Legal Basis", text: "No specific law – unincorporated individual business. Requires trade license and TIN." },
                { label: "Formation", text: "Get trade license and TIN. No RJSC filing needed. Timeline: 1–2 weeks." },
                { label: "Liability", text: "Unlimited personal liability. Owner's assets are at risk." },
                { label: "Taxation", text: "Profits taxed as personal income at progressive rates (up to 30%)." }
              ]
            },
            {
              title: "2. Partnership Firm",
              content: [
                { label: "Legal Basis", text: "Partnership Act, 1932. Minimum 2 partners (maximum 20)." },
                { label: "Formation", text: "Written Partnership Deed recommended. RJSC registration is optional. Timeline: 2–4 weeks." },
                { label: "Liability", text: "General partners have joint and several unlimited personal liability." },
                { label: "Taxation", text: "Pass-through entity; profit allocated to partners and taxed as personal income." }
              ]
            },
            {
              title: "3. Private Limited Company",
              content: [
                { label: "Legal Basis", text: "Companies Act, 1994. Minimum 2 shareholders and 2 directors." },
                { label: "Formation", text: "Name Clearance → MOA/AOA → RJSC Certificate. Timeline: 4–6 weeks." },
                { label: "Liability", text: "Limited to contributed capital. Personal assets are generally safe." },
                { label: "Taxation", text: "Corporate tax (e.g., 27.5%). Dividends subject to 20% withholding tax." }
              ]
            },
            {
              title: "4. Branch / Liaison Office",
              content: [
                { label: "Legal Basis", text: "FERA and Companies Act. Requires BIDA approval." },
                { label: "Branch Office", text: "Can engage in commercial activities. Parent company bears full liability." },
                { label: "Liaison Office", text: "Cannot engage in profit-making activities. Funded entirely via inward remittances." },
                { label: "Taxation", text: "Branch is taxed like a domestic company; Liaison is tax-neutral." }
              ]
            }
          ].map((item, idx) => (
            <div key={idx} className="group/item flex flex-col rounded-3xl border border-slate-100 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 p-6 hover:border-teal-200 dark:hover:border-teal-800 hover:shadow-lg transition-all duration-300">
              <h4 className="text-sm font-black text-slate-900 dark:text-white mb-4 group-hover/item:text-teal-600 dark:group-hover/item:text-teal-400 transition-colors uppercase tracking-tight">{item.title}</h4>
              <div className="space-y-4">
                {item.content.map((c, i) => (
                  <div key={i} className="space-y-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{c.label}</p>
                    <p className="text-xs font-medium text-slate-700 leading-relaxed">{c.text}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Practical Checklist */}
          <div className="md:col-span-2 mt-4 p-8 rounded-[2rem] bg-teal-950 text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 -mr-12 -mt-12 w-48 h-48 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-500" />
            
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-white/20 border border-white/20">
                    <CheckCircle2 size={18} />
                  </div>
                  <h4 className="text-base font-bold">Local Entrepreneur Checklist</h4>
                </div>
                <ul className="space-y-3">
                  {[
                    "Confirm business name availability",
                    "Apply for Name clearance at RJSC (if Company)",
                    "Apply for Trade License via BIDA OSS or local office",
                    "Register for e-TIN and VAT (BIN)",
                    "Open business bank account & statutory registers"
                  ].map((task, i) => (
                    <li key={i} className="flex items-start gap-3 text-xs font-medium text-teal-100">
                      <CheckCircle2 size={14} className="text-emerald-400 mt-0.5 shrink-0" />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-white/20 border border-white/20">
                    <Globe size={18} />
                  </div>
                  <h4 className="text-base font-bold">Foreign Investor Checklist</h4>
                </div>
                <ul className="space-y-3">
                  {[
                    "Check sector restrictions / FDI caps",
                    "Apply for BIDA project registration",
                    "Remit foreign capital to temporary bank account",
                    "Register with RJSC for incorporation",
                    "Apply for Work Permits for foreign staff"
                  ].map((task, i) => (
                    <li key={i} className="flex items-start gap-3 text-xs font-medium text-teal-100">
                      <CheckCircle2 size={14} className="text-emerald-400 mt-0.5 shrink-0" />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default BusinessSetupTools;

