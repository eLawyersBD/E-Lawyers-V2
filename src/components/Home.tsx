import React, { useState, useEffect } from 'react';
import { 
  Building, 
  Scale, 
  ShieldCheck, 
  FileText, 
  ArrowRight,
  CheckCircle2,
  Users,
  Briefcase,
  Star,
  Award,
  BookOpen,
  GraduationCap,
  Calculator,
  Receipt,
  FileCheck,
  Video,
  ExternalLink,
  MessageCircle,
  PhoneCall,
  Calendar,
  ChevronRight,
  ChevronDown,
  Sparkles,
  Zap,
  PieChart,
  Globe2,
  ListChecks,
  Heart
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { blogDataRaw } from '../data';

// --- Types ---
interface InvestorRecommendation {
  intent: string;
  recommendation: string;
}

const investorData: Record<string, InvestorRecommendation[]> = {
  "Bangladeshi Individual": [
    { intent: "Start a small shop/service", recommendation: "Sole Proprietorship" },
    { intent: "Start with partners", recommendation: "Partnership Firm" },
    { intent: "Small company with one person", recommendation: "One Person Company (OPC)" },
    { intent: "Standard private company", recommendation: "Private Limited Company (LLC)" }
  ],
  "Bangladeshi Company": [
    { intent: "New subsidiary", recommendation: "Subsidiary Private Limited Company" },
    { intent: "Joint venture", recommendation: "JV Company" }
  ],
  "Foreign Individual": [
    { intent: "Start a business in BD", recommendation: "100% Foreign Owned Private Limited Company" },
    { intent: "Representative presence", recommendation: "Liaison Office" },
    { intent: "Trading/Manufacturing", recommendation: "Branch Office" }
  ],
  "Foreign Company": [
    { intent: "Manufacturing/Operation", recommendation: "Branch Office" },
    { intent: "Marketing/Liaison", recommendation: "Liaison Office" },
    { intent: "Subsidiary company", recommendation: "100% Foreign Owned Private Limited Company" }
  ]
};

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [investorType, setInvestorType] = useState<string>("");
  const [businessIntent, setBusinessIntent] = useState<string>("");
  const [recommendation, setRecommendation] = useState<string>("");

  const handleInvestorTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setInvestorType(e.target.value);
    setBusinessIntent("");
    setRecommendation("");
  };

  const handleBusinessIntentChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const intent = e.target.value;
    setBusinessIntent(intent);
    const rec = investorData[investorType]?.find(item => item.intent === intent);
    setRecommendation(rec ? rec.recommendation : "");
  };

  const recentPosts = blogDataRaw.slice(0, 4);

  return (
    <div className="w-full bg-white dark:bg-slate-950 text-slate-900 dark:text-white font-sans overflow-hidden">
      
      {/* --- HERO SECTION --- */}
      <section className="relative min-h-[95vh] flex items-center justify-center pt-24 pb-20 overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-600/10 rounded-full blur-[120px]"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800"
            >
              <Sparkles className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span className="text-xs font-bold text-blue-700 dark:text-blue-300 uppercase tracking-widest">Premier Legal & Business Firm</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl sm:text-6xl lg:text-8xl font-black mb-4 sm:mb-6 leading-[1.1] tracking-tighter"
            >
              E-Lawyers
              <span className="block text-2xl sm:text-3xl lg:text-4xl mt-3 sm:mt-4 font-bold text-slate-500 dark:text-slate-400">
                Legal & Business Consultancy Firm
              </span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-base sm:text-xl text-slate-600 dark:text-slate-300 mb-8 sm:mb-10 max-w-2xl font-medium leading-relaxed"
            >
              E-Lawyers provides comprehensive legal, corporate, and tax solutions crafted for modern business needs.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center gap-4"
            >
              <button 
                onClick={() => navigate('/contact')}
                className="w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-2xl text-base sm:text-lg transition-all shadow-xl shadow-blue-600/20 flex items-center justify-center gap-3 active:scale-95"
              >
                Meet Your Consultant <Calendar className="h-5 w-5" />
              </button>
              <button 
                onClick={() => navigate('/services')}
                className="w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-black rounded-2xl text-base sm:text-lg transition-all hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-center gap-3 active:scale-95"
              >
                Our Services <ArrowRight className="h-5 w-5" />
              </button>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="flex-1 relative hidden lg:block"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-[4rem] rotate-6 opacity-10 blur-3xl"></div>
            <div className="relative z-10 grid grid-cols-2 gap-4 p-4">
              <div className="space-y-4 pt-12">
                <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 transform -rotate-2">
                  <Scale className="h-10 w-10 text-blue-600 mb-4" />
                  <h4 className="font-bold text-lg mb-2">Legal Excellence</h4>
                  <p className="text-sm text-slate-500">Expert litigation and advisory services.</p>
                </div>
                <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 transform rotate-2">
                  <Briefcase className="h-10 w-10 text-indigo-600 mb-4" />
                  <h4 className="font-bold text-lg mb-2">Business Strategy</h4>
                  <p className="text-sm text-slate-500">Optimizing your corporate structure.</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 transform rotate-3">
                  <Calculator className="h-10 w-10 text-emerald-600 mb-4" />
                  <h4 className="font-bold text-lg mb-2">Tax & VAT</h4>
                  <p className="text-sm text-slate-500">Precision in compliance and planning.</p>
                </div>
                <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 transform -rotate-3">
                  <ShieldCheck className="h-10 w-10 text-rose-600 mb-4" />
                  <h4 className="font-bold text-lg mb-2">RJSC & BIDA</h4>
                  <p className="text-sm text-slate-500">Hassle-free registration services.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- QUICK SERVICES GRID --- */}
      <section className="py-16 sm:py-24 bg-slate-50 dark:bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-3 sm:mb-4">E-Lawyers Services</h2>
            <p className="text-base sm:text-lg text-slate-500 max-w-2xl mx-auto px-4 sm:px-0">
              At E-Lawyers, we are dedicated to delivering unparalleled legal and business solutions tailored to meet your needs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[
              { icon: PieChart, title: "Finance & Accounting Outsourcing", desc: "Streamline finances with expert accounting, tax, and payroll services." },
              { icon: Scale, title: "Legal Services", desc: "Comprehensive legal solutions for all personal and corporate needs." },
              { icon: Receipt, title: "Tax & VAT Management", desc: "Simplify tax compliance, planning, and VAT optimization." },
              { icon: Building, title: "RJSC Services", desc: "Efficient company registration and compliance support." },
              { icon: Briefcase, title: "Corporate Support", desc: "Strategic business setup and corporate legal assistance for growth." },
              { icon: Globe2, title: "BIDA Services", desc: "Hassle-free BIDA registrations and permits for foreign investors." }
            ].map((service, idx) => {
              const Icon = service.icon;
              return (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -4, scale: 1.01 }}
                  className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-[1.5rem] sm:rounded-[2rem] shadow-xl border border-slate-100 dark:border-slate-700 transition-all cursor-pointer group"
                  onClick={() => navigate('/services')}
                >
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:bg-blue-600 transition-colors">
                    <Icon className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 group-hover:text-blue-600 transition-colors">{service.title}</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-4 sm:mb-6">{service.desc}</p>
                  <div className="flex items-center gap-2 text-sm font-bold text-blue-600">
                    Learn More <ChevronRight className="h-4 w-4" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* --- INVESTOR SUPPORT SECTION --- */}
      <section className="py-16 sm:py-24 bg-white dark:bg-slate-950 overflow-hidden relative">
        <div className="absolute right-0 top-0 w-1/3 h-full bg-blue-600/5 blur-[100px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-black mb-6 leading-tight">
                Company Formation & <br />
                <span className="text-blue-600 underline decoration-blue-600/30">Business Support Services</span> in Bangladesh
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-300 mb-4">
                Planning to Start a Business in Bangladesh? We Can Help You Choose the Right Business Structure to Suit Your Needs.
              </p>
              <p className="text-lg font-medium text-slate-500 mb-8 border-l-4 border-blue-600 pl-4 italic">
                বাংলাদেশে ব্যবসা শুরু করার পরিকল্পনা করছেন? আপনার প্রয়োজন অনুযায়ী সঠিক ব্যবসায়িক কাঠামো বেছে নিতে আমরা সাহায্য করতে পারি।
              </p>

              {/* Interactive Tool */}
              <div className="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-inner">
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Select Type of Investor</label>
                    <select 
                      value={investorType}
                      onChange={handleInvestorTypeChange}
                      className="w-full p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 font-bold focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    >
                      <option value="">-- Select Investor Type --</option>
                      {Object.keys(investorData).map(type => <option key={type} value={type}>{type}</option>)}
                    </select>
                  </div>

                  <AnimatePresence>
                    {investorType && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                      >
                        <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Select Business Intent</label>
                        <select 
                          value={businessIntent}
                          onChange={handleBusinessIntentChange}
                          className="w-full p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 font-bold focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                        >
                          <option value="">-- Select Business Intent --</option>
                          {investorData[investorType].map(item => <option key={item.intent} value={item.intent}>{item.intent}</option>)}
                        </select>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <AnimatePresence>
                    {recommendation && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-6 bg-blue-600 rounded-2xl text-white shadow-xl shadow-blue-600/20"
                      >
                        <div className="flex items-center gap-2 mb-2 text-blue-100 uppercase tracking-widest text-[10px] font-black">
                          <Zap className="h-4 w-4 fill-white" /> Recommended Structure
                        </div>
                        <h4 className="text-2xl font-black">{recommendation}</h4>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                    <button 
                      onClick={() => navigate('/contact')}
                      className="flex items-center justify-center gap-3 p-4 bg-[#10093F] hover:bg-[#20b955] text-white font-black rounded-xl transition-all active:scale-95"
                    >
                      <PhoneCall className="h-5 w-5" /> Contact on WhatsApp
                    </button>
                    <button 
                      onClick={() => navigate('/contact')}
                      className="flex items-center justify-center gap-3 p-4 bg-[#1B533B] hover:bg-blue-600 text-white font-black rounded-xl transition-all active:scale-95"
                    >
                      <Users className="h-5 w-5" /> Meet Your Consultant
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1 relative">
              <div className="absolute inset-0 bg-blue-600/10 rounded-[3rem] blur-2xl transform -rotate-6"></div>
              <img 
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=800" 
                alt="Corporate Office" 
                className="relative z-10 rounded-[3rem] shadow-2xl object-cover h-[500px] w-full border-8 border-white dark:border-slate-900"
              />
            </div>
          </div>
        </div>
      </section>



      {/* --- TOOLS & RESOURCES --- */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-6">Essential Legal Resources & Tools</h2>
            <p className="text-lg text-slate-500 max-w-3xl mx-auto">
              This collection of legal resources and tools is designed to provide professionals, students, and enthusiasts with the necessary materials to navigate the legal landscape.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Tax Rebate Calculator", desc: "Calculate the optimum investment amount to maximize your tax rebate under the 6th Schedule, Part 3 of the Income Tax Act 2023." },
              { title: "TDS Calculator", desc: "Employers must deposit the TDS by the 25th of the following month as per the Income Tax Act 2023." },
              { title: "Tax Calculator", desc: "A Tax Calculator helps estimate tax liabilities based on income, deductions, and applicable tax rates for individuals and businesses." },
              { title: "VAT & Tax Calculator", desc: "ভ্যাট ও ট্যাক্স সঠিকভাবে হিসাব না করলে আর্থিক ক্ষতির সম্ভাবনা থাকে। নির্ভুল হিসাবের জন্য আমাদের টুল ব্যবহার করুন।" },
              { title: "RJSC Return Filing", desc: "Track deadlines for company registration, annual return filing, and other mandatory RJSC submissions in Bangladesh." },
              { title: "Company Registration", desc: "নতুন কোম্পানি গঠন করতে চান? ফর্ম পূরণ করুন—আমরা আপনাকে সম্পূর্ণ তথ্য ও সহযোগিতা প্রদান করব।" }
            ].map((tool, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ scale: 1.02 }}
                className="p-8 bg-slate-50 dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 transition-all hover:bg-white dark:hover:bg-slate-800 hover:shadow-xl group"
              >
                <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-blue-600 transition-colors">
                  <Calculator className="h-6 w-6 text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold mb-3">{tool.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-6">{tool.desc}</p>
                <button className="text-sm font-black text-blue-600 uppercase tracking-widest flex items-center gap-2">
                  Launch Tool <ArrowRight className="h-4 w-4" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- WHY CHOOSE US --- */}
      <section className="py-16 sm:py-24 bg-blue-600 text-white overflow-hidden relative">
        <div className="absolute left-0 top-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black mb-6">Why Choose E-Lawyers</h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto font-light">
              E-Lawyers is a trusted partner for your legal and financial needs, dedicated to providing exceptional services across all sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              { icon: Users, title: "Experienced Professionals", desc: "Our team includes highly qualified experts with international and local professional credentials." },
              { icon: ListChecks, title: "Comprehensive Services", desc: "A complete range of legal, tax, VAT, and accounting solutions under one roof." },
              { icon: Heart, title: "Client-Centric Approach", desc: "Tailored strategies designed to meet each client’s unique requirements effectively." },
              { icon: Award, title: "Commitment to Quality", desc: "Delivering excellence through practical, reliable, and professional solutions." },
              { icon: Sparkles, title: "Collaborative Partnerships", desc: "Working closely with organizations to enhance service quality and industry alignment." },
              { icon: BookOpen, title: "Continuous Learning", desc: "Ongoing training and knowledge sharing to keep clients and teams future-ready." }
            ].map((reason, idx) => {
              const Icon = reason.icon;
              return (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex gap-6"
                >
                  <div className="flex-shrink-0 w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20">
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black mb-2">{reason.title}</h3>
                    <p className="text-blue-100/80 leading-relaxed text-sm">{reason.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* --- TEAM & QUOTES --- */}
      <section className="py-16 sm:py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-black mb-3 sm:mb-4">Management & Our Team</h2>
            <p className="text-slate-500">Bright and dedicated experienced Professional Accountants, Lawyers, and other business professionals.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {[
              { 
                name: "Ekramul Islam Khandaker", 
                role: "Founding Member", 
                image: "https://elawyersbd.com/wp-content/uploads/2024/12/10.png",
                quote: "E-Lawyers provides expert financial and legal support across borders, delivering tailored solutions to ensure your enterprise's success."
              },
              { 
                name: "Advocate Anamul Haque", 
                role: "Founding Member", 
                image: "https://elawyersbd.com/wp-content/uploads/2024/12/11.png",
                quote: "E-Lawyers provides comprehensive expertise in financial and legal sectors, delivering a full range of support services globally."
              }
            ].map((member, idx) => (
              <div key={idx} className="bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden flex flex-col md:flex-row border border-slate-100 dark:border-slate-800 shadow-xl">
                <div className="md:w-2/5 h-80 md:h-auto overflow-hidden">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="md:w-3/5 p-10 flex flex-col justify-center">
                  <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 mb-2">{member.role}</span>
                  <h3 className="text-2xl font-black mb-6">{member.name}</h3>
                  <div className="relative">
                    <span className="absolute -top-6 -left-4 text-6xl text-blue-200 dark:text-slate-800 font-serif opacity-50">"</span>
                    <p className="text-lg text-slate-600 dark:text-slate-300 font-medium leading-relaxed relative z-10 italic">
                      {member.quote}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <button 
              onClick={() => navigate('/our-team')}
              className="px-10 py-5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black rounded-2xl text-lg hover:scale-105 transition-all shadow-xl active:scale-95"
            >
              Let's Meet Our Full Team
            </button>
          </div>
        </div>
      </section>

      {/* --- APPOINTMENT SECTION --- */}
      <section className="py-16 sm:py-24 bg-slate-50 dark:bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-slate-900 rounded-[3rem] shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden flex flex-col lg:flex-row">
            <div className="flex-1 p-6 sm:p-10 lg:p-16">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-black mb-6 sm:mb-8">Appointment with E-Lawyers</h3>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-8 sm:mb-10">
                পেশাদার আইনগত এবং ব্যবসায়িক পরামর্শ সেশনের জন্য এখানে অ্যাপয়েন্টমেন্ট বুক করুন। আপনি চাইলে অনলাইন মিটিং বুক করতে পারবেন অথবা ‘Request for Service’ অপশনে ক্লিক করে আমাদের কন্টাক্ট পেজে গিয়ে আপনার অনুরোধ পাঠাতে পারবেন। এছাড়াও সরাসরি WhatsApp এর মাধ্যমে আমাদের সাথে যোগাযোগ করতে পারেন।
              </p>
              <div className="space-y-4">
                <button 
                  onClick={() => navigate('/contact')}
                  className="w-full p-6 bg-blue-50 dark:bg-blue-900/10 border-l-4 border-blue-600 text-blue-600 dark:text-blue-400 font-black flex items-center justify-between rounded-xl hover:bg-blue-100 transition-all"
                >
                  <span className="flex items-center gap-3"><Calendar className="h-6 w-6" /> Book Online Appointment</span>
                  <ChevronRight className="h-5 w-5" />
                </button>
                <button 
                  onClick={() => navigate('/contact')}
                  className="w-full p-6 bg-orange-50 dark:bg-orange-900/10 border-l-4 border-orange-500 text-orange-600 dark:text-orange-400 font-black flex items-center justify-between rounded-xl hover:bg-orange-100 transition-all"
                >
                  <span className="flex items-center gap-3"><FileText className="h-6 w-6" /> Request for Service</span>
                  <ChevronRight className="h-5 w-5" />
                </button>
                <button 
                  onClick={() => navigate('/contact')}
                  className="w-full p-6 bg-emerald-50 dark:bg-emerald-900/10 border-l-4 border-emerald-500 text-emerald-600 dark:text-emerald-400 font-black flex items-center justify-between rounded-xl hover:bg-emerald-100 transition-all"
                >
                  <span className="flex items-center gap-3"><MessageCircle className="h-6 w-6" /> Call on WhatsApp</span>
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
            <div className="lg:w-1/3 bg-slate-900 p-10 sm:p-16 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-blue-600/20 blur-3xl rounded-full"></div>
              <div className="relative z-10 text-center">
                <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-8 animate-pulse">
                  <PhoneCall className="h-10 w-10 text-white" />
                </div>
                <h4 className="text-white text-2xl font-black mb-4">Need Urgent Help?</h4>
                <p className="text-blue-100/60 mb-8">Our team is available for emergency legal consultations 24/7.</p>
                <button onClick={() => navigate('/contact')} className="text-white text-3xl font-black block hover:text-blue-400 transition-colors">
                  +880 1313-583838
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- BLOG / INSIGHTS --- */}
      <section className="py-16 sm:py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-4xl font-black mb-4">Legal Insights & Regulatory Updates</h2>
              <p className="text-slate-500">Stay informed with the latest legal and financial developments in Bangladesh.</p>
            </div>
            <button 
              onClick={() => navigate('/blog')}
              className="text-blue-600 font-black flex items-center gap-2 hover:gap-3 transition-all"
            >
              View All Insights <ArrowRight className="h-5 w-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {recentPosts.map((post) => (
              <motion.div 
                key={post.id}
                whileHover={{ y: -5 }}
                className="group cursor-pointer"
                onClick={() => navigate(`/blog/post/${encodeURIComponent(post.title)}`)}
              >
                <div className="aspect-square rounded-3xl overflow-hidden mb-6 shadow-lg border border-slate-100 dark:border-slate-800">
                  <img 
                    src={post.customImages?.[0] || `https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&q=80&w=800`} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 mb-2 block">{post.category}</span>
                <h3 className="text-xl font-bold mb-3 group-hover:text-blue-600 transition-colors leading-tight line-clamp-2">{post.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-4">{post.intro}</p>
                <div className="text-xs font-bold text-slate-400">March 10, 2026</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CLIENTS & SATISFACTION --- */}
      <section className="py-16 sm:py-24 bg-slate-50 dark:bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-20">
            <h3 className="text-sm font-black text-blue-600 uppercase tracking-widest mb-4">(Stories of Satisfaction)</h3>
            <h2 className="text-4xl md:text-6xl font-black mb-8">E-Lawyers Excellence</h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed">
              At E-Lawyers, our greatest achievement is the satisfaction and success of our clients. From startups to leading enterprises, we’ve helped businesses navigate legal and regulatory challenges with confidence and clarity. Each partnership tells a story—of trust, professionalism, and results that matter.
            </p>
          </div>

          {/* Client Logos Grid */}
          <div className="bg-white dark:bg-slate-900 p-6 sm:p-12 rounded-[2rem] sm:rounded-[4rem] shadow-xl border border-slate-100 dark:border-slate-800">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 sm:gap-12 items-center opacity-60 grayscale hover:grayscale-0 transition-all duration-700">
              {[18, 17, 16, 15, 14, 13, 12, 11, 9, 10, 8, 7].map((id) => (
                <div key={id} className="flex justify-center">
                  <img 
                    src={`https://elawyersbd.com/wp-content/uploads/2024/12/${id}-1.png`} 
                    alt={`Client Logo ${id}`} 
                    className="max-h-16 w-auto object-contain"
                  />
                </div>
              ))}
            </div>
            <div className="mt-12 text-center">
              <div className="flex justify-center gap-1 mb-4">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} className="h-6 w-6 text-yellow-400 fill-yellow-400" />)}
              </div>
              <p className="text-lg font-bold text-slate-900 dark:text-white">Rated 4.9/5 by 500+ Businesses Globally</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- FINAL CTA --- */}
      <section className="py-16 sm:py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-[2rem] sm:rounded-[3rem] p-8 sm:p-12 lg:p-20 text-center text-white relative overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black mb-6 sm:mb-8 relative z-10">Ready to Secure Your Future?</h2>
            <p className="text-base sm:text-xl text-blue-100 mb-8 sm:mb-12 max-w-2xl mx-auto relative z-10">
              Join the elite circle of businesses that rely on E-Lawyers for their legal and financial security.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 relative z-10">
              <button 
                onClick={() => navigate('/contact')}
                className="w-full sm:w-auto px-8 sm:px-12 py-4 sm:py-6 bg-white text-blue-600 font-black rounded-2xl text-lg sm:text-xl shadow-xl hover:scale-105 transition-all active:scale-95"
              >
                Get a Free Consultation
              </button>
              <button 
                onClick={() => navigate('/contact')}
                className="w-full sm:w-auto px-8 sm:px-12 py-4 sm:py-6 bg-slate-900 text-white font-black rounded-2xl text-lg sm:text-xl shadow-xl hover:scale-105 transition-all active:scale-95 flex items-center justify-center gap-3"
              >
                <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" /> WhatsApp Now
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
