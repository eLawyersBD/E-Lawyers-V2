import React, { useState, useMemo } from 'react';
import { 
  Calculator, 
  User,
  Briefcase, 
  DollarSign, 
  PieChart, 
  Download, 
  Printer, 
  Info,
  MapPin,
  Phone,
  Building2,
  Users,
  Mail,
  Percent,
  TrendingUp,
  ExternalLink,
  AlertCircle,
  ArrowLeft,
  ChevronRight,
  X
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Helmet } from 'react-helmet-async';

// --- Inline Types & Interfaces ---
export interface EmployeeInfo {
  name: string;
  mobile: string;
  email: string;
  gender: 'Male' | 'Female' | 'Disable Person';
  location: 'Dhaka or Chattogram City Corporation' | 'Any other City Corporation' | 'Any area other than City Corporation';
  employerName: string;
  companyType: 'Private Company' | 'Government Company';
}

export interface SalaryDetails {
  basicSalary: number;
  houseRent: number;
  medicalAllowance: number;
  conveyanceAllowance: number;
  allowance: number;
  employerContributionPF: number;
  employeeContributionPF: number;
  leaveEncashment: number;
  overtime: number;
  otherMonthlyBenefits: number;
  eidBonus: number;
  otherYearlyBenefits: number;
}

export interface CalculationResult {
  totalGrossSalary: number;
  taxableIncome: number;
  taxLiabilityBeforeRebate: number;
  rebate: number;
  rebateDetails: {
    threePercentTaxable: number;
    fifteenPercentInvestment: number;
    maxEligibleRebate: number;
    requiredInvestment: number;
    actualRebate: number;
  };
  netTaxPayable: number;
  monthlyTax: number;
  monthlyNetPay: number;
  takeHomePay: number;
  monthlyIncome: number;
  slabs: {
    label: string;
    taxableAmount: number;
    rate: number;
    liability: number;
  }[];
}

// --- Inline Constants ---
export const INITIAL_EMPLOYEE_INFO: EmployeeInfo = {
  name: '',
  mobile: '',
  email: '',
  gender: 'Male',
  location: 'Dhaka or Chattogram City Corporation',
  employerName: '',
  companyType: 'Private Company',
};

export const INITIAL_SALARY_DETAILS: SalaryDetails = {
  basicSalary: 0,
  houseRent: 0,
  medicalAllowance: 0,
  conveyanceAllowance: 0,
  allowance: 0,
  employerContributionPF: 0,
  employeeContributionPF: 0,
  leaveEncashment: 0,
  overtime: 0,
  otherMonthlyBenefits: 0,
  eidBonus: 0,
  otherYearlyBenefits: 0,
};

export const THRESHOLDS = {
  Male: 350000,
  Female: 400000,
  'Disable Person': 475000,
};

export const TAX_SLABS_CONFIG = [
  { label: 'On First', limit: 0, rate: 0 },
  { label: 'On Next', limit: 100000, rate: 0.05 },
  { label: 'On Next', limit: 400000, rate: 0.10 },
  { label: 'On Next', limit: 500000, rate: 0.15 },
  { label: 'On Next', limit: 500000, rate: 0.20 },
  { label: 'On Next', limit: Infinity, rate: 0.25 },
];

export const MIN_TAX = {
  'Dhaka or Chattogram City Corporation': 5000,
  'Any other City Corporation': 4000,
  'Any area other than City Corporation': 3000,
};

// --- Main Calculator Page Component ---
export default function PayrollCalculator() {
  const [employeeInfo, setEmployeeInfo] = useState<EmployeeInfo>(INITIAL_EMPLOYEE_INFO);
  const [salaryDetails, setSalaryDetails] = useState<SalaryDetails>(INITIAL_SALARY_DETAILS);
  const [investment, setInvestment] = useState<number>(0);
  const [tds, setTds] = useState<number>(0);
  const [showRebateModal, setShowRebateModal] = useState(false);

  const results = useMemo((): CalculationResult => {
    const { 
      basicSalary, houseRent, medicalAllowance, conveyanceAllowance, 
      allowance, eidBonus, employerContributionPF, employeeContributionPF, leaveEncashment, 
      overtime, otherMonthlyBenefits, otherYearlyBenefits 
    } = salaryDetails;

    // Monthly components (B19-B28)
    const monthlyTotal = basicSalary + houseRent + medicalAllowance + conveyanceAllowance + 
      allowance + employerContributionPF + leaveEncashment + overtime + otherMonthlyBenefits;
    
    // Annual Gross (C30)
    const annualGrossFromInputs = (monthlyTotal * 12) + eidBonus + otherYearlyBenefits;

    let taxableIncome = 0;
    if (employeeInfo.companyType === 'Government Company') {
      // For Govt employees (A40-C46): Only Basic and Bonus are taxable
      taxableIncome = (basicSalary * 12) + eidBonus + otherYearlyBenefits;
    } else {
      // For Private employees (A32-C37): 1/3 of total income or 500,000 is exempt
      const exemption = Math.min(annualGrossFromInputs / 3, 500000);
      taxableIncome = annualGrossFromInputs - exemption;
    }

    const threshold = THRESHOLDS[employeeInfo.gender];
    let remainingIncome = taxableIncome;
    let totalTax = 0;
    const slabsResult = [];

    const firstSlabAmount = Math.min(remainingIncome, threshold);
    slabsResult.push({
      label: `On First Tk. ${threshold.toLocaleString()}`,
      taxableAmount: firstSlabAmount,
      rate: 0,
      liability: 0
    });
    remainingIncome -= firstSlabAmount;

    for (let i = 1; i < TAX_SLABS_CONFIG.length; i++) {
      const slab = TAX_SLABS_CONFIG[i];
      if (remainingIncome <= 0) break;

      const amountInSlab = Math.min(remainingIncome, slab.limit);
      const liability = amountInSlab * slab.rate;
      
      slabsResult.push({
        label: `${slab.label} Tk. ${slab.limit === Infinity ? 'Rest' : slab.limit.toLocaleString()}`,
        taxableAmount: amountInSlab,
        rate: slab.rate * 100,
        liability: liability
      });

      totalTax += liability;
      remainingIncome -= amountInSlab;
    }

    const minTax = MIN_TAX[employeeInfo.location];
    const threePercentTaxable = taxableIncome * 0.03;
    const maxLimit = 1000000;
    
    // Max Eligible Rebate = IF(Total Tax < Min Tax, 0, MIN(3% Taxable, 1M))
    const maxEligibleRebate = totalTax < minTax ? 0 : Math.min(threePercentTaxable, maxLimit);
    
    // Required Investment = Max Eligible Rebate / 15 * 100
    const requiredInvestment = (maxEligibleRebate / 15) * 100;
    
    // Actual Rebate = MIN(Actual Investment, Required Investment) * 0.15
    const rebate = Math.min(investment, requiredInvestment) * 0.15;
    
    let netTaxPayable = Math.max(0, totalTax - rebate);
    
    if (netTaxPayable > 0 && netTaxPayable < minTax) {
      netTaxPayable = minTax;
    }

    const finalTaxPayable = Math.max(0, netTaxPayable - tds);
    const monthlyTax = finalTaxPayable / 12;
    
    // Monthly Breakdown (A74-D700)
    const monthlyGross = monthlyTotal + (eidBonus / 12) + (otherYearlyBenefits / 12);
    const monthlyNetPay = monthlyGross - monthlyTax - employeeContributionPF;
    
    const takeHomePay = monthlyNetPay;
    const monthlyIncome = monthlyGross;

    return {
      totalGrossSalary: annualGrossFromInputs,
      taxableIncome,
      taxLiabilityBeforeRebate: totalTax,
      rebate,
      rebateDetails: {
        threePercentTaxable,
        fifteenPercentInvestment: investment * 0.15,
        maxEligibleRebate,
        requiredInvestment,
        actualRebate: rebate
      },
      netTaxPayable: finalTaxPayable,
      monthlyTax,
      monthlyNetPay,
      takeHomePay,
      monthlyIncome,
      slabs: slabsResult
    };
  }, [employeeInfo, salaryDetails, investment, tds]);

  const handleEmployeeChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setEmployeeInfo(prev => ({ ...prev, [name]: value }));
  };

  const handleSalaryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSalaryDetails(prev => ({ ...prev, [name]: parseFloat(value) || 0 }));
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-BD', {
      style: 'currency',
      currency: 'BDT',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 transition-colors duration-300 pb-20 flex flex-col gap-12">
      <Helmet>
        <title>Payroll & Tax Calculator Bangladesh | Salary Tax Estimator 2026 - E-Lawyers</title>
        <meta name="description" content="Free online salary and tax calculator for Bangladesh. Calculate gross-to-net salary, provident fund (PF) contributions, tax exemptions, and rebates." />
        <meta name="keywords" content="payroll calculator Bangladesh, salary tax calculator BD, income tax rebate calculator, provident fund tax BD, monthly net pay calculator" />
        <link rel="canonical" href="https://elawyersbd.com/tools/payroll-calc" />
        <meta property="og:title" content="Payroll & Tax Calculator Bangladesh | E-Lawyers" />
        <meta property="og:description" content="Free salary and tax estimator complying with Bangladesh tax law. Calculate gross, net pay, PF and rebates easily." />
        <meta property="og:url" content="https://elawyersbd.com/tools/payroll-calc" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://elawyersbd.com/" },
            { "@type": "ListItem", "position": 2, "name": "Resources", "item": "https://elawyersbd.com/resources" },
            { "@type": "ListItem", "position": 3, "name": "Payroll & Tax Calculator", "item": "https://elawyersbd.com/tools/payroll-calc" }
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
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2000" 
            alt="Payroll Calculator" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-rose-950/80 to-slate-900/90 transition-colors duration-500"></div>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-rose-600/15 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-rose-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '36px 36px' }} />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 md:pt-10">
          {/* Breadcrumbs row */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-5 md:mb-12 pb-4 md:pb-6 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Link 
                to="/resources"
                className="group flex items-center gap-2 text-slate-300 hover:text-rose-300 transition-colors text-sm font-bold no-underline"
              >
                <div className="p-1.5 rounded-lg bg-white/10 border border-white/10 group-hover:border-rose-500/30 group-hover:bg-rose-500/10 transition-all">
                  <ArrowLeft size={14} className="text-white" />
                </div>
                <span>Back to Resources</span>
              </Link>
              <ChevronRight size={14} className="text-white/30" />
              <span className="hidden sm:inline text-slate-400 text-sm font-medium">Payroll & Tax Calculator</span>
            </div>
          </div>
          
          {/* Tool Title & Category Badge */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 md:gap-8">
            <div className="flex flex-col items-start gap-4 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/15 border border-rose-400/25 text-rose-300 text-xs font-black tracking-[0.1em] uppercase backdrop-blur-sm">
                <Calculator size={12} className="text-rose-300" />
                <span>Corporate & Payroll Tools</span>
              </div>
              
              <div className="space-y-3">
                <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
                  Payroll & Tax <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-300 to-rose-100">Calculator</span>
                </h1>
                <p className="text-slate-300 text-sm sm:text-base font-light opacity-90 max-w-2xl leading-relaxed">
                  Calculate gross-to-net salary, employee/employer PF contributions, tax exemptions, rebates, and net pay.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-4 shrink-0 w-full md:w-auto justify-start md:justify-end">
              <button 
                type="button"
                onClick={() => {
                  setEmployeeInfo(INITIAL_EMPLOYEE_INFO);
                  setSalaryDetails(INITIAL_SALARY_DETAILS);
                  setInvestment(0);
                  setTds(0);
                }} 
                className="flex items-center gap-2 px-5 py-3 text-white hover:text-rose-200 hover:bg-white/10 transition-all rounded-2xl bg-white/5 border border-white/10 active:scale-95 text-xs font-bold cursor-pointer"
              >
                <span>Reset Fields</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 relative z-20 -mt-16 sm:-mt-20 flex flex-col gap-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left Column: Inputs */}
          <div className="space-y-8 print:hidden">
            
            {/* Employee Information */}
            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-[2rem] border border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-slate-900/60 backdrop-blur-2xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] overflow-hidden"
            >
              <div className="px-4 sm:px-8 py-4 sm:py-6 border-b border-slate-100 dark:border-slate-800 bg-white/30 dark:bg-slate-900/30 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <User size={18} className="text-rose-500 dark:text-rose-400" />
                  <h2 className="font-semibold text-slate-800 dark:text-white">Employee Information</h2>
                </div>
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label 
                    htmlFor="emp-input-name"
                    className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                  >
                    Full Name
                  </label>
                  <div className="relative">
                    <input 
                      id="emp-input-name"
                      type="text" 
                      name="name"
                      value={employeeInfo.name}
                      onChange={handleEmployeeChange}
                      placeholder="e.g. John Doe"
                      className="w-full pl-10 pr-4 py-2.5 bg-white/60 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-rose-500/20 focus:border-rose-400 dark:focus:border-rose-500 transition-all outline-none text-slate-800 dark:text-white"
                    />
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label 
                    htmlFor="emp-input-mobile"
                    className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                  >
                    Mobile Number
                  </label>
                  <div className="relative">
                    <input 
                      id="emp-input-mobile"
                      type="tel" 
                      name="mobile"
                      value={employeeInfo.mobile}
                      onChange={handleEmployeeChange}
                      placeholder="017XXXXXXXX"
                      className="w-full pl-10 pr-4 py-2.5 bg-white/60 border border-slate-100 rounded-xl focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition-all outline-none"
                    />
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label 
                    htmlFor="emp-input-email"
                    className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <input 
                      id="emp-input-email"
                      type="email" 
                      name="email"
                      value={employeeInfo.email}
                      onChange={handleEmployeeChange}
                      placeholder="john@example.com"
                      className="w-full pl-10 pr-4 py-2.5 bg-white/60 border border-slate-100 rounded-xl focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition-all outline-none"
                    />
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label 
                    htmlFor="emp-input-gender"
                    className="text-xs font-bold text-slate-500 uppercase tracking-wider cursor-pointer"
                  >
                    Gender / Status
                  </label>
                  <select 
                    id="emp-input-gender"
                    name="gender"
                    value={employeeInfo.gender}
                    onChange={handleEmployeeChange}
                    title="Select Gender / Status"
                    className="w-full px-4 py-2.5 bg-white/60 border border-slate-100 rounded-xl focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition-all outline-none appearance-none"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Disable Person">Disable Person</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label 
                    htmlFor="emp-input-location"
                    className="text-xs font-bold text-slate-500 uppercase tracking-wider cursor-pointer"
                  >
                    Location
                  </label>
                  <div className="relative">
                    <select 
                      id="emp-input-location"
                      name="location"
                      value={employeeInfo.location}
                      onChange={handleEmployeeChange}
                      title="Select Location"
                      className="w-full pl-10 pr-4 py-2.5 bg-white/60 border border-slate-100 rounded-xl focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition-all outline-none appearance-none"
                    >
                      <option value="Dhaka or Chattogram City Corporation">Dhaka/Chattogram City Corp</option>
                      <option value="Any other City Corporation">Other City Corp</option>
                      <option value="Any area other than City Corporation">Non-City Area</option>
                    </select>
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label 
                    htmlFor="emp-input-employer"
                    className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                  >
                    Employer Name
                  </label>
                  <div className="relative">
                    <input 
                      id="emp-input-employer"
                      type="text" 
                      name="employerName"
                      value={employeeInfo.employerName}
                      onChange={handleEmployeeChange}
                      placeholder="Company Name"
                      className="w-full pl-10 pr-4 py-2.5 bg-white/60 border border-slate-100 rounded-xl focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition-all outline-none"
                    />
                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label 
                    htmlFor="emp-input-company-type"
                    className="text-xs font-bold text-slate-500 uppercase tracking-wider cursor-pointer"
                  >
                    Company Type
                  </label>
                  <div className="relative">
                    <select 
                      id="emp-input-company-type"
                      name="companyType"
                      value={employeeInfo.companyType}
                      onChange={handleEmployeeChange}
                      title="Select Company Type"
                      className="w-full pl-10 pr-4 py-2.5 bg-white/60 border border-slate-100 rounded-xl focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition-all outline-none appearance-none"
                    >
                      <option value="Private Company">Private Company</option>
                      <option value="Government Company">Government Company</option>
                    </select>
                    <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Salary Details */}
            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="rounded-[2rem] border border-white/60 bg-white/40 backdrop-blur-2xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] overflow-hidden"
            >
              <div className="px-4 sm:px-8 py-4 sm:py-6 border-b border-white/40 bg-white/20 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <DollarSign size={18} className="text-rose-600" />
                  <h2 className="font-semibold text-slate-800">Salary Components</h2>
                </div>
                <span className="text-[10px] font-bold text-rose-600 bg-rose-50 px-2 py-1 rounded uppercase tracking-wider">Monthly / Yearly</span>
              </div>
              <div className="p-6 grid grid-cols-1 gap-y-4">
                {[
                  { label: 'Basic Salary (Monthly)', name: 'basicSalary' },
                  { label: 'House Rent (Monthly)', name: 'houseRent' },
                  { label: 'Medical Allowance (Monthly)', name: 'medicalAllowance' },
                  { label: 'Conveyance (Monthly)', name: 'conveyanceAllowance' },
                  { label: 'Other Allowance (Monthly)', name: 'allowance' },
                  { label: 'Employer PF (Monthly)', name: 'employerContributionPF' },
                  { label: 'Employee PF (Monthly)', name: 'employeeContributionPF' },
                  { label: 'Leave Encashment (Monthly)', name: 'leaveEncashment' },
                  { label: 'Overtime (Monthly)', name: 'overtime' },
                  { label: 'Other Monthly Benefits', name: 'otherMonthlyBenefits' },
                  { label: 'Eid Bonus (Yearly)', name: 'eidBonus' },
                  { label: 'Other Yearly Benefits', name: 'otherYearlyBenefits' },
                ].map((field) => (
                  <div key={field.name} className="flex items-center justify-between group">
                    <label 
                      htmlFor={`salary-input-${field.name}`}
                      className="text-sm text-slate-600 font-medium group-hover:text-slate-900 transition-colors cursor-pointer"
                    >
                      {field.label}
                    </label>
                    <div className="relative w-40">
                      <input 
                        id={`salary-input-${field.name}`}
                        type="number" 
                        name={field.name}
                        value={(salaryDetails as any)[field.name] || ''}
                        onChange={handleSalaryChange}
                        title={field.label}
                        placeholder="0.00"
                        className="w-full text-right pr-4 py-1.5 bg-white/60 border border-slate-100 rounded-lg focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition-all outline-none text-sm font-mono"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* Investment & Deductions */}
            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="rounded-[2rem] border border-white/60 bg-white/40 backdrop-blur-2xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] overflow-hidden"
            >
              <div className="px-4 sm:px-8 py-4 sm:py-6 border-b border-white/40 bg-white/20 flex items-center gap-2">
                <PieChart size={18} className="text-rose-600" />
                <h2 className="font-semibold text-slate-800">Investment & Deductions</h2>
              </div>
              <div className="p-6 grid grid-cols-1 gap-6">
                <div className="space-y-1.5">
                  <label 
                    htmlFor="salary-input-investment"
                    className="text-xs font-bold text-slate-500 uppercase tracking-wider cursor-pointer"
                  >
                    Annual Investment
                  </label>
                  <div className="relative">
                    <input 
                      id="salary-input-investment"
                      type="number" 
                      value={investment || ''}
                      onChange={(e) => setInvestment(parseFloat(e.target.value) || 0)}
                      placeholder="0.00"
                      className="w-full pl-10 pr-4 py-2.5 bg-white/60 border border-slate-100 rounded-xl focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition-all outline-none font-mono"
                    />
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  </div>
                  <p className="text-[10px] text-slate-400 italic">DPS, Savings Certificate, Insurance, etc.</p>
                </div>
                <div className="space-y-1.5">
                  <label 
                    htmlFor="salary-input-tds"
                    className="text-xs font-bold text-slate-500 uppercase tracking-wider cursor-pointer"
                  >
                    TDS / Already Paid (Adjusted)
                  </label>
                  <div className="relative">
                    <input 
                      id="salary-input-tds"
                      type="number" 
                      value={tds || ''}
                      onChange={(e) => setTds(parseFloat(e.target.value) || 0)}
                      placeholder="0.00"
                      className="w-full pl-10 pr-4 py-2.5 bg-white/60 border border-slate-100 rounded-xl focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition-all outline-none font-mono"
                    />
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  </div>
                  <p className="text-[10px] text-slate-400 italic">Tax deducted at source or advance tax</p>
                </div>
              </div>
            </motion.section>

            {/* Monthly Payslip Breakdown */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25 }}
              className="rounded-[2rem] border border-white/60 bg-white/40 backdrop-blur-2xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] overflow-hidden"
            >
              <div className="px-4 sm:px-8 py-4 sm:py-6 border-b border-white/40 bg-white/20 flex items-center justify-between">
                <h3 className="font-semibold text-slate-800">Monthly Payslip Breakdown</h3>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Standard Month</span>
              </div>
              <div className="p-6 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Basic Salary</span>
                  <span className="font-medium">{formatCurrency(salaryDetails.basicSalary)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Monthly Allowances & Benefits</span>
                  <span className="font-medium">{formatCurrency(
                    salaryDetails.houseRent + 
                    salaryDetails.medicalAllowance + 
                    salaryDetails.conveyanceAllowance + 
                    salaryDetails.allowance + 
                    salaryDetails.otherMonthlyBenefits +
                    salaryDetails.employerContributionPF +
                    salaryDetails.leaveEncashment +
                    salaryDetails.overtime
                  )}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Yearly Bonus (Monthly Portion)</span>
                  <span className="font-medium">{formatCurrency((salaryDetails.eidBonus + salaryDetails.otherYearlyBenefits) / 12)}</span>
                </div>
                <div className="flex justify-between text-sm pt-2 border-t border-slate-50">
                  <span className="font-semibold text-slate-700">Monthly Gross Income</span>
                  <span className="font-semibold text-slate-900">{formatCurrency(results.monthlyIncome)}</span>
                </div>
                <div className="space-y-2 pt-2">
                  <div className="flex justify-between text-sm text-red-500">
                    <span>Income Tax (Monthly)</span>
                    <span>-{formatCurrency(results.monthlyTax)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-red-500">
                    <span>Employee PF (Monthly)</span>
                    <span>-{formatCurrency(salaryDetails.employeeContributionPF)}</span>
                  </div>
                </div>
                <div className="flex justify-between text-base pt-3 border-t border-slate-100">
                  <span className="font-bold text-slate-900">Net Take Home</span>
                  <span className="font-bold text-rose-600">{formatCurrency(results.monthlyNetPay)}</span>
                </div>
              </div>
            </motion.div>

            {/* Quick Tips */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-blue-50/50 rounded-2xl p-6 border border-blue-100"
            >
              <div className="flex gap-3">
                <div className="p-2 bg-blue-100 rounded-lg text-blue-600 h-fit">
                  <Info size={18} />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-blue-900">Tax Saving Tip</h4>
                  <p className="text-xs text-blue-800/70 leading-relaxed">
                    You can claim up to 15% rebate on your eligible investments. 
                    Maximize your DPS and Savings Certificates to reduce your net tax liability.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Results & Optimization */}
          <div className="space-y-6">
            
            {/* Summary Card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-rose-900 rounded-3xl p-8 text-white shadow-2xl shadow-rose-200 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-rose-400/20 rounded-full blur-3xl"></div>
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-8">
                  <span className="text-rose-300 text-sm font-medium uppercase tracking-widest">Monthly Net Pay</span>
                  <div className="p-2 bg-white/10 rounded-lg backdrop-blur-md">
                    <DollarSign size={20} />
                  </div>
                </div>
                
                <div className="mb-8">
                  <AnimatePresence mode="wait">
                    <motion.h3 
                      key={results.monthlyNetPay}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-5xl font-bold tracking-tighter mb-1"
                    >
                      {formatCurrency(results.monthlyNetPay)}
                    </motion.h3>
                  </AnimatePresence>
                  <p className="text-rose-400 text-xs font-medium">Estimated monthly take-home after tax & PF</p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/10">
                  <div>
                    <p className="text-rose-400 text-[10px] uppercase font-bold tracking-wider mb-1">Annual Net</p>
                    <p className="text-xl font-bold">{formatCurrency(results.monthlyNetPay * 12)}</p>
                  </div>
                  <div>
                    <p className="text-rose-400 text-[10px] uppercase font-bold tracking-wider mb-1">Monthly Tax</p>
                    <p className="text-xl font-bold">{formatCurrency(results.monthlyTax)}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Investment Rebate Limit Box */}
            <motion.a
              href="https://elawyersbd.com/investment-rebate-limit/"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.03, translateY: -4 }}
              whileTap={{ scale: 0.98 }}
              className="block bg-gradient-to-br from-rose-600 via-violet-700 to-purple-800 rounded-3xl p-8 text-white shadow-2xl shadow-rose-200 group relative overflow-hidden border border-white/10"
            >
              {/* Animated background elements */}
              <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-colors duration-500" />
              <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 bg-rose-400/20 rounded-full blur-2xl group-hover:bg-rose-400/30 transition-colors duration-500" />
              
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-30 transition-all duration-500 group-hover:scale-110">
                <ExternalLink size={64} />
              </div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md shadow-inner">
                    <TrendingUp size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl leading-tight">Investment Rebate Limit</h3>
                    <p className="text-rose-100 text-xs font-medium opacity-80">Maximize your tax savings</p>
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div className="bg-white/10 rounded-2xl p-5 backdrop-blur-sm border border-white/5">
                    <p className="text-rose-200 text-[10px] uppercase font-black tracking-widest mb-2">Max Eligible Investment</p>
                    <div className="flex items-baseline gap-2">
                      <p className="text-4xl font-black tracking-tighter">
                        {formatCurrency(results.rebateDetails.requiredInvestment)}
                      </p>
                      <span className="text-rose-300 text-xs font-bold uppercase">Yearly</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-white">Plan your investments</span>
                      <span className="text-[10px] text-rose-200 uppercase tracking-wider font-medium">Click to learn where & how</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm font-bold bg-white text-rose-700 px-5 py-2.5 rounded-2xl group-hover:bg-rose-50 transition-colors shadow-lg shadow-rose-900/20">
                      View Details <ExternalLink size={16} />
                    </div>
                  </div>
                </div>
              </div>
            </motion.a>

            {/* Detailed Breakdown */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="rounded-[2rem] border border-white/60 bg-white/40 backdrop-blur-2xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-semibold text-slate-800">Tax Calculation Breakdown</h3>
                <Info size={16} className="text-slate-400 cursor-help" />
              </div>
              <div className="p-6 space-y-4">
                
                {/* Taxable Income Row */}
                <div className="flex items-center justify-between py-2 border-b border-slate-50">
                  <span className="text-sm text-slate-500">Taxable Income</span>
                  <span className="text-sm font-semibold text-slate-900">{formatCurrency(results.taxableIncome)}</span>
                </div>

                {/* Slabs */}
                <div className="space-y-3 pt-2">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tax Slabs Applied</p>
                  {results.slabs.map((slab, idx) => (
                    <div key={idx} className="flex items-center justify-between text-sm">
                      <div className="flex flex-col">
                        <span className="text-slate-600 text-xs">{slab.label}</span>
                        <span className="text-[10px] text-slate-400">@{slab.rate}% on {formatCurrency(slab.taxableAmount)}</span>
                      </div>
                      <span className="font-medium text-slate-700">{formatCurrency(slab.liability)}</span>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="pt-4 space-y-3 border-t border-slate-100">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Annual Gross Salary</span>
                    <span className="font-medium text-slate-900">{formatCurrency(results.totalGrossSalary)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Taxable Income</span>
                    <span className="font-medium text-slate-900">{formatCurrency(results.taxableIncome)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Total Tax Liability</span>
                    <span className="font-medium text-slate-900">{formatCurrency(results.taxLiabilityBeforeRebate)}</span>
                  </div>
                  <div 
                    className="flex items-center justify-between text-sm cursor-pointer hover:bg-rose-50 p-1 -m-1 rounded transition-colors group"
                    onClick={() => setShowRebateModal(true)}
                  >
                    <div className="flex items-center gap-1">
                      <span className="text-slate-500 underline decoration-dotted underline-offset-4">Investment Rebate</span>
                      <Info size={12} className="text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <span className="font-medium text-rose-600">-{formatCurrency(results.rebate)}</span>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                    <span className="font-bold text-slate-900">Net Tax Payable (Annual)</span>
                    <span className="font-bold text-rose-600 text-lg">{formatCurrency(results.netTaxPayable)}</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Investment Optimization Section */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl border border-rose-200 shadow-sm overflow-hidden"
            >
              <div className="px-4 sm:px-8 py-4 sm:py-6 border-b border-white/40 bg-rose-50/40">
                <h3 className="font-semibold text-rose-900 flex items-center gap-2">
                  <TrendingUp size={16} />
                  Investment Optimization Analysis
                </h3>
              </div>
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-white/60 border border-slate-100">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">1. Max Eligible Rebate</p>
                    <p className="text-lg font-bold text-slate-900">{formatCurrency(results.rebateDetails.maxEligibleRebate)}</p>
                    <p className="text-[10px] text-slate-505 mt-1">MIN(3% Taxable, 1M)</p>
                  </div>
                  <div className="p-4 rounded-xl bg-rose-50 border border-rose-100 ring-1 ring-rose-500/10">
                    <p className="text-[10px] font-bold text-rose-600 uppercase tracking-wider mb-1">2. Remaining Target Investment</p>
                    <p className="text-lg font-bold text-rose-700">{formatCurrency(Math.max(0, results.rebateDetails.requiredInvestment - investment))}</p>
                    <p className="text-[10px] text-rose-600 mt-1">Investment needed for max rebate</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/60 border border-slate-100">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">3. Actual Rebate</p>
                    <p className="text-lg font-bold text-slate-900">{formatCurrency(results.rebateDetails.actualRebate)}</p>
                    <p className="text-[10px] text-slate-505 mt-1">15% of MIN(Actual, Target)</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Current Investment</span>
                    <span className="font-medium text-slate-900">{formatCurrency(investment)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Investment Gap</span>
                    <span className={`font-medium ${results.rebateDetails.requiredInvestment > investment ? 'text-amber-600' : 'text-rose-600'}`}>
                      {results.rebateDetails.requiredInvestment > investment 
                        ? `Shortfall: ${formatCurrency(results.rebateDetails.requiredInvestment - investment)}`
                        : 'Fully Optimized'}
                    </span>
                  </div>
                  
                  <div className="relative pt-2">
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(100, (investment / (results.rebateDetails.requiredInvestment || 1)) * 100)}%` }}
                        className={`h-full rounded-full ${investment >= results.rebateDetails.requiredInvestment ? 'bg-rose-500' : 'bg-amber-500'}`}
                      />
                    </div>
                    <p className="text-[10px] text-slate-400 mt-2 text-center">
                      {investment >= results.rebateDetails.requiredInvestment 
                        ? "You have invested enough to claim the maximum possible rebate."
                        : `Invest ${formatCurrency(results.rebateDetails.requiredInvestment - investment)} more to maximize your tax savings.`}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Optimized Scenario Box */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="bg-rose-50 rounded-2xl border-2 border-rose-200 p-6 shadow-sm"
            >
              <h3 className="text-rose-900 font-bold text-sm mb-4 flex items-center gap-2">
                <TrendingUp size={18} className="text-rose-600" />
                If you invested the maximum opportunity of shortfalls, what would be your next tax payable?
              </h3>
              
              <div className="space-y-4">
                <div className="bg-white rounded-xl p-4 border border-rose-100">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-semibold text-slate-505 uppercase tracking-wider">Remaining Target Investment</span>
                    <span className="text-lg font-bold text-rose-700">{formatCurrency(Math.max(0, results.rebateDetails.requiredInvestment - investment))}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-semibold text-slate-505 uppercase tracking-wider">Max Rebate Potential</span>
                    <span className="text-lg font-bold text-rose-700">{formatCurrency(results.rebateDetails.maxEligibleRebate)}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-slate-505 uppercase tracking-wider">TDS / Advanced Payment (Adjusted)</label>
                    <div className="relative w-32">
                      <input 
                        type="number" 
                        value={tds || ''}
                        onChange={(e) => setTds(parseFloat(e.target.value) || 0)}
                        placeholder="0"
                        className="w-full text-right pr-4 py-1.5 bg-white border border-rose-200 rounded-lg focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition-all outline-none text-sm font-mono"
                      />
                    </div>
                  </div>
                  
                  <div className="pt-3 border-t border-rose-100">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold text-slate-700">Optimized Net Tax Payable</span>
                      <div className="text-right">
                        <span className="text-2xl font-black text-rose-600">
                          {formatCurrency(Math.max(0, results.taxLiabilityBeforeRebate - results.rebateDetails.maxEligibleRebate - tds))}
                        </span>
                        <p className="text-[10px] text-rose-600 font-medium">Annualized with max rebate</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Rebate Details Section */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35 }}
              className="rounded-[2rem] border border-white/60 bg-white/40 backdrop-blur-2xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-slate-100 bg-rose-50/30">
                <h3 className="font-semibold text-rose-900 flex items-center gap-2">
                  <Percent size={16} />
                  Investment Rebate Details
                </h3>
              </div>
              <div className="p-6 space-y-4">
                <p className="text-xs text-slate-505 leading-relaxed">
                  The tax rebate is calculated based on your eligible investments and taxable income limits.
                </p>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-xl bg-white/60/50 border border-slate-100">
                    <div className="flex flex-col">
                      <span className="text-xs font-medium text-slate-700">Maximum Rebate Limit</span>
                      <span className="text-[10px] text-slate-400">Statutory limit</span>
                    </div>
                    <span className="text-sm font-semibold text-slate-900">BDT 1,000,000</span>
                  </div>

                  {results.rebateDetails.threePercentTaxable < MIN_TAX[employeeInfo.location] && (
                    <div className="p-3 rounded-xl bg-amber-50 border border-amber-100 flex gap-3">
                      <Info size={16} className="text-amber-600 shrink-0 mt-0.5" />
                      <p className="text-[10px] text-amber-700 leading-tight">
                        Rebate is not applicable because 3% of your taxable income ({formatCurrency(results.rebateDetails.threePercentTaxable)}) is less than the minimum tax ({formatCurrency(MIN_TAX[employeeInfo.location])}).
                      </p>
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between p-3 rounded-xl bg-white/60/50 border border-slate-100">
                    <div className="flex flex-col">
                      <span className="text-xs font-medium text-slate-700">3% of Taxable Income</span>
                      <span className="text-[10px] text-slate-400">3% of {formatCurrency(results.taxableIncome)}</span>
                    </div>
                    <span className="text-sm font-semibold text-slate-900">{formatCurrency(results.rebateDetails.threePercentTaxable)}</span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-rose-50/50 border border-rose-100 ring-1 ring-rose-500/10">
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-rose-900">15% of Actual Investment</span>
                    </div>
                    <span className="text-sm font-bold text-rose-700">{formatCurrency(results.rebateDetails.fifteenPercentInvestment)}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-900">Final Rebate Applied</span>
                    <span className="text-lg font-bold text-rose-600">{formatCurrency(results.rebate)}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Rebate Breakdown Modal */}
      <AnimatePresence>
        {showRebateModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowRebateModal(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="px-4 sm:px-8 py-4 sm:py-6 border-b border-slate-100 bg-rose-50/50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-rose-600 rounded-xl text-white">
                    <Percent size={20} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Rebate Calculation</h3>
                </div>
                <button 
                  onClick={() => setShowRebateModal(false)}
                  title="Close Rebate Breakdown"
                  className="p-2 hover:bg-white rounded-full transition-colors text-slate-400 hover:text-slate-600"
                >
                  <X size={20} />
                </button>
              </div>
              
              <div className="p-8 space-y-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center text-xs font-bold shrink-0 mt-1">1</div>
                    <div>
                      <p className="text-sm font-bold text-slate-800 mb-1">Max Eligible Rebate</p>
                      <p className="text-xs text-slate-505 leading-relaxed">
                        Calculated as 3% of your taxable income ({formatCurrency(results.taxableIncome)}), capped at Tk. 1,000,000.
                      </p>
                      <div className="mt-2 text-rose-600 font-mono text-xs font-bold">
                        Result: {formatCurrency(results.rebateDetails.maxEligibleRebate)}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center text-xs font-bold shrink-0 mt-1">2</div>
                    <div>
                      <p className="text-sm font-bold text-slate-800 mb-1">Remaining Target Investment</p>
                      <p className="text-xs text-slate-505 leading-relaxed">
                        To claim the full rebate above, you need to invest an amount that, at a 15% rate, equals the max rebate. This target is adjusted based on your current annual investment.
                      </p>
                      <div className="mt-2 text-rose-600 font-mono text-xs font-bold">
                        Target: {formatCurrency(results.rebateDetails.requiredInvestment)} <br/>
                        Remaining: {formatCurrency(Math.max(0, results.rebateDetails.requiredInvestment - investment))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center text-xs font-bold shrink-0 mt-1">3</div>
                    <div>
                      <p className="text-sm font-bold text-slate-800 mb-1">Actual Rebate Applied</p>
                      <p className="text-xs text-slate-505 leading-relaxed">
                        We take the minimum of your actual investment ({formatCurrency(investment)}) and the target investment, then multiply by 15%.
                      </p>
                      <div className="mt-2 p-3 bg-white/60 rounded-xl border border-slate-100">
                        <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                          <span>Calculation</span>
                          <span>Value</span>
                        </div>
                        <div className="space-y-1 font-mono text-xs">
                          <div className="flex justify-between">
                            <span className="text-slate-505">Min(Actual, Target)</span>
                            <span className="text-slate-900">{formatCurrency(Math.min(investment, results.rebateDetails.requiredInvestment))}</span>
                          </div>
                          <div className="flex justify-between pt-1 border-t border-slate-100">
                            <span className="text-slate-505">Rebate (15%)</span>
                            <span className="text-rose-600 font-bold">{formatCurrency(results.rebate)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => setShowRebateModal(false)}
                  className="w-full py-3 bg-rose-600 text-white rounded-xl font-bold hover:bg-rose-700 transition-all shadow-lg shadow-rose-100"
                >
                  Got it, thanks!
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
          nav, header, button, aside, .print\\:hidden { display: none !important; }
          body { background: white !important; margin: 0; padding: 0; font-size: 12px; }
          .shadow-2xl, .shadow-xl, .shadow-sm, .shadow-md, .shadow-lg { box-shadow: none !important; border: 1px solid #e2e8f0 !important; }
          .bg-gradient-to-br, .bg-rose-900, .bg-rose-600, .bg-slate-900 { background: white !important; color: black !important; }
          .text-white { color: black !important; }
          .text-slate-800, .text-slate-500, .text-slate-400, .text-slate-700 { color: black !important; }
          .grid { display: block !important; }
          .flex-col { gap: 10px; }
          .lg\\:col-span-12, .lg\\:col-span-5, .lg\\:col-span-7 { display: block !important; width: 100% !important; margin-bottom: 20px; }
          .mt-8, .pt-8, .mt-4, .pt-10 { margin-top: 10px; padding-top: 10px; }
        }
      ` }} />
    </div>
  );
}

