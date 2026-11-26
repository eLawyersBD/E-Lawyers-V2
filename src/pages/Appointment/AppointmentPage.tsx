/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { submitWebsiteRequest, updateWebsiteRequest } from '../../lib/websiteRequestIntake';
import { 
  Scale, 
  User, 
  Settings, 
  Calendar, 
  Briefcase, 
  FolderLock, 
  BookOpen, 
  Users, 
  CheckCircle2, 
  LogOut, 
  FileText, 
  X, 
  Printer, 
  Coins, 
  Bell,
  Search
} from 'lucide-react';

import { 
  INITIAL_SERVICES, 
  INITIAL_CONSULTANTS, 
  INITIAL_APPOINTMENTS, 
  INITIAL_INVOICES, 
  INITIAL_SYSTEM_SETTINGS, 
  INITIAL_AUDIT_LOGS 
} from './data';

import { 
  Appointment, 
  AppointmentType, 
  AppointmentStatus, 
  Service, 
  Consultant, 
  Invoice, 
  SystemSettings, 
  AuditLog, 
  DocumentFile 
} from './types';

import LandingPage from './components/LandingPage';
import BookingFlow from './components/BookingFlow';
import ClientDashboard from './components/ClientDashboard';
import ConsultantDashboard from './components/ConsultantDashboard';
import AdminDashboard from './components/AdminDashboard';
import ConfettiEffect from './components/ConfettiEffect';

export default function App() {
  // App States
  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [services, setServices] = useState<Service[]>(INITIAL_SERVICES);
  const [consultants, setConsultants] = useState<Consultant[]>(INITIAL_CONSULTANTS);
  const [invoices, setInvoices] = useState<Invoice[]>(INITIAL_INVOICES);
  const [systemSettings, setSystemSettings] = useState<SystemSettings>(INITIAL_SYSTEM_SETTINGS);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(INITIAL_AUDIT_LOGS);

  // Global Client Profile state
  const [clientProfile, setClientProfile] = useState<{
    name: string;
    phone: string;
    email: string;
    company: string;
    address: string;
    bio: string;
    avatar?: string;
  }>({
    name: 'Mahmudul Hasan',
    phone: '01712345678',
    email: 'mahmudul@techbd.com',
    company: 'TechBD Ltd.',
    address: 'House 45, Road 11, Banani, Dhaka',
    bio: 'TechBD Ltd. is an IT solutions provider specializing in cloud computing, security compliance, and custom software development in Bangladesh. We seek consultation regarding joint venture expansion and regulatory setup.',
    avatar: undefined
  });

  const handleUpdateClientProfile = (updatedProfile: typeof clientProfile) => {
    setClientProfile(updatedProfile);
    
    // Sync appointments with matching email
    setAppointments(prev => prev.map(apt => {
      if (apt.clientInfo.email.toLowerCase() === updatedProfile.email.toLowerCase()) {
        return {
          ...apt,
          clientInfo: {
            ...apt.clientInfo,
            name: updatedProfile.name,
            phone: updatedProfile.phone,
            companyName: updatedProfile.company,
            address: updatedProfile.address,
            clientBio: updatedProfile.bio
          }
        };
      }
      return apt;
    }));
  };

  // Role switching controller: 'guest' (Landing) | 'client' | 'consultant' | 'admin'
  const [currentRole, setCurrentRole] = useState<'guest' | 'client' | 'consultant' | 'admin'>('guest');

  // Booking process states
  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);
  const [bookingServiceId, setBookingServiceId] = useState<string | undefined>(undefined);
  const [bookingConsultantId, setBookingConsultantId] = useState<string | undefined>(undefined);

  // Search query states
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showSearchResults, setShowSearchResults] = useState<boolean>(false);

  // Invoice display overlay modal
  const [activeInvoice, setActiveInvoice] = useState<Invoice | null>(null);

  // Toast notification state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Confetti effect state
  const [showConfetti, setShowConfetti] = useState<boolean>(false);

  React.useEffect(() => {
    if (showConfetti) {
      const timer = setTimeout(() => {
        setShowConfetti(false);
      }, 6000);
      return () => clearTimeout(timer);
    }
  }, [showConfetti]);

  React.useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => {
        setToastMessage(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const handlePrintInvoice = () => {
    if (!activeInvoice) return;
    
    let hasTriggered = false;
    const triggerToast = () => {
      if (hasTriggered) return;
      hasTriggered = true;
      const successMsg = `Receipt secured! A copy of invoice ${activeInvoice.invoiceNumber} has been successfully printed.`;
      addNotification(successMsg);
      setToastMessage(successMsg);
    };

    window.addEventListener('afterprint', triggerToast, { once: true });
    window.print();
    
    // Fallback since window.print can be non-blocking or afterprint might not trigger on all systems
    setTimeout(triggerToast, 1200);
  };

  const [notifications, setNotifications] = useState<string[]>([
    "Welcome to E-Lawyers Appointment Portal. Our advisors are available Sunday–Thursday.",
    "Reminder: All consultations are conducted in English and Bangla by certified legal advisors."
  ]);

  const addNotification = (msg: string) => {
    setNotifications(prev => [msg, ...prev.slice(0, 4)]);
  };

  // Handler: Initiate booking
  const handleStartBooking = (serviceId?: string, consultantId?: string) => {
    setBookingServiceId(serviceId);
    setBookingConsultantId(consultantId);
    setIsBookingOpen(true);
  };

  // Handler: Complete booking successfully
  const handleBookingComplete = (newAppointment: Appointment) => {
    setAppointments(prev => [newAppointment, ...prev]);
    setShowConfetti(true);

    // Add Audit Log
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      user: newAppointment.clientInfo.name,
      role: 'client',
      action: 'Appointment Booking Filed',
      details: `Filed appointment ID ${newAppointment.id} (${newAppointment.type}) on date ${newAppointment.date} @ ${newAppointment.timeSlot}.`
    };
    setAuditLogs(prev => [newLog, ...prev]);

    // If Paid Appointment, generate corresponding invoice Automatically
    if (newAppointment.type === AppointmentType.PAID) {
      const targetService = services.find(s => s.id === newAppointment.serviceId);
      const targetConsultant = consultants.find(c => c.id === newAppointment.consultantId);
      const srvPrice = targetService?.price || 5000;
      const computedTax = Math.round(srvPrice * (systemSettings.vatRate / 100));
      const totalAmount = srvPrice + computedTax;

      const newInvoice: Invoice = {
        id: newAppointment.invoiceId || `inv-${Date.now()}`,
        invoiceNumber: `INV-2026-${Math.floor(100 + Math.random() * 900)}`,
        clientName: newAppointment.clientInfo.name,
        clientEmail: newAppointment.clientInfo.email,
        consultantName: targetConsultant?.name || 'General Chambers',
        serviceName: targetService?.name || 'Custom Consultation',
        date: newAppointment.date,
        subtotal: srvPrice,
        tax: computedTax,
        discount: 0,
        total: totalAmount,
        status: 'paid'
      };

      setInvoices(prev => [newInvoice, ...prev]);
      addNotification(`Receipt generated: ${newInvoice.invoiceNumber} for ${newInvoice.clientName}.`);
    }

    // Direct redirection to Client portal to review details
    setIsBookingOpen(false);
    setCurrentRole('client');
    addNotification(`Success: Appointment ${newAppointment.id} registered! Confirmed in client queue.`);

    // Sync new appointment booking to unified intake & Notion
    const bookedService = services.find(s => s.id === newAppointment.serviceId);
    const bookedConsultant = consultants.find(c => c.id === newAppointment.consultantId);
    submitWebsiteRequest({
      requestId: newAppointment.id,
      requestType: 'Meeting Request',
      name: newAppointment.clientInfo.name,
      email: newAppointment.clientInfo.email,
      phone: newAppointment.clientInfo.phone,
      subject: newAppointment.clientInfo.subject || bookedService?.name || 'Appointment Consultation',
      consultant: bookedConsultant?.name || 'General Chambers',
      meetingDateTime: `${newAppointment.date} ${newAppointment.timeSlot}`,
      status: 'Scheduled',
      priority: newAppointment.type === AppointmentType.PAID ? 'High' : 'Medium',
      message: newAppointment.clientInfo.description || `Booked ${newAppointment.type} appointment via Appointment Portal.`,
      extraFields: {
        'Appointment Type': newAppointment.type,
        'Time Slot': newAppointment.timeSlot,
        'Date': newAppointment.date,
        ...(newAppointment.clientInfo.companyName ? { 'Company Name': newAppointment.clientInfo.companyName } : {}),
        ...(newAppointment.clientInfo.address ? { Address: newAppointment.clientInfo.address } : {}),
        ...(newAppointment.invoiceId ? { 'Invoice ID': newAppointment.invoiceId } : {}),
      },
    }).catch((err) => console.warn('Appointment booking Notion sync notice:', err));
  };

  // Handler: Cancel Booking
  const handleCancelAppointment = (id: string) => {
    setAppointments(prev => prev.map(apt => {
      if (apt.id === id) {
        return { ...apt, status: AppointmentStatus.CANCELLED };
      }
      return apt;
    }));

    // Audit Log
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      user: 'Mahmudul Hasan',
      role: 'client',
      action: 'Appointment Cancelled',
      details: `Cancelled appointment request ID ${id} directly from Client Portal.`
    };
    setAuditLogs(prev => [newLog, ...prev]);
    addNotification(`Notification: Appointment ${id} cancelled by client.`);

    // Update existing Notion page status to Cancelled
    updateWebsiteRequest(id, {
      status: 'Cancelled',
      updateNote: 'Appointment cancelled by client from Client Portal.',
    }).catch((err) => console.warn('Appointment cancel Notion sync notice:', err));
  };

  // Handler: Reschedule Booking
  const handleRescheduleAppointment = (id: string, newDate: string, newTime: string) => {
    setAppointments(prev => prev.map(apt => {
      if (apt.id === id) {
        return { 
          ...apt, 
          date: newDate, 
          timeSlot: newTime,
          status: AppointmentStatus.RESCHEDULED
        };
      }
      return apt;
    }));

    // Audit Log
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      user: 'Mahmudul Hasan',
      role: 'client',
      action: 'Appointment Rescheduled',
      details: `Rescheduled appointment ${id} to ${newDate} @ ${newTime}.`
    };
    setAuditLogs(prev => [newLog, ...prev]);
    addNotification(`Notification: Appointment ${id} rescheduled to ${newDate} @ ${newTime}.`);

    // Update existing Notion page with new schedule
    updateWebsiteRequest(id, {
      status: 'Scheduled',
      meetingDateTime: `${newDate} ${newTime}`,
      updateNote: `Rescheduled by client to ${newDate} @ ${newTime}.`,
      extraFields: {
        'Rescheduled Date': newDate,
        'Rescheduled Time Slot': newTime,
      },
    }).catch((err) => console.warn('Appointment reschedule Notion sync notice:', err));
  };

  // Handler: Upload client document
  const handleAddDocument = (appointmentId: string, newDoc: DocumentFile) => {
    setAppointments(prev => prev.map(apt => {
      if (apt.id === appointmentId) {
        return { ...apt, documents: [...apt.documents, newDoc] };
      }
      return apt;
    }));

    // Audit Log
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      user: 'Mahmudul Hasan',
      role: 'client',
      action: 'Document Annexed to Folder',
      details: `Uploaded ${newDoc.name} under Category ${newDoc.category} in vault files.`
    };
    setAuditLogs(prev => [newLog, ...prev]);

    // Append document upload log to existing Notion page
    updateWebsiteRequest(appointmentId, {
      updateNote: `Client uploaded document "${newDoc.name}" (Category: ${newDoc.category}).`,
      extraFields: {
        'Latest Document': `${newDoc.name} (${newDoc.category})`,
      },
    }).catch((err) => console.warn('Appointment document Notion sync notice:', err));
  };

  // Handler: Accept free appointment request
  const handleAcceptAppointment = (id: string) => {
    setAppointments(prev => prev.map(apt => {
      if (apt.id === id) {
        return { ...apt, status: AppointmentStatus.APPROVED };
      }
      return apt;
    }));

    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      user: 'Advocate Anamul Haque',
      role: 'consultant',
      action: 'Free Appointment Approved',
      details: `Approved free case vetting request ID ${id}.`
    };
    setAuditLogs(prev => [newLog, ...prev]);
    addNotification(`Approved: Free appointment ID ${id} is now APPROVED.`);
  };

  // Handler: Reject appointment request
  const handleRejectAppointment = (id: string) => {
    setAppointments(prev => prev.map(apt => {
      if (apt.id === id) {
        return { ...apt, status: AppointmentStatus.REJECTED };
      }
      return apt;
    }));

    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      user: 'Advocate Anamul Haque',
      role: 'consultant',
      action: 'Appointment Rejected',
      details: `Rejected appointment ID ${id}.`
    };
    setAuditLogs(prev => [newLog, ...prev]);
    addNotification(`Notification: Appointment ${id} rejected by advisor.`);
  };

  // Handler: Add Consultation Notes
  const handleAddConsultationNotes = (id: string, notes: string) => {
    setAppointments(prev => prev.map(apt => {
      if (apt.id === id) {
        return { 
          ...apt, 
          status: AppointmentStatus.COMPLETED,
          consultationNotes: notes
        };
      }
      return apt;
    }));

    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      user: 'Advocate Anamul Haque',
      role: 'consultant',
      action: 'Case consultation notes saved',
      details: `Saved consultation notes for Appt ID ${id}. Case completed.`
    };
    setAuditLogs(prev => [newLog, ...prev]);
    addNotification(`Completed: Consultation ${id} completed. Notes synchronized.`);
  };

  // Handler: Convert Free Vetting to Paid Strategic Follow-up (Highly Recommended)
  const handleConvertFreeToPaid = (freeAptId: string) => {
    // Flag the existing free appointment as converted
    setAppointments(prev => prev.map(apt => {
      if (apt.id === freeAptId) {
        return { ...apt, convertedToPaid: true };
      }
      return apt;
    }));

    // Find the free appointment details
    const freeApt = appointments.find(a => a.id === freeAptId);
    if (!freeApt) return;

    // Automatically generate a new paid strategic consultation on same category!
    const newPaidAptId = `apt-${Math.floor(100000 + Math.random() * 900000)}`;
    const newInvId = `inv-${Math.floor(100 + Math.random() * 900)}`;

    const baseServicePrice = 15000; // RJSC default or Company registration
    const baseVat = Math.round(baseServicePrice * (systemSettings.vatRate / 100));
    const totalPayable = baseServicePrice + baseVat;

    const newPaidApt: Appointment = {
      id: newPaidAptId,
      type: AppointmentType.PAID,
      serviceId: freeApt.serviceId,
      consultantId: freeApt.consultantId,
      meetingType: freeApt.meetingType,
      date: '2026-07-22', // Next week slot
      timeSlot: '14:00',
      clientInfo: freeApt.clientInfo,
      documents: freeApt.documents,
      status: AppointmentStatus.CONFIRMED,
      paymentDetails: {
        gateway: 'bKash Auto-Voucher',
        amount: totalPayable,
        transactionId: `BKASH${Math.floor(1000000 + Math.random() * 9000000)}`,
        paymentDate: new Date().toISOString().split('T')[0],
        status: 'success'
      },
      invoiceId: newInvId
    };

    const newInvoice: Invoice = {
      id: newInvId,
      invoiceNumber: `INV-2026-${Math.floor(100 + Math.random() * 900)}`,
      clientName: freeApt.clientInfo.name,
      clientEmail: freeApt.clientInfo.email,
      consultantName: 'Advocate Anamul Haque',
      serviceName: 'RJSC Turnkey Corporate Filing',
      date: '2026-07-22',
      subtotal: baseServicePrice,
      tax: baseVat,
      discount: 0,
      total: totalPayable,
      status: 'paid'
    };

    setAppointments(prev => [newPaidApt, ...prev]);
    setInvoices(prev => [newInvoice, ...prev]);

    // Audit Log
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      user: 'Advocate Anamul Haque',
      role: 'consultant',
      action: 'Free Lead Converted to Paid RET',
      details: `Converted free appointment ID ${freeAptId} to comprehensive paid follow-up ID ${newPaidAptId} (Income generated: ৳${totalPayable.toLocaleString()}).`
    };
    setAuditLogs(prev => [newLog, ...prev]);
    addNotification(`Revenue Alert: Free Lead ${freeApt.id} converted! Generated Paid invoice: ${newInvoice.invoiceNumber}.`);
  };

  // Handler: Update Availability Schedule
  const handleUpdateAvailability = (consultantId: string, updatedDays: string[], startTime: string, endTime: string) => {
    setConsultants(prev => prev.map(c => {
      if (c.id === consultantId) {
        return {
          ...c,
          availableDays: updatedDays
        };
      }
      return c;
    }));

    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      user: 'Advocate Anamul Haque',
      role: 'consultant',
      action: 'Chamber availability modified',
      details: `Updated active available days to [${updatedDays.join(', ')}] with open hour ${startTime}.`
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // Handler: Update Global settings
  const handleUpdateSettings = (updatedSettings: SystemSettings) => {
    setSystemSettings(updatedSettings);

    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      user: 'Admin Registrar',
      role: 'admin',
      action: 'System Settings Updated',
      details: `Configured free session maximum duration: ${updatedSettings.freeSessionDuration}. Adjusted VAT rate to ${updatedSettings.vatRate}%.`
    };
    setAuditLogs(prev => [newLog, ...prev]);
    addNotification(`System alert: Maximum free consultation duration updated to ${updatedSettings.freeSessionDuration}.`);
  };

  const matchedServices = searchQuery.trim() === '' ? [] : services.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (s.category && s.category.toLowerCase().includes(searchQuery.toLowerCase())) ||
    s.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const matchedConsultants = searchQuery.trim() === '' ? [] : consultants.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.position.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.expertise.some(exp => exp.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans relative">


      {/* Primary Navigation bar */}
      {currentRole !== 'guest' && (
        <nav className="bg-white border-b border-slate-200 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between h-16 items-center">
            <div className="flex items-center gap-2 shrink-0 cursor-pointer" onClick={() => { setIsBookingOpen(false); setCurrentRole('guest'); }}>
              <span className="p-2 bg-primary-600 text-white rounded-lg">
                <Scale className="w-5 h-5" />
              </span>
              <span className="font-display font-bold text-lg text-slate-900 hidden sm:inline">E-Lawyers</span>
            </div>

          <div className="hidden lg:flex gap-6 text-xs font-semibold text-slate-500 shrink-0">
            <span onClick={() => { setIsBookingOpen(false); setCurrentRole('guest'); }} className="hover:text-slate-900 cursor-pointer transition">Home</span>
            <span onClick={() => { setIsBookingOpen(false); setCurrentRole('guest'); setTimeout(() => document.getElementById('services-section')?.scrollIntoView({ behavior: 'smooth' }), 100); }} className="hover:text-slate-900 cursor-pointer transition">RJSC Services</span>
            <span onClick={() => { setIsBookingOpen(false); setCurrentRole('guest'); setTimeout(() => document.getElementById('consultants-section')?.scrollIntoView({ behavior: 'smooth' }), 100); }} className="hover:text-slate-900 cursor-pointer transition">Advisor Panel</span>
          </div>

          {/* Search input field */}
          <div className="relative flex-1 max-w-[140px] xs:max-w-[200px] sm:max-w-xs md:max-w-sm mx-2 sm:mx-4">
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                <Search className="w-3.5 h-3.5" />
              </span>
              <input
                id="nav-search-input"
                type="text"
                placeholder="Search services or advisors..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSearchResults(true);
                  if (currentRole !== 'guest' && e.target.value.trim() !== '') {
                    setCurrentRole('guest');
                    setIsBookingOpen(false);
                  }
                }}
                onFocus={() => setShowSearchResults(true)}
                className="w-full pl-9 pr-8 py-1.5 text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition"
              />
              {searchQuery && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setShowSearchResults(false);
                  }}
                  className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Floating Dropdown Results */}
            {showSearchResults && searchQuery.trim() !== '' && (
              <>
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setShowSearchResults(false)} 
                />
                <div className="absolute left-0 mt-2 w-72 sm:w-80 bg-white border border-slate-200 rounded-xl shadow-xl z-50 max-h-96 overflow-y-auto divide-y divide-slate-100 py-1">
                  {/* Services section */}
                  <div className="p-3">
                    <span className="text-[9px] uppercase font-bold text-slate-400 font-mono tracking-wider block mb-2">
                      Matching Services ({matchedServices.length})
                    </span>
                    {matchedServices.length > 0 ? (
                      <div className="space-y-1">
                        {matchedServices.slice(0, 5).map(srv => (
                          <div
                            key={srv.id}
                            onClick={() => {
                              handleStartBooking(srv.id);
                              setSearchQuery('');
                              setShowSearchResults(false);
                            }}
                            className="p-2 hover:bg-indigo-50/50 rounded-lg cursor-pointer text-left transition"
                          >
                            <p className="text-xs font-semibold text-slate-800 line-clamp-1">{srv.name}</p>
                            <p className="text-[10px] text-slate-400 font-mono mt-0.5">৳{srv.price.toLocaleString()} • {srv.duration}</p>
                          </div>
                        ))}
                        {matchedServices.length > 5 && (
                          <p className="text-[9px] text-indigo-600 font-medium pl-2 pt-1">
                            + {matchedServices.length - 5} more services...
                          </p>
                        )}
                      </div>
                    ) : (
                      <p className="text-[10px] text-slate-400 italic pl-2">No matching services</p>
                    )}
                  </div>

                  {/* Consultants section */}
                  <div className="p-3">
                    <span className="text-[9px] uppercase font-bold text-slate-400 font-mono tracking-wider block mb-2">
                      Matching Advisors ({matchedConsultants.length})
                    </span>
                    {matchedConsultants.length > 0 ? (
                      <div className="space-y-1.5">
                        {matchedConsultants.map(con => (
                          <div
                            key={con.id}
                            onClick={() => {
                              handleStartBooking(undefined, con.id);
                              setSearchQuery('');
                              setShowSearchResults(false);
                            }}
                            className="flex items-center gap-2.5 p-2 hover:bg-indigo-50/50 rounded-lg cursor-pointer text-left transition"
                          >
                            <img
                              src={con.image}
                              alt={con.name}
                              referrerPolicy="no-referrer"
                              className="w-7 h-7 rounded-full object-cover shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-slate-800 truncate">{con.name}</p>
                              <p className="text-[9px] text-slate-400 truncate">{con.position}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-[10px] text-slate-400 italic pl-2">No matching advisors</p>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>

            <div className="flex items-center gap-4 shrink-0">
              {/* Show different portal login indications depending on role */}
              <div className="text-right text-xs hidden sm:block">
                <span className="text-slate-400 font-medium block text-[9px] uppercase font-mono">Current Context</span>
                <span className="font-bold text-slate-800 capitalize">
                  {currentRole === 'guest' ? 'Anonymous Guest' : 
                   currentRole === 'client' ? 'Mahmudul (Client)' : 
                   currentRole === 'consultant' ? 'Advocate Anamul (Consultant)' : 'System Registrar (Admin)'}
                </span>
              </div>

              <button
                id="header-book-btn"
                onClick={() => handleStartBooking()}
                className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold text-xs rounded-lg shadow cursor-pointer transition-all duration-200"
              >
                Book Consult
              </button>
            </div>
          </div>
        </nav>
      )}

      {/* Render Dynamic Portals / Wizard */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          {isBookingOpen ? (
            <motion.div
              key="booking-flow"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              {/* Premium Hero Section for booking flow */}
              <section className="relative py-12 lg:py-16 bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 text-white overflow-hidden text-center">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary-900/20 via-transparent to-transparent" />
                <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-3">
                  <span className="text-xs font-semibold tracking-wider text-primary-400 uppercase font-mono">E-Lawyers Chambers</span>
                  <h1 className="text-3xl sm:text-4xl font-display font-bold">Schedule Your Consultation</h1>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto font-light leading-relaxed">
                    Book a session with our verified legal experts, corporate advocates, and tax consultants in Bangladesh.
                  </p>
                </div>
              </section>

              <BookingFlow
                appointments={appointments}
                services={services}
                consultants={consultants}
                systemSettings={systemSettings}
                preSelectedServiceId={bookingServiceId}
                preSelectedConsultantId={bookingConsultantId}
                onBookingComplete={handleBookingComplete}
                onCancel={() => setIsBookingOpen(false)}
              />
            </motion.div>
          ) : currentRole === 'guest' ? (
            <motion.div
              key="guest-landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <LandingPage
                services={services}
                consultants={consultants}
                onStartBooking={handleStartBooking}
                onNavigateToRole={(role) => setCurrentRole(role as any)}
                globalSearchQuery={searchQuery}
              />
            </motion.div>
          ) : currentRole === 'client' ? (
            <motion.div
              key="client-portal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <ClientDashboard
                appointments={appointments}
                invoices={invoices}
                systemSettings={systemSettings}
                services={services}
                consultants={consultants}
                onCancelAppointment={handleCancelAppointment}
                onRescheduleAppointment={handleRescheduleAppointment}
                onAddDocument={handleAddDocument}
                onDownloadInvoice={(inv) => setActiveInvoice(inv)}
                clientProfile={clientProfile}
                onUpdateClientProfile={handleUpdateClientProfile}
              />
            </motion.div>
          ) : currentRole === 'consultant' ? (
            <motion.div
              key="consultant-portal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <ConsultantDashboard
                appointments={appointments}
                consultant={consultants[0]} // Mock first consultant Barrister Ahmed
                services={services}
                onAcceptAppointment={handleAcceptAppointment}
                onRejectAppointment={handleRejectAppointment}
                onAddConsultationNotes={handleAddConsultationNotes}
                onConvertFreeToPaid={handleConvertFreeToPaid}
                onUpdateAvailability={handleUpdateAvailability}
              />
            </motion.div>
          ) : (
            <motion.div
              key="admin-portal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <AdminDashboard
                appointments={appointments}
                services={services}
                consultants={consultants}
                systemSettings={systemSettings}
                auditLogs={auditLogs}
                onUpdateSystemSettings={handleUpdateSettings}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* UNIVERSAL DETAILED PRINTABLE INVOICE MODAL */}
      <AnimatePresence>
        {activeInvoice && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-lg w-full border border-slate-200 shadow-2xl overflow-hidden text-left"
            >
              {/* Header Actions */}
              <div className="bg-slate-900 px-6 py-4 text-white flex justify-between items-center border-b border-slate-800">
                <span className="font-mono text-xs uppercase tracking-wider text-primary-400">Official Receipt Doc</span>
                <div className="flex gap-2">
                  <button
                    onClick={handlePrintInvoice}
                    className="p-1 text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded transition cursor-pointer"
                    title="Print/Save Receipt"
                  >
                    <Printer className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setActiveInvoice(null)}
                    className="p-1 text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded transition cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Printable invoice layout */}
              <div className="p-8 space-y-6 text-xs text-slate-700 font-sans" id="invoice-printable-zone">
                {/* Letterhead */}
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1 text-primary-600">
                      <Scale className="w-6 h-6" />
                      <span className="font-display font-black text-sm">E-Lawyers</span>
                    </div>
                    <p className="text-slate-400 leading-normal">Gulshan Chambers, Tower 9, Road 45, Gulshan 2, Dhaka 1212</p>
                  </div>
                  <div className="text-right space-y-1">
                    <span className="text-lg font-bold font-display text-slate-900">INVOICE</span>
                    <p className="font-mono text-slate-500 font-bold">{activeInvoice.invoiceNumber}</p>
                  </div>
                </div>

                <hr className="border-slate-100" />

                {/* Bill to metadata */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-[9px] text-slate-400 uppercase font-mono block">Bill to Client</span>
                    <p className="font-bold text-slate-900 text-sm mt-0.5">{activeInvoice.clientName}</p>
                    <p className="text-slate-400 mt-0.5">{activeInvoice.clientEmail}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] text-slate-400 uppercase font-mono block">Invoice Particulars</span>
                    <p className="font-semibold text-slate-900 mt-0.5">Date: {activeInvoice.date}</p>
                    <p className="text-slate-400 mt-0.5">Timezone: Asia/Dhaka</p>
                  </div>
                </div>

                {/* Items grid */}
                <div className="border border-slate-100 rounded-lg overflow-hidden">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 text-slate-500 font-mono text-[9px] uppercase font-bold border-b border-slate-100">
                        <th className="p-3">Consultation Service</th>
                        <th className="p-3">Advisor Name</th>
                        <th className="p-3 text-right">Unit Rate</th>
                        <th className="p-3 text-right">Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-600">
                      <tr>
                        <td className="p-3">
                          <p className="font-bold text-slate-900">{activeInvoice.serviceName}</p>
                          <p className="text-[10px] text-slate-400">Enterprise Legal Filing Compliancy Audit</p>
                        </td>
                        <td className="p-3 text-slate-500">{activeInvoice.consultantName}</td>
                        <td className="p-3 text-right font-mono text-slate-900">৳{activeInvoice.subtotal.toLocaleString()}</td>
                        <td className="p-3 text-right font-mono font-bold text-slate-900">৳{activeInvoice.subtotal.toLocaleString()}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Total break down */}
                <div className="flex justify-end">
                  <div className="w-56 space-y-1.5 pt-2 text-right">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Subtotal</span>
                      <span className="font-mono text-slate-800 font-semibold">৳{activeInvoice.subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Govt VAT ({systemSettings.vatRate}%)</span>
                      <span className="font-mono text-slate-800 font-semibold">৳{activeInvoice.tax.toLocaleString()}</span>
                    </div>
                    {activeInvoice.discount > 0 && (
                      <div className="flex justify-between text-emerald-600">
                        <span>Campaign Discount</span>
                        <span className="font-mono">-৳{activeInvoice.discount.toLocaleString()}</span>
                      </div>
                    )}
                    <hr className="border-slate-100" />
                    <div className="flex justify-between font-bold text-sm">
                      <span className="text-slate-900">Total Paid</span>
                      <span className="font-mono text-primary-600 text-base">৳{activeInvoice.total.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Stamp & Notice */}
                <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                  <div className="space-y-1 text-slate-400">
                    <p className="font-semibold">Thank you for your business!</p>
                    <p className="text-[9px] leading-normal font-light">E-Lawyers is a registered legal and business consultancy firm in Bangladesh. Subject to sessional guidelines.</p>
                  </div>
                  
                  {activeInvoice.status === 'paid' ? (
                    <div className="px-4 py-1 bg-emerald-100 text-emerald-800 font-mono font-black border border-emerald-300 text-sm uppercase rounded tracking-wider rotate-[-5deg]">
                      PAID STAMP
                    </div>
                  ) : (
                    <div className="px-4 py-1 bg-amber-100 text-amber-800 font-mono font-black border border-amber-300 text-sm uppercase rounded tracking-wider rotate-[-5deg]">
                      DUE/PENDING
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Premium Toast Notification Popup */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 left-6 z-50 max-w-sm bg-slate-900 border border-slate-800 text-white rounded-xl shadow-2xl p-4 flex items-start gap-3"
          >
            <span className="p-2 bg-emerald-500/20 text-emerald-400 rounded-lg shrink-0">
              <CheckCircle2 className="w-5 h-5 animate-pulse" />
            </span>
            <div className="flex-1 min-w-0 space-y-1">
              <p className="text-xs font-bold font-display text-white">Receipt Secured!</p>
              <p className="text-[11px] text-slate-300 leading-relaxed">{toastMessage}</p>
            </div>
            <button
              onClick={() => setToastMessage(null)}
              className="text-slate-400 hover:text-white transition shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Confetti Explosion Component */}
      <ConfettiEffect active={showConfetti} />
    </div>
  );
}
