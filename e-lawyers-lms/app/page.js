import Navbar from "@/components/Navbar";
import CourseCard from "@/components/CourseCard";

export const metadata = {
  title: "E-Lawyers Academy — Courses Portal",
  description: "Professional courses on income tax, VAT, corporate compliance and practical accounting delivered by E-Lawyers Bangladesh experts.",
};

export default function Home() {
  const MAIN_SITE_URL = process.env.NEXT_PUBLIC_MAIN_SITE_URL || "https://elawyersbd.com";
  const coursesData = [
    {
      id: "personal-tax-recorded",
      title: "Personal Income Tax e-Return Course",
      description: "Learn practical income tax return preparation, rebate calculations, asset statements, and e-submission flows under the Income Tax Act 2023.",
      price: 2999,
      discountPrice: 5000,
      duration: "15+ Hours",
      modulesCount: 9,
      category: "Tax",
      badge: "Bestseller",
      badgeColor: "from-amber-500 to-orange-500",
      icon: "📊",
    },
    {
      id: "corporate-vat-advisory",
      title: "Corporate VAT Advisory Practice",
      description: "Master VAT rules, calculations, commercial rebates, and NBR VAT return files submission under the VAT Act 2012.",
      price: 2999,
      discountPrice: 6000,
      duration: "18+ Hours",
      modulesCount: 12,
      category: "VAT",
      badge: "Popular",
      badgeColor: "from-blue-500 to-indigo-500",
      icon: "🧾",
    },
    {
      id: "accounting-for-lawyers",
      title: "Practical Accounting for Legal Practitioners",
      description: "Understand business ledger sheets, asset reconciliations, and balance sheet reviews tailored for legal files.",
      price: 2499,
      discountPrice: 5000,
      duration: "10+ Hours",
      modulesCount: 8,
      category: "Accounting",
      badge: "New",
      badgeColor: "from-emerald-500 to-teal-500",
      icon: "⚖️",
    },
  ];

  const stats = [
    { value: "2,800+", label: "Enrolled Students" },
    { value: "35+", label: "Video Modules" },
    { value: "98%", label: "Completion Rate" },
    { value: "4.9★", label: "Average Rating" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-950">
      {/* Premium Dark Navbar */}
      <Navbar />

      {/* Hero Section — matches main site dark gradient style */}
      <section className="relative overflow-hidden min-h-[520px] flex items-center">
        {/* Layered background matching main site */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000"
            alt="E-Lawyers Academy Office"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-blue-950/80 to-slate-950/90" />
          {/* Ambient orbs exactly like main site */}
          <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-blue-700/20 rounded-full blur-[100px] animate-pulse" />
          <div className="absolute bottom-[-15%] right-[-5%] w-[400px] h-[400px] bg-indigo-600/15 rounded-full blur-[90px] animate-pulse" />
          <div
            className="absolute inset-0 opacity-[0.025]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(99,102,241,1) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,1) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="relative z-10 w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-16 sm:pt-28 sm:pb-20">
          {/* Badge */}
          <span className="inline-flex items-center gap-2 mb-5 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 backdrop-blur-md text-[10px] sm:text-xs font-black text-blue-300 uppercase tracking-widest">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            E-Lawyers Academy Portal — Live
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 leading-[1.1] max-w-3xl">
            Develop Compliance Mastery
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-300/90 max-w-2xl font-medium leading-relaxed">
            Learn directly from corporate legal advisors and tax consultants in Bangladesh. Systematic recorded programs with certificates and interactive case studies.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#courses"
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 px-6 py-3 text-sm font-black text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] transition-all"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              Browse Courses
            </a>
            <a
              href="/login?tab=register"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/5 backdrop-blur-sm px-6 py-3 text-sm font-bold text-white hover:bg-white/10 hover:border-white/30 transition-all"
            >
              Create Free Account
            </a>
          </div>

          {/* Stats row */}
          <div className="mt-10 flex flex-wrap gap-6 sm:gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="text-xl sm:text-2xl font-black text-white">{stat.value}</span>
                <span className="text-xs text-slate-400 font-medium mt-0.5">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <main id="courses" className="flex-1 bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          {/* Section header */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <p className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em] mb-2">Our Curriculum</p>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">Available Courses</h2>
              <p className="text-sm text-slate-400 mt-2 font-medium">Enroll and get instant access to video portals and resources.</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs font-semibold uppercase text-slate-500">Sort By:</span>
              <select className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm px-3 py-2 text-sm font-semibold text-slate-300 outline-none focus:border-blue-500/50 transition-colors">
                <option className="bg-slate-900">Popularity</option>
                <option className="bg-slate-900">Price: Low to High</option>
                <option className="bg-slate-900">Newest</option>
              </select>
            </div>
          </div>

          {/* Course grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {coursesData.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>

          {/* Feature highlights */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                icon: "🎥",
                title: "HD Video Lessons",
                desc: "All courses in crystal-clear 1080p with downloadable resources.",
              },
              {
                icon: "📜",
                title: "Verified Certificate",
                desc: "Industry-recognized certificates on course completion.",
              },
              {
                icon: "♾️",
                title: "Lifetime Access",
                desc: "Enroll once, access forever including all future updates.",
              },
            ].map((feat) => (
              <div
                key={feat.title}
                className="flex items-start gap-4 rounded-2xl border border-white/8 bg-white/4 backdrop-blur-sm p-5 hover:border-blue-500/20 hover:bg-blue-500/5 transition-all duration-300"
              >
                <span className="text-2xl">{feat.icon}</span>
                <div>
                  <p className="text-sm font-black text-white">{feat.title}</p>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Premium Footer — matches main site style */}
      <footer className="bg-slate-950 border-t border-white/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Upper footer */}
          <div className="py-10 grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div>
              <div className="flex flex-col mb-4">
                <span className="font-black text-lg tracking-tighter text-white">E-LAWYERS</span>
                <span className="text-[9px] font-bold uppercase tracking-widest text-blue-400 mt-0.5">Academy Learning Portal</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed max-w-xs">
                Professional legal, tax, and compliance training for practitioners and businesses in Bangladesh.
              </p>
            </div>
            <div>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Quick Links</p>
              <div className="flex flex-col gap-2">
                {["Courses Catalog", "My Dashboard", "Login / Register"].map((link) => (
                  <a key={link} href="#" className="text-sm text-slate-400 hover:text-blue-400 font-medium transition-colors">
                    {link}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Contact</p>
              <div className="flex flex-col gap-2 text-sm text-slate-400">
                <span>📍 Dhaka, Bangladesh</span>
                <a href={MAIN_SITE_URL} className="hover:text-blue-400 transition-colors">
                  🌐 elawyersbd.com
                </a>
              </div>
            </div>
          </div>

          {/* Divider + copyright */}
          <div className="border-t border-white/8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-slate-500 font-medium">
              © 2021 E-Lawyers Academy. All rights reserved.
            </p>
            <p className="text-xs text-slate-600 font-medium">
              Powered by Firebase LMS Architecture
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
