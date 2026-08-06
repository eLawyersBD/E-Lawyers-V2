import React, { useState, useEffect } from "react";
import { MessageCircle } from "lucide-react";

export default function WhatsAppWidget() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show tooltip after a short delay to draw attention, then hide it after 6 seconds
    const timerShow = setTimeout(() => setShowTooltip(true), 2000);
    const timerHide = setTimeout(() => setShowTooltip(false), 8000);
    return () => {
      clearTimeout(timerShow);
      clearTimeout(timerHide);
    };
  }, []);

  return (
    <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-[9999] flex flex-col items-end font-sans">
      {/* Premium Notification Tooltip / Popover */}
      {showTooltip && (
        <div className="mb-3 max-w-[260px] bg-white dark:bg-slate-900 border border-emerald-500/20 rounded-2xl shadow-xl p-3 text-xs text-slate-800 dark:text-slate-200 animate-fade-in relative">
          <div className="flex items-start gap-2.5">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 mt-1 animate-pulse shrink-0" />
            <div>
              <p className="font-extrabold text-emerald-600 dark:text-emerald-400 mb-0.5">সহায়তা প্রয়োজন?</p>
              <p className="leading-relaxed font-semibold">যেকোনো প্রশ্ন বা পরামর্শের জন্য আমাদের সাথে সরাসরি WhatsApp-এ যুক্ত হোন।</p>
            </div>
          </div>
          {/* Tooltip pointer */}
          <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-white dark:bg-slate-900 border-r border-b border-emerald-500/10 rotate-45"></div>
        </div>
      )}

      {/* Floating Toggle Button with pulsing neon borders */}
      <a
        href="https://wa.me/8801335230170"
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        className="w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none ring-4 ring-emerald-500/20 hover:ring-emerald-500/40 group relative"
        title="Chat on WhatsApp"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 fill-white text-white transition-transform duration-300 group-hover:rotate-12" />
        
        {/* Pulsing Outer Rings */}
        <span className="absolute -inset-1 rounded-full border-2 border-emerald-500/40 animate-ping opacity-75 pointer-events-none"></span>

        {/* 1 Notification Dot */}
        <span className="absolute -top-1 -right-1 flex h-5 w-5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-450 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-5 w-5 bg-gradient-to-br from-amber-400 to-amber-500 text-[10px] font-black text-white items-center justify-center shadow-lg border border-white/20">1</span>
        </span>
      </a>
    </div>
  );
}
