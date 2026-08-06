import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  User, 
  FileText, 
  FolderOpen, 
  Check, 
  X, 
  Award, 
  DollarSign, 
  TrendingUp, 
  Activity,
  Star,
  BookOpen,
  CalendarDays,
  Plus,
  RefreshCcw,
  Zap,
  Briefcase
} from 'lucide-react';
import { Appointment, AppointmentType, AppointmentStatus, Consultant, Service } from '../types';

interface ConsultantDashboardProps {
  appointments: Appointment[];
  consultant: Consultant;
  services: Service[];
  onAcceptAppointment: (id: string) => void;
  onRejectAppointment: (id: string) => void;
  onAddConsultationNotes: (id: string, notes: string) => void;
  onConvertFreeToPaid: (freeAptId: string) => void;
  onUpdateAvailability: (consultantId: string, updatedDays: string[], startTime: string, endTime: string) => void;
}

export default function ConsultantDashboard({
  appointments,
  consultant,
  services,
  onAcceptAppointment,
  onRejectAppointment,
  onAddConsultationNotes,
  onConvertFreeToPaid,
  onUpdateAvailability
}: ConsultantDashboardProps) {
  const [activeTab, setActiveTab] = useState<'queue' | 'calendar' | 'schedule'>('queue');
  const [calendarView, setCalendarView] = useState<'day' | 'week' | 'month'>('week');
  
  // Notes states
  const [editingNotesId, setEditingNotesId] = useState<string | null>(null);
  const [notesText, setNotesText] = useState<string>('');

  // Availability setup state
  const [workingDays, setWorkingDays] = useState<string[]>(consultant.availableDays);
  const [workingStart, setWorkingStart] = useState<string>('09:00');
  const [workingEnd, setWorkingEnd] = useState<string>('18:00');
  const [lunchStart, setLunchStart] = useState<string>('13:00');
  const [lunchEnd, setLunchEnd] = useState<string>('14:00');
  const [isAvailabilitySaved, setIsAvailabilitySaved] = useState(false);

  // Filter appointments for this consultant
  const consultantAppointments = useMemo(() => {
    return appointments.filter(apt => apt.consultantId === consultant.id);
  }, [appointments, consultant.id]);

  // Categories
  const freeQueue = consultantAppointments.filter(apt => apt.type === AppointmentType.FREE);
  const paidQueue = consultantAppointments.filter(apt => apt.type === AppointmentType.PAID);

  // Compute stat cards metrics
  const stats = useMemo(() => {
    const todayStr = '2026-07-15'; // Mocked "current date"
    const todayApts = consultantAppointments.filter(apt => apt.date === todayStr);
    const upcoming = consultantAppointments.filter(apt => apt.status === AppointmentStatus.CONFIRMED || apt.status === AppointmentStatus.APPROVED);
    const pending = consultantAppointments.filter(apt => apt.status === AppointmentStatus.PENDING || apt.status === AppointmentStatus.WAITING_PAYMENT);
    const completed = consultantAppointments.filter(apt => apt.status === AppointmentStatus.COMPLETED);
    
    const revenue = completed
      .filter(apt => apt.type === AppointmentType.PAID)
      .reduce((sum, apt) => sum + (apt.paymentDetails?.amount || 0), 0);

    return {
      todayCount: todayApts.length,
      upcomingCount: upcoming.length,
      pendingCount: pending.length,
      completedCount: completed.length,
      revenue,
      rating: consultant.rating
    };
  }, [consultantAppointments, consultant.rating]);

  // Calendar Engine: Generate Week Days (Sunday to Thursday, closed on Friday/Saturday)
  const weekDays = useMemo(() => {
    const days = [];
    const baseDate = new Date('2026-07-13T09:00:00'); // Start of the week: Monday July 13, 2026
    
    for (let i = 0; i < 5; i++) {
      const nextDate = new Date(baseDate);
      nextDate.setDate(baseDate.getDate() + i);
      const yyyy = nextDate.getFullYear();
      const mm = String(nextDate.getMonth() + 1).padStart(2, '0');
      const dd = String(nextDate.getDate()).padStart(2, '0');
      
      const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      days.push({
        dateStr: `${yyyy}-${mm}-${dd}`,
        dayName: daysOfWeek[nextDate.getDay()],
        label: nextDate.toLocaleDateString('en-US', { day: 'numeric', month: 'short' })
      });
    }
    return days;
  }, []);

  const handleToggleDay = (day: string) => {
    if (workingDays.includes(day)) {
      setWorkingDays(workingDays.filter(d => d !== day));
    } else {
      setWorkingDays([...workingDays, day]);
    }
  };

  const handleSaveAvailability = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateAvailability(consultant.id, workingDays, workingStart, workingEnd);
    setIsAvailabilitySaved(true);
    setTimeout(() => setIsAvailabilitySaved(false), 3000);
  };

  // Convert status to styling
  const getStatusColor = (status: AppointmentStatus) => {
    switch (status) {
      case AppointmentStatus.PENDING:
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case AppointmentStatus.CONFIRMED:
      case AppointmentStatus.APPROVED:
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case AppointmentStatus.COMPLETED:
        return 'bg-primary-100 text-primary-800 border-primary-200';
      case AppointmentStatus.CANCELLED:
      case AppointmentStatus.REJECTED:
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div id="consultant-dashboard-root" className="max-w-7xl mx-auto px-6 sm:px-8 py-10 space-y-10">
      {/* Consultant Header */}
      <div className="bg-slate-800 rounded-2xl p-8 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-md border border-slate-750">
        <div className="flex gap-5 items-center">
          <img 
            src={consultant.image} 
            alt={consultant.name}
            referrerPolicy="no-referrer"
            className="w-16 h-16 rounded-xl object-cover object-top border border-slate-700 shadow-inner shrink-0"
          />
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 font-mono">Consultant Portal</span>
            <h1 className="text-3xl font-display font-bold tracking-tight text-white">{consultant.name}</h1>
            <p className="text-xs text-slate-300 font-light">{consultant.position} • Available: {consultant.availableDays.join(', ')}</p>
          </div>
        </div>

        {/* Small stats banner */}
        <div className="flex gap-4">
          <div className="p-4 bg-slate-900 border border-slate-700 rounded-xl text-center min-w-[110px] shadow-sm">
            <span className="text-[10px] text-slate-400 font-mono font-bold uppercase block tracking-wider">Avg Rating</span>
            <span className="text-lg font-bold text-amber-400 font-mono flex items-center justify-center gap-1 mt-1">
              ★ {stats.rating.toFixed(1)}
            </span>
          </div>
          <div className="p-4 bg-slate-900 border border-slate-700 rounded-xl text-center min-w-[110px] shadow-sm">
            <span className="text-[10px] text-slate-400 font-mono font-bold uppercase block tracking-wider">Total Revenue</span>
            <span className="text-lg font-bold text-white font-mono mt-1 block">৳{stats.revenue.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Main Stats Counters Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
        {[
          { label: "Today's Appts", value: stats.todayCount, icon: CalendarIcon, color: 'text-indigo-600 bg-indigo-50 border border-indigo-100/50' },
          { label: 'Upcoming', value: stats.upcomingCount, icon: Clock, color: 'text-indigo-600 bg-indigo-50 border border-indigo-100/50' },
          { label: 'Pending Response', value: stats.pendingCount, icon: Activity, color: 'text-amber-600 bg-amber-50 border border-amber-100/50' },
          { label: 'Completed Cases', value: stats.completedCount, icon: Check, color: 'text-emerald-600 bg-emerald-50 border border-emerald-100/50' },
          { label: 'Personal Rating', value: `${stats.rating.toFixed(1)} / 5`, icon: Star, color: 'text-amber-500 bg-amber-50/50 border border-amber-200/30' }
        ].map((card, i) => {
          const Icon = card.icon;
          return (
            <div key={i} className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between h-36">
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

      {/* Primary Dashboard Tab Navigation */}
      <div className="flex border-b border-slate-200 overflow-x-auto whitespace-nowrap pb-0.5">
        <button
          id="con-tab-queue"
          onClick={() => setActiveTab('queue')}
          className={`px-6 py-4 text-xs sm:text-sm font-semibold border-b-2 transition duration-300 cursor-pointer ${
            activeTab === 'queue' ? 'border-indigo-600 text-indigo-600 font-bold' : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
          }`}
        >
          Appointment Queues
        </button>
        <button
          id="con-tab-calendar"
          onClick={() => setActiveTab('calendar')}
          className={`px-6 py-4 text-xs sm:text-sm font-semibold border-b-2 transition duration-300 cursor-pointer ${
            activeTab === 'calendar' ? 'border-indigo-600 text-indigo-600 font-bold' : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
          }`}
        >
          Schedules Calendar (Views)
        </button>
        <button
          id="con-tab-schedule"
          onClick={() => setActiveTab('schedule')}
          className={`px-6 py-4 text-xs sm:text-sm font-semibold border-b-2 transition duration-300 cursor-pointer ${
            activeTab === 'schedule' ? 'border-indigo-600 text-indigo-600 font-bold' : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
          }`}
        >
          Availability Manager
        </button>
      </div>

      <div className="min-h-[400px]">
        {/* TAB 1: APPOINTMENT QUEUES */}
        {activeTab === 'queue' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
            {/* Free Appointment Queue */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-display font-bold text-slate-900 text-base flex items-center gap-2">
                  <Zap className="w-5 h-5 text-indigo-500" />
                  Free Consultation Queue (Vetting Leads)
                </h3>
                <span className="text-xs font-mono font-bold bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded border border-indigo-100">
                  {freeQueue.length} Pending Actions
                </span>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {freeQueue.map((apt) => (
                  <div key={apt.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-xs text-slate-400 font-mono font-bold block">Appt ID: {apt.id}</span>
                          <h4 className="font-bold text-slate-900 text-sm mt-0.5">{apt.clientInfo.subject}</h4>
                        </div>
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase border ${getStatusColor(apt.status)}`}>
                          {apt.status}
                        </span>
                      </div>

                      <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg text-xs space-y-1 text-slate-600">
                        <p><span className="font-semibold text-slate-800">Client:</span> {apt.clientInfo.name} ({apt.clientInfo.email})</p>
                        <p><span className="font-semibold text-slate-800">Phone:</span> {apt.clientInfo.phone}</p>
                        <p><span className="font-semibold text-slate-800">Time:</span> {apt.date} @ {apt.timeSlot} ({consultant.availableTimeSlots[0] ? '30m Vetting Limit' : 'Custom'})</p>
                        <p className="mt-2 font-light italic bg-white p-2 rounded border border-slate-200/50">"{apt.clientInfo.description}"</p>
                        {apt.clientInfo.clientBio && (
                          <div className="mt-2 p-2.5 bg-indigo-50/55 border border-indigo-100/50 rounded-xl text-[11px] text-slate-700">
                            <span className="font-bold block text-indigo-950 text-[9px] uppercase tracking-wider font-mono mb-0.5">Client Background Bio</span>
                            <p className="font-normal italic">"{apt.clientInfo.clientBio}"</p>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex flex-wrap justify-between items-center gap-2">
                      <div className="flex gap-2">
                        {apt.status === AppointmentStatus.PENDING && (
                          <>
                            <button
                              onClick={() => onAcceptAppointment(apt.id)}
                              className="p-1.5 bg-emerald-50 hover:bg-emerald-600 text-emerald-600 hover:text-white rounded border border-emerald-100 transition cursor-pointer text-xs font-semibold flex items-center gap-1"
                            >
                              <Check className="w-4 h-4" /> Approve Lead
                            </button>
                            <button
                              onClick={() => onRejectAppointment(apt.id)}
                              className="p-1.5 bg-red-50 hover:bg-red-600 text-red-600 hover:text-white rounded border border-red-100 transition cursor-pointer text-xs font-semibold flex items-center gap-1"
                            >
                              <X className="w-4 h-4" /> Reject
                            </button>
                          </>
                        )}
                        {apt.status === AppointmentStatus.APPROVED && (
                          <button
                            onClick={() => {
                              setEditingNotesId(apt.id);
                              setNotesText(apt.consultationNotes || '');
                            }}
                            className="px-3 py-1.5 bg-white border border-slate-200 text-slate-600 text-xs font-semibold rounded hover:bg-slate-50 transition cursor-pointer"
                          >
                            Add consultation notes
                          </button>
                        )}
                      </div>

                      {/* Convert Free to Paid Call to Action */}
                      {apt.status !== AppointmentStatus.PENDING && !apt.convertedToPaid && (
                        <button
                          onClick={() => {
                            onConvertFreeToPaid(apt.id);
                            alert('This lead has been successfully converted! A Paid Consultation Booking was generated for the client with direct invoicing.');
                          }}
                          className="px-3 py-1.5 bg-gradient-to-r from-primary-600 to-indigo-600 hover:from-primary-700 hover:to-indigo-700 text-white text-xs font-bold rounded-lg flex items-center gap-1.5 cursor-pointer shadow transition"
                        >
                          <RefreshCcw className="w-3.5 h-3.5" /> Convert to Paid Call
                        </button>
                      )}

                      {apt.convertedToPaid && (
                        <span className="text-[10px] font-mono font-bold bg-emerald-50 text-emerald-700 px-2 py-1 rounded border border-emerald-100">
                          ✓ CONVERTED TO PAID (৳15,000 generated)
                        </span>
                      )}
                    </div>
                  </div>
                ))}
                {freeQueue.length === 0 && (
                  <div className="md:col-span-2 text-center p-8 bg-slate-50 border rounded-xl text-slate-400 text-xs font-light">
                    No active free consultation leads found.
                  </div>
                )}
              </div>
            </div>

            {/* Paid Consultation Queue */}
            <div className="space-y-4">
              <h3 className="font-display font-bold text-slate-900 text-base flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-amber-500" />
                Comprehensive Paid Consultation Queue
              </h3>

              <div className="grid md:grid-cols-2 gap-6">
                {paidQueue.map((apt) => (
                  <div key={apt.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-xs text-slate-400 font-mono font-bold block">Appt ID: {apt.id}</span>
                          <h4 className="font-bold text-slate-900 text-sm mt-0.5">{apt.clientInfo.subject}</h4>
                        </div>
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase border ${getStatusColor(apt.status)}`}>
                          {apt.status}
                        </span>
                      </div>

                      <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg text-xs space-y-1 text-slate-600">
                        <p><span className="font-semibold text-slate-800">Client:</span> {apt.clientInfo.name} ({apt.clientInfo.email})</p>
                        <p><span className="font-semibold text-slate-800">Phone:</span> {apt.clientInfo.phone}</p>
                        <p><span className="font-semibold text-slate-800">Time:</span> {apt.date} @ {apt.timeSlot}</p>
                        <p><span className="font-semibold text-slate-800">Paid Amount:</span> <span className="font-mono font-bold text-slate-900">৳{apt.paymentDetails?.amount?.toLocaleString() || 'Due'}</span> via {apt.paymentDetails?.gateway || 'N/A'}</p>
                        <p className="mt-2 font-light italic bg-white p-2 rounded border border-slate-200/50">"{apt.clientInfo.description}"</p>
                        {apt.clientInfo.clientBio && (
                          <div className="mt-2 p-2.5 bg-indigo-50/55 border border-indigo-100/50 rounded-xl text-[11px] text-slate-700">
                            <span className="font-bold block text-indigo-950 text-[9px] uppercase tracking-wider font-mono mb-0.5">Client Background Bio</span>
                            <p className="font-normal italic">"{apt.clientInfo.clientBio}"</p>
                          </div>
                        )}
                      </div>

                      {/* Documents display */}
                      {apt.documents.length > 0 && (
                        <div className="space-y-1.5">
                          <span className="text-[10px] text-slate-400 font-mono font-bold block">Attached Client Annexures ({apt.documents.length})</span>
                          <div className="space-y-1">
                            {apt.documents.map((doc) => (
                              <div key={doc.id} className="flex justify-between items-center bg-primary-50/50 text-primary-900 border border-primary-100 rounded px-2.5 py-1 text-[11px] font-semibold">
                                <span className="truncate max-w-[200px]">{doc.name} ({doc.category})</span>
                                <button
                                  onClick={() => alert(`Simulating Secure Document Vault Download: ${doc.name}`)}
                                  className="text-[9px] text-primary-600 underline font-bold cursor-pointer"
                                >
                                  Download
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex justify-between items-center gap-2">
                      <div className="flex gap-2">
                        {apt.status === AppointmentStatus.CONFIRMED && (
                          <button
                            onClick={() => {
                              setEditingNotesId(apt.id);
                              setNotesText(apt.consultationNotes || '');
                            }}
                            className="px-3 py-1.5 bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold rounded transition cursor-pointer"
                          >
                            Add Case Notes & Complete
                          </button>
                        )}
                        {apt.status === AppointmentStatus.COMPLETED && (
                          <div className="space-y-1">
                            <span className="text-[10px] text-slate-400 font-mono font-bold block">Case Notes</span>
                            <p className="text-xs text-slate-600 bg-slate-50 p-2 rounded border border-slate-100 max-w-sm italic">
                              "{apt.consultationNotes || 'No notes added.'}"
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 2: SCHEDULES CALENDAR */}
        {activeTab === 'calendar' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="flex justify-between items-center bg-slate-100 rounded-xl p-3 border border-slate-200">
              <div className="flex items-center gap-1">
                <span className="p-1.5 bg-white border border-slate-200 rounded-lg text-slate-700">
                  <CalendarDays className="w-5 h-5" />
                </span>
                <span className="text-sm font-bold text-slate-900 font-display">July 13 - July 17, 2026</span>
              </div>

              <div className="flex gap-1.5">
                {['day', 'week', 'month'].map((view) => (
                  <button
                    key={view}
                    onClick={() => setCalendarView(view as any)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg capitalize border cursor-pointer transition ${
                      calendarView === view 
                        ? 'bg-slate-900 text-white border-slate-900' 
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {view} View
                  </button>
                ))}
              </div>
            </div>

            {/* Calendar Week Sheet Layout */}
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
              <div className="grid grid-cols-5 divide-x divide-slate-200 border-b border-slate-200 bg-slate-50">
                {weekDays.map((d) => (
                  <div key={d.dateStr} className="p-3 text-center space-y-0.5">
                    <span className="text-[10px] text-slate-400 font-mono uppercase block">{d.dayName}</span>
                    <span className="text-sm font-bold text-slate-900 font-display">{d.label}</span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-5 divide-x divide-slate-200 h-[380px] overflow-y-auto">
                {weekDays.map((day) => {
                  // Get appointments on this specific day
                  const dayApts = consultantAppointments.filter(apt => apt.date === day.dateStr);
                  
                  return (
                    <div key={day.dateStr} className="p-2 space-y-2 bg-slate-50/20 min-h-full">
                      {dayApts.map((apt) => (
                        <div 
                          key={apt.id} 
                          className={`p-2.5 border rounded-lg text-left text-[10px] space-y-1.5 shadow-xs transition hover:scale-102 ${getStatusColor(apt.status)}`}
                        >
                          <div className="flex justify-between items-center">
                            <span className="font-mono font-bold text-slate-800">{apt.timeSlot}</span>
                            <span className="uppercase text-[8px] font-bold tracking-wider">{apt.type}</span>
                          </div>
                          
                          <div className="space-y-0.5">
                            <p className="font-bold text-slate-900 truncate leading-tight">{apt.clientInfo.name}</p>
                            <p className="text-slate-500 truncate">{apt.clientInfo.subject}</p>
                          </div>
                        </div>
                      ))}

                      {dayApts.length === 0 && (
                        <div className="text-center py-12 text-[10px] text-slate-300 font-light italic">
                          No bookings
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 3: AVAILABILITY MANAGER */}
        {activeTab === 'schedule' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
            <h3 className="font-display font-bold text-slate-900 text-lg mb-2">Chamber Availability Rules</h3>
            <p className="text-xs text-slate-500 font-light mb-6">Manage your daily office consultation schedule and lunch pauses. These limits update the booking time slot lockouts instantly.</p>

            <form onSubmit={handleSaveAvailability} className="space-y-6 text-xs text-slate-700">
              <div className="space-y-2">
                <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block">1. Select Active Working Days</label>
                <div className="flex flex-wrap gap-2">
                  {['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((day) => {
                    const isActive = workingDays.includes(day);
                    const isWeekend = day === 'Friday' || day === 'Saturday';
                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => handleToggleDay(day)}
                        className={`px-4 py-2 border rounded-xl font-semibold cursor-pointer transition ${
                          isWeekend ? 'bg-slate-50 border-slate-100 text-slate-300 cursor-not-allowed' :
                          isActive ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white border-slate-200 text-slate-600'
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-1.5">Chamber Open Hour</label>
                  <input 
                    type="time" 
                    value={workingStart} 
                    onChange={(e) => setWorkingStart(e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 text-sm font-mono shadow-sm bg-slate-50/50"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-1.5">Chamber Close Hour</label>
                  <input 
                    type="time" 
                    value={workingEnd} 
                    onChange={(e) => setWorkingEnd(e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 text-sm font-mono shadow-sm bg-slate-50/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-4">
                <div>
                  <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-1.5">Lunch Pause Start</label>
                  <input 
                    type="time" 
                    value={lunchStart} 
                    onChange={(e) => setLunchStart(e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 text-sm font-mono shadow-sm bg-slate-50/50"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-1.5">Lunch Pause End</label>
                  <input 
                    type="time" 
                    value={lunchEnd} 
                    onChange={(e) => setLunchEnd(e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 text-sm font-mono shadow-sm bg-slate-50/50"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-4 border-t border-slate-100">
                <button
                  type="submit"
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition uppercase tracking-wider cursor-pointer shadow-sm hover:shadow"
                >
                  Save Active Schedule
                </button>
              </div>

              {isAvailabilitySaved && (
                <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-100 rounded text-xs">
                  ✓ Consultant availability rules synchronized successfully! Time slots updated.
                </div>
              )}
            </form>
          </motion.div>
        )}
      </div>

      {/* Case Notes Editor Dialog */}
      <AnimatePresence>
        {editingNotesId && (
          <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-md w-full border border-slate-150 shadow-xl overflow-hidden text-left"
            >
              <div className="bg-slate-800 px-6 py-5 text-white flex justify-between items-center border-b border-slate-700">
                <div>
                  <h4 className="font-display font-bold text-sm sm:text-base">Consultation Notes Editor</h4>
                  <p className="text-[10px] text-slate-300 mt-1 font-mono">Appt ID: {editingNotesId}</p>
                </div>
                <button 
                  onClick={() => setEditingNotesId(null)}
                  className="text-slate-400 hover:text-white transition p-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 space-y-5 text-xs text-slate-700 bg-white">
                <div>
                  <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-1.5">Detailed Case/Consultation Notes</label>
                  <textarea 
                    rows={6}
                    value={notesText}
                    onChange={(e) => setNotesText(e.target.value)}
                    placeholder="Provide professional notes, recommended follow-up guidelines, RJSC requirements discussed, or taxation strategies..."
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 text-xs shadow-sm bg-slate-50/50"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                  <button
                    onClick={() => setEditingNotesId(null)}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-655 font-bold rounded-xl cursor-pointer transition text-xs shadow-sm"
                  >
                    Discard
                  </button>
                  <button
                    onClick={() => {
                      onAddConsultationNotes(editingNotesId, notesText);
                      setEditingNotesId(null);
                      alert('Consultation Notes added successfully and case updated to Completed!');
                    }}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl cursor-pointer transition text-xs shadow-sm hover:shadow"
                  >
                    Save & Complete
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
