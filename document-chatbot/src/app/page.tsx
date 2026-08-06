"use client";

import React from "react";
import ChatWidget from "@/components/ChatWidget";
import { Scale, FileText, Landmark, BarChart3, Users, BookOpen, Clock, Phone, Sparkles, MapPin, Mail } from "lucide-react";

export default function Home() {
  const services = [
    {
      icon: <Scale className="w-6 h-6 text-amber-500" />,
      title: "Legal Services",
      desc: "Complete court representation, civil & criminal litigation, property disputes, contract drafting, and high court appeals.",
    },
    {
      icon: <FileText className="w-6 h-6 text-amber-500" />,
      title: "Tax & VAT Management",
      desc: "Income tax e-filing, corporate tax optimization, VAT registration, compliance, and representations for tax audits.",
    },
    {
      icon: <Landmark className="w-6 h-6 text-amber-500" />,
      title: "Corporate Support",
      desc: "Smart RJSC services, BIDA approvals, business setup licensing, corporate structuring, and annual regulatory compliance.",
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-amber-500" />,
      title: "Finance & Accounting",
      desc: "Routine bookkeeping, accounting BPO services, preparation of financial statements, internal audits, and tax liaison.",
    },
    {
      icon: <Users className="w-6 h-6 text-amber-500" />,
      title: "HR & Payroll Management",
      desc: "HR policy formulation, legal labor law compliance, payroll processing, recruitment, and attendance tracking systems.",
    },
    {
      icon: <BookOpen className="w-6 h-6 text-amber-500" />,
      title: "E-Lawyers Academy",
      desc: "Practical professional courses in VAT, Income Tax, RJSC compliance, and preparation support for Bar Council exams.",
    },
  ];

  const tools = [
    "NBR", "RJSC", "eTIN", "eReturn", "VAT Online", "A Chalan", "DVS (Audit)", "Smart RJSC", "TDS Calculation", "Tax & VAT Rates (BD)"
  ];

  return (
    <div className="flex-1 flex flex-col bg-slate-50 min-h-screen text-slate-800 selection:bg-amber-100 selection:text-amber-950 font-sans">
      
      {/* Top Header */}
      <header className="sticky top-0 bg-[#0f2d59]/90 backdrop-blur-md border-b border-slate-200/10 text-white z-40 transition-all">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-amber-500 flex items-center justify-center font-bold text-[#0f2d59] font-display text-xl tracking-tight shadow-md">
              E
            </div>
            <div>
              <span className="font-bold text-xl tracking-tight font-display bg-gradient-to-r from-white via-slate-100 to-amber-200 bg-clip-text text-transparent">
                E-LAWYERS
              </span>
              <span className="block text-[10px] text-amber-400 uppercase tracking-widest font-semibold font-display">Bangladesh</span>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#about" className="hover:text-white transition-colors">About Us</a>
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#tools" className="hover:text-white transition-colors">Resources</a>
            <a href="#academy" className="hover:text-white transition-colors">Academy</a>
          </nav>
          <div className="flex items-center gap-4">
            <a 
              href="tel:+8801616428429" 
              className="hidden lg:flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors"
            >
              <Phone className="w-4 h-4" />
              +88 01616-428429
            </a>
            <a 
              href="#contact" 
              className="bg-amber-500 hover:bg-amber-600 text-[#0f2d59] px-5 py-2.5 rounded-lg text-sm font-bold shadow-md hover:shadow-lg transition-all active:scale-95"
            >
              Free Consultation
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0f2d59] via-[#163a6f] to-[#1e4b8a] text-white py-24 sm:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(197,168,128,0.15),transparent)]"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-xs font-semibold tracking-wide text-amber-300">
              <Sparkles className="w-3.5 h-3.5" />
              Integrated AI Chatbot Demonstration
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-display leading-[1.1] tracking-tight">
              Professional Legal & <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-400">
                Business Consultancy
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-200 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              E-Lawyers delivers comprehensive corporate support, tax planning, VAT management, HR systems, accounting, and higher court legal litigation solutions for clients in Bangladesh.
            </p>
            <div className="pt-4 flex flex-wrap justify-center lg:justify-start gap-4">
              <a 
                href="#services" 
                className="bg-white hover:bg-slate-100 text-[#0f2d59] px-6 py-3 rounded-lg text-sm font-bold shadow-md transition-all active:scale-95"
              >
                Explore Services
              </a>
              <button 
                onClick={() => {
                  // Trigger open chat event by searching if window has chatbot trigger or just clicking it
                  const chatBtn = document.querySelector('button[title="Open legal assistant"]') as HTMLButtonElement;
                  chatBtn?.click();
                }}
                className="bg-transparent hover:bg-white/10 text-white border border-white/20 px-6 py-3 rounded-lg text-sm font-bold transition-all active:scale-95"
              >
                Chat with Legal Assistant
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            {/* Elegant Mockup Device or Card showcasing the bot capability */}
            <div className="w-full max-w-[360px] bg-slate-900/40 border border-slate-700/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                <span className="text-[10px] text-slate-400 font-mono tracking-wider ml-auto">SECURITY ENFORCED</span>
              </div>
              <div className="space-y-4">
                <div className="p-3 bg-slate-800/40 rounded-xl border border-slate-800 text-xs leading-relaxed">
                  <span className="text-amber-400 font-bold block mb-1">🔒 Private Document Context</span>
                  The E-Lawyers Knowledge Base is securely isolated on the server. Client browsers cannot read it directly.
                </div>
                <div className="p-3 bg-slate-800/40 rounded-xl border border-slate-800 text-xs leading-relaxed">
                  <span className="text-amber-400 font-bold block mb-1">🤖 Context-Guided Answers</span>
                  The AI is strictly constrained to only answer queries using approved E-Lawyers service protocols and fallbacks.
                </div>
                <div className="p-3 bg-slate-800/40 rounded-xl border border-slate-800 text-xs leading-relaxed">
                  <span className="text-amber-400 font-bold block mb-1">⚡ Instant Client Routing</span>
                  Users receive prompt links, direct phone numbers, and instant academy course recommendations.
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Services Grid Section */}
      <section id="services" className="py-20 max-w-7xl mx-auto px-6 w-full">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <h2 className="text-3xl font-bold font-display text-[#0f2d59]">Our Expert Service Portfolio</h2>
          <p className="text-slate-500 text-sm">
            E-Lawyers connects legal expertise with robust financial and corporate operational structuring.
          </p>
          <div className="w-20 h-1 bg-amber-500 mx-auto rounded"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((srv, idx) => (
            <div key={idx} className="bg-white border border-slate-100 p-8 rounded-2xl shadow-sm hover:shadow-md transition-all group hover:-translate-y-1 duration-300">
              <div className="w-12 h-12 bg-slate-50 border border-slate-100 group-hover:bg-amber-50 group-hover:border-amber-100 rounded-xl flex items-center justify-center transition-colors mb-6 shadow-sm">
                {srv.icon}
              </div>
              <h3 className="text-lg font-bold font-display text-[#0f2d59] mb-3">{srv.title}</h3>
              <p className="text-slate-500 text-xs leading-relaxed">{srv.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tools & Resources Ribbon */}
      <section id="tools" className="py-12 bg-[#0f2d59] text-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left shrink-0">
            <h3 className="font-bold text-lg font-display">Integrated Legal & Financial Tools</h3>
            <p className="text-xs text-slate-300">Find direct portal shortcuts inside our chatbot interface</p>
          </div>
          <div className="flex flex-wrap gap-2 justify-center md:justify-end">
            {tools.map((tool, idx) => (
              <span key={idx} className="bg-white/10 border border-white/5 text-slate-200 text-xs px-3 py-1.5 rounded-lg hover:bg-white/15 transition-colors font-medium">
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Office Locations / Address */}
      <section id="about" className="py-20 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="text-3xl font-bold font-display text-[#0f2d59]">E-Lawyers Head Office</h2>
          <p className="text-slate-500 text-xs leading-relaxed">
            Conveniently situated in the commercial heart of Green Road, Dhaka. Our office brings together senior advocates, corporate secretaries, and certified accounts professionals under one roof.
          </p>
          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-[#0f2d59] font-semibold">Office Address</strong>
                <span className="text-slate-500 text-xs">144/1, G-5, bti Centara Grand, 144 Green Rd, Dhaka 1215</span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-[#0f2d59] font-semibold">Business Hours</strong>
                <span className="text-slate-500 text-xs">Saturday - Thursday (10:00 AM to 8:00 PM). Sunday and national holidays support available via AI assistant.</span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-[#0f2d59] font-semibold">Email Correspondence</strong>
                <span className="text-slate-500 text-xs">info@elawyersbd.com</span>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[#0f2d59]/5 border border-[#0f2d59]/10 p-8 rounded-2xl space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl"></div>
          <h3 className="text-xl font-bold font-display text-[#0f2d59]">Direct Support Lines</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a href="tel:+8801721742017" className="p-4 bg-white border border-slate-100 hover:border-amber-200 hover:shadow-sm rounded-xl transition-all flex flex-col gap-1 active:scale-95 group">
              <span className="text-[10px] text-slate-400 font-bold group-hover:text-amber-600">LEGAL, TAX & ACADEMY</span>
              <strong className="text-sm font-semibold text-[#0f2d59] inline-flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-amber-500" /> +88 01721-742017</strong>
            </a>
            <a href="tel:+8801855628384" className="p-4 bg-white border border-slate-100 hover:border-amber-200 hover:shadow-sm rounded-xl transition-all flex flex-col gap-1 active:scale-95 group">
              <span className="text-[10px] text-slate-400 font-bold group-hover:text-amber-600">CORPORATE SERVICES</span>
              <strong className="text-sm font-semibold text-[#0f2d59] inline-flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-amber-500" /> +88 01855-628384</strong>
            </a>
            <a href="tel:+8801313583838" className="p-4 bg-white border border-slate-100 hover:border-amber-200 hover:shadow-sm rounded-xl transition-all flex flex-col gap-1 active:scale-95 group">
              <span className="text-[10px] text-slate-400 font-bold group-hover:text-amber-600">ACCOUNTING & BPO</span>
              <strong className="text-sm font-semibold text-[#0f2d59] inline-flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-amber-500" /> +88 01313-583838</strong>
            </a>
            <a href="tel:+8801616428429" className="p-4 bg-white border border-slate-100 hover:border-amber-200 hover:shadow-sm rounded-xl transition-all flex flex-col gap-1 active:scale-95 group">
              <span className="text-[10px] text-slate-400 font-bold group-hover:text-amber-600">FREE CONSULTATION</span>
              <strong className="text-sm font-semibold text-[#0f2d59] inline-flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-amber-500" /> +88 01616-428429</strong>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto bg-slate-900 text-slate-400 py-8 border-t border-slate-800 text-center text-xs">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2021 E-Lawyers Bangladesh. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>

      {/* Chatbot floating widget */}
      <ChatWidget />

    </div>
  );
}
