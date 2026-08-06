import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Phone, Info, Mail, MapPin, ShieldAlert, Sparkles } from "lucide-react";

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
      content: "Hello! Welcome to E-Lawyers — your legal and business consultancy partner in Bangladesh. How can I assist you today?",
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
      const isLocal = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
      const apiEndpoint = isLocal ? "/api/chat" : "https://elawyersbd.com/api/chat";

      const response = await fetch(apiEndpoint, {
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
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chat Widget Window */}
      {isOpen && (
        <div className="mb-4 w-[380px] sm:w-[420px] h-[580px] max-h-[85vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-slate-200/80 bg-slate-50 animate-widget text-slate-800">
          
          {/* Header */}
          <div className="bg-[#0f2d59] p-4 text-white flex items-center justify-between shadow-md">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <Sparkles className="w-5 h-5" />
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-[#0f2d59] rounded-full"></span>
              </div>
              <div>
                <h3 className="font-semibold text-base font-display">E-Lawyers Assistant</h3>
                <p className="text-xs text-slate-300">Online | Legal & Business Bot</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-slate-300 hover:text-white transition-colors p-1.5 hover:bg-white/10 rounded-lg cursor-pointer"
              title="Close chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 chat-scrollbar">
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? "justify-end" : "justify-start"} animate-message`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-sm ${
                      isUser
                        ? "bg-[#0f2d59] text-white rounded-tr-none"
                        : "bg-white text-slate-800 border border-slate-100 rounded-tl-none"
                    }`}
                  >
                    {/* Render message formatting: simple newlines, bold text, clickable phone numbers */}
                    <div className="whitespace-pre-line leading-relaxed">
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
                                      className="inline-flex items-center gap-1 text-amber-500 font-semibold hover:underline bg-amber-500/5 px-2 py-0.5 rounded"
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
                                pi % 2 === 1 ? <strong key={pi} className="font-bold">{part}</strong> : part
                              )}
                            </p>
                          );
                        }
                        
                        return <p key={i} className={line.trim() === "" ? "h-2" : "mb-1"}>{line}</p>;
                      })}
                    </div>
                    
                    {/* Render Quick Menu Options ONLY on the welcome message or general prompts */}
                    {msg.id === "welcome" && messages.length === 1 && (
                      <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-1 gap-2">
                        <p className="text-xs font-semibold text-slate-400 mb-1 uppercase tracking-wider">Quick Select Service:</p>
                        <div className="grid grid-cols-2 gap-1.5">
                          {QUICK_OPTIONS.slice(0, 6).map((opt) => (
                            <button
                              key={opt.value}
                              onClick={() => handleSendMessage(opt.value)}
                              className="text-left text-xs bg-slate-50 hover:bg-slate-100 border border-slate-100 hover:border-slate-200 text-slate-700 py-2 px-2.5 rounded-lg transition-all duration-200 font-medium active:scale-95 cursor-pointer"
                            >
                              {opt.label.split(" ").slice(1).join(" ")}
                            </button>
                          ))}
                        </div>
                        <div className="grid grid-cols-2 gap-1.5 mt-0.5">
                          {QUICK_OPTIONS.slice(6).map((opt) => (
                            <button
                              key={opt.value}
                              onClick={() => handleSendMessage(opt.value)}
                              className="text-left text-xs bg-amber-50/50 hover:bg-amber-50 border border-amber-100/50 hover:border-amber-200 text-amber-800 py-2 px-2.5 rounded-lg transition-all duration-200 font-semibold active:scale-95 cursor-pointer"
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
                <div className="bg-white border border-slate-100 text-slate-800 rounded-2xl rounded-tl-none px-4 py-3 text-sm shadow-sm flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-slate-400 rounded-full dot-bounce"></span>
                  <span className="w-2.5 h-2.5 bg-slate-400 rounded-full dot-bounce"></span>
                  <span className="w-2.5 h-2.5 bg-slate-400 rounded-full dot-bounce"></span>
                </div>
              </div>
            )}

            {/* Error Message */}
            {apiError && (
              <div className="flex justify-center p-2">
                <div className="bg-rose-50 border border-rose-200 text-rose-800 px-4 py-3 rounded-xl text-xs flex gap-2.5 items-start max-w-[90%]">
                  <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold mb-0.5">API Server Error</p>
                    <p>{apiError}</p>
                    {apiError.includes("Gemini API key") && (
                      <p className="mt-1 text-slate-500 font-medium">Please verify you have added your API key to `.env` and restarted the server.</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick replies in horizontal scroll bar (only when it is not loading and some history exists) */}
          {messages.length > 1 && !isLoading && (
            <div className="px-4 py-2 border-t border-slate-100 bg-white flex gap-2 overflow-x-auto whitespace-nowrap chat-scrollbar">
              {QUICK_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => handleSendMessage(opt.value)}
                  className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 px-3 py-1.5 rounded-full text-xs font-medium transition-colors shrink-0 active:scale-95 cursor-pointer"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}

          {/* Input Area */}
          <div className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage(input)}
              placeholder="Ask E-Lawyers chatbot..."
              disabled={isLoading}
              className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f2d59]/30 focus:border-[#0f2d59] transition-all disabled:opacity-50 text-slate-800"
            />
            <button
              onClick={() => handleSendMessage(input)}
              disabled={isLoading || !input.trim()}
              className="w-10 h-10 rounded-xl bg-[#0f2d59] text-white flex items-center justify-center hover:bg-[#1a447c] transition-all active:scale-95 disabled:opacity-40 cursor-pointer"
              title="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-[#0f2d59] hover:bg-[#1e4b8a] text-white flex items-center justify-center shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 focus:outline-none focus:ring-4 focus:ring-blue-800/20 group relative cursor-pointer"
        title="Open legal assistant"
      >
        {isOpen ? (
          <X className="w-6 h-6 transition-transform duration-300 rotate-90" />
        ) : (
          <>
            <MessageSquare className="w-6 h-6 transition-transform duration-300" />
            <span className="absolute -top-1 -right-1 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-amber-500 text-[10px] font-bold text-white items-center justify-center shadow">1</span>
            </span>
          </>
        )}
      </button>
    </div>
  );
}
