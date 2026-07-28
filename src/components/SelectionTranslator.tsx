import React, { useState, useEffect, useRef } from 'react';
import { Languages, X, Loader2, Copy, Check, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";

interface SelectionTranslatorProps {
  apiKey: string;
}

export const SelectionTranslator: React.FC<SelectionTranslatorProps> = ({ apiKey }) => {
  const [selection, setSelection] = useState<{ text: string; x: number; y: number } | null>(null);
  const [translation, setTranslation] = useState<string | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [copied, setCopied] = useState(false);
  const popupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseUp = (e: MouseEvent) => {
      // Small delay to allow selection to be finalized
      setTimeout(() => {
        const selectedText = window.getSelection()?.toString().trim();
        
        if (selectedText && selectedText.length > 0) {
          // Check if we clicked inside the existing popup
          if (popupRef.current?.contains(e.target as Node)) return;

          const range = window.getSelection()?.getRangeAt(0);
          const rect = range?.getBoundingClientRect();

          if (rect) {
            setSelection({
              text: selectedText,
              // Use viewport-relative coordinates for fixed positioning
              x: rect.left + rect.width / 2,
              y: rect.top - 10
            });
          }
        } else {
          // Only clear selection if we didn't click inside the popup
          if (!popupRef.current?.contains(e.target as Node)) {
            setSelection(null);
            if (!isTranslating) {
              setShowPopup(false);
              setTranslation(null);
            }
          }
        }
      }, 10);
    };

    document.addEventListener('mouseup', handleMouseUp);
    return () => document.removeEventListener('mouseup', handleMouseUp);
  }, [isTranslating]);

  // Also update position on scroll to keep the button attached to the text
  useEffect(() => {
    const handleScroll = () => {
      if (selection && !showPopup) {
        setSelection(null);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [selection, showPopup]);

  const handleTranslate = async () => {
    if (!selection) return;
    
    setIsTranslating(true);
    setShowPopup(true);
    setTranslation(null);

    try {
      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash", // Updated to a stable model
        contents: `Translate the following text into formal Bengali (Bangla), ensuring that legal terms are translated accurately for the Bangladeshi context. The translation should be professional and suitable for a legal or business environment.
      
      Text to translate:
      "${selection.text}"`,
      });
      
      setTranslation(response.text || "No translation generated.");
    } catch (error) {
      console.error("Translation error:", error);
      setTranslation("Error: Could not translate text. Please check your connection or API key.");
    } finally {
      setIsTranslating(false);
    }
  };

  const handleCopy = () => {
    if (translation) {
      navigator.clipboard.writeText(translation);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <>
      <AnimatePresence>
        {selection && !showPopup && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            style={{
              position: 'fixed', // Use fixed to avoid relative parent clipping issues
              left: selection.x,
              top: selection.y,
              transform: 'translate(-50%, -100%)',
              zIndex: 9999
            }}
            onClick={handleTranslate}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full shadow-xl shadow-blue-900/20 hover:shadow-blue-900/40 hover:scale-105 transition-all text-xs font-bold ring-1 ring-white/20 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-blue-200" />
            Translate Legal Text
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showPopup && selection && (
          <div className="fixed inset-0 z-[10000] pointer-events-none flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm pointer-events-auto"
              onClick={() => setShowPopup(false)}
            />
            
            <motion.div
              ref={popupRef}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="pointer-events-auto relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[85vh]"
            >
              {/* Header */}
              <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-gradient-to-r from-slate-50 to-white dark:from-slate-800/50 dark:to-slate-900">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-xl text-blue-600 shadow-inner">
                    <Languages className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">AI Legal Translator</h3>
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">English to Bengali</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowPopup(false)}
                  className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full transition-colors"
                >
                  <X className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 overflow-y-auto custom-scrollbar space-y-6 bg-slate-50/50 dark:bg-slate-900/50">
                
                {/* Original Text */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600"></span> Original Text
                  </label>
                  <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
                    <p className="text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed italic line-clamp-4">
                      "{selection.text}"
                    </p>
                  </div>
                </div>

                {/* Translation */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-[10px] font-black text-blue-500 uppercase tracking-widest">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span> Translated Text
                  </label>
                  <div className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-2xl border border-blue-100 dark:border-blue-900/20 shadow-sm min-h-[100px]">
                    {isTranslating ? (
                      <div className="flex flex-col items-center justify-center py-6 text-blue-600 dark:text-blue-400 gap-3">
                        <Loader2 className="h-6 w-6 animate-spin" />
                        <span className="text-xs font-bold uppercase tracking-widest">Processing Legal Terms...</span>
                      </div>
                    ) : (
                      <div className="text-base text-slate-900 dark:text-white leading-relaxed font-medium whitespace-pre-wrap">
                        {translation}
                      </div>
                    )}
                  </div>
                </div>

              </div>

              {/* Footer Actions */}
              {!isTranslating && translation && (
                <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                  <button
                    onClick={handleCopy}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-sm ${
                      copied 
                        ? 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 border border-green-200 dark:border-green-900/50' 
                        : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 hover:shadow-md'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" /> Copied to Clipboard
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" /> Copy Translation
                      </>
                    )}
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
