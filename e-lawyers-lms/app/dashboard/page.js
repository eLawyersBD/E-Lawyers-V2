"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function DashboardPage() {
  const { user, userData, loading } = useAuth();
  const router = useRouter();

  const [completedCount, setCompletedCount] = useState(3);
  const totalLessons = 9;
  const progressPercent = Math.round((completedCount / totalLessons) * 100);

  useEffect(() => {
    if (!loading && !user) router.push("/login");
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950">
        <div className="text-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-400 border-t-transparent mx-auto" />
          <p className="mt-4 text-sm font-semibold text-slate-400">Loading student dashboard...</p>
        </div>
      </div>
    );
  }

  const enrolledCoursesList = [
    {
      id: "personal-tax-recorded",
      title: "Personal Income Tax e-Return Course",
      description: "Learn practical tax return filing in Bangladesh",
      duration: "15+ Hours",
      modulesCount: 9,
      progress: progressPercent,
      icon: "📊",
      category: "Tax",
      badgeColor: "from-amber-500 to-orange-500",
    },
  ];

  const statCards = [
    {
      label: "Overall Progress",
      value: `${progressPercent}%`,
      sub: `${completedCount} / ${totalLessons} Lectures`,
      icon: (
        <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      accent: "blue",
      progress: progressPercent,
    },
    {
      label: "Enrolled Courses",
      value: enrolledCoursesList.length.toString(),
      sub: "Active Program",
      icon: (
        <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      accent: "indigo",
      note: "∞ Lifetime portal access",
    },
    {
      label: "Certification Status",
      value: progressPercent === 100 ? "Unlocked!" : "Locked",
      sub: progressPercent === 100 ? "Ready to download" : `${100 - progressPercent}% remaining`,
      icon: (
        <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
      accent: "amber",
      isCert: true,
    },
  ];

  const firstName = (userData?.name || "Student").split(" ")[0];

  return (
    <div className="flex flex-col min-h-screen bg-slate-950">
      <Navbar />

      <main className="flex-1 mx-auto max-w-7xl w-full px-4 pt-24 pb-16 sm:px-6 lg:px-8">

        {/* Welcome Banner */}
        <div className="relative overflow-hidden rounded-2xl border border-white/8 bg-gradient-to-br from-blue-950/60 via-slate-900/80 to-indigo-950/60 backdrop-blur-sm p-7 sm:p-9 mb-8">
          {/* Ambient glow */}
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-blue-600/20 rounded-full blur-[60px] pointer-events-none" />
          <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-indigo-600/15 rounded-full blur-[50px] pointer-events-none" />

          <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <p className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em] mb-2">Student Portal</p>
              <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                Assalamu Alaikum, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">{firstName}!</span>
              </h1>
              <p className="text-sm text-slate-400 mt-2 max-w-lg font-medium">
                Track your curriculum progress, access course materials, and download your certificate on completion.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-xl font-black text-white shadow-lg shadow-blue-500/25">
                {firstName.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="text-sm font-black text-white">{userData?.name || "Student"}</p>
                <span className="inline-block mt-1 rounded-full bg-blue-500/15 border border-blue-500/25 px-2.5 py-0.5 text-[10px] font-black text-blue-400 uppercase tracking-wider">
                  {userData?.role || "Student"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
          {statCards.map((card, i) => (
            <div
              key={card.label}
              className="relative overflow-hidden rounded-2xl border border-white/8 bg-white/4 backdrop-blur-sm p-6 hover:border-white/15 hover:bg-white/6 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{card.label}</span>
                <div className={`p-2 rounded-xl bg-${card.accent}-500/10 border border-${card.accent}-500/20`}>
                  {card.icon}
                </div>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-white">{card.value}</span>
              </div>
              <span className="text-xs text-slate-500 font-medium mt-1 block">{card.sub}</span>

              {card.progress !== undefined && (
                <div className="mt-4 h-1.5 w-full rounded-full bg-white/8 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-700 ease-out"
                    style={{ width: `${card.progress}%` }}
                  />
                </div>
              )}

              {card.note && (
                <p className="mt-4 text-[11px] text-slate-500 font-semibold">{card.note}</p>
              )}

              {card.isCert && (
                <div className="mt-4">
                  {progressPercent === 100 ? (
                    <button
                      onClick={() => alert("Downloading Certificate PDF... Congratulations!")}
                      className="w-full rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 py-2 text-xs font-black text-white shadow-md shadow-amber-500/20 hover:shadow-amber-500/40 hover:scale-[1.02] transition-all cursor-pointer"
                    >
                      📜 Download PDF Certificate
                    </button>
                  ) : (
                    <button
                      onClick={() => setCompletedCount(9)}
                      className="w-full rounded-xl border border-dashed border-white/15 bg-white/4 py-2 text-xs font-bold text-slate-400 hover:border-blue-500/30 hover:text-blue-400 transition-all cursor-pointer"
                    >
                      Simulate 100% (Demo)
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* My Courses */}
        <div className="mb-6 flex items-center gap-4">
          <div className="flex-1 border-t border-white/8" />
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] shrink-0">My Enrolled Courses</p>
          <div className="flex-1 border-t border-white/8" />
        </div>

        <div className="flex flex-col gap-5">
          {enrolledCoursesList.map((course) => (
            <div
              key={course.id}
              className="group relative overflow-hidden rounded-2xl border border-white/8 bg-white/4 backdrop-blur-sm p-5 sm:p-6 hover:border-blue-500/20 hover:bg-white/6 transition-all duration-300"
            >
              {/* subtle glow on hover */}
              <div className="absolute -top-8 -right-8 w-32 h-32 bg-blue-600/10 rounded-full blur-[40px] opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none" />

              <div className="relative flex flex-col sm:flex-row sm:items-center gap-5">
                {/* Icon */}
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-900 via-blue-950 to-slate-900 border border-white/8 text-3xl">
                  {course.icon}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`inline-block rounded-full bg-gradient-to-r ${course.badgeColor} px-2 py-0.5 text-[9px] font-black text-white uppercase tracking-wider`}>
                      {course.category}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-white group-hover:text-blue-300 transition-colors duration-200 leading-snug">
                    <Link href={`/course/${course.id}`}>{course.title}</Link>
                  </h3>
                  <div className="flex items-center gap-4 text-xs font-semibold text-slate-500 mt-1.5">
                    <span className="flex items-center gap-1.5">
                      <svg className="w-3.5 h-3.5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {course.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <svg className="w-3.5 h-3.5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                      </svg>
                      {course.modulesCount} Modules
                    </span>
                  </div>
                </div>

                {/* Progress + CTA */}
                <div className="flex flex-col sm:items-end gap-3">
                  <div className="sm:text-right">
                    <p className="text-sm font-black text-white">{course.progress}% Complete</p>
                    <div className="mt-1.5 h-1.5 w-full sm:w-32 rounded-full bg-white/8 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-700"
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                  </div>
                  <Link
                    href={`/course/${course.id}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-xs font-black text-white shadow-md shadow-blue-500/20 hover:shadow-blue-500/40 hover:scale-[1.03] transition-all"
                  >
                    Continue Learning
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick links */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { icon: "📚", label: "Browse More Courses", href: "/", desc: "Explore our full catalog" },
            { icon: "🏆", label: "My Certificates", href: "#", desc: "Download earned certificates" },
            { icon: "⚙️", label: "Account Settings", href: "#", desc: "Manage your profile" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-4 rounded-2xl border border-white/8 bg-white/3 p-4 hover:border-blue-500/20 hover:bg-blue-500/5 transition-all duration-300 group"
            >
              <span className="text-2xl group-hover:scale-110 transition-transform duration-200">{item.icon}</span>
              <div>
                <p className="text-sm font-black text-white group-hover:text-blue-300 transition-colors">{item.label}</p>
                <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
