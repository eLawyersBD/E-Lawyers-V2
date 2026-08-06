import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart, 
  Settings, 
  Users, 
  FileText, 
  TrendingUp, 
  DollarSign, 
  AlertTriangle, 
  CheckCircle, 
  HelpCircle,
  Database,
  Search,
  Filter,
  Check,
  Building,
  Mail,
  ShieldAlert,
  Server,
  Smartphone,
  CreditCard,
  Percent
} from 'lucide-react';
import { Appointment, AppointmentType, AppointmentStatus, Service, Consultant, SystemSettings, AuditLog, DocumentCategory } from '../types';

interface AdminDashboardProps {
  appointments: Appointment[];
  services: Service[];
  consultants: Consultant[];
  systemSettings: SystemSettings;
  auditLogs: AuditLog[];
  onUpdateSystemSettings: (updatedSettings: SystemSettings) => void;
}

export default function AdminDashboard({
  appointments,
  services,
  consultants,
  systemSettings,
  auditLogs,
  onUpdateSystemSettings
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'stats' | 'bookings' | 'clients' | 'settings' | 'audit'>('stats');
  
  // Search and Filters
  const [clientSearch, setClientSearch] = useState<string>('');
  const [bookingSearch, setBookingSearch] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedClientDetail, setSelectedClientDetail] = useState<string | null>(null);

  // Settings Forms State
  const [freeEnabled, setFreeEnabled] = useState(systemSettings.freeAppointmentEnabled);
  const [freeDuration, setFreeDuration] = useState<'10 mins' | '30 mins'>(systemSettings.freeSessionDuration);
  const [freeMaxDay, setFreeMaxDay] = useState(systemSettings.maxFreeAppointmentsPerDay);
  const [freeMaxWeek, setFreeMaxWeek] = useState(systemSettings.maxFreeAppointmentsPerWeek);
  const [freeMaxMonth, setFreeMaxMonth] = useState(systemSettings.maxFreeAppointmentsPerMonth);
  const [freeApproval, setFreeApproval] = useState(systemSettings.requireFreeApproval);

  const [paidEnabled, setPaidEnabled] = useState(systemSettings.paidAppointmentEnabled);
  const [defaultFee, setDefaultFee] = useState(systemSettings.defaultConsultationFee);
  const [vat, setVat] = useState(systemSettings.vatRate);
  const [currency, setCurrency] = useState(systemSettings.currency);
  const [timezone, setTimezone] = useState(systemSettings.timezone);

  const [smtp, setSmtp] = useState(systemSettings.smtpHost);
  const [sms, setSms] = useState(systemSettings.smsApiUrl);

  const [isSettingsSaved, setIsSettingsSaved] = useState(false);

  // Stats Computations
  const stats = useMemo(() => {
    const totalCount = appointments.length;
    const freeCount = appointments.filter(apt => apt.type === AppointmentType.FREE).length;
    const paidCount = appointments.filter(apt => apt.type === AppointmentType.PAID).length;
    
    // Revenue from completed paid appointments
    const revenue = appointments
      .filter(apt => apt.status === AppointmentStatus.COMPLETED && apt.type === AppointmentType.PAID)
      .reduce((sum, apt) => sum + (apt.paymentDetails?.amount || 0), 0);

    const pendingPayment = appointments.filter(apt => apt.status === AppointmentStatus.WAITING_PAYMENT).length;
    const completed = appointments.filter(apt => apt.status === AppointmentStatus.COMPLETED).length;
    const cancelled = appointments.filter(apt => apt.status === AppointmentStatus.CANCELLED || apt.status === AppointmentStatus.REJECTED).length;

    // Conversion rate (Free leads completed that were converted to paid status)
    const totalFreeCompleted = appointments.filter(apt => apt.type === AppointmentType.FREE && apt.status === AppointmentStatus.COMPLETED).length;
    const convertedFree = appointments.filter(apt => apt.type === AppointmentType.FREE && apt.convertedToPaid).length;
    const conversionRate = totalFreeCompleted > 0 ? (convertedFree / totalFreeCompleted) * 100 : 0;

    return {
      totalCount,
      freeCount,
      paidCount,
      revenue,
      pendingPayment,
      completed,
      cancelled,
      conversionRate
    };
  }, [appointments]);

  // Unique clients derived from appointments
  const uniqueClients = useMemo(() => {
    const clientsMap = new Map<string, {
      name: string;
      email: string;
      phone: string;
      companyName?: string;
      address?: string;
      appointmentsCount: number;
      paidAmount: number;
    }>();

    appointments.forEach(apt => {
      const email = apt.clientInfo.email.toLowerCase();
      if (!clientsMap.has(email)) {
        clientsMap.set(email, {
          name: apt.clientInfo.name,
          email: apt.clientInfo.email,
          phone: apt.clientInfo.phone,
          companyName: apt.clientInfo.companyName,
          address: apt.clientInfo.address,
          appointmentsCount: 0,
          paidAmount: 0
        });
      }
      const record = clientsMap.get(email)!;
      record.appointmentsCount += 1;
      if (apt.paymentDetails?.status === 'success') {
        record.paidAmount += apt.paymentDetails.amount;
      }
    });

    return Array.from(clientsMap.values());
  }, [appointments]);

  // Filtered clients list
  const filteredClients = useMemo(() => {
    return uniqueClients.filter(c => {
      const matchesSearch = c.name.toLowerCase().includes(clientSearch.toLowerCase()) || 
                            c.email.toLowerCase().includes(clientSearch.toLowerCase()) || 
                            c.phone.includes(clientSearch);
      return matchesSearch;
    });
  }, [uniqueClients, clientSearch]);

  // Filtered bookings (appointments) list for quick client lookup within booking records
  const filteredBookings = useMemo(() => {
    return appointments.filter(apt => {
      const query = bookingSearch.trim().toLowerCase();
      if (!query) return true;
      return apt.clientInfo.name.toLowerCase().includes(query) || 
             apt.clientInfo.email.toLowerCase().includes(query) ||
             apt.clientInfo.phone.includes(query) ||
             (apt.clientInfo.companyName && apt.clientInfo.companyName.toLowerCase().includes(query)) ||
             apt.id.toLowerCase().includes(query);
    });
  }, [appointments, bookingSearch]);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSystemSettings({
      ...systemSettings,
      freeAppointmentEnabled: freeEnabled,
      freeSessionDuration: freeDuration,
      maxFreeAppointmentsPerDay: freeMaxDay,
      maxFreeAppointmentsPerWeek: freeMaxWeek,
      maxFreeAppointmentsPerMonth: freeMaxMonth,
      requireFreeApproval: freeApproval,
      paidAppointmentEnabled: paidEnabled,
      defaultConsultationFee: defaultFee,
      vatRate: vat,
      currency,
      timezone,
      smtpHost: smtp,
      smsApiUrl: sms
    });

    setIsSettingsSaved(true);
    setTimeout(() => setIsSettingsSaved(false), 3000);
  };

  const selectedClient = useMemo(() => {
    if (!selectedClientDetail) return null;
    const info = uniqueClients.find(c => c.email.toLowerCase() === selectedClientDetail.toLowerCase());
    if (!info) return null;

    const history = appointments.filter(apt => apt.clientInfo.email.toLowerCase() === selectedClientDetail.toLowerCase());
    return {
      info,
      history
    };
  }, [selectedClientDetail, uniqueClients, appointments]);

  return (
    <div id="admin-dashboard-root" className="max-w-7xl mx-auto px-6 sm:px-8 py-10 space-y-10">
      {/* Top Admin Status Header */}
      <div className="bg-slate-800 rounded-2xl p-8 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-md border border-slate-750">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-red-500/10 text-red-400 border border-red-500/20 rounded-xl text-[10px] font-mono font-bold">
            <ShieldAlert className="w-3.5 h-3.5" /> SECURITY ACCESS: ADMIN ACTIVE
          </div>
          <h1 className="text-3xl font-display font-bold tracking-tight text-white">Administrative Control Desk</h1>
          <p className="text-xs text-slate-300 font-light">Firm Hub: Gulshan Chambers • System live backup OK</p>
        </div>

        <div className="flex gap-4">
          <div className="p-4 bg-slate-900 border border-slate-700 rounded-xl text-center min-w-[130px] shadow-sm">
            <span className="text-[10px] text-slate-400 font-mono font-bold uppercase block tracking-wider">Conversion Rate</span>
            <span className="text-lg font-bold text-emerald-400 font-mono mt-1 block">
              {stats.conversionRate.toFixed(1)}%
            </span>
          </div>
          <div className="p-4 bg-slate-900 border border-slate-700 rounded-xl text-center min-w-[130px] shadow-sm">
            <span className="text-[10px] text-slate-400 font-mono font-bold uppercase block tracking-wider">Accumulated Income</span>
            <span className="text-lg font-bold text-white font-mono mt-1 block">৳{stats.revenue.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Analytics Tabs switcher */}
      <div className="flex border-b border-slate-200 overflow-x-auto whitespace-nowrap pb-0.5">
        <button
          id="admin-tab-stats"
          onClick={() => setActiveTab('stats')}
          className={`px-6 py-4 text-xs sm:text-sm font-semibold border-b-2 transition duration-300 cursor-pointer ${
            activeTab === 'stats' ? 'border-indigo-600 text-indigo-600 font-bold' : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
          }`}
        >
          Firm Diagnostics & Reports
        </button>
        <button
          id="admin-tab-bookings"
          onClick={() => setActiveTab('bookings')}
          className={`px-6 py-4 text-xs sm:text-sm font-semibold border-b-2 transition duration-300 cursor-pointer ${
            activeTab === 'bookings' ? 'border-indigo-600 text-indigo-600 font-bold' : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
          }`}
        >
          Booking Records Ledger
        </button>
        <button
          id="admin-tab-clients"
          onClick={() => setActiveTab('clients')}
          className={`px-6 py-4 text-xs sm:text-sm font-semibold border-b-2 transition duration-300 cursor-pointer ${
            activeTab === 'clients' ? 'border-indigo-600 text-indigo-600 font-bold' : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
          }`}
        >
          Client Directory Management
        </button>
        <button
          id="admin-tab-settings"
          onClick={() => setActiveTab('settings')}
          className={`px-6 py-4 text-xs sm:text-sm font-semibold border-b-2 transition duration-300 cursor-pointer ${
            activeTab === 'settings' ? 'border-indigo-600 text-indigo-600 font-bold' : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
          }`}
        >
          System Configurations Settings
        </button>
        <button
          id="admin-tab-audit"
          onClick={() => setActiveTab('audit')}
          className={`px-6 py-4 text-xs sm:text-sm font-semibold border-b-2 transition duration-300 cursor-pointer ${
            activeTab === 'audit' ? 'border-indigo-600 text-indigo-600 font-bold' : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
          }`}
        >
          Firm Audit Security Logs
        </button>
      </div>

      <div className="min-h-[400px]">
        {/* TAB 1: FIRM STATS & CHARTS */}
        {activeTab === 'stats' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-10">
            {/* Quick counters */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: 'Cumulative Inquiries Filed', value: stats.totalCount, icon: FileText, color: 'text-indigo-600 bg-indigo-50 border border-indigo-100/50' },
                { label: 'Free Trial Registrations', value: stats.freeCount, icon: Users, color: 'text-sky-600 bg-sky-50 border border-sky-100/50' },
                { label: 'Paid Retainerships', value: stats.paidCount, icon: TrendingUp, color: 'text-emerald-600 bg-emerald-50 border border-emerald-100/50' },
                { label: 'Outstanding Invoices', value: stats.pendingPayment, icon: DollarSign, color: 'text-amber-600 bg-amber-50 border border-amber-100/50' }
              ].map((card, idx) => {
                const Icon = card.icon;
                return (
                  <div key={idx} className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between h-36">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-slate-500 font-bold tracking-wider uppercase font-mono">{card.label}</span>
                      <span className={`p-2 rounded-xl ${card.color}`}>
                        <Icon className="w-4 h-4" />
                      </span>
                    </div>
                    <span className="text-3xl font-display font-black text-slate-800 font-mono mt-4">{card.value}</span>
                  </div>
                );
              })}
            </div>

            {/* Simulated Charts and Visualizations */}
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Daily Booking Density Chart (SVG) */}
              <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
                <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                  <h3 className="font-display font-bold text-slate-900 text-xs sm:text-sm uppercase tracking-wider">Weekly Consultation Booking Density</h3>
                  <span className="text-[10px] text-slate-400 font-mono">Mon-Thu Activity</span>
                </div>

                <div className="pt-4 h-64 flex flex-col justify-between">
                  {/* Grid Columns represent Week days */}
                  <div className="flex items-end justify-around h-48 border-b border-slate-200 pb-2">
                    {[
                      { day: 'Sunday', count: 4, height: '40%' },
                      { day: 'Monday', count: 6, height: '60%' },
                      { day: 'Tuesday', count: 9, height: '90%' },
                      { day: 'Wednesday', count: 7, height: '70%' },
                      { day: 'Thursday', count: 5, height: '50%' }
                    ].map((bar, i) => (
                      <div key={i} className="flex flex-col items-center gap-2 w-16">
                        <span className="text-[10px] text-slate-500 font-bold font-mono">{bar.count}</span>
                        <div 
                          style={{ height: bar.height }} 
                          className="w-8 bg-gradient-to-t from-indigo-600 to-indigo-400 rounded-t-md hover:from-indigo-700 transition"
                        />
                        <span className="text-[10px] text-slate-400 font-mono font-bold uppercase">{bar.day.slice(0, 3)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono font-bold pt-1 uppercase">
                    <span>* System updates every 60 seconds automatically</span>
                    <span>July 2026</span>
                  </div>
                </div>
              </div>

              {/* Service Popularity Ranking */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
                <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                  <h3 className="font-display font-bold text-slate-900 text-xs sm:text-sm uppercase tracking-wider">Popular Legal Domains</h3>
                  <span className="text-[10px] text-slate-400 font-mono">Ranking by volume</span>
                </div>

                <div className="space-y-4 pt-2">
                  {[
                    { domain: 'Company RJSC Registration', share: 45, color: 'bg-indigo-600' },
                    { domain: 'Trademark Vetting', share: 25, color: 'bg-emerald-500' },
                    { domain: 'Corporate Income Tax return', share: 18, color: 'bg-amber-500' },
                    { domain: 'Business & Environmental Licensing', share: 12, color: 'bg-purple-500' }
                  ].map((row, idx) => (
                    <div key={idx} className="space-y-1.5 text-xs">
                      <div className="flex justify-between font-medium text-slate-800">
                        <span>{row.domain}</span>
                        <span className="font-mono font-bold">{row.share}%</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div style={{ width: `${row.share}%` }} className={`h-full ${row.color}`} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB: GLOBAL BOOKING RECORDS LEDGER */}
        {activeTab === 'bookings' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            {/* Search, Filter, and Stats rail */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
              <div className="relative w-full md:max-w-md">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                  <Search className="w-4 h-4" />
                </span>
                <input 
                  type="text" 
                  id="admin-booking-search-input"
                  value={bookingSearch}
                  onChange={(e) => setBookingSearch(e.target.value)}
                  placeholder="Search booking records by client name, email, or company..." 
                  className="w-full pl-10 pr-10 py-2.5 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 bg-slate-50/50 shadow-sm transition"
                />
                {bookingSearch && (
                  <button 
                    onClick={() => setBookingSearch('')}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-xs text-slate-400 hover:text-slate-600 font-bold"
                  >
                    Clear
                  </button>
                )}
              </div>
              <div className="text-xs text-slate-500 font-mono font-bold uppercase tracking-wider text-right">
                Filter matches: <span className="text-indigo-600 font-bold text-sm font-mono">{filteredBookings.length}</span> / <span className="text-slate-800 font-bold text-sm font-mono">{appointments.length}</span> total records
              </div>
            </div>

            {/* Bookings Table Container */}
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 uppercase font-mono font-bold border-b border-slate-200">
                      <th className="p-4">Appt ID</th>
                      <th className="p-4">Client Contact</th>
                      <th className="p-4">Business Goals & Bio</th>
                      <th className="p-4">Consultation Domain</th>
                      <th className="p-4">Schedule Details</th>
                      <th className="p-4">Type / Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-600">
                    {filteredBookings.map((apt) => {
                      const service = services.find(s => s.id === apt.serviceId);
                      const consultant = consultants.find(c => c.id === apt.consultantId);
                      
                      // Status styling helper
                      let statusStyle = 'bg-slate-100 text-slate-700 border-slate-200';
                      if (apt.status === AppointmentStatus.CONFIRMED || apt.status === AppointmentStatus.APPROVED || apt.status === AppointmentStatus.COMPLETED) {
                        statusStyle = 'bg-emerald-50 text-emerald-700 border-emerald-100';
                      } else if (apt.status === AppointmentStatus.PENDING || apt.status === AppointmentStatus.WAITING_PAYMENT) {
                        statusStyle = 'bg-amber-50 text-amber-700 border-amber-100';
                      } else if (apt.status === AppointmentStatus.CANCELLED || apt.status === AppointmentStatus.REJECTED) {
                        statusStyle = 'bg-rose-50 text-rose-700 border-rose-100';
                      }

                      return (
                        <tr key={apt.id} className="hover:bg-slate-50/50 transition">
                          <td className="p-4 font-mono font-bold text-slate-900">
                            #{apt.id}
                          </td>
                          <td className="p-4 max-w-xs">
                            <div>
                              <p className="font-bold text-slate-900 text-sm">{apt.clientInfo.name}</p>
                              <p className="text-slate-400 font-light mt-0.5">{apt.clientInfo.email}</p>
                              {apt.clientInfo.phone && <p className="text-[10px] text-slate-400 font-mono mt-0.5">{apt.clientInfo.phone}</p>}
                              {apt.clientInfo.companyName && (
                                <p className="text-[10px] bg-indigo-50/50 text-indigo-700 font-semibold px-2 py-0.5 rounded-md inline-block mt-1 border border-indigo-100/30">
                                  🏢 {apt.clientInfo.companyName}
                                </p>
                              )}
                            </div>
                          </td>
                          <td className="p-4 max-w-sm">
                            <div className="space-y-1">
                              {apt.clientInfo.clientBio ? (
                                <p className="line-clamp-2 text-xs text-slate-600 italic">
                                  "{apt.clientInfo.clientBio}"
                                </p>
                              ) : (
                                <p className="text-slate-400 italic text-[11px]">No custom business bio updated.</p>
                              )}
                              <p className="text-[10px] text-slate-400 font-light">Subject: "{apt.clientInfo.subject}"</p>
                            </div>
                          </td>
                          <td className="p-4">
                            <div>
                              <p className="font-semibold text-slate-800">{service?.name || apt.clientInfo.subject}</p>
                              <p className="text-[10px] text-slate-400 mt-0.5">Assigned Consultant: <strong className="text-slate-600">{consultant?.name || 'Firm Expert'}</strong></p>
                            </div>
                          </td>
                          <td className="p-4 font-mono">
                            <span className="block font-bold text-slate-700">{apt.date}</span>
                            <span className="text-[10px] text-slate-400 block mt-0.5">{apt.timeSlot}</span>
                          </td>
                          <td className="p-4">
                            <div className="flex flex-col items-start gap-1">
                              <span className={`text-[9px] uppercase font-bold px-2 py-0.5 rounded-md border tracking-wider font-mono ${
                                apt.type === AppointmentType.PAID ? 'bg-indigo-50 text-indigo-700 border-indigo-100' : 'bg-slate-100 text-slate-600 border-slate-200'
                              }`}>
                                {apt.type}
                              </span>
                              <span className={`text-[10px] capitalize font-semibold px-2 py-0.5 rounded-md border ${statusStyle}`}>
                                {apt.status}
                              </span>
                            </div>
                          </td>
                          <td className="p-4 text-right">
                            <button
                              onClick={() => {
                                setSelectedClientDetail(apt.clientInfo.email);
                                setActiveTab('clients');
                              }}
                              className="px-3 py-1.5 bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white rounded-xl font-bold text-[10px] transition cursor-pointer shadow-sm"
                            >
                              Explore Dossier
                            </button>
                          </td>
                        </tr>
                      );
                    })}

                    {filteredBookings.length === 0 && (
                      <tr>
                        <td colSpan={7} className="p-12 text-center text-slate-400 font-light">
                          No booking records match the search name or email address.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 2: CLIENT DIRECTORY MANAGEMENT */}
        {activeTab === 'clients' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            {/* Filter and Search rail */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white border border-slate-200 p-4 rounded-2xl shadow-sm">
              <div className="relative w-full sm:max-w-xs">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                  <Search className="w-4 h-4" />
                </span>
                <input 
                  type="text" 
                  value={clientSearch}
                  onChange={(e) => setClientSearch(e.target.value)}
                  placeholder="Search clients by name, phone..." 
                  className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 bg-slate-50/50 shadow-sm transition"
                />
              </div>

              <div className="flex items-center gap-3 text-xs">
                <span className="text-slate-500 font-semibold">Filter Status:</span>
                <select 
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="border border-slate-200 rounded-xl px-4 py-2 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 text-xs bg-slate-50/50 shadow-sm transition font-medium text-slate-700"
                >
                  <option value="all">All Registered Clients</option>
                  <option value="active">Active Retainers</option>
                  <option value="pending">Due Payment</option>
                </select>
              </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Clients Directory list */}
              <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto no-scrollbar" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 text-slate-500 uppercase font-mono font-bold border-b border-slate-200">
                        <th className="p-4">Name Particulars</th>
                        <th className="p-4">Corporate Company</th>
                        <th className="p-4">Bookings</th>
                        <th className="p-4">Paid Ledger</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-600">
                      {filteredClients.map((client) => (
                        <tr key={client.email} className="hover:bg-slate-50/50 transition">
                          <td className="p-4">
                            <div>
                              <p className="font-bold text-slate-900 text-sm">{client.name}</p>
                              <p className="text-slate-400 font-light mt-0.5">{client.email} • {client.phone}</p>
                            </div>
                          </td>
                          <td className="p-4 font-semibold text-slate-700">{client.companyName || 'Individual Legal File'}</td>
                          <td className="p-4 font-mono font-bold text-slate-900">{client.appointmentsCount} Appts</td>
                          <td className="p-4 font-mono font-bold text-emerald-600">৳{client.paidAmount.toLocaleString()}</td>
                          <td className="p-4 text-right">
                            <button
                              id={`client-view-detail-${client.name.replace(/\s+/g, '-')}`}
                              onClick={() => setSelectedClientDetail(client.email)}
                              className="px-3 py-1.5 bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white rounded-xl font-bold text-[10px] transition cursor-pointer shadow-sm"
                            >
                              Explore Dossier
                            </button>
                          </td>
                        </tr>
                      ))}

                      {filteredClients.length === 0 && (
                        <tr>
                          <td colSpan={5} className="p-8 text-center text-slate-400 font-light">
                            No registered clients match this search filter.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Client Dossier Detail Drawer */}
              <div>
                {selectedClient ? (
                  <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6 shadow-sm">
                    <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                      <h3 className="font-display font-bold text-slate-900 text-xs sm:text-sm uppercase tracking-wider">Client Dossier</h3>
                      <button 
                        onClick={() => setSelectedClientDetail(null)}
                        className="text-[10px] font-bold text-slate-400 hover:text-slate-600 font-mono tracking-wider"
                      >
                        CLOSE
                      </button>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <span className="text-[9px] text-slate-400 uppercase font-mono block">Entity Name</span>
                        <h4 className="font-bold text-slate-900 text-sm">{selectedClient.info.name}</h4>
                        <p className="text-xs text-slate-400">{selectedClient.info.companyName || 'Personal Retainers'}</p>
                      </div>

                      <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-2 text-xs">
                        <p><span className="font-semibold text-slate-700">Phone:</span> {selectedClient.info.phone}</p>
                        <p><span className="font-semibold text-slate-700">Email:</span> {selectedClient.info.email}</p>
                        <p><span className="font-semibold text-slate-700">Registered Address:</span> {selectedClient.info.address || 'Dhaka Chambers'}</p>
                      </div>

                      <div className="space-y-3">
                        <span className="text-[10px] text-slate-500 uppercase font-mono font-bold block">Case History Log ({selectedClient.history.length})</span>
                        <div className="max-h-64 overflow-y-auto space-y-3 pr-1">
                          {selectedClient.history.map((apt) => (
                            <div key={apt.id} className="p-3 border border-slate-150 rounded-xl bg-slate-50 text-[11px] space-y-1.5">
                              <div className="flex justify-between items-center">
                                <span className="font-mono font-bold text-slate-800">Appt ID: {apt.id}</span>
                                <span className="text-xs text-slate-400 capitalize font-medium">{apt.type}</span>
                              </div>
                              <p className="font-semibold text-slate-800">{apt.clientInfo.subject}</p>
                              <p className="text-slate-500 font-light">Status: <span className="font-bold text-indigo-600">{apt.status}</span></p>
                              {apt.consultationNotes && (
                                <p className="text-[10px] text-slate-400 italic bg-white p-2 rounded-xl border border-slate-200">
                                  Notes: "{apt.consultationNotes}"
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-8 text-center bg-slate-50 border border-dashed rounded-2xl text-slate-400 text-xs font-light">
                    Select a client from the directory to examine corporate history logs, accounting ledgers, and notes.
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}          {/* TAB 3: SYSTEM CONFIGURATIONS */}
        {activeTab === 'settings' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <form onSubmit={handleSaveSettings} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Free consultation config */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5 text-xs shadow-sm">
                  <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="font-display font-bold text-slate-900 text-xs sm:text-sm uppercase tracking-wider">Free Consultation Settings</h3>
                    <input 
                      type="checkbox" 
                      id="free-toggle"
                      checked={freeEnabled} 
                      onChange={(e) => setFreeEnabled(e.target.checked)}
                      className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500 cursor-pointer"
                    />
                  </div>

                  <div className="space-y-5">
                    <div>
                      <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-2">Max Duration per Free Consultation</label>
                      <div className="flex gap-6">
                        {['10 mins', '30 mins'].map((dur) => (
                          <label key={dur} className="flex items-center gap-2 cursor-pointer font-medium text-slate-700">
                            <input 
                              type="radio" 
                              name="free-duration" 
                              checked={freeDuration === dur}
                              onChange={() => setFreeDuration(dur as any)}
                              className="w-4 h-4 text-indigo-600 border-slate-300 focus:ring-indigo-500 cursor-pointer"
                            />
                            <span>{dur} duration</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="text-[9px] text-slate-400 uppercase font-mono block mb-1">Max Free/Day</label>
                        <input 
                          type="number" 
                          value={freeMaxDay}
                          onChange={(e) => setFreeMaxDay(Number(e.target.value))}
                          className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 text-xs font-mono shadow-sm bg-slate-50/50"
                        />
                      </div>
                      <div>
                        <label className="text-[9px] text-slate-400 uppercase font-mono block mb-1">Max Free/Week</label>
                        <input 
                          type="number" 
                          value={freeMaxWeek}
                          onChange={(e) => setFreeMaxWeek(Number(e.target.value))}
                          className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 text-xs font-mono shadow-sm bg-slate-50/50"
                        />
                      </div>
                      <div>
                        <label className="text-[9px] text-slate-400 uppercase font-mono block mb-1">Max Free/Month</label>
                        <input 
                          type="number" 
                          value={freeMaxMonth}
                          onChange={(e) => setFreeMaxMonth(Number(e.target.value))}
                          className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 text-xs font-mono shadow-sm bg-slate-50/50"
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-50">
                      <div>
                        <h4 className="font-bold text-slate-800">Require Manual Coordinator Approval</h4>
                        <p className="text-[10px] text-slate-400 font-light">If disabled, free consultations auto-confirm instantly.</p>
                      </div>
                      <input 
                        type="checkbox" 
                        checked={freeApproval} 
                        onChange={(e) => setFreeApproval(e.target.checked)}
                        className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500 cursor-pointer"
                      />
                    </div>
                  </div>
                </div>

                {/* Paid consultation config */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5 text-xs shadow-sm">
                  <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="font-display font-bold text-slate-900 text-xs sm:text-sm uppercase tracking-wider">Paid Consultation Settings</h3>
                    <input 
                      type="checkbox" 
                      id="paid-toggle"
                      checked={paidEnabled} 
                      onChange={(e) => setPaidEnabled(e.target.checked)}
                      className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500 cursor-pointer"
                    />
                  </div>

                  <div className="space-y-5">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-1.5">Default Base sessional Fee</label>
                        <input 
                          type="number" 
                          value={defaultFee}
                          onChange={(e) => setDefaultFee(Number(e.target.value))}
                          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 text-sm font-mono shadow-sm bg-slate-50/50"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-1.5">Government VAT / Tax %</label>
                        <input 
                          type="number" 
                          value={vat}
                          onChange={(e) => setVat(Number(e.target.value))}
                          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 text-sm font-mono shadow-sm bg-slate-50/50"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-1.5">Active Currency</label>
                        <input 
                          type="text" 
                          value={currency}
                          onChange={(e) => setCurrency(e.target.value)}
                          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 text-sm font-mono shadow-sm bg-slate-50/50"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-1.5">Timezone Location</label>
                        <input 
                          type="text" 
                          value={timezone}
                          onChange={(e) => setTimezone(e.target.value)}
                          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 text-sm font-mono shadow-sm bg-slate-50/50"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* API Credentials Configuration */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5 text-xs shadow-sm">
                  <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="font-display font-bold text-slate-900 text-xs sm:text-sm uppercase tracking-wider">SMS & SMTP Server Configurations</h3>
                    <Database className="w-4 h-4 text-slate-400" />
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-1.5">SMTP Outgoing Host Server</label>
                      <input 
                        type="text" 
                        value={smtp}
                        onChange={(e) => setSmtp(e.target.value)}
                        placeholder="smtp.elawyersbd.com"
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 text-sm font-mono shadow-sm bg-slate-50/50"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-1.5">SMS API Gateway Endpoint</label>
                      <input 
                        type="text" 
                        value={sms}
                        onChange={(e) => setSms(e.target.value)}
                        placeholder="https://api.bulksms.com/v1"
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 text-sm font-mono shadow-sm bg-slate-50/50"
                      />
                    </div>
                  </div>
                </div>

                {/* Gateway credentials */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5 text-xs shadow-sm">
                  <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="font-display font-bold text-slate-900 text-xs sm:text-sm uppercase tracking-wider">Active Payment Gateways</h3>
                    <CreditCard className="w-4 h-4 text-slate-400" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { name: 'SSLCommerz', key: 'SSLCOM_PUB_KEY' },
                      { name: 'bKash Wallet', key: 'BKASH_MERCHANT_KEY' },
                      { name: 'Nagad Wallet', key: 'NAGAD_SECRET_KEY' },
                      { name: 'Stripe Gateway', key: 'STRIPE_API_KEY' }
                    ].map((gw) => (
                      <div key={gw.name} className="p-4 bg-slate-50/50 border border-slate-200 rounded-xl space-y-2 shadow-sm">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-slate-800">{gw.name}</span>
                          <span className="text-[8px] bg-emerald-100 text-emerald-800 border border-emerald-200/40 font-mono font-bold px-1.5 py-0.5 rounded-lg">ACTIVE</span>
                        </div>
                        <input 
                          type="password" 
                          value="xxxxxxxxxxxxxxxx" 
                          disabled 
                          className="w-full px-3 py-1.5 bg-white border border-slate-150 rounded-xl text-[10px] text-slate-400 font-mono"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-4 border-t border-slate-200">
                <button
                  type="submit"
                  id="save-admin-settings-btn"
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition uppercase tracking-wider cursor-pointer shadow-sm hover:shadow"
                >
                  Save Global System Configurations
                </button>
              </div>

              {isSettingsSaved && (
                <div className="p-3.5 bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-xl text-xs text-center font-bold shadow-sm animate-pulse">
                  ✓ Global configurations saved and synchronized in all active sub-modules. Audit log created.
                </div>
              )}
            </form>
          </motion.div>
        )}          {/* TAB 4: AUDIT SECURITY LOGS */}
        {activeTab === 'audit' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="bg-slate-900 text-slate-300 font-mono rounded-2xl p-6 shadow-md border border-slate-800">
              <div className="flex justify-between items-center pb-4 border-b border-slate-800 text-slate-400 text-xs">
                <span className="font-bold tracking-wider uppercase text-[10px]">Security Event Log Monitor v2.0</span>
                <span className="text-emerald-400 flex items-center gap-1.5 text-[10px] font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  ONLINE READY
                </span>
              </div>

              <div className="space-y-4 pt-6 max-h-[450px] overflow-y-auto text-xs scrollbar-thin">
                {auditLogs.map((log) => (
                  <div key={log.id} className="space-y-1.5 hover:bg-slate-850 p-3 rounded-xl transition border border-transparent hover:border-slate-800">
                    <div className="flex flex-wrap justify-between text-[10px] text-slate-500 font-bold">
                      <span>[{log.timestamp}]</span>
                      <span>Actor: {log.user} ({log.role})</span>
                    </div>
                    <p className="text-indigo-400 font-bold font-mono">SYS_EVENT: {log.action}</p>
                    <p className="text-slate-300 leading-relaxed font-light">{log.details}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
