"use client";

import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Phone, Info, Mail, MapPin, ShieldAlert, Sparkles, MessageCircle } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "model";
  content: string;
  timestamp: Date;
}

const QUICK_OPTIONS = [
  { label: "⚖️ Legal Services", value: "Legal Services" },
  { label: "📊 Tax & VAT Management", value: "Tax & VAT Management" },
  { label: "🏢 Corporate Support", value: "Corporate Support" },
  { label: "💰 Finance & Accounting", value: "Finance & Accounting" },
  { label: "👥 HR & Payroll Management", value: "HR & Payroll Management" },
  { label: "🎓 Training & Academy", value: "Training & Academy" },
  { label: "🤝 Free Consultation", value: "Free Consultation" },
  { label: "📞 Contact Information", value: "Contact Information" },
];

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "model",
      content: "Hello! Welcome to E-Lawyers — your premium legal and business consultancy partner in Bangladesh. How can I assist you today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      setTimeout(scrollToBottom, 100);
    }
  }, [isOpen, messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    setApiError(null);
    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: textToSend,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "model",
          content: data.reply,
          timestamp: new Date(),
        },
      ]);
    } catch (err: any) {
      console.error(err);
      setApiError(err.message || "Failed to communicate with the chatbot.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-[9999] flex flex-col items-end font-sans">
      {/* Chat Widget Window */}
      {isOpen && (
        <div className="mb-4 w-[calc(100vw-32px)] sm:w-[420px] h-[600px] max-h-[80vh] rounded-[2rem] shadow-2xl flex flex-col overflow-hidden border border-slate-200/50 dark:border-slate-800/80 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl animate-widget text-slate-800 dark:text-slate-200">
          
          {/* Header with gradient & glass banner */}
          <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 dark:from-slate-950 dark:via-indigo-950 dark:to-slate-950 p-4 text-white flex items-center justify-between shadow-lg relative overflow-hidden border-b border-indigo-900/20">
            {/* Soft decorative background glow */}
            <div className="absolute top-0 right-1/4 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none"></div>
            
            <div className="flex items-center gap-3 relative z-10">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shadow-inner">
                  <Sparkles className="w-5 h-5 animate-pulse" />
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-slate-900 dark:border-slate-950 rounded-full animate-pulse"></span>
              </div>
              <div>
                <h3 className="font-extrabold text-sm sm:text-base tracking-tight font-display flex items-center gap-1.5">
                  E-Lawyers AI Assistant
                </h3>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-ping"></span>
                  <p className="text-[10px] text-slate-350 font-bold uppercase tracking-wider">Expert Consultancy Bot</p>
                </div>
              </div>
            </div>
            
            <button 
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white transition-all p-2 hover:bg-white/10 rounded-xl active:scale-90"
              title="Close chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Alert banner for secure sessions */}
          <div className="bg-indigo-50/50 dark:bg-indigo-950/20 border-b border-indigo-100/30 dark:border-indigo-950/50 px-4 py-2 flex items-center gap-2 text-[10px] text-indigo-600 dark:text-indigo-400 font-bold tracking-wide">
            <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
            <span>End-to-end encrypted AI legal assistant session.</span>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 chat-scrollbar bg-slate-50/30 dark:bg-slate-950/20">
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? "justify-end" : "justify-start"} animate-message`}
                >
                  <div
                    className={`max-w-[85%] rounded-[1.25rem] px-4 py-3 text-sm shadow-sm leading-relaxed ${
                      isUser
                        ? "bg-gradient-to-br from-blue-600 via-indigo-600 to-indigo-700 text-white rounded-tr-none font-medium"
                        : "bg-white/90 dark:bg-slate-850/90 text-slate-850 dark:text-slate-200 border border-slate-100 dark:border-slate-800/80 rounded-tl-none shadow-sm shadow-slate-950/2"
                    }`}
                  >
                    {/* Render message formatting: simple newlines, bold text, clickable phone numbers */}
                    <div className="whitespace-pre-line">
                      {msg.content.split("\n").map((line, i) => {
                        // Match phone numbers like +88 01721-742017 or +8801721742017
                        const phoneRegex = /(\+88\s?\d{5}-\d{6}|\+88\s?\d{11})/g;
                        
                        if (phoneRegex.test(line)) {
                          const parts = line.split(phoneRegex);
                          return (
                            <p key={i} className="mb-1">
                              {parts.map((part, pi) => {
                                if (phoneRegex.test(part)) {
                                  return (
                                    <a
                                      key={pi}
                                      href={`tel:${part.replace(/\s|-/g, "")}`}
                                      className="inline-flex items-center gap-1 text-amber-500 font-extrabold hover:underline bg-amber-500/5 dark:bg-amber-500/10 px-2 py-0.5 rounded transition-all"
                                    >
                                      <Phone className="w-3 h-3" /> {part}
                                    </a>
                                  );
                                }
                                return part;
                              })}
                            </p>
                          );
                        }

                        // Check for bold notation
                        if (line.includes("**")) {
                          const parts = line.split("**");
                          return (
                            <p key={i} className="mb-1">
                              {parts.map((part, pi) => 
                                pi % 2 === 1 ? <strong key={pi} className="font-extrabold text-indigo-700 dark:text-indigo-400">{part}</strong> : part
                              )}
                            </p>
                          );
                        }
                        
                        return <p key={i} className={line.trim() === "" ? "h-2" : "mb-1"}>{line}</p>;
                      })}
                    </div>
                    
                    {/* Render Quick Menu Options ONLY on the welcome message or general prompts */}
                    {msg.id === "welcome" && messages.length === 1 && (
                      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80">
                        <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 mb-2.5 uppercase tracking-widest">Select legal department:</p>
                        
                        <div className="grid grid-cols-2 gap-2">
                          {QUICK_OPTIONS.slice(0, 6).map((opt) => (
                            <button
                              key={opt.value}
                              onClick={() => handleSendMessage(opt.value)}
                              className="text-left text-xs bg-white/60 dark:bg-slate-800/40 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 dark:hover:from-blue-900/10 dark:hover:to-indigo-900/10 border border-slate-200/60 dark:border-slate-700/50 hover:border-blue-200 dark:hover:border-blue-900 text-slate-700 dark:text-slate-350 py-2.5 px-3 rounded-xl transition-all duration-300 font-bold active:scale-95 shadow-sm"
                            >
                              {opt.label.split(" ").slice(1).join(" ")}
                            </button>
                          ))}
                        </div>
                        
                        <div className="grid grid-cols-2 gap-2 mt-2">
                          {QUICK_OPTIONS.slice(6).map((opt) => (
                            <button
                              key={opt.value}
                              onClick={() => handleSendMessage(opt.value)}
                              className="text-left text-xs bg-amber-500/5 hover:bg-amber-500/10 border border-amber-500/20 hover:border-amber-500/40 text-amber-600 dark:text-amber-400 py-2.5 px-3 rounded-xl transition-all duration-300 font-extrabold active:scale-95 shadow-sm"
                            >
                              {opt.label.split(" ").slice(1).join(" ")}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Loading / Typing Indicator */}
            {isLoading && (
              <div className="flex justify-start animate-message">
                <div className="bg-white/80 dark:bg-slate-850/80 border border-slate-100 dark:border-slate-800/80 text-slate-800 dark:text-slate-200 rounded-[1.25rem] rounded-tl-none px-4 py-3.5 text-sm shadow-sm flex items-center gap-2">
                  <span className="w-2 h-2 bg-indigo-500 dark:bg-indigo-400 rounded-full dot-bounce"></span>
                  <span className="w-2 h-2 bg-indigo-500 dark:bg-indigo-400 rounded-full dot-bounce"></span>
                  <span className="w-2 h-2 bg-indigo-500 dark:bg-indigo-400 rounded-full dot-bounce"></span>
                </div>
              </div>
            )}

            {/* Error Message */}
            {apiError && (
              <div className="flex justify-center p-2">
                <div className="bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 text-rose-800 dark:text-rose-300 px-4 py-3.5 rounded-2xl text-xs flex gap-3 items-start max-w-[95%] shadow-sm">
                  <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-extrabold mb-0.5">API Server Connection Error</p>
                    <p className="leading-relaxed opacity-90">{apiError}</p>
                    {apiError.includes("Gemini API key") && (
                      <p className="mt-1 text-slate-500 dark:text-slate-455 font-bold">Please verify you have added your API key to `.env` and restarted the server.</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick replies in horizontal scroll bar (only when it is not loading and some history exists) */}
          {messages.length > 1 && !isLoading && (
            <div className="px-4 py-2.5 border-t border-slate-250/20 dark:border-slate-800/40 bg-white/95 dark:bg-slate-900/95 flex gap-2 overflow-x-auto whitespace-nowrap chat-scrollbar scroll-smooth-mobile">
              {QUICK_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => handleSendMessage(opt.value)}
                  className="bg-white/60 dark:bg-slate-800/40 hover:bg-blue-500 hover:text-white dark:hover:bg-blue-600 border border-slate-200/50 dark:border-slate-700/60 text-slate-700 dark:text-slate-300 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 active:scale-95 shadow-sm"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}

          {/* Input Area with elegant glass and border styles */}
          <div className="p-3 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-t border-slate-100 dark:border-slate-800/60 flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage(input)}
              placeholder="Ask E-Lawyers chatbot..."
              disabled={isLoading}
              className="flex-1 bg-slate-50/80 dark:bg-slate-950/60 border border-slate-200/60 dark:border-slate-800/80 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 dark:focus:border-blue-600 transition-all disabled:opacity-50 text-slate-850 dark:text-slate-200 placeholder:text-slate-400 placeholder:font-medium"
            />
            <button
              onClick={() => handleSendMessage(input)}
              disabled={isLoading || !input.trim()}
              className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-md shadow-blue-500/10 hover:shadow-indigo-500/20 disabled:opacity-40 shrink-0"
              title="Send message"
            >
              <Send className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>
      )}

      {/* Floating Toggle Button with pulsing neon borders */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 dark:from-slate-950 dark:via-indigo-950 dark:to-slate-950 text-white flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none ring-2 ring-indigo-500/20 hover:ring-indigo-500/40 group relative"
        title="Open legal assistant"
      >
        {isOpen ? (
          <X className="w-6 h-6 transition-transform duration-300 rotate-90" />
        ) : (
          <>
            <MessageCircle className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
            <span className="absolute -top-1 -right-1 flex h-5 w-5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-450 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-5 w-5 bg-gradient-to-br from-amber-400 to-amber-600 text-[10px] font-black text-white items-center justify-center shadow-lg border border-white/20">1</span>
            </span>
          </>
        )}
      </button>
    </div>
  );
}
