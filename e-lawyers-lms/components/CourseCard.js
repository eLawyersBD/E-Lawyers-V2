"use client";

import Link from "next/link";

export default function CourseCard({ course }) {
  const {
    id = "tax-recorded-01",
    title = "Personal Income Tax e-Return Course",
    description = "Master Practical Income Tax Return Preparation, Tax Calculation, e-Return Submission, and Real-Life Case Studies.",
    price = 2999,
    discountPrice = 5000,
    duration = "15+ Hours",
    modulesCount = 9,
    badge = "Recorded",
    badgeColor = "from-blue-500 to-indigo-500",
    icon = "📊",
    category = "Tax",
  } = course || {};

  const discountPct = Math.round(((discountPrice - price) / discountPrice) * 100);

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-white/8 bg-white/4 backdrop-blur-sm hover:border-blue-500/25 hover:bg-white/6 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-500/10">

      {/* Thumbnail */}
      <div className="relative h-44 w-full overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
        {/* Decorative grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(99,102,241,1) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,1) 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />
        {/* Ambient orb */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-24 h-24 bg-blue-600/20 rounded-full blur-2xl group-hover:bg-blue-500/30 transition-all duration-500" />
        </div>
        {/* Icon */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-5xl mb-2 group-hover:scale-110 transition-transform duration-300">{icon}</span>
          <p className="text-xs font-black text-blue-300/70 uppercase tracking-widest">{category}</p>
        </div>
        {/* Badge */}
        <div className={`absolute top-3 right-3 rounded-full bg-gradient-to-r ${badgeColor} px-2.5 py-1 text-[10px] font-black uppercase text-white tracking-wider shadow-lg`}>
          {badge}
        </div>
        {/* Discount pill */}
        {discountPct > 0 && (
          <div className="absolute top-3 left-3 rounded-full bg-emerald-500/90 backdrop-blur-sm px-2 py-1 text-[10px] font-black text-white">
            -{discountPct}% OFF
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base font-black text-white leading-snug line-clamp-2 group-hover:text-blue-300 transition-colors duration-200">
          {title}
        </h3>
        <p className="mt-2 text-xs text-slate-400 line-clamp-2 leading-relaxed font-medium">
          {description}
        </p>

        {/* Stats row */}
        <div className="mt-4 flex items-center gap-4 text-xs font-semibold text-slate-400 border-t border-white/8 pt-3">
          <span className="flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {duration}
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            {modulesCount} Modules
          </span>
        </div>

        {/* Pricing + CTA */}
        <div className="mt-5 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xs text-slate-500 line-through font-medium">BDT {discountPrice.toLocaleString()}</span>
            <span className="text-xl font-black text-white">
              BDT <span className="text-blue-400">{price.toLocaleString()}</span>
            </span>
          </div>
          <Link
            href={`/course/${id}`}
            className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2.5 text-xs font-black text-white shadow-md shadow-blue-500/20 hover:shadow-blue-500/40 hover:scale-[1.04] transition-all"
          >
            View Course →
          </Link>
        </div>
      </div>
    </div>
  );
}
