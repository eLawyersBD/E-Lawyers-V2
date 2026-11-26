import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Twitter, Facebook, Linkedin, Instagram, Youtube, MapPin, PhoneCall, Mail, ArrowRight } from 'lucide-react';

export default function Footer() {
  const navigate = useNavigate();
  const blogUrl = import.meta.env.VITE_BLOG_URL || 'https://blog.elawyersbd.com';

  const handleNav = (path: string) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300">
      {/* Top CTA Strip */}
      <div className="border-b border-slate-900 bg-gradient-to-r from-blue-950/40 via-indigo-950/20 to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-lg sm:text-xl font-black text-white mb-1">Ready to speak with a legal expert?</h3>
            <p className="text-slate-400 text-sm font-medium">Get a free 30-minute consultation with one of our senior lawyers.</p>
          </div>
          <button
            onClick={() => handleNav('/contact')}
            className="w-full sm:w-auto shrink-0 flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-black rounded-xl transition-all shadow-xl shadow-blue-500/10 hover:scale-[1.02] active:scale-95"
          >
            Book Free Consultation <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
        {/* Column 1: Brand */}
        <div className="sm:col-span-2 lg:col-span-1 text-center sm:text-left">
          <div className="flex items-center gap-3 mb-5 justify-center sm:justify-start">
            <div className="relative flex-shrink-0 group/footerlogo">
              {/* Glow ring */}
              <div className="absolute -inset-1 bg-gradient-to-tr from-blue-600 via-indigo-500 to-violet-500 rounded-xl blur-sm opacity-40 group-hover/footerlogo:opacity-80 transition-all duration-500" />
              <img
                src="https://i.ibb.co/xTnDkSS/Logo-E-Layers-02.png"
                alt="E-Lawyers Logo"
                loading="lazy"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/favicon.png';
                }}
                className="relative w-12 h-12 rounded-xl object-cover border-2 border-slate-700/60 shadow-lg group-hover/footerlogo:scale-105 transition-transform duration-300"
              />
            </div>
            <div>
              <div className="font-black text-white text-lg leading-none">E-LAWYERS</div>
              <div className="text-[10px] text-blue-400 font-bold uppercase tracking-widest mt-0.5">Legal &amp; Business Consultancy Firm</div>
            </div>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed mb-6 font-medium">
            E-Lawyers provides comprehensive legal, corporate, and tax solutions crafted for modern business needs.
          </p>
          
          {/* Enhanced Colorful Social Icons */}
          <div className="flex gap-3 justify-center sm:justify-start">
            {[
              { href: "https://x.com/elawyerssbd", icon: Twitter, color: "bg-slate-900 text-slate-400 hover:bg-black hover:text-white border-slate-800 hover:border-slate-700" },
              { href: "https://www.facebook.com/elawyerssbd", icon: Facebook, color: "bg-[#1877F2]/10 text-[#1877F2] hover:bg-[#1877F2] hover:text-white border-[#1877F2]/20 hover:border-[#1877F2]" },
              { href: "https://linkedin.com/company/elawyersbd", icon: Linkedin, color: "bg-[#0A66C2]/10 text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white border-[#0A66C2]/20 hover:border-[#0A66C2]" },
              { href: "https://instagram.com/elawyersbd", icon: Instagram, color: "bg-[#E4405F]/10 text-[#E4405F] hover:bg-[#E4405F] hover:text-white border-[#E4405F]/20 hover:border-[#E4405F]" },
              { href: "https://www.youtube.com/@elawyerssbd", icon: Youtube, color: "bg-[#FF0000]/10 text-[#FF0000] hover:bg-[#FF0000] hover:text-white border-[#FF0000]/20 hover:border-[#FF0000]" },
            ].map((s, i) => (
              <a 
                key={i} 
                href={s.href} 
                target="_blank" 
                rel="noopener noreferrer"
                className={`w-10 h-10 sm:w-9 sm:h-9 rounded-xl border flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:scale-110 active:scale-95 shadow-md ${s.color}`}
              >
                <s.icon className="h-4.5 w-4.5" />
              </a>
            ))}
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h4 className="text-xs font-black uppercase tracking-widest text-white mb-5 sm:mb-6 flex items-center gap-2">
            <span className="w-4 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full" />
            Quick Links
          </h4>
          <ul className="space-y-2.5 sm:space-y-3 text-sm">
            {[
              { label: "Home", path: "/" },
              { label: "Services", path: "/services" },
              { label: "Blog & Guides", path: blogUrl, external: true },
              { label: "Our Team", path: "/our-team" },
              { label: "About Us", path: "/about-us" },
              { label: "Our Clients", path: "/our-clients" },
              { label: "Careers", path: "/careers" },
              { label: "Contact", path: "/contact" },
            ].map((link, i) => (
              <li key={i}>
                {link.external ? (
                  <a
                    href={link.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-blue-400 font-semibold transition-colors flex items-center gap-2 group py-1"
                  >
                    <ArrowRight className="h-3.5 w-3.5 text-blue-400 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-350" />
                    {link.label}
                  </a>
                ) : (
                  <button
                    onClick={() => handleNav(link.path)}
                    className="text-slate-400 hover:text-blue-400 font-semibold transition-colors flex items-center gap-2 group py-1"
                  >
                    <ArrowRight className="h-3.5 w-3.5 text-blue-400 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-350" />
                    {link.label}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Legal Links */}
        <div>
          <h4 className="text-xs font-black uppercase tracking-widest text-white mb-5 sm:mb-6 flex items-center gap-2">
            <span className="w-4 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full" />
            Legal
          </h4>
          <ul className="space-y-2.5 sm:space-y-3 text-sm">
            {[
              { label: "Privacy Policy", path: "/privacy-policy" },
              { label: "Terms of Service", path: "/terms-of-service" },
              { label: "Client Portal", path: "https://client.accounticca.com/login", external: true },
            ].map((link, i) => (
              <li key={i}>
                {link.external ? (
                  <a 
                    href={link.path} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-blue-400 font-semibold transition-colors flex items-center gap-2 group py-1"
                  >
                    <ArrowRight className="h-3.5 w-3.5 text-blue-400 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-350" />
                    {link.label}
                  </a>
                ) : (
                  <button 
                    onClick={() => handleNav(link.path)}
                    className="text-slate-400 hover:text-blue-400 font-semibold transition-colors flex items-center gap-2 group py-1"
                  >
                    <ArrowRight className="h-3.5 w-3.5 text-blue-400 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-350" />
                    {link.label}
                  </button>
                )}
              </li>
            ))}
          </ul>

          <h4 className="text-xs font-black uppercase tracking-widest text-white mt-8 mb-4 flex items-center gap-2">
            <span className="w-4 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full" />
            Office Hours
          </h4>
          <p className="text-sm text-slate-450 font-bold">Sat – Thu: 9:00 AM – 6:00 PM</p>
          <p className="text-xs text-amber-500/80 font-black uppercase tracking-wider mt-1">Friday: Closed</p>
        </div>

        {/* Column 4: Contact Info */}
        <div>
          <h4 className="text-xs font-black uppercase tracking-widest text-white mb-5 sm:mb-6 flex items-center gap-2">
            <span className="w-4 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full" />
            Contact Us
          </h4>
          <div className="space-y-4 sm:space-y-5">
            {/* Enhanced MapPin Icon Group */}
            <div className="flex items-start gap-3.5 group/contactitem">
              <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 shrink-0 shadow-lg shadow-amber-500/5 group-hover/contactitem:scale-110 group-hover/contactitem:bg-amber-500 group-hover/contactitem:text-white transition-all duration-350">
                <MapPin className="h-4.5 w-4.5" />
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=G-5+BTI+Centara+Grand+144-144/1+Green+Road+Panthapath+Dhaka-1205"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-slate-400 hover:text-white transition-colors leading-relaxed font-semibold"
              >
                G-5, BTI Centara Grand, 144-144/1 Green Road, Panthapath, Dhaka-1205
              </a>
            </div>

            {/* Enhanced PhoneCall Icon Group */}
            <div className="flex items-center gap-3.5 group/contactitem">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 shrink-0 shadow-lg shadow-emerald-500/5 group-hover/contactitem:scale-110 group-hover/contactitem:bg-emerald-500 group-hover/contactitem:text-white transition-all duration-350">
                <PhoneCall className="h-4.5 w-4.5" />
              </div>
              <a 
                href="tel:+8801335230170"
                className="text-sm text-slate-400 hover:text-white transition-colors text-left py-1 font-semibold"
              >
                +88 01335230170-81
              </a>
            </div>

            {/* Enhanced Mail Icon Group */}
            <div className="flex items-center gap-3.5 group/contactitem">
              <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-500 shrink-0 shadow-lg shadow-blue-500/5 group-hover/contactitem:scale-110 group-hover/contactitem:bg-blue-500 group-hover/contactitem:text-white transition-all duration-350">
                <Mail className="h-4.5 w-4.5" />
              </div>
              <a 
                href="mailto:info@elawyersbd.com"
                className="text-sm text-slate-400 hover:text-white transition-colors text-left py-1 font-semibold"
              >
                info@elawyersbd.com
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-900 bg-slate-950/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 sm:py-6 flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4 text-xs text-slate-550 font-semibold">
          <p className="text-center md:text-left">© 2021 E-Lawyers Legal & Business Consultancy. All rights reserved.</p>
          <div className="flex items-center gap-4 sm:gap-6">
            <button onClick={() => handleNav('/privacy-policy')} className="hover:text-slate-350 transition-colors py-1">Privacy</button>
            <button onClick={() => handleNav('/terms-of-service')} className="hover:text-slate-350 transition-colors py-1">Terms</button>
            <a href="https://client.accounticca.com/login" target="_blank" rel="noopener noreferrer" className="hover:text-slate-350 transition-colors py-1">Client Portal</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
