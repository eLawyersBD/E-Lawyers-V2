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
  Clock,
  Search,
  LogOut,
  RefreshCw,
  Database,
  Briefcase,
  HelpCircle,
  Video,
  Newspaper,
  ExternalLink,
  Globe,
  FileText,
  GraduationCap,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Submission {
  id: string;
  requestId: string;
  requestType: string;
  timestamp: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  consultant?: string;
  dateTime?: string;
  meetingLink?: string;
  message: string;
  status: string;
  priority: string;
  sourcePage?: string;
  utm?: Record<string, string | null> | null;
  extraFields?: Record<string, unknown> | null;
  table?: string;
}

type FilterTab =
  | 'all'
  | 'inquiry'
  | 'consultation'
  | 'meeting'
  | 'services'
  | 'academy_tin'
  | 'newsletter';

const STATUS_OPTIONS = [
  'New',
  'In Review',
  'Scheduled',
  'Follow-Up Needed',
  'Completed',
  'Cancelled',
] as const;

function classifyType(item: Submission): Exclude<FilterTab, 'all'> {
  const t = (item.requestType || '').toLowerCase();
  if (t.includes('newsletter')) return 'newsletter';
  if (t.includes('meeting')) return 'meeting';
  if (t.includes('academy') || t.includes('tin')) return 'academy_tin';
  if (t.includes('trade license') || t.includes('rjsc')) return 'services';
  if (t.includes('consultation') || item.consultant) return 'consultation';
  return 'inquiry';
}

function getTypeBadgeStyle(item: Submission): string {
  const cat = classifyType(item);
  switch (cat) {
    case 'consultation':
      return 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-800/60';
    case 'meeting':
      return 'bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300 border border-purple-200/70 dark:border-purple-800/60';
    case 'services':
      return 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-800/60';
    case 'academy_tin':
      return 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/40 dark:text-cyan-300 border border-cyan-200/70 dark:border-cyan-800/60';
    case 'newsletter':
      return 'bg-pink-50 text-pink-700 dark:bg-pink-950/40 dark:text-pink-300 border border-pink-200/70 dark:border-pink-800/60';
    default:
      return 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 border border-amber-200/70 dark:border-amber-800/60';
  }
}

export default function AdminSubmissions() {
  const [auth, setAuth] = useState<{ token: string; username: string } | null>(() => {
    const saved = sessionStorage.getItem('e_lawyers_admin_session');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed?.token) return parsed;
      } catch {
        return null;
      }
    }
    return null;
  });

  // Login form fields
  const [loginId, setLoginId] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Dashboard states
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [fetchError, setFetchError] = useState('');
  const [filterType, setFilterType] = useState<FilterTab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [isDeletingId, setIsDeletingId] = useState<string | null>(null);
  const [isUpdatingStatusId, setIsUpdatingStatusId] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setIsLoggingIn(true);

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: loginId.trim(), pass: loginPass }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.token) {
        setLoginError(data.error || 'Invalid Username/ID or Password. Access Denied.');
        return;
      }

      const session = { token: data.token, username: data.username || loginId.trim() };
      setAuth(session);
      sessionStorage.setItem('e_lawyers_admin_session', JSON.stringify(session));
      setLoginPass('');
    } catch {
      setLoginError('Unable to reach authentication server. Please try again.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    setAuth(null);
    sessionStorage.removeItem('e_lawyers_admin_session');
    sessionStorage.removeItem('e_lawyers_admin_auth');
    setSubmissions([]);
    setSelectedSubmission(null);
  };

  const fetchSubmissions = async () => {
    if (!auth?.token) return;
    setIsLoading(true);
    setFetchError('');

    try {
      const response = await fetch('/api/admin/submissions', {
        headers: {
          Authorization: `Bearer ${auth.token}`,
        },
      });

      if (!response.ok) {
        if (response.status === 401) {
          handleLogout();
          throw new Error('Session expired or unauthorized. Please sign in again.');
        }
        throw new Error('Failed to retrieve submission records.');
      }

      const data = await response.json();
      const rows: Submission[] = Array.isArray(data) ? data : data.submissions || [];
      setSubmissions(rows);
    } catch (err: any) {
      setFetchError(err.message || 'An error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!auth?.token) return;
    setIsDeletingId(id);

    try {
      const response = await fetch(`/api/admin/submissions/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${auth.token}`,
        },
      });

      if (!response.ok) {
        if (response.status === 401) {
          handleLogout();
          return;
        }
        throw new Error('Failed to delete the submission record.');
      }

      setSubmissions((prev) => prev.filter((item) => item.id !== id));
      if (selectedSubmission?.id === id) {
        setSelectedSubmission(null);
      }
    } catch (err: any) {
      alert(err.message || 'Error occurred during deletion.');
    } finally {
      setIsDeletingId(null);
    }
  };

  const handleStatusChange = async (id: string, nextStatus: string) => {
    if (!auth?.token) return;
    setIsUpdatingStatusId(id);

    try {
      const response = await fetch(`/api/admin/submissions/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${auth.token}`,
        },
        body: JSON.stringify({ status: nextStatus }),
      });

      if (!response.ok) {
        if (response.status === 401) {
          handleLogout();
          return;
        }
        throw new Error('Failed to update status.');
      }

      setSubmissions((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item))
      );
      setSelectedSubmission((prev) =>
        prev && prev.id === id ? { ...prev, status: nextStatus } : prev
      );
    } catch (err: any) {
      alert(err.message || 'Failed to update submission status.');
    } finally {
      setIsUpdatingStatusId(null);
    }
  };

  useEffect(() => {
    if (auth?.token) {
      fetchSubmissions();
    }
  }, [auth?.token]);

  // Statistics counters
  const totalCount = submissions.length;
  const inquiryCount = submissions.filter((s) => classifyType(s) === 'inquiry').length;
  const consultationCount = submissions.filter(
    (s) => classifyType(s) === 'consultation' || classifyType(s) === 'meeting'
  ).length;
  const servicesAcademyCount = submissions.filter(
    (s) => classifyType(s) === 'services' || classifyType(s) === 'academy_tin'
  ).length;
  const newsletterCount = submissions.filter((s) => classifyType(s) === 'newsletter').length;

  const filteredSubmissions = submissions.filter((item) => {
    const matchesTab = filterType === 'all' || classifyType(item) === filterType;
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch =
      !searchQuery ||
      (item.name || '').toLowerCase().includes(searchLower) ||
      (item.email || '').toLowerCase().includes(searchLower) ||
      (item.phone || '').includes(searchLower) ||
      (item.subject || '').toLowerCase().includes(searchLower) ||
      (item.requestType || '').toLowerCase().includes(searchLower) ||
      (item.sourcePage || '').toLowerCase().includes(searchLower) ||
      (item.consultant || '').toLowerCase().includes(searchLower) ||
      (item.message || '').toLowerCase().includes(searchLower);

    return matchesTab && matchesSearch;
  });

  return (
    <div className="relative overflow-hidden bg-slate-50 dark:bg-slate-950 min-h-screen text-slate-800 dark:text-slate-200 transition-colors duration-300">
      <Helmet>
        <title>Admin Portal | E-Lawyers Bangladesh</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-blue-500/5 dark:bg-blue-900/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-indigo-500/5 dark:bg-indigo-900/10 rounded-full blur-[80px] pointer-events-none" />

      {!auth ? (
        <div className="min-h-screen flex items-center justify-center px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="w-full max-w-md bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl border border-slate-200 dark:border-slate-800 p-8 md:p-10 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600" />

            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white mx-auto mb-4 shadow-lg shadow-blue-500/20">
                <Lock className="h-7 w-7" />
              </div>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                Admin Authentication
              </h2>
              <p className="text-xs text-slate-400 mt-1 font-semibold uppercase tracking-wider">
                E-Lawyers Cloudflare D1 Portal
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                  Username / ID
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={loginId}
                    onChange={(e) => setLoginId(e.target.value)}
                    required
                    autoComplete="username"
                    className="w-full pl-11 pr-5 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold text-sm placeholder:text-slate-400 dark:placeholder:text-slate-600"
                    placeholder="Username"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                  Secret Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="password"
                    value={loginPass}
                    onChange={(e) => setLoginPass(e.target.value)}
                    required
                    autoComplete="current-password"
                    className="w-full pl-11 pr-5 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold text-sm placeholder:text-slate-400 dark:placeholder:text-slate-600"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <AnimatePresence>
                {loginError && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-3.5 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 rounded-xl flex items-center gap-2 text-xs font-bold text-rose-600 dark:text-rose-400"
                  >
                    <ShieldAlert className="h-4 w-4 shrink-0" />
                    <span>{loginError}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={isLoggingIn}
                className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-60 text-white font-black rounded-2xl text-xs uppercase tracking-widest transition-all shadow-lg shadow-blue-600/25 active:scale-95"
              >
                {isLoggingIn ? 'Signing In...' : 'Sign In to Dashboard'}
              </button>
            </form>
          </motion.div>
        </div>
      ) : (
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-8">
          {/* Header navigation bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
            <div>
              <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
                <Database className="h-8 w-8 text-blue-600" />
                Submission Records Dashboard
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 font-semibold">
                All website inquiries, consultations, meetings, service leads, and newsletter signups stored in Cloudflare D1.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={fetchSubmissions}
                disabled={isLoading}
                className="px-4 py-3 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-2xl border border-slate-200 dark:border-slate-800 transition-all flex items-center justify-center gap-2 font-bold text-xs shadow-sm"
                title="Refresh logs"
              >
                <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
                {isLoading ? 'Reloading...' : 'Reload Logs'}
              </button>

              <button
                onClick={handleLogout}
                className="px-4 py-3 bg-rose-500 hover:bg-rose-600 text-white rounded-2xl transition-all flex items-center justify-center gap-2 font-black text-xs shadow-lg shadow-rose-500/20"
                title="Logout"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </div>
          </div>

          {fetchError && (
            <div className="p-4 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 rounded-2xl flex items-center gap-3 text-sm font-bold text-rose-600 dark:text-rose-400">
              <ShieldAlert className="h-5 w-5 shrink-0" />
              <span>{fetchError}</span>
            </div>
          )}

          {/* Summary Statistics Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { title: 'Total Records', count: totalCount, icon: Database, color: 'from-blue-500 to-blue-600' },
              { title: 'Inquiries', count: inquiryCount, icon: HelpCircle, color: 'from-amber-500 to-amber-600' },
              { title: 'Consult & Meetings', count: consultationCount, icon: Briefcase, color: 'from-indigo-500 to-indigo-600' },
              { title: 'Services & Academy', count: servicesAcademyCount, icon: GraduationCap, color: 'from-emerald-500 to-teal-600' },
              { title: 'Newsletter', count: newsletterCount, icon: Newspaper, color: 'from-pink-500 to-rose-600' },
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-5 flex items-center justify-between shadow-sm"
              >
                <div className="space-y-1">
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                    {stat.title}
                  </p>
                  <p className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white leading-tight">
                    {stat.count}
                  </p>
                </div>
                <div
                  className={`w-11 h-11 rounded-2xl bg-gradient-to-tr ${stat.color} flex items-center justify-center text-white shadow-md shrink-0`}
                >
                  <stat.icon className="h-5 w-5" />
                </div>
              </div>
            ))}
          </div>

          {/* Filtering and Search Controls */}
          <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 p-5 shadow-sm flex flex-col xl:flex-row gap-4 items-center justify-between">
            <div className="flex flex-wrap p-1 bg-slate-100 dark:bg-slate-950 rounded-2xl w-full xl:w-auto gap-1">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'inquiry', label: 'Inquiries' },
                  { id: 'consultation', label: 'Consultations' },
                  { id: 'meeting', label: 'Meetings' },
                  { id: 'services', label: 'Services / Legal' },
                  { id: 'academy_tin', label: 'Academy / TIN' },
                  { id: 'newsletter', label: 'Newsletter' },
                ] as { id: FilterTab; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFilterType(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-[11px] font-black uppercase tracking-wider transition-all ${
                    filterType === tab.id
                      ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm'
                      : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative w-full xl:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name, email, phone, source..."
                className="w-full pl-11 pr-5 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 transition-all font-bold placeholder:text-slate-400 dark:placeholder:text-slate-600 text-xs"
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
                    className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 p-6 shadow-sm hover:shadow-md cursor-pointer transition-all relative flex flex-col justify-between group"
                  >
                    <div>
                      {/* Header bar: Badge and Time */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${getTypeBadgeStyle(
                              item
                            )}`}
                          >
                            {item.requestType || 'Contact Inquiry'}
                          </span>
                          <span className="px-2.5 py-1 rounded-full text-[9px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                            {item.status || 'New'}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-bold">
                          <Clock className="h-3.5 w-3.5" />
                          <span>
                            {item.timestamp ? new Date(item.timestamp).toLocaleString() : '—'}
                          </span>
                        </div>
                      </div>

                      {/* Client Details */}
                      <div className="space-y-1 mb-4">
                        <h3 className="text-base font-black text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
                          {item.name}
                        </h3>
                        {item.email && (
                          <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
                            {item.email}
                          </p>
                        )}
                        {item.phone && (
                          <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                            {item.phone}
                          </p>
                        )}
                      </div>

                      {/* Subject Area */}
                      <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200/80 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 mb-4">
                        <span className="text-[9px] uppercase tracking-wider text-slate-400 font-black block mb-0.5">
                          Subject
                        </span>
                        {item.subject}
                      </div>

                      {/* Consultation / Meeting Meta */}
                      {(item.consultant || item.meetingLink) && (
                        <div className="grid grid-cols-2 gap-3 mb-4 p-3 bg-indigo-50/40 dark:bg-indigo-950/20 rounded-xl border border-indigo-200/50 dark:border-indigo-900/50 text-xs">
                          {item.consultant && (
                            <div>
                              <span className="text-[9px] uppercase tracking-wider text-slate-400 font-black block">
                                Consultant
                              </span>
                              <span className="text-slate-800 dark:text-slate-200 font-black">
                                {item.consultant}
                              </span>
                            </div>
                          )}
                          {item.dateTime && (
                            <div>
                              <span className="text-[9px] uppercase tracking-wider text-slate-400 font-black block">
                                Date &amp; Time
                              </span>
                              <span className="text-slate-700 dark:text-slate-300 font-bold">
                                {item.dateTime.replace('T', ' ')}
                              </span>
                            </div>
                          )}
                          {item.meetingLink && (
                            <div className="col-span-2">
                              <span className="text-[9px] uppercase tracking-wider text-slate-400 font-black block">
                                Meeting Link
                              </span>
                              <a
                                href={item.meetingLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="text-blue-600 dark:text-blue-400 font-bold inline-flex items-center gap-1 hover:underline break-all"
                              >
                                <Video className="h-3.5 w-3.5 shrink-0" />
                                {item.meetingLink}
                              </a>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Message preview */}
                      {item.message && (
                        <div className="mb-4">
                          <span className="text-[9px] uppercase tracking-wider text-slate-400 font-black block mb-1">
                            Message
                          </span>
                          <p className="text-xs text-slate-600 dark:text-slate-400 font-semibold line-clamp-3 leading-relaxed italic">
                            &ldquo;{item.message}&rdquo;
                          </p>
                        </div>
                      )}

                      {item.sourcePage && (
                        <div className="mb-4 flex items-center gap-1.5 text-[10px] text-slate-400 font-semibold truncate">
                          <Globe className="h-3 w-3 shrink-0" />
                          <span className="truncate">{item.sourcePage}</span>
                        </div>
                      )}
                    </div>

                    {/* Actions panel */}
                    <div
                      className="flex items-center gap-2 pt-4 border-t border-slate-100 dark:border-slate-800 shrink-0"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {item.email && (
                        <a
                          href={`mailto:${item.email}?subject=Reply to inquiry: ${encodeURIComponent(
                            item.subject
                          )}`}
                          className="p-2.5 bg-slate-100 hover:bg-blue-100 dark:bg-slate-800 dark:hover:bg-blue-900/40 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 rounded-xl flex items-center justify-center shrink-0 transition-colors"
                          title="Send Email"
                        >
                          <Mail className="h-4 w-4" />
                        </a>
                      )}
                      {item.phone && (
                        <>
                          <a
                            href={`tel:${item.phone}`}
                            className="p-2.5 bg-slate-100 hover:bg-emerald-100 dark:bg-slate-800 dark:hover:bg-emerald-900/40 text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-xl flex items-center justify-center shrink-0 transition-colors"
                            title="Call Client"
                          >
                            <Phone className="h-4 w-4" />
                          </a>
                          <a
                            href={`https://wa.me/${item.phone.replace(/[^0-9]/g, '')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2.5 bg-slate-100 hover:bg-emerald-100 dark:bg-slate-800 dark:hover:bg-emerald-900/40 text-slate-600 dark:text-slate-300 hover:text-emerald-500 dark:hover:text-emerald-400 rounded-xl flex items-center justify-center shrink-0 transition-colors"
                            title="WhatsApp Chat"
                          >
                            <MessageCircle className="h-4 w-4" />
                          </a>
                        </>
                      )}

                      <div className="flex-1" />

                      {item.table !== 'submissions' && (
                        <select
                          value={item.status || 'New'}
                          disabled={isUpdatingStatusId === item.id}
                          onChange={(e) => handleStatusChange(item.id, e.target.value)}
                          className="px-2.5 py-2 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] font-bold text-slate-700 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                          aria-label="Submission status"
                        >
                          {STATUS_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      )}

                      <button
                        onClick={() => {
                          if (window.confirm('Delete this submission permanently?')) {
                            handleDelete(item.id);
                          }
                        }}
                        disabled={isDeletingId === item.id}
                        className="p-2.5 bg-rose-50 dark:bg-rose-950/30 hover:bg-rose-600 text-rose-600 hover:text-white rounded-xl flex items-center justify-center shrink-0 transition-all border border-rose-200/70 dark:border-rose-900/50"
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
                <div className="md:col-span-2 text-center py-20 bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800">
                  <Database className="h-12 w-12 text-slate-300 dark:text-slate-700 mx-auto mb-4" />
                  <h3 className="text-lg font-black text-slate-800 dark:text-slate-200">
                    No Submissions Found
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    There are no submission records matching the selected parameters.
                  </p>
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* Submission Details Modal */}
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
                    className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col z-[251]"
                  >
                    <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
                      <div>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest ${getTypeBadgeStyle(
                            selectedSubmission
                          )}`}
                        >
                          {selectedSubmission.requestType}
                        </span>
                        <h4 className="text-lg font-black text-slate-900 dark:text-white mt-1.5">
                          Submission Details
                        </h4>
                      </div>
                      <button
                        onClick={() => setSelectedSubmission(null)}
                        className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white text-xs font-bold transition-colors"
                      >
                        Close
                      </button>
                    </div>

                    <div className="p-6 md:p-8 space-y-6 overflow-y-auto max-h-[65vh]">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                        <div className="p-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl">
                          <span className="text-[9px] uppercase tracking-wider font-black text-slate-400 block mb-0.5">
                            Submitted On
                          </span>
                          <span className="font-bold text-slate-800 dark:text-slate-200">
                            {selectedSubmission.timestamp
                              ? new Date(selectedSubmission.timestamp).toLocaleString()
                              : '—'}
                          </span>
                        </div>
                        <div className="p-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl">
                          <span className="text-[9px] uppercase tracking-wider font-black text-slate-400 block mb-0.5">
                            Subject / Category
                          </span>
                          <span className="font-bold text-slate-800 dark:text-slate-200">
                            {selectedSubmission.subject}
                          </span>
                        </div>
                      </div>

                      <div className="p-5 border border-slate-200 dark:border-slate-800 rounded-2xl space-y-3">
                        <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 block">
                          Contact Information
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold">
                          <div>
                            <span className="text-[9px] text-slate-400 block">Full Name</span>
                            <span className="text-slate-900 dark:text-white font-black text-sm">
                              {selectedSubmission.name}
                            </span>
                          </div>
                          <div>
                            <span className="text-[9px] text-slate-400 block">Email Address</span>
                            <span className="text-slate-700 dark:text-slate-300 break-all">
                              {selectedSubmission.email || '—'}
                            </span>
                          </div>
                          <div>
                            <span className="text-[9px] text-slate-400 block">Phone Number</span>
                            <span className="text-slate-900 dark:text-white font-black">
                              {selectedSubmission.phone || '—'}
                            </span>
                          </div>
                        </div>
                      </div>

                      {selectedSubmission.sourcePage && (
                        <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs">
                          <span className="text-[9px] uppercase tracking-wider font-black text-slate-400 block mb-1">
                            Source Page
                          </span>
                          <a
                            href={selectedSubmission.sourcePage}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 dark:text-blue-400 font-bold inline-flex items-center gap-1 hover:underline break-all"
                          >
                            {selectedSubmission.sourcePage}
                            <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                          </a>
                        </div>
                      )}

                      {(selectedSubmission.consultant || selectedSubmission.meetingLink) && (
                        <div className="p-5 bg-indigo-50/40 border border-indigo-200/60 dark:bg-indigo-950/20 dark:border-indigo-900/60 rounded-2xl space-y-3">
                          <span className="text-[9px] font-black uppercase tracking-widest text-indigo-500 block">
                            Booking / Meeting Details
                          </span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
                            {selectedSubmission.consultant && (
                              <div>
                                <span className="text-[9px] text-indigo-400 block">
                                  Assigned Consultant
                                </span>
                                <span className="text-slate-900 dark:text-white font-black">
                                  {selectedSubmission.consultant}
                                </span>
                              </div>
                            )}
                            {selectedSubmission.dateTime && (
                              <div>
                                <span className="text-[9px] text-indigo-400 block">
                                  Preferred Date &amp; Time
                                </span>
                                <span className="text-slate-800 dark:text-slate-200 font-bold">
                                  {selectedSubmission.dateTime.replace('T', ' ')}
                                </span>
                              </div>
                            )}
                            {selectedSubmission.meetingLink && (
                              <div className="sm:col-span-2">
                                <span className="text-[9px] text-indigo-400 block">
                                  Meeting Link
                                </span>
                                <a
                                  href={selectedSubmission.meetingLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-blue-600 dark:text-blue-400 font-bold hover:underline break-all"
                                >
                                  {selectedSubmission.meetingLink}
                                </a>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {selectedSubmission.message && (
                        <div className="space-y-1.5">
                          <span className="text-[9px] uppercase tracking-wider font-black text-slate-400 ml-1 block">
                            Full Message
                          </span>
                          <div className="p-5 bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-semibold whitespace-pre-wrap">
                            {selectedSubmission.message}
                          </div>
                        </div>
                      )}

                      {selectedSubmission.extraFields &&
                        Object.keys(selectedSubmission.extraFields).length > 0 && (
                          <div className="p-5 border border-slate-200 dark:border-slate-800 rounded-2xl space-y-2">
                            <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
                              <FileText className="h-3.5 w-3.5" /> Additional Fields
                            </span>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                              {Object.entries(selectedSubmission.extraFields).map(([k, v]) => (
                                <div key={k} className="bg-slate-50 dark:bg-slate-950 p-2.5 rounded-xl">
                                  <span className="text-[9px] uppercase tracking-wider text-slate-400 font-black block">
                                    {k}
                                  </span>
                                  <span className="text-slate-800 dark:text-slate-200 font-semibold break-all">
                                    {typeof v === 'object' ? JSON.stringify(v) : String(v)}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                    </div>

                    <div className="p-6 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-3 shrink-0">
                      {selectedSubmission.email && (
                        <a
                          href={`mailto:${selectedSubmission.email}?subject=Reply to inquiry: ${encodeURIComponent(
                            selectedSubmission.subject
                          )}`}
                          className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-black text-xs uppercase tracking-widest transition-all shadow-md shadow-blue-500/20"
                        >
                          <Mail className="h-4 w-4" /> Email
                        </a>
                      )}
                      {selectedSubmission.phone && (
                        <a
                          href={`tel:${selectedSubmission.phone}`}
                          className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-black text-xs uppercase tracking-widest transition-all shadow-md shadow-emerald-500/20"
                        >
                          <Phone className="h-4 w-4" /> Call
                        </a>
                      )}
                      <button
                        onClick={() => {
                          if (window.confirm('Delete this submission permanently?')) {
                            handleDelete(selectedSubmission.id);
                          }
                        }}
                        className="px-5 py-3.5 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 hover:bg-rose-600 text-rose-600 hover:text-white rounded-xl font-black text-xs uppercase tracking-widest transition-all"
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
