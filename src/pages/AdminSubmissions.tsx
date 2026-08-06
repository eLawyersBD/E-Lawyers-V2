import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { 
  Lock, 
  User, 
  ShieldAlert, 
  Trash2, 
  Mail, 
  Phone, 
  MessageCircle, 
  Calendar, 
  Clock, 
  Search, 
  Filter, 
  LogOut, 
  RefreshCw, 
  UserCheck, 
  ChevronRight,
  Database,
  Briefcase,
  HelpCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Submission {
  id: number;
  timestamp: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  consultant?: string;
  dateTime?: string;
  message: string;
}

export default function AdminSubmissions() {
  // Auth state initialized from sessionStorage
  const [auth, setAuth] = useState<{ id: string; pass: string } | null>(() => {
    const saved = sessionStorage.getItem('e_lawyers_admin_auth');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return null;
      }
    }
    return null;
  });

  // Login form fields
  const [loginId, setLoginId] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginError, setLoginError] = useState('');

  // Dashboard states
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [fetchError, setFetchError] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'inquiry' | 'consultation'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [isDeletingId, setIsDeletingId] = useState<number | null>(null);

  // Handle local login validation
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    
    if (loginId === 'ekram' && loginPass === '123456') {
      const credentials = { id: loginId, pass: loginPass };
      setAuth(credentials);
      sessionStorage.setItem('e_lawyers_admin_auth', JSON.stringify(credentials));
    } else {
      setLoginError('Invalid Username/ID or Password. Access Denied.');
    }
  };

  // Handle logout
  const handleLogout = () => {
    setAuth(null);
    sessionStorage.removeItem('e_lawyers_admin_auth');
    setSubmissions([]);
  };

  // Fetch submissions from secured endpoint
  const fetchSubmissions = async () => {
    if (!auth) return;
    setIsLoading(true);
    setFetchError('');
    
    try {
      const response = await fetch('/api/admin/submissions', {
        headers: {
          'x-admin-id': auth.id,
          'x-admin-pass': auth.pass
        }
      });
      
      if (!response.ok) {
        if (response.status === 401) {
          handleLogout();
          throw new Error('Authentication expired or unauthorized.');
        }
        throw new Error('Failed to retrieve submission records.');
      }
      
      const data = await response.json();
      // Sort submissions to show newest first
      data.sort((a: Submission, b: Submission) => b.id - a.id);
      setSubmissions(data);
    } catch (err: any) {
      setFetchError(err.message || 'An error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  // Delete submission handler
  const handleDelete = async (id: number) => {
    if (!auth) return;
    setIsDeletingId(id);
    
    try {
      const response = await fetch(`/api/admin/submissions/${id}`, {
        method: 'DELETE',
        headers: {
          'x-admin-id': auth.id,
          'x-admin-pass': auth.pass
        }
      });
      
      if (!response.ok) {
        throw new Error('Failed to delete the submission record.');
      }
      
      // Update local state list
      setSubmissions(prev => prev.filter(item => item.id !== id));
      if (selectedSubmission?.id === id) {
        setSelectedSubmission(null);
      }
    } catch (err: any) {
      alert(err.message || 'Error occurred during deletion.');
    } finally {
      setIsDeletingId(null);
    }
  };

  useEffect(() => {
    if (auth) {
      fetchSubmissions();
    }
  }, [auth]);

  // Statistics counters
  const totalCount = submissions.length;
  const inquiryCount = submissions.filter(s => !s.consultant).length;
  const consultationCount = submissions.filter(s => s.consultant).length;

  // Filter and search logic
  const filteredSubmissions = submissions.filter(item => {
    // 1. Filter by tab type
    const matchesTab = 
      filterType === 'all' || 
      (filterType === 'consultation' && item.consultant) || 
      (filterType === 'inquiry' && !item.consultant);
      
    // 2. Search query matches
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch = 
      !searchQuery ||
      item.name.toLowerCase().includes(searchLower) ||
      item.email.toLowerCase().includes(searchLower) ||
      item.phone.includes(searchLower) ||
      item.subject.toLowerCase().includes(searchLower) ||
      (item.consultant && item.consultant.toLowerCase().includes(searchLower)) ||
      item.message.toLowerCase().includes(searchLower);
      
    return matchesTab && matchesSearch;
  });

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen text-slate-800 transition-colors duration-300">
      <Helmet>
        <title>Admin Portal | E-Lawyers Bangladesh</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-blue-500/5 dark:bg-blue-900/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-indigo-500/5 dark:bg-indigo-900/5 rounded-full blur-[80px] pointer-events-none" />

      {/* RENDER VIEW: Login screen */}
      {!auth ? (
        <div className="min-h-screen flex items-center justify-center px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.96, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="w-full max-w-md bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl border border-slate-100 dark:border-slate-800/80 p-8 md:p-10 relative overflow-hidden"
          >
            {/* Top gradient border */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600" />
            
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white mx-auto mb-4 shadow-lg shadow-blue-500/20">
                <Lock className="h-7 w-7" />
              </div>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Admin Authentication</h2>
              <p className="text-xs text-slate-400 mt-1 font-semibold uppercase tracking-wider">E-Lawyers Legal Consultancy</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Username / ID</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
                  <input
                    type="text"
                    value={loginId}
                    onChange={e => setLoginId(e.target.value)}
                    required
                    className="w-full pl-11 pr-5 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold text-sm placeholder:text-slate-300 dark:placeholder:text-slate-700"
                    placeholder="Username"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Secret Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
                  <input
                    type="password"
                    value={loginPass}
                    onChange={e => setLoginPass(e.target.value)}
                    required
                    className="w-full pl-11 pr-5 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold text-sm placeholder:text-slate-300 dark:placeholder:text-slate-700"
                    placeholder="••••••"
                  />
                </div>
              </div>

              <AnimatePresence>
                {loginError && (
                  <motion.div 
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-3.5 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/50 rounded-xl flex items-center gap-2 text-xs font-bold text-rose-600 dark:text-rose-400"
                  >
                    <ShieldAlert className="h-4 w-4 shrink-0" />
                    <span>{loginError}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="submit"
                className="w-full py-4.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-black rounded-2xl text-xs uppercase tracking-widest transition-all shadow-lg shadow-blue-600/25 active:scale-95"
              >
                Sign In to Dashboard
              </button>
            </form>
          </motion.div>
        </div>
      ) : (
        /* RENDER VIEW: Dashboard screen */
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 space-y-8">
          
          {/* Header navigation bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
            <div>
              <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
                <Database className="h-8 w-8 text-blue-600" />
                Submission Records Dashboard
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 font-semibold">
                Monitor client inquiries and consultation bookings.
              </p>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={fetchSubmissions}
                disabled={isLoading}
                className="p-3 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-2xl border border-slate-200 dark:border-slate-800 transition-all flex items-center justify-center gap-2 font-bold text-xs shadow-sm"
                title="Refresh logs"
              >
                <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
                {isLoading ? 'Reloading...' : 'Reload Logs'}
              </button>
              
              <button
                onClick={handleLogout}
                className="p-3 bg-rose-500 hover:bg-rose-600 text-white rounded-2xl transition-all flex items-center justify-center gap-2 font-black text-xs shadow-lg shadow-rose-500/20"
                title="Logout"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </div>
          </div>

          {/* Error alert box */}
          {fetchError && (
            <div className="p-4 bg-rose-50 dark:bg-rose-950/20 border border-rose-150 dark:border-rose-900/50 rounded-2xl flex items-center gap-3 text-sm font-bold text-rose-600 dark:text-rose-400">
              <ShieldAlert className="h-5 w-5 shrink-0" />
              <span>{fetchError}</span>
            </div>
          )}

          {/* Dashboard Summary Statistics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              { title: 'Total Submissions', count: totalCount, icon: Database, color: 'from-blue-500 to-blue-600', shadow: 'shadow-blue-500/10' },
              { title: 'General Inquiries', count: inquiryCount, icon: HelpCircle, color: 'from-amber-500 to-amber-600', shadow: 'shadow-amber-500/10' },
              { title: 'Consultations booked', count: consultationCount, icon: Briefcase, color: 'from-indigo-500 to-indigo-600', shadow: 'shadow-indigo-500/10' }
            ].map((stat, i) => (
              <div key={i} className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/50 dark:border-slate-800 p-6 flex items-center justify-between shadow-sm">
                <div className="space-y-1">
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{stat.title}</p>
                  <p className="text-3xl font-black text-slate-900 dark:text-white leading-tight">{stat.count}</p>
                </div>
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${stat.color} flex items-center justify-center text-white shadow-xl ${stat.shadow}`}>
                  <stat.icon className="h-5 w-5" />
                </div>
              </div>
            ))}
          </div>

          {/* Filtering and Search Controls */}
          <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 p-6 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Filter tabs */}
            <div className="flex p-1 bg-slate-100 dark:bg-slate-950 rounded-2xl w-full md:w-auto gap-0.5">
              {[
                { id: 'all', label: 'All Logs' },
                { id: 'inquiry', label: 'Inquiries' },
                { id: 'consultation', label: 'Consultations' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setFilterType(tab.id as any)}
                  className={`flex-1 md:flex-none px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
                    filterType === tab.id
                      ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm'
                      : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-350'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search name, phone, consultant, message..."
                className="w-full pl-11 pr-5 py-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 transition-all font-bold placeholder:text-slate-300 dark:placeholder:text-slate-750 text-xs"
              />
            </div>
          </div>

          {/* Submissions List view grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredSubmissions.length > 0 ? (
                filteredSubmissions.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    onClick={() => setSelectedSubmission(item)}
                    className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-150 dark:border-slate-800/80 hover:border-blue-200 dark:hover:border-blue-800/60 p-6 shadow-sm hover:shadow-md cursor-pointer transition-all relative flex flex-col justify-between group"
                  >
                    <div>
                      {/* Header bar: Badge and Time */}
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                          item.consultant
                            ? 'bg-indigo-50 text-indigo-650 dark:bg-indigo-950/20 dark:text-indigo-400 border border-indigo-100/50'
                            : 'bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400 border border-amber-100/50'
                        }`}>
                          {item.consultant ? 'Consultation Booking' : 'General Inquiry'}
                        </span>
                        
                        <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-bold">
                          <Clock className="h-3.5 w-3.5" />
                          <span>{new Date(item.timestamp).toLocaleString()}</span>
                        </div>
                      </div>

                      {/* Client Details */}
                      <div className="space-y-1 mb-4">
                        <h3 className="text-base font-black text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
                          {item.name}
                        </h3>
                        <p className="text-xs text-slate-500 font-semibold">{item.email}</p>
                        <p className="text-xs font-bold text-slate-850 dark:text-slate-350">{item.phone}</p>
                      </div>

                      {/* Subject Area */}
                      <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200/60 dark:border-slate-850/60 text-xs font-semibold text-slate-700 dark:text-slate-300 mb-4">
                        <span className="text-[9px] uppercase tracking-wider text-slate-400 font-black block mb-0.5">Subject</span>
                        {item.subject}
                      </div>

                      {/* Consultation Meta */}
                      {item.consultant && (
                        <div className="grid grid-cols-2 gap-3 mb-4 p-3 bg-indigo-50/30 dark:bg-indigo-950/10 rounded-xl border border-indigo-100/40 text-xs">
                          <div>
                            <span className="text-[9px] uppercase tracking-wider text-slate-400 font-black block">Consultant</span>
                            <span className="text-slate-800 dark:text-slate-200 font-black">{item.consultant}</span>
                          </div>
                          <div>
                            <span className="text-[9px] uppercase tracking-wider text-slate-400 font-black block">Date & Time</span>
                            <span className="text-slate-850 dark:text-slate-350 font-bold">{item.dateTime?.replace('T', ' ')}</span>
                          </div>
                        </div>
                      )}

                      {/* Message preview */}
                      <div className="mb-6">
                        <span className="text-[9px] uppercase tracking-wider text-slate-400 font-black block mb-1">Message Text</span>
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold line-clamp-3 leading-relaxed italic">
                          "{item.message}"
                        </p>
                      </div>
                    </div>

                    {/* Actions panel */}
                    <div className="flex gap-2 pt-4 border-t border-slate-100 dark:border-slate-800/80 shrink-0" onClick={e => e.stopPropagation()}>
                      <a
                        href={`mailto:${item.email}?subject=Reply to inquiry: ${encodeURIComponent(item.subject)}`}
                        className="p-2.5 bg-slate-100 hover:bg-blue-100 dark:bg-slate-800 dark:hover:bg-blue-900/40 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 rounded-xl flex items-center justify-center shrink-0 transition-colors"
                        title="Send Email"
                      >
                        <Mail className="h-4 w-4" />
                      </a>
                      <a
                        href={`tel:${item.phone}`}
                        className="p-2.5 bg-slate-100 hover:bg-emerald-100 dark:bg-slate-800 dark:hover:bg-emerald-900/40 text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-xl flex items-center justify-center shrink-0 transition-colors"
                        title="Call Client"
                      >
                        <Phone className="h-4 w-4" />
                      </a>
                      <a
                        href={`https://wa.me/${item.phone.replace(/[^0-9]/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 bg-slate-100 hover:bg-emerald-100 dark:bg-slate-800 dark:hover:bg-emerald-900/40 text-slate-600 dark:text-slate-400 hover:text-emerald-500 dark:hover:text-emerald-400 rounded-xl flex items-center justify-center shrink-0 transition-colors"
                        title="WhatsApp Chat"
                      >
                        <MessageCircle className="h-4 w-4" />
                      </a>
                      <div className="flex-1" />
                      <button
                        onClick={() => handleDelete(item.id)}
                        disabled={isDeletingId === item.id}
                        className="p-2.5 bg-rose-50 dark:bg-rose-950/20 hover:bg-rose-600 text-rose-600 hover:text-white rounded-xl flex items-center justify-center shrink-0 transition-all border border-rose-100/50 dark:border-rose-900/30"
                        title="Delete Record"
                      >
                        {isDeletingId === item.id ? (
                          <RefreshCw className="h-4 w-4 animate-spin" />
                        ) : (
                          <Trash2 className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="md:col-span-2 text-center py-20 bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800">
                  <Database className="h-12 w-12 text-slate-300 dark:text-slate-700 mx-auto mb-4" />
                  <h3 className="text-lg font-black text-slate-800 dark:text-slate-200">No Submissions Found</h3>
                  <p className="text-xs text-slate-400 mt-1">There are no submission records matching the selected parameters.</p>
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* Submission Details Modal (popup reader) */}
          <AnimatePresence>
            {selectedSubmission && (
              <div className="fixed inset-0 z-[250] overflow-y-auto">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSelectedSubmission(null)}
                  className="fixed inset-0 bg-slate-950/60 backdrop-blur-md"
                />
                
                <div className="flex min-h-full items-center justify-center p-4">
                  <motion.div
                    initial={{ scale: 0.96, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.96, opacity: 0, y: 20 }}
                    className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl border border-slate-150 dark:border-slate-800 overflow-hidden flex flex-col z-[251]"
                  >
                    {/* Header */}
                    <div className="p-6 border-b border-slate-100 dark:border-slate-850 flex items-center justify-between gap-4">
                      <div>
                        <span className={`px-2.5 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest ${
                          selectedSubmission.consultant ? 'bg-indigo-50 text-indigo-650' : 'bg-amber-50 text-amber-600'
                        }`}>
                          {selectedSubmission.consultant ? 'Consultation' : 'General Inquiry'}
                        </span>
                        <h4 className="text-lg font-black text-slate-900 dark:text-white mt-1">Submission Details</h4>
                      </div>
                      <button 
                        onClick={() => setSelectedSubmission(null)}
                        className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                      >
                        Close
                      </button>
                    </div>

                    {/* Body */}
                    <div className="p-6 md:p-8 space-y-6 overflow-y-auto max-h-[60vh]">
                      {/* Meta stats */}
                      <div className="grid grid-cols-2 gap-4 text-xs">
                        <div className="p-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 rounded-2xl">
                          <span className="text-[9px] uppercase tracking-wider font-black text-slate-400 block mb-0.5">Submitted On</span>
                          <span className="font-bold text-slate-850 dark:text-slate-355">{new Date(selectedSubmission.timestamp).toLocaleString()}</span>
                        </div>
                        <div className="p-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 rounded-2xl">
                          <span className="text-[9px] uppercase tracking-wider font-black text-slate-400 block mb-0.5">Subject Category</span>
                          <span className="font-bold text-slate-850 dark:text-slate-355">{selectedSubmission.subject}</span>
                        </div>
                      </div>

                      {/* Client info */}
                      <div className="p-5 border border-slate-150 dark:border-slate-850 rounded-2xl space-y-3">
                        <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 block">Contact Information</span>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold">
                          <div>
                            <span className="text-[9px] text-slate-400 block">Full Name</span>
                            <span className="text-slate-900 dark:text-white font-black text-sm">{selectedSubmission.name}</span>
                          </div>
                          <div>
                            <span className="text-[9px] text-slate-400 block">Email Address</span>
                            <span className="text-slate-850 dark:text-slate-350">{selectedSubmission.email}</span>
                          </div>
                          <div>
                            <span className="text-[9px] text-slate-400 block">Phone Number</span>
                            <span className="text-slate-900 dark:text-white font-black">{selectedSubmission.phone}</span>
                          </div>
                        </div>
                      </div>

                      {/* Consultation details */}
                      {selectedSubmission.consultant && (
                        <div className="p-5 bg-indigo-50/20 border border-indigo-100/50 dark:bg-indigo-950/10 dark:border-indigo-900/50 rounded-2xl space-y-3">
                          <span className="text-[9px] font-black uppercase tracking-widest text-indigo-500 block">Booking Details</span>
                          <div className="grid grid-cols-2 gap-4 text-xs font-semibold">
                            <div>
                              <span className="text-[9px] text-indigo-400 block">Assigned Consultant</span>
                              <span className="text-slate-900 dark:text-white font-black">{selectedSubmission.consultant}</span>
                            </div>
                            <div>
                              <span className="text-[9px] text-indigo-400 block">Preferred Date & Time</span>
                              <span className="text-slate-850 dark:text-slate-350 font-bold">{selectedSubmission.dateTime?.replace('T', ' ')}</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Full message text */}
                      <div className="space-y-1.5">
                        <span className="text-[9px] uppercase tracking-wider font-black text-slate-400 ml-1 block">Full Message Context</span>
                        <div className="p-5 bg-slate-50 dark:bg-slate-950/50 border border-slate-150 dark:border-slate-850 rounded-2xl text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-semibold italic whitespace-pre-wrap">
                          "{selectedSubmission.message}"
                        </div>
                      </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="p-6 bg-slate-50 dark:bg-slate-950/40 border-t border-slate-100 dark:border-slate-850 flex gap-3 shrink-0">
                      <a
                        href={`mailto:${selectedSubmission.email}?subject=Reply to inquiry: ${encodeURIComponent(selectedSubmission.subject)}`}
                        className="flex-1 flex items-center justify-center gap-2 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:scale-[1.01] active:scale-[0.99] transition-all shadow-md shadow-blue-500/20"
                      >
                        <Mail className="h-4.5 w-4.5" /> Email
                      </a>
                      <a
                        href={`tel:${selectedSubmission.phone}`}
                        className="flex-1 flex items-center justify-center gap-2 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:scale-[1.01] active:scale-[0.99] transition-all shadow-md shadow-emerald-500/20"
                      >
                        <Phone className="h-4.5 w-4.5" /> Call
                      </a>
                      <button
                        onClick={() => {
                          if (window.confirm('Delete this submission permanently?')) {
                            handleDelete(selectedSubmission.id);
                          }
                        }}
                        className="px-5 py-4 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 hover:bg-rose-600 text-rose-600 hover:text-white rounded-xl font-black text-xs uppercase tracking-widest transition-all"
                      >
                        Delete Log
                      </button>
                    </div>
                  </motion.div>
                </div>
              </div>
            )}
          </AnimatePresence>

        </div>
      )}
    </div>
  );
}
