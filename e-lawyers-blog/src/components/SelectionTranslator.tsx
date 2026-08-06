import React, { useState, useEffect, useRef } from 'react';
import { Languages, X, Loader2, Copy, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const SelectionTranslator: React.FC = () => {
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
              x: rect.left + window.scrollX + rect.width / 2,
              y: rect.top + window.scrollY - 10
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

  const handleTranslate = async () => {
    if (!selection) return;
    
    setIsTranslating(true);
    setShowPopup(true);
    setTranslation(null);

    try {
      const isLocal = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
      const apiEndpoint = isLocal ? "/api/translate-term" : "https://elawyersbd.com/api/translate-term";

      const response = await fetch(apiEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: selection.text })
      });

      if (!response.ok) {
        throw new Error("Failed to translate term");
      }

      const data = await response.json();
      setTranslation(data.translation || "No translation generated.");
    } catch (error) {
      console.error("Translation error:", error);
      setTranslation("Error: Could not translate text. Please check your connection.");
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
              position: 'absolute',
              left: selection.x,
              top: selection.y,
              transform: 'translate(-50%, -100%)',
              zIndex: 1000
            }}
            onClick={handleTranslate}
            className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-all text-xs font-bold"
          >
            <Languages className="h-3.5 w-3.5" />
            Translate to Bengali
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showPopup && selection && (
          <div 
            className="fixed inset-0 z-[1001] pointer-events-none flex items-center justify-center p-4"
          >
            <motion.div
              ref={popupRef}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="pointer-events-auto w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[80vh]"
            >
              <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600">
                    <Languages className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">Bengali Translation</h3>
                </div>
                <button 
                  onClick={() => setShowPopup(false)}
                  className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  <X className="h-4 w-4 text-slate-500" />
                </button>
              </div>

              <div className="p-5 overflow-y-auto custom-scrollbar space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Original Text</label>
                  <p className="text-xs text-slate-600 dark:text-slate-400 italic line-clamp-3">"{selection.text}"</p>
                </div>

                <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <label className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">Translation</label>
                  {isTranslating ? (
                    <div className="flex items-center gap-3 py-4 text-slate-400">
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <span className="text-sm">Translating to formal Bengali...</span>
                    </div>
                  ) : (
                    <div className="text-sm text-slate-900 dark:text-white leading-relaxed font-medium whitespace-pre-wrap">
                      {translation}
                    </div>
                  )}
                </div>
              </div>

              {!isTranslating && translation && (
                <div className="p-3 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-green-500" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy Translation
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
