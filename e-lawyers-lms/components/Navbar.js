"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useState, useEffect } from "react";

const MAIN_SITE_URL = process.env.NEXT_PUBLIC_MAIN_SITE_URL || "https://elawyersbd.com";

export default function Navbar() {
  const { user, userData, logout } = useAuth();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 flex justify-center ${
        isScrolled ? "pt-3 px-4" : "pt-0 px-0"
      }`}
    >
      <div
        className={`w-full transition-all duration-500 ${
          isScrolled
            ? "max-w-[95%] lg:max-w-[1300px] bg-slate-900/80 backdrop-blur-xl border border-slate-800/50 rounded-2xl md:rounded-[2rem] shadow-xl shadow-slate-950/40 py-2 px-4 md:px-6"
            : "max-w-[1400px] mx-auto bg-transparent py-4 md:py-6 px-4 md:px-8 border-b border-transparent"
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex flex-col group">
            <span
              className={`font-black tracking-tighter leading-none transition-all duration-300 ${
                isScrolled ? "text-base md:text-xl text-white" : "text-lg md:text-2xl text-white"
              }`}
            >
              E-LAWYERS
            </span>
            <span className={`hidden sm:block text-[9px] md:text-[10px] font-bold uppercase tracking-widest mt-0.5 transition-colors duration-300 ${
              isScrolled ? "text-blue-400/80" : "text-blue-400"
            }`}>
              Academy Learning Portal
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1.5">
            <Link
              href="/"
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all duration-300 border ${
                pathname === "/"
                  ? (isScrolled ? "text-blue-400 bg-blue-900/20 border-blue-900/30" : "text-white bg-white/10 border-white/10")
                  : (isScrolled ? "text-slate-400 hover:text-white hover:bg-slate-800/60 border-transparent hover:border-slate-800/50" : "text-slate-200 hover:text-white hover:bg-white/10 border-transparent hover:border-white/10")
              }`}
            >
              Courses
            </Link>
            {user && (
              <Link
                href="/dashboard"
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all duration-300 border ${
                  pathname === "/dashboard"
                    ? (isScrolled ? "text-blue-400 bg-blue-900/20 border-blue-900/30" : "text-white bg-white/10 border-white/10")
                    : (isScrolled ? "text-slate-400 hover:text-white hover:bg-slate-800/60 border-transparent hover:border-slate-800/50" : "text-slate-200 hover:text-white hover:bg-white/10 border-transparent hover:border-white/10")
                }`}
              >
                My Dashboard
              </Link>
            )}
            <a
              href={MAIN_SITE_URL}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold transition-all duration-300 border ${
                isScrolled
                  ? "border-slate-800 bg-slate-900/50 text-slate-300 hover:border-blue-400/50 hover:bg-blue-500/10 hover:text-blue-400"
                  : "border-white/20 bg-white/5 text-slate-300 hover:border-white/40 hover:bg-white/10 hover:text-white"
              }`}
              title="Back to E-Lawyers main website"
              rel="noopener"
              target="_blank"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              Main Site
            </a>
          </div>

          {/* Auth Actions */}
          <div className="flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-2 md:gap-3">
                <div className="hidden sm:block text-right">
                  <p className="text-sm font-bold text-white leading-none">{userData?.name || "Student"}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{user.email}</p>
                </div>
                <Link
                  href="/dashboard"
                  className="flex h-8 w-8 md:h-9 md:w-9 items-center justify-center rounded-full bg-blue-600 text-xs md:text-sm font-black text-white ring-2 ring-blue-400/50 ring-offset-2 ring-offset-transparent hover:bg-blue-500 hover:scale-105 active:scale-95 transition-all"
                >
                  {(userData?.name || "S").charAt(0).toUpperCase()}
                </Link>
                <button
                  onClick={logout}
                  className={`hidden md:inline-block rounded-xl px-4 py-2 text-xs font-bold transition-all duration-300 border cursor-pointer hover:scale-[1.02] active:scale-[0.98] ${
                    isScrolled
                      ? "border-slate-800 bg-slate-900/50 text-slate-300 hover:bg-red-500/10 hover:border-red-500/25 hover:text-red-400"
                      : "border-white/20 bg-white/5 text-slate-200 hover:bg-red-500/10 hover:border-red-500/20 hover:text-red-400"
                  }`}
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  className={`rounded-xl px-3.5 py-2 text-xs md:text-sm font-bold transition-all duration-300 border hover:scale-[1.02] active:scale-[0.98] ${
                    isScrolled
                      ? "border-slate-800 bg-slate-900/50 text-slate-300 hover:border-white/20 hover:text-white"
                      : "border-white/20 bg-white/5 text-slate-200 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  Sign In
                </Link>
                <Link
                  href="/login?tab=register"
                  className="rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 bg-[length:200%_auto] animate-gradient px-4 py-2 text-xs md:text-sm font-black text-white shadow-xl shadow-blue-600/10 hover:shadow-indigo-500/20 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300"
                >
                  Register
                </Link>
              </div>
            )}

            {/* Mobile Hamburger */}
            <button
              className={`md:hidden flex flex-col gap-1.5 p-2 rounded-xl transition-all duration-300 ${
                isScrolled
                  ? "bg-slate-800/50 text-white hover:bg-slate-700/50"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              <span className={`block h-0.5 w-5 bg-white transition-all duration-300 ${isMobileMenuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block h-0.5 w-5 bg-white transition-all duration-300 ${isMobileMenuOpen ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 w-5 bg-white transition-all duration-300 ${isMobileMenuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-slate-800/50 pt-4 flex flex-col gap-2">
            <Link
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 border ${
                pathname === "/"
                  ? "text-blue-400 bg-blue-900/20 border-blue-900/30"
                  : "text-slate-300 hover:bg-slate-800/50 border-transparent"
              }`}
            >
              Courses Catalog
            </Link>
            {user && (
              <Link
                href="/dashboard"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 border ${
                  pathname === "/dashboard"
                    ? "text-blue-400 bg-blue-900/20 border-blue-900/30"
                    : "text-slate-300 hover:bg-slate-800/50 border-transparent"
                }`}
              >
                My Dashboard
              </Link>
            )}
            <a
              href={MAIN_SITE_URL}
              className="px-4 py-2.5 rounded-xl text-sm font-bold text-slate-400 hover:bg-slate-800/50 transition-all border border-transparent"
              rel="noopener"
              target="_blank"
            >
              ↗ Main E-Lawyers Site
            </a>
            {!user ? (
              <div className="flex gap-2 pt-2 px-2">
                <Link
                  href="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex-1 text-center rounded-xl border border-slate-700/50 bg-slate-800/30 py-2.5 text-sm font-bold text-slate-200 hover:text-white"
                >
                  Sign In
                </Link>
                <Link
                  href="/login?tab=register"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex-1 text-center rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 py-2.5 text-sm font-black text-white"
                >
                  Register
                </Link>
              </div>
            ) : (
              <div className="mt-4 pt-4 border-t border-slate-800/50 px-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-black text-white">
                    {(userData?.name || "S").charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{userData?.name || "Student"}</p>
                    <p className="text-xs text-slate-400">{user.email}</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    logout();
                  }}
                  className="w-full text-center rounded-xl bg-red-500/10 border border-red-500/20 py-2.5 text-sm font-bold text-red-400 hover:bg-red-500/25 transition-all cursor-pointer"
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
