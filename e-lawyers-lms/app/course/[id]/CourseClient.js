"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";
import VideoPlayer from "@/components/VideoPlayer";
import Link from "next/link";

// Course metadata per id
const COURSE_META = {
  "personal-tax-recorded": {
    title: "Personal Income Tax e-Return Course",
    subtitle: "Income Tax Act 2023 | NBR e-Return Portal",
    icon: "📊",
    price: 2999,
    badgeColor: "from-amber-500 to-orange-500",
    badge: "Bestseller",
  },
  "corporate-vat-advisory": {
    title: "Corporate VAT Advisory Practice",
    subtitle: "VAT Act 2012 | NBR VAT Return",
    icon: "🧾",
    price: 2999,
    badgeColor: "from-blue-500 to-indigo-500",
    badge: "Popular",
  },
  "accounting-for-lawyers": {
    title: "Practical Accounting for Legal Practitioners",
    subtitle: "Financial Statements | Asset Reconciliation",
    icon: "⚖️",
    price: 2499,
    badgeColor: "from-emerald-500 to-teal-500",
    badge: "New",
  },
};

// Course modules data per id
const COURSE_MODULES = {
  "personal-tax-recorded": [
    {
      id: "mod-1",
      title: "Module 01: Basic Tax Concepts",
      lessons: [
        { id: "les-1-1", title: "Introduction to Tax & General Concepts (আয়করের সাধারণ ধারণা)", duration: "12:15", videoUrl: "https://www.youtube.com/embed/7ayqTzDTeQE" },
        { id: "les-1-2", title: "Taxpayer Identification & TIN (আয়করের সাধারণ ধারণা)", duration: "15:40", videoUrl: "https://www.youtube.com/embed/mIaUdC1Ka7A" },
        { id: "les-1-3", title: "Tax Year vs Income Year Rules", duration: "10:50", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
        { id: "les-1-4", title: "Tax Rates and Exemptions", duration: "14:20", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
        { id: "les-1-5", title: "Resident and Non-Resident Status", duration: "11:35", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
        { id: "les-1-6", title: "Types of Taxable Income", duration: "13:10", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
      ],
      notesPdf: "notes_m01.pdf",
      pptFile: "slides_m01.pptx",
    },
    {
      id: "mod-2",
      title: "Module 02: Income Heads, Tax Calculation & Tax Rebate",
      lessons: [
        { id: "les-2-1", title: "Heads of Income & Tax Determination (আয়ের খাত, কর নির্ধারণ ও আয়কর রেয়াত)", duration: "22:10", videoUrl: "https://www.youtube.com/embed/_uD_R0B0cwU" },
        { id: "les-2-2", title: "Tax Rebates & Calculation (আয়ের খাত, কর নির্ধারণ ও আয়কর রেয়াত)", duration: "18:25", videoUrl: "https://www.youtube.com/embed/9gtKntcc4xY" },
        { id: "les-2-3", title: "Salary Income Assessment", duration: "12:50", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
        { id: "les-2-4", title: "Business Income Assessment", duration: "15:20", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
        { id: "les-2-5", title: "House Property Income Assessment", duration: "25:30", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
        { id: "les-2-6", title: "Capital Gain Assessment", duration: "16:45", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
        { id: "les-2-7", title: "Minimum Tax and Surcharge", duration: "19:15", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
      ],
      notesPdf: "notes_m02.pdf",
      pptFile: "slides_m02.pptx",
    },
    {
      id: "mod-3",
      title: "Module 03: Income Tax Return for Salaried Persons",
      lessons: [
        { id: "les-3-1", title: "Salary Structure Analysis & Return (চাকরি আয়ের আয়কর রিটার্ন)", duration: "14:15", videoUrl: "https://www.youtube.com/embed/cGu8jky5WvQ" },
        { id: "les-3-2", title: "Class 3 Salary Income Return (ক্লাস ৩ চাকরি আয়ের আয়কর রিটার্ন)", duration: "32:40", videoUrl: "https://www.youtube.com/embed/-bgiBrwILgM" },
        { id: "les-3-3", title: "Statement of Assets, Liabilities, & Expenses (IT-10B & IT-10BB)", duration: "24:50", videoUrl: "https://www.youtube.com/embed/5uq9UeRMlHU" },
        { id: "les-3-4", title: "Asset Reconciliation & IT-10B (IT-10B & IT-10BB)", duration: "28:10", videoUrl: "https://www.youtube.com/embed/wUSOhpKKarI" },
        { id: "les-3-5", title: "IT-10B Submission Case Study (it10B)", duration: "35:00", videoUrl: "https://www.youtube.com/embed/fgDHrqkdBsc" },
      ],
      notesPdf: "notes_m03.pdf",
      pptFile: "slides_m03.pptx",
    },
    {
      id: "mod-4",
      title: "Module 04: Income Tax Return for House Rent Income",
      lessons: [
        { id: "les-4-1", title: "House Rental Income Return (বাড়ি ভাড়া আয়ের আয়কর রিটার্ন)", duration: "15:25", videoUrl: "https://www.youtube.com/embed/3nKi0OGwFUk" },
        { id: "les-4-2", title: "Allowable Expenses", duration: "18:40", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
        { id: "les-4-3", title: "Tax Computation", duration: "20:15", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
        { id: "les-4-4", title: "Practical Return Preparation", duration: "25:30", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
      ],
      notesPdf: "notes_m04.pdf",
      pptFile: "slides_m04.pptx",
    },
    {
      id: "mod-5",
      title: "Module 05: Income Tax Return from Business Income",
      lessons: [
        { id: "les-5-1", title: "Business Income Assessment & Return (ব্যবসা হতে আয়ের আয়কর রিটার্ন)", duration: "22:15", videoUrl: "https://www.youtube.com/embed/hwRDO1Iv0MQ" },
        { id: "les-5-2", title: "Allowable Expenses", duration: "19:30", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
        { id: "les-5-3", title: "Sole Proprietorship Return", duration: "26:45", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
        { id: "les-5-4", title: "Professional Income Return", duration: "21:10", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
      ],
      notesPdf: "notes_m05.pdf",
      pptFile: "slides_m05.pptx",
    },
    {
      id: "mod-6",
      title: "Module 06: Capital Gain & Financial Asset Income",
      lessons: [
        { id: "les-6-1", title: "Capital Gain & Financial Asset Income (মূলধনী ও আর্থিক পরিসম্পদ হতে আয়)", duration: "17:40", videoUrl: "https://www.youtube.com/embed/r5E36SR7Grw" },
        { id: "les-6-2", title: "Share Trading Income", duration: "20:15", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
        { id: "les-6-3", title: "Securities Income", duration: "15:50", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
        { id: "les-6-4", title: "Practical Tax Treatment", duration: "23:10", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
      ],
      notesPdf: "notes_m06.pdf",
      pptFile: "slides_m06.pptx",
    },
    {
      id: "mod-7",
      title: "Module 07: Partnership Firm Tax Return",
      lessons: [
        { id: "les-7-1", title: "Partnership Taxation", duration: "19:25", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
        { id: "les-7-2", title: "Partner's Tax Liability", duration: "16:40", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
        { id: "les-7-3", title: "Dissolution & Succession Issues", duration: "22:15", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
      ],
      notesPdf: "notes_m07.pdf",
      pptFile: "slides_m07.pptx",
    },
    {
      id: "mod-8",
      title: "Module 08: Withholding Tax & Return Submission",
      lessons: [
        { id: "les-8-1", title: "Withholding Compliance & Return (উৎসে কর কর্তন ও রিটার্ন)", duration: "14:50", videoUrl: "https://www.youtube.com/embed/3AQGfLc_oFY" },
        { id: "les-8-2", title: "Tax Deduction at Source", duration: "18:20", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
        { id: "les-8-3", title: "Tax Deposit Process", duration: "15:10", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
        { id: "les-8-4", title: "Return Submission Rules", duration: "24:35", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
      ],
      notesPdf: "notes_m08.pdf",
      pptFile: "slides_m08.pptx",
    },
    {
      id: "mod-9",
      title: "Module 09: Company Return & Audit Overview",
      lessons: [
        { id: "les-9-1", title: "Company Tax Return & Audit (কোম্পানির আয়কর রিটার্ন ও অডিট)", duration: "28:40", videoUrl: "https://www.youtube.com/embed/k9gaWd-U2To" },
        { id: "les-9-2", title: "Audit Process", duration: "20:15", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
        { id: "les-9-3", title: "Tax Investigation", duration: "25:50", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
        { id: "les-9-4", title: "Audit Report Review", duration: "22:30", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
      ],
      notesPdf: "notes_m09.pdf",
      pptFile: "slides_m09.pptx",
    },
  ],
  "corporate-vat-advisory": [
    {
      id: "mod-1",
      title: "Module 01: VAT Introduction",
      lessons: [
        { id: "les-1-1", title: "VAT Act 2012 Fundamentals", duration: "18:20", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
        { id: "les-1-2", title: "VAT Registration & Requirements", duration: "14:10", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
      ],
      notesPdf: "notes_vat_m01.pdf",
      pptFile: "slides_vat_m01.pptx",
    },
    {
      id: "mod-2",
      title: "Module 02: VAT Return Preparation",
      lessons: [
        { id: "les-2-1", title: "Mushak 9.1 Return Drafting", duration: "28:15", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
        { id: "les-2-2", title: "Input Tax Credit Claims", duration: "22:40", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
      ],
      notesPdf: "notes_vat_m02.pdf",
      pptFile: "slides_vat_m02.pptx",
    },
  ],
  "accounting-for-lawyers": [
    {
      id: "mod-1",
      title: "Module 01: Double Entry Basics",
      lessons: [
        { id: "les-1-1", title: "Debits and Credits for Legal Practice", duration: "16:45", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
        { id: "les-1-2", title: "Reconciliation of Trust Accounts", duration: "20:30", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
      ],
      notesPdf: "notes_acc_m01.pdf",
      pptFile: "slides_acc_m01.pptx",
    },
  ],
};

export default function CourseClient({ id }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  const meta = COURSE_META[id] || COURSE_META["personal-tax-recorded"];

  useEffect(() => {
    if (!loading && !user) router.push("/login");
  }, [user, loading, router]);

  const modulesData = COURSE_MODULES[id] || COURSE_MODULES["personal-tax-recorded"];

  const [activeLesson, setActiveLesson] = useState(modulesData[0].lessons[0]);
  const [activeModule, setActiveModule] = useState(modulesData[0]);
  const [completedLessons, setCompletedLessons] = useState({ "les-1-1": true, "les-1-2": true });
  const [expandedModules, setExpandedModules] = useState(() => {
    const initial = {};
    modulesData.forEach((m, idx) => {
      initial[m.id] = idx === 0;
    });
    return initial;
  });
  const [mobileTab, setMobileTab] = useState("details"); // "details" or "curriculum"

  const totalLessons = modulesData.reduce((acc, m) => acc + m.lessons.length, 0);
  const completedCount = Object.values(completedLessons).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / totalLessons) * 100);

  const toggleLessonComplete = (lessonId) => {
    setCompletedLessons((prev) => ({ ...prev, [lessonId]: !prev[lessonId] }));
  };

  const toggleModule = (modId) => {
    setExpandedModules((prev) => ({ ...prev, [modId]: !prev[modId] }));
  };

  // Navigate to next lesson automatically
  const goToNextLesson = () => {
    const allLessons = modulesData.flatMap((m) => m.lessons.map((l) => ({ ...l, mod: m })));
    const idx = allLessons.findIndex((l) => l.id === activeLesson.id);
    if (idx < allLessons.length - 1) {
      const next = allLessons[idx + 1];
      setActiveLesson(next);
      setActiveModule(next.mod);
      setExpandedModules((prev) => ({ ...prev, [next.mod.id]: true }));
    }
  };

  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950">
        <div className="text-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-400 border-t-transparent mx-auto" />
          <p className="mt-4 text-sm font-semibold text-slate-400">Initializing Course Player...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-slate-950">
      <Navbar />

      {/* Course top header bar */}
      <div className="pt-16 border-b border-white/8 bg-slate-950/95 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-blue-400 transition-colors">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
              Dashboard
            </Link>
            <span className="text-white/20">/</span>
            <span className="text-xs font-bold text-slate-300 truncate max-w-[180px] sm:max-w-xs">{meta.title}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className={`rounded-full bg-gradient-to-r ${meta.badgeColor} px-2.5 py-1 text-[10px] font-black text-white uppercase tracking-wider`}>
              {meta.badge}
            </span>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
              <div className="w-24 h-1.5 rounded-full bg-white/8 overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-700" style={{ width: `${progressPercent}%` }} />
              </div>
              <span className="text-white font-bold">{progressPercent}%</span>
            </div>
          </div>
        </div>
      </div>

      <main className="flex-1 flex flex-col w-full max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 gap-6">

        {/* Video Player - visible only on mobile/tablet */}
        <div className="lg:hidden w-full">
          <VideoPlayer videoUrl={activeLesson.videoUrl} title={activeLesson.title} />
        </div>

        {/* Mobile Tabs Switcher - Segmented Capsule Design */}
        <div className="lg:hidden flex p-1 gap-1.5 rounded-2xl bg-white/5 border border-white/8 sticky top-[64px] z-30 mb-2 backdrop-blur-md shadow-lg shadow-black/40">
          <button
            onClick={() => setMobileTab("details")}
            className={`flex-1 py-2.5 rounded-xl text-xs font-black text-center transition-all cursor-pointer ${
              mobileTab === "details"
                ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/25"
                : "text-slate-400 hover:text-white hover:bg-white/5"
            }`}
          >
            📹 Details & Resources
          </button>
          <button
            onClick={() => setMobileTab("curriculum")}
            className={`flex-1 py-2.5 rounded-xl text-xs font-black text-center transition-all cursor-pointer ${
              mobileTab === "curriculum"
                ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/25"
                : "text-slate-400 hover:text-white hover:bg-white/5"
            }`}
          >
            📚 Outline ({progressPercent}%)
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 w-full">
          {/* ─── LEFT COLUMN ─── */}
          <div className={`flex-1 flex flex-col gap-5 min-w-0 ${
            mobileTab === "details" ? "flex" : "hidden lg:flex"
          }`}>

            {/* Video Player - desktop only */}
            <div className="hidden lg:block">
              <VideoPlayer videoUrl={activeLesson.videoUrl} title={activeLesson.title} />
            </div>

            {/* Lesson Info Card */}
            <div className="rounded-2xl border border-white/8 bg-white/4 backdrop-blur-sm p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">{activeModule.title}</span>
                  <h2 className="text-lg sm:text-xl font-black text-white mt-1 leading-snug">{activeLesson.title}</h2>
                  <p className="text-xs text-slate-500 mt-1 font-medium">Duration: {activeLesson.duration}</p>
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto sm:justify-end">
                  <button
                    onClick={() => toggleLessonComplete(activeLesson.id)}
                    className={`flex-1 sm:flex-initial justify-center rounded-xl px-4 py-2.5 text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer ${
                      completedLessons[activeLesson.id]
                        ? "bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20"
                        : "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20 hover:shadow-blue-500/40"
                    }`}
                  >
                    {completedLessons[activeLesson.id] ? (
                      <>✓ Completed</>
                    ) : (
                      <>Mark Complete</>
                    )}
                  </button>
                  <button
                    onClick={goToNextLesson}
                    className="flex-1 sm:flex-initial justify-center rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-bold text-slate-300 hover:bg-white/10 hover:text-white transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    Next
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>

              <p className="text-sm text-slate-400 mt-4 pt-4 border-t border-white/8 leading-relaxed">
                This lecture covers the mandatory requirements for filings, calculating tax rebate investments, asset declarations, and steps matching the modern Bangladesh Income Tax Act 2023. Review slides and download checklists below.
              </p>
            </div>

            {/* Resources download row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  label: "Module Study Notes",
                  file: activeModule.notesPdf,
                  color: "from-red-500/10 to-red-600/5 border-red-500/20",
                  iconColor: "text-red-400",
                  icon: "📄",
                },
                {
                  label: "Lecture Slides Deck",
                  file: activeModule.pptFile,
                  color: "from-orange-500/10 to-orange-600/5 border-orange-500/20",
                  iconColor: "text-orange-400",
                  icon: "🖼️",
                },
              ].map((res) => (
                <div
                  key={res.label}
                  className={`flex items-center justify-between rounded-xl border bg-gradient-to-br ${res.color} p-4 hover:brightness-110 transition-all`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{res.icon}</span>
                    <div>
                      <h4 className="text-sm font-black text-white">{res.label}</h4>
                      <p className="text-xs text-slate-400 font-medium mt-0.5">{res.file}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => alert(`Downloading: ${res.file}`)}
                    className="p-2.5 rounded-xl border border-white/15 bg-white/8 text-slate-300 hover:bg-white/15 hover:text-white transition-all cursor-pointer"
                    title="Download"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* ─── RIGHT SIDEBAR ─── */}
          <div className={`w-full lg:w-80 flex flex-col gap-5 ${
            mobileTab === "curriculum" ? "flex" : "hidden lg:flex"
          }`}>

            {/* Progress Card */}
            <div className="rounded-2xl border border-white/8 bg-white/4 backdrop-blur-sm p-5">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3">Course Progression</p>
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-3xl font-black text-white">{progressPercent}%</span>
                <span className="text-xs text-slate-500 font-semibold">{completedCount} of {totalLessons} done</span>
              </div>
              <div className="h-2 w-full rounded-full bg-white/8 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-700 ease-out"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              {progressPercent === 100 && (
                <div className="mt-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25 p-3 text-xs font-bold text-emerald-400">
                  🎉 Course Complete! Go to dashboard to download your certificate.
                </div>
              )}
              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                {[
                  { val: totalLessons, lbl: "Lessons" },
                  { val: completedCount, lbl: "Done" },
                  { val: totalLessons - completedCount, lbl: "Left" },
                ].map((s) => (
                  <div key={s.lbl} className="rounded-xl bg-white/4 border border-white/8 py-2">
                    <p className="text-base font-black text-white">{s.val}</p>
                    <p className="text-[10px] text-slate-500 font-semibold">{s.lbl}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Course Outline (accordion) */}
            <div className="rounded-2xl border border-white/8 bg-white/4 backdrop-blur-sm overflow-hidden flex-1 flex flex-col">
              <div className="px-5 py-4 border-b border-white/8">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Curriculum Outline</p>
              </div>

              <div className="flex-1 overflow-y-auto max-h-none lg:max-h-[460px]">
                {modulesData.map((mod, mi) => {
                  const isExpanded = expandedModules[mod.id];
                  const modDoneCount = mod.lessons.filter((l) => completedLessons[l.id]).length;

                  return (
                    <div key={mod.id} className="border-b border-white/6 last:border-0">
                      {/* Module header */}
                      <button
                        className="w-full flex items-center justify-between px-5 py-3.5 hover:bg-white/4 transition-colors text-left group"
                        onClick={() => toggleModule(mod.id)}
                      >
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[10px] font-black ${
                            modDoneCount === mod.lessons.length ? "bg-emerald-500/20 text-emerald-400" : "bg-blue-500/15 text-blue-400"
                          }`}>
                            {mi + 1}
                          </span>
                          <span className="text-xs font-black text-slate-300 group-hover:text-white transition-colors truncate">
                            {mod.title}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 shrink-0 ml-2">
                          <span className="text-[10px] text-slate-500 font-semibold">{modDoneCount}/{mod.lessons.length}</span>
                          <svg
                            className={`w-3.5 h-3.5 text-slate-500 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
                            fill="none" stroke="currentColor" viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </button>

                      {/* Lessons */}
                      {isExpanded && (
                        <div className="px-3 pb-3 flex flex-col gap-1">
                          {mod.lessons.map((les) => {
                            const isPlaying = activeLesson.id === les.id;
                            const isDone = !!completedLessons[les.id];

                            return (
                              <div
                                key={les.id}
                                className={`flex items-center justify-between p-2.5 rounded-xl cursor-pointer transition-all ${
                                  isPlaying
                                    ? "bg-blue-500/15 border border-blue-500/30"
                                    : "hover:bg-white/5 border border-transparent"
                                }`}
                                onClick={() => { setActiveLesson(les); setActiveModule(mod); }}
                              >
                                <div className="flex items-center gap-2.5 flex-1 min-w-0">
                                  <button
                                    onClick={(e) => { e.stopPropagation(); toggleLessonComplete(les.id); }}
                                    className={`shrink-0 flex h-5 w-5 items-center justify-center rounded-full border transition-all ${
                                      isDone
                                        ? "bg-emerald-500 border-emerald-500 text-white"
                                        : "border-white/20 text-transparent hover:border-blue-400"
                                    }`}
                                  >
                                    {isDone && (
                                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                      </svg>
                                    )}
                                  </button>
                                  <span className={`text-xs font-semibold truncate ${isPlaying ? "text-blue-300 font-bold" : "text-slate-400"}`}>
                                    {les.title}
                                  </span>
                                </div>
                                <span className="text-[10px] text-slate-600 font-medium shrink-0 ml-2">{les.duration}</span>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Back to dashboard */}
            <Link
              href="/dashboard"
              className="flex items-center justify-center gap-2 rounded-2xl border border-white/8 bg-white/4 py-3 text-xs font-bold text-slate-400 hover:text-white hover:border-white/15 hover:bg-white/6 transition-all"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Dashboard
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
