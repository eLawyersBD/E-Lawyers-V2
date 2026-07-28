import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Twitter, Facebook, Linkedin, Instagram, Youtube, MapPin, PhoneCall, Mail, ArrowRight, Scale } from 'lucide-react';

export default function Footer() {
  const navigate = useNavigate();

  const handleNav = (path: string) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300">
      {/* Top CTA Strip */}
      <div className="border-b border-slate-800 bg-gradient-to-r from-blue-900/40 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-lg sm:text-xl font-bold text-white mb-1">Ready to speak with a legal expert?</h3>
            <p className="text-slate-400 text-sm">Get a free 30-minute consultation with one of our senior lawyers.</p>
          </div>
          <button
            onClick={() => navigate('/contact')}
            className="w-full sm:w-auto shrink-0 flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-900/30"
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
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
              <Scale className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="font-bold text-white text-lg leading-none">E-LAWYERS</div>
              <div className="text-[10px] text-blue-400 uppercase tracking-widest">Legal & Business Consultancy</div>
            </div>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed mb-6">
            E-Lawyers provides comprehensive legal, corporate, and tax solutions crafted for modern business needs.
          </p>
          <div className="flex gap-3 justify-center sm:justify-start">
            {[
              { href: "https://x.com/elawyerssbd", icon: Twitter, hover: "hover:text-sky-400" },
              { href: "https://www.facebook.com/elawyerssbd", icon: Facebook, hover: "hover:text-blue-500" },
              { href: "https://linkedin.com/company/elawyersbd", icon: Linkedin, hover: "hover:text-blue-400" },
              { href: "https://instagram.com/elawyersbd", icon: Instagram, hover: "hover:text-pink-400" },
              { href: "https://www.youtube.com/@elawyerssbd", icon: Youtube, hover: "hover:text-red-500" },
            ].map((s, i) => (
              <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 sm:w-9 sm:h-9 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-500 hover:text-white transition-all">
                <s.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h4 className="text-xs font-black uppercase tracking-widest text-white mb-5 sm:mb-6 flex items-center gap-2">
            <span className="w-4 h-0.5 bg-blue-500 rounded" />
            Quick Links
          </h4>
          <ul className="space-y-2.5 sm:space-y-3 text-sm">
            {[
              { label: "Home", path: "/" },
              { label: "Services", path: "/services" },
              { label: "Blog & Guides", path: "/blog" },
              { label: "Our Team", path: "/our-team" },
              { label: "About Us", path: "/about-us" },
              { label: "Careers", path: "/careers" },
              { label: "Contact", path: "/contact" },
            ].map((link, i) => (
              <li key={i}>
                <button
                  onClick={() => handleNav(link.path)}
                  className="text-slate-400 hover:text-blue-400 transition-colors flex items-center gap-2 group py-1"
                >
                  <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Legal Links */}
        <div>
          <h4 className="text-xs font-black uppercase tracking-widest text-white mb-5 sm:mb-6 flex items-center gap-2">
            <span className="w-4 h-0.5 bg-blue-500 rounded" />
            Legal
          </h4>
          <ul className="space-y-2.5 sm:space-y-3 text-sm">
            {[
              { label: "Privacy Policy", path: "/privacy-policy" },
              { label: "Terms of Service", path: "/terms-of-service" },
              { label: "Client Portal", path: "https://elawyersbd.web.app", external: true },
            ].map((link, i) => (
              <li key={i}>
                {link.external ? (
                  <a href={link.path} target="_blank" rel="noopener noreferrer"
                    className="text-slate-400 hover:text-blue-400 transition-colors flex items-center gap-2 group py-1">
                    <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </a>
                ) : (
                  <button onClick={() => handleNav(link.path)}
                    className="text-slate-400 hover:text-blue-400 transition-colors flex items-center gap-2 group py-1">
                    <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </button>
                )}
              </li>
            ))}
          </ul>

          <h4 className="text-xs font-black uppercase tracking-widest text-white mt-8 mb-4 flex items-center gap-2">
            <span className="w-4 h-0.5 bg-blue-500 rounded" />
            Office Hours
          </h4>
          <p className="text-sm text-slate-400">Sat – Thu: 9:00 AM – 6:00 PM</p>
          <p className="text-sm text-slate-500">Friday: Closed</p>
        </div>

        {/* Column 4: Contact Info */}
        <div>
          <h4 className="text-xs font-black uppercase tracking-widest text-white mb-5 sm:mb-6 flex items-center gap-2">
            <span className="w-4 h-0.5 bg-blue-500 rounded" />
            Contact Us
          </h4>
          <div className="space-y-4 sm:space-y-5">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-blue-400 shrink-0">
                <MapPin className="h-4 w-4" />
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=G-5+BTI+Centara+Grand+144-144/1+Green+Road+Panthapath+Dhaka-1205"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-slate-400 hover:text-white transition-colors leading-relaxed"
              >
                G-5, BTI Centara Grand,<br />
                144-144/1 Green Road, Panthapath,<br />
                Dhaka-1205, Bangladesh
              </a>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-blue-400 shrink-0">
                <PhoneCall className="h-4 w-4" />
              </div>
              <button onClick={() => navigate('/contact')} className="text-sm text-slate-400 hover:text-white transition-colors text-left py-1">
                +88 01335230170-81
              </button>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-blue-400 shrink-0">
                <Mail className="h-4 w-4" />
              </div>
              <button onClick={() => navigate('/contact')} className="text-sm text-slate-400 hover:text-white transition-colors text-left py-1">
                info@elawyersbd.com
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 sm:py-6 flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4 text-xs text-slate-600">
          <p className="text-center md:text-left">© {new Date().getFullYear()} E-Lawyers Legal & Business Consultancy. All rights reserved.</p>
          <div className="flex items-center gap-4 sm:gap-6">
            <button onClick={() => handleNav('/privacy-policy')} className="hover:text-slate-400 transition-colors py-1">Privacy</button>
            <button onClick={() => handleNav('/terms-of-service')} className="hover:text-slate-400 transition-colors py-1">Terms</button>
            <a href="https://elawyersbd.web.app" target="_blank" rel="noopener noreferrer" className="hover:text-slate-400 transition-colors py-1">Client Portal</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
