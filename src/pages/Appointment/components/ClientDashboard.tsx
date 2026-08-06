import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  Clock, 
  FileText, 
  Download, 
  Trash2, 
  Upload, 
  User, 
  Plus, 
  CheckCircle, 
  AlertTriangle, 
  ChevronRight, 
  ChevronLeft,
  CreditCard,
  MessageSquare,
  FileSpreadsheet,
  ArrowUpRight,
  Info,
  X,
  Search,
  Video,
  VideoOff,
  Mic,
  MicOff,
  Monitor,
  PhoneOff,
  Send,
  Mail,
  Phone,
  Briefcase,
  MapPin,
  Camera,
  Image,
  RefreshCw,
  HelpCircle,
  ChevronDown
} from 'lucide-react';
import { Appointment, AppointmentType, AppointmentStatus, MeetingType, DocumentCategory, DocumentFile, Invoice, SystemSettings, Service, Consultant } from '../types';

const SUPPORT_FAQS = [
  {
    category: 'booking',
    question: 'How do I book a consultation with an advisor?',
    answer: 'To book a consultation, navigate to the Home landing page, scroll to the "Corporate Advisory Chambers" or "Strategic Services" section, choose the specific service and advisor that fits your business needs, and click "Book Consultation". You can select an available date and time slot from the scheduling calendar.'
  },
  {
    category: 'booking',
    question: 'What is the difference between a Free and a Paid consultation?',
    answer: 'Every registered corporate account receives 1 Free consultation credit per month, which applies to initial consultations and RJSC/compliance overview briefs. Highly specialized strategic advisory sessions (e.g. detailed joint venture setup, complex taxation planning, cross-border corporate structure) are categorized as Paid sessions and require a formal payment to secure.'
  },
  {
    category: 'booking',
    question: 'Can I upload files or documents before my consultation begins?',
    answer: 'Yes! We encourage clients to upload any relevant documents beforehand to give advisors a head-start on your case files. You can upload documents directly through the "Secure Vault" tab, or by expanding the specific appointment in the "Client Profile" booking timeline and clicking "Upload File".'
  },
  {
    category: 'rescheduling',
    question: 'How do I reschedule or cancel an existing consultation?',
    answer: 'You can reschedule any upcoming consultation by going to your "Dashboard Overview" tab, locating the appointment in the list, and clicking the "Reschedule" button. Choose your new preferred date and time, then confirm. To cancel, click "Cancel Session" on the same card. Note that cancellations must be done within the allowed window.'
  },
  {
    category: 'rescheduling',
    question: 'What is the deadline for rescheduling a consultation?',
    answer: 'Consultations can be rescheduled up to 2 hours before the scheduled starting time. For high-priority sessions, we recommend rescheduling at least 24 hours in advance to ensure the assigned advisor can re-align their calendar availability.'
  },
  {
    category: 'rescheduling',
    question: 'Are there any rescheduling fees?',
    answer: 'There are absolutely no fees for rescheduling or cancelling consultations. We understand that business priorities can shift rapidly, and we strive to provide complete flexibility for our corporate clients.'
  },
  {
    category: 'payments',
    question: 'What payment methods are supported for paid sessions?',
    answer: 'We support all major payment networks, including bKash, Nagad, Visa, Mastercard, and corporate bank bank-wire transfers. Payments are processed securely via SSLCommerz with full end-to-end encryption.'
  },
  {
    category: 'payments',
    question: 'How do I view, pay, or download invoices?',
    answer: 'Go to the "Paid Appointments" tab in your Client Area. Here you will find a list of all premium sessions. If an invoice is waiting for payment, you can pay directly. You can also click the download icon next to any invoice to save a copy for your corporate accounting records.'
  },
  {
    category: 'payments',
    question: 'Is my financial and corporate payment information secure?',
    answer: 'Yes, absolutely. All billing and transaction information is protected under PCI-DSS Level 1 compliance standards and secured using 256-bit SSL encryption. We never store raw credit card details on our local databases.'
  }
];

interface ClientDashboardProps {
  appointments: Appointment[];
  invoices: Invoice[];
  systemSettings: SystemSettings;
  services: Service[];
  consultants: Consultant[];
  onCancelAppointment: (id: string) => void;
  onRescheduleAppointment: (id: string, newDate: string, newTime: string) => void;
  onAddDocument: (appointmentId: string, newDoc: DocumentFile) => void;
  onDownloadInvoice: (invoice: Invoice) => void;
  clientProfile: {
    name: string;
    phone: string;
    email: string;
    company: string;
    address: string;
    bio: string;
    avatar?: string;
  };
  onUpdateClientProfile: (profile: {
    name: string;
    phone: string;
    email: string;
    company: string;
    address: string;
    bio: string;
    avatar?: string;
  }) => void;
}

export default function ClientDashboard({
  appointments,
  invoices,
  systemSettings,
  services,
  consultants,
  onCancelAppointment,
  onRescheduleAppointment,
  onAddDocument,
  onDownloadInvoice,
  clientProfile: initialClientProfile,
  onUpdateClientProfile
}: ClientDashboardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'summary' | 'free' | 'paid' | 'vault' | 'profile' | 'support'>('overview');
  const [isProfileSummaryModalOpen, setIsProfileSummaryModalOpen] = useState(false);
  
  // Help & Support Local States
  const [faqSearchQuery, setFaqSearchQuery] = useState('');
  const [selectedFaqCategory, setSelectedFaqCategory] = useState<'all' | 'booking' | 'rescheduling' | 'payments'>('all');
  const [expandedFaqId, setExpandedFaqId] = useState<number | null>(null);
  const [ticketCategory, setTicketCategory] = useState('booking');
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketMessage, setTicketMessage] = useState('');
  const [ticketSuccess, setTicketSuccess] = useState(false);
  
  // States for interactive modals / forms
  const [reschedulingId, setReschedulingId] = useState<string | null>(null);
  const [newDate, setNewDate] = useState<string>('2026-07-20');
  const [newTime, setNewTime] = useState<string>('11:00');
  
  const [uploadingAptId, setUploadingAptId] = useState<string | null>(null);
  const [docCategory, setDocCategory] = useState<DocumentCategory>(DocumentCategory.NID);
  const [docName, setDocName] = useState<string>('');

  // Profile fields state
  const [clientProfile, setClientProfile] = useState(initialClientProfile);

  React.useEffect(() => {
    setClientProfile(initialClientProfile);
  }, [initialClientProfile]);

  const [profileSuccess, setProfileSuccess] = useState(false);

  // Camera capture states
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const videoRef = React.useRef<HTMLVideoElement | null>(null);
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const [mediaStream, setMediaStream] = useState<MediaStream | null>(null);
  const [profilePicSuccess, setProfilePicSuccess] = useState(false);

  React.useEffect(() => {
    return () => {
      if (mediaStream) {
        mediaStream.getTracks().forEach(track => track.stop());
      }
    };
  }, [mediaStream]);

  const startCamera = async () => {
    setCameraError(null);
    setIsCameraActive(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 320, height: 320, facingMode: 'user' } 
      });
      setMediaStream(stream);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(err => console.log("Play interrupted", err));
        }
      }, 150);
    } catch (err: any) {
      console.error("Camera access error:", err);
      setCameraError("Camera access denied or unavailable. Please ensure permissions are granted.");
    }
  };

  const stopCamera = () => {
    if (mediaStream) {
      mediaStream.getTracks().forEach(track => track.stop());
      setMediaStream(null);
    }
    setIsCameraActive(false);
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');
      if (context) {
        canvas.width = video.videoWidth || 320;
        canvas.height = video.videoHeight || 320;
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/png');
        
        const updated = { ...clientProfile, avatar: dataUrl };
        setClientProfile(updated);
        onUpdateClientProfile(updated);
        setProfilePicSuccess(true);
        setTimeout(() => setProfilePicSuccess(false), 3000);
        stopCamera();
      }
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target?.result as string;
        if (dataUrl) {
          const updated = { ...clientProfile, avatar: dataUrl };
          setClientProfile(updated);
          onUpdateClientProfile(updated);
          setProfilePicSuccess(true);
          setTimeout(() => setProfilePicSuccess(false), 3000);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Document upload preferences state
  const [docPrefs, setDocPrefs] = useState({
    autoEncrypt: true,
    preferredFormat: 'pdf', // 'pdf' | 'docx' | 'img' | 'any'
    notifyOnSuccess: true,
    retentionDays: 180, // 30, 90, 180, 365, or 0 (forever)
    defaultCategory: DocumentCategory.COMPANY_DOCUMENT
  });
  const [prefsSuccess, setPrefsSuccess] = useState(false);

  // Filter state for total appointment history
  const [historyFilter, setHistoryFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [historySortOrder, setHistorySortOrder] = useState<'desc' | 'asc'>('desc');
  const [expandedAptId, setExpandedAptId] = useState<string | null>(null);

  // Local notification countdown & simulation states
  const [currentTime, setCurrentTime] = useState(new Date());
  const [simulatedApt, setSimulatedApt] = useState<Appointment | null>(null);

  // Calendar view states
  const [scheduleViewMode, setScheduleViewMode] = useState<'list' | 'calendar'>('list');
  const [currentCalendarMonth, setCurrentCalendarMonth] = useState<Date>(new Date(2026, 6, 1)); // Default to July 2026 for consistent demo
  const [selectedCalendarDate, setSelectedCalendarDate] = useState<string | null>(null);

  // Live video call states
  const [isCallActive, setIsCallActive] = useState(false);
  const [micEnabled, setMicEnabled] = useState(true);
  const [videoEnabled, setVideoEnabled] = useState(true);
  const [screenSharing, setScreenSharing] = useState(false);
  const [meetingTimeElapsed, setMeetingTimeElapsed] = useState(0);
  const [newMessageText, setNewMessageText] = useState('');
  const [meetingMessages, setMeetingMessages] = useState<Array<{ sender: string; text: string; time: string }>>([]);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  React.useEffect(() => {
    let callTimer: NodeJS.Timeout | null = null;
    if (isCallActive) {
      setMeetingTimeElapsed(0);
      setMeetingMessages([
        { 
          sender: 'Advisor', 
          text: `Hello Mahmudul, thank you for joining! I've opened your corporate consultation file. How can I help you today?`, 
          time: '00:01' 
        }
      ]);
      callTimer = setInterval(() => {
        setMeetingTimeElapsed(prev => prev + 1);
      }, 1000);
    }
    return () => {
      if (callTimer) clearInterval(callTimer);
    };
  }, [isCallActive]);

  const startSimulation = (minutesFromNow: number) => {
    const simulatedDate = new Date(Date.now() + minutesFromNow * 60 * 1000);
    const dateStr = simulatedDate.toISOString().split('T')[0];
    const hours = String(simulatedDate.getHours()).padStart(2, '0');
    const minutes = String(simulatedDate.getMinutes()).padStart(2, '0');
    const timeStr = `${hours}:${minutes}`;

    const newSimApt: Appointment = {
      id: 'apt-sim',
      type: AppointmentType.PAID,
      serviceId: 'srv-1',
      consultantId: 'con-1',
      meetingType: MeetingType.VIDEO,
      date: dateStr,
      timeSlot: timeStr,
      clientInfo: {
        name: clientProfile.name,
        phone: clientProfile.phone,
        email: clientProfile.email,
        companyName: clientProfile.company,
        address: clientProfile.address,
        subject: 'Strategic Corporate Expansion consultation',
        description: 'Simulated high-priority video consultation.',
        clientBio: clientProfile.bio
      },
      documents: [],
      status: AppointmentStatus.CONFIRMED,
    };
    
    setSimulatedApt(newSimApt);
  };

  const handleSendMeetingMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessageText.trim()) return;

    const formatTime = (totalSecs: number) => {
      const m = String(Math.floor(totalSecs / 60)).padStart(2, '0');
      const s = String(totalSecs % 60).padStart(2, '0');
      return `${m}:${s}`;
    };

    const userMsg = {
      sender: 'You',
      text: newMessageText,
      time: formatTime(meetingTimeElapsed)
    };

    setMeetingMessages(prev => [...prev, userMsg]);
    setNewMessageText('');

    setTimeout(() => {
      const advisorReplies = [
        "That's a very good question regarding the RJSC registration timeline. Usually, name clearance takes 1-2 business days.",
        "Yes, absolutely. We'll draft the Memorandum and Articles of Association based on these specifications.",
        "Regarding the VAT rate, standard VAT is 15% but certain services/goods enjoy reduced rates or exemptions. I will make a note of this for your filing.",
        "For corporate tax, since your company is a non-publicly traded entity, the tax rate for FY 2026 is 27.5% as per recent regulations.",
        "I'll prepare the final draft file and upload it directly into your Secure Vault. You will be able to review and sign it.",
        "I have marked this in our firm logs. Let's schedule a follow-up session as soon as you have the NIDs and bank certificates ready!"
      ];
      const randomReply = advisorReplies[Math.floor(Math.random() * advisorReplies.length)];
      setMeetingMessages(prev => [...prev, {
        sender: 'Advisor',
        text: randomReply,
        time: formatTime(meetingTimeElapsed + 2)
      }]);
    }, 1500);
  };

  const parseAppointmentDateTime = (dateStr: string, timeStr: string) => {
    const [year, month, day] = dateStr.split('-').map(Number);
    const [hours, minutes] = timeStr.split(':').map(Number);
    return new Date(year, month - 1, day, hours, minutes, 0);
  };

  const formatCountdown = (ms: number) => {
    if (ms < 0) {
      const minsPast = Math.floor(Math.abs(ms) / 60000);
      return `Ongoing (started ${minsPast}m ago)`;
    }
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const parts = [];
    if (hours > 0) parts.push(`${hours}h`);
    if (minutes > 0 || hours > 0) parts.push(`${minutes}m`);
    parts.push(`${seconds}s`);

    return parts.join(' ');
  };

  // Filter client's specific appointments
  const clientAppointments = appointments.filter(
    apt => apt.clientInfo.email.toLowerCase() === clientProfile.email.toLowerCase()
  );

  const clientAppointmentsWithSim = simulatedApt 
    ? [simulatedApt, ...clientAppointments] 
    : clientAppointments;

  const getIsWithin24Hours = (apt: Appointment) => {
    try {
      const aptTime = parseAppointmentDateTime(apt.date, apt.timeSlot);
      const diffMs = aptTime.getTime() - currentTime.getTime();
      // Within 24 hours (86,400,000 ms) and is either in the future or ongoing (up to 1 hour past)
      return diffMs >= -3600000 && diffMs <= 86400000;
    } catch {
      return false;
    }
  };

  const reminderAppointments = clientAppointmentsWithSim.filter(
    apt => 
      getIsWithin24Hours(apt) && 
      apt.status !== AppointmentStatus.COMPLETED && 
      apt.status !== AppointmentStatus.CANCELLED
  );

  // Unified appointment history filtering
  const filteredHistory = clientAppointmentsWithSim.filter(apt => {
    const matchesStatus = historyFilter === 'all' || apt.status.toLowerCase() === historyFilter.toLowerCase();
    if (!matchesStatus) return false;

    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase().trim();

    const service = services.find(s => s.id === apt.serviceId);
    const consultant = consultants.find(c => c.id === apt.consultantId);

    const matchesService = service ? service.name.toLowerCase().includes(query) : false;
    const matchesConsultant = consultant ? consultant.name.toLowerCase().includes(query) : false;

    return matchesService || matchesConsultant;
  });

  const freeAppointments = clientAppointmentsWithSim.filter(apt => apt.type === AppointmentType.FREE);
  const paidAppointments = clientAppointmentsWithSim.filter(apt => apt.type === AppointmentType.PAID);

  // Compute stat metrics
  const stats = {
    upcomingCount: clientAppointmentsWithSim.filter(
      apt => apt.status === AppointmentStatus.CONFIRMED || apt.status === AppointmentStatus.APPROVED || apt.status === AppointmentStatus.RESCHEDULED
    ).length,
    completedCount: clientAppointmentsWithSim.filter(apt => apt.status === AppointmentStatus.COMPLETED).length,
    pendingPayment: clientAppointmentsWithSim.filter(apt => apt.status === AppointmentStatus.WAITING_PAYMENT).length,
    totalDocuments: clientAppointmentsWithSim.reduce((sum, apt) => sum + (apt.documents?.length || 0), 0)
  };

  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateClientProfile(clientProfile);
    setProfileSuccess(true);
    setTimeout(() => setProfileSuccess(false), 3000);
  };

  const handlePrefsUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setPrefsSuccess(true);
    setTimeout(() => setPrefsSuccess(false), 3000);
  };

  const handleUploadDocument = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docName || !uploadingAptId) return;

    const newDoc: DocumentFile = {
      id: `doc-${Date.now()}`,
      name: docName.endsWith('.pdf') || docName.endsWith('.docx') || docName.endsWith('.png') ? docName : `${docName}.pdf`,
      category: docCategory,
      fileSize: '450 KB',
      uploadDate: new Date().toISOString().split('T')[0],
      fileType: docName.split('.').pop() || 'pdf'
    };

    onAddDocument(uploadingAptId, newDoc);
    setUploadingAptId(null);
    setDocName('');
    alert('Document added to appointment folder successfully!');
  };

  // Find the single closest upcoming/ongoing approved or confirmed appointment
  const activeAndSimulatedAppointments = simulatedApt 
    ? [simulatedApt, ...clientAppointments] 
    : clientAppointments;

  const validUpcoming = activeAndSimulatedAppointments.filter(apt => {
    if (apt.status !== AppointmentStatus.CONFIRMED && apt.status !== AppointmentStatus.APPROVED && apt.status !== AppointmentStatus.RESCHEDULED) {
      return false;
    }
    const aptTime = parseAppointmentDateTime(apt.date, apt.timeSlot);
    // Keep in the countdown list if the meeting hasn't ended yet (duration 60 mins)
    const endAptTime = new Date(aptTime.getTime() + 60 * 60 * 1000);
    return endAptTime.getTime() > currentTime.getTime();
  });

  const sortedUpcoming = [...validUpcoming].sort((a, b) => {
    const timeA = parseAppointmentDateTime(a.date, a.timeSlot).getTime();
    const timeB = parseAppointmentDateTime(b.date, b.timeSlot).getTime();
    return timeA - timeB;
  });

  const nextApt = sortedUpcoming[0] || null;

  let nextAptDiffMs = 0;
  let isWithinFiveMinutes = false;

  if (nextApt) {
    const aptTime = parseAppointmentDateTime(nextApt.date, nextApt.timeSlot);
    nextAptDiffMs = aptTime.getTime() - currentTime.getTime();
    
    // Starts in <= 5 minutes (300,000 ms), and hasn't ended (hasn't passed more than 60 mins: -3,600,000 ms)
    isWithinFiveMinutes = nextAptDiffMs <= 5 * 60 * 1000 && nextAptDiffMs > -60 * 60 * 1000;
  }

  return (
    <div id="client-dashboard-root" className="max-w-7xl mx-auto px-6 sm:px-8 py-10 space-y-10">
      {/* Welcome Banner */}
      <div className="bg-slate-800 rounded-2xl p-8 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-md border border-slate-750">
        <div className="space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 font-mono">Registered Client Area</span>
          <h1 className="text-3xl font-display font-bold tracking-tight">Welcome back, {clientProfile.name}</h1>
          <p className="text-xs text-slate-300 font-light">Account ID: <span className="font-mono text-indigo-300">CLI-88219-DH</span> • Member since 2026</p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex gap-4">
            <div className="p-4 bg-slate-900 border border-slate-700 rounded-xl text-center min-w-[110px] shadow-sm">
              <span className="text-[10px] text-slate-400 font-mono font-bold uppercase block tracking-wider">Free Quota</span>
              <span className="text-lg font-bold text-white font-mono mt-1 block">1 / Month</span>
            </div>
            <div className="p-4 bg-slate-900 border border-slate-700 rounded-xl text-center min-w-[110px] shadow-sm">
              <span className="text-[10px] text-slate-400 font-mono font-bold uppercase block tracking-wider">Streak State</span>
              <span className="text-lg font-bold text-emerald-400 font-mono mt-1 block">Active</span>
            </div>
          </div>

          <button
            id="view-profile-summary-modal-trigger-btn"
            onClick={() => setIsProfileSummaryModalOpen(true)}
            className="px-5 py-4 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition duration-200 cursor-pointer shadow-lg hover:shadow-indigo-950/20 flex items-center justify-center gap-2 uppercase tracking-wider font-sans self-stretch"
          >
            <User className="w-4 h-4" />
            Profile Summary
          </button>
        </div>
      </div>

      {/* LOCAL NOTIFICATION SYSTEM & TIMER COUNTDOWN */}
      <div id="local-notification-system" className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow transition duration-200 space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-start gap-3">
            <div className={`p-3 rounded-xl ${isWithinFiveMinutes ? 'bg-rose-50 text-rose-600 animate-pulse' : 'bg-indigo-50 text-indigo-600'}`}>
              {isWithinFiveMinutes ? <Video className="w-6 h-6" /> : <Clock className="w-6 h-6" />}
            </div>
            <div className="space-y-1">
              <h3 className="font-display font-bold text-slate-900 text-sm sm:text-base flex items-center gap-2">
                {isWithinFiveMinutes ? (
                  <span className="flex items-center gap-1.5 text-rose-600 font-extrabold animate-pulse">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-600 animate-ping" /> Live Consultation Ready
                  </span>
                ) : (
                  "Next Scheduled Consultation"
                )}
              </h3>
              {nextApt ? (
                <div className="text-xs text-slate-500 space-y-0.5">
                  <p>Subject: <span className="font-bold text-slate-700">{nextApt.clientInfo.subject}</span></p>
                  <p>Advisor: <span className="font-bold text-slate-700">{
                    consultants.find(c => c.id === nextApt.consultantId)?.name || 'Barrister Ahmed'
                  }</span> ({nextApt.meetingType === MeetingType.VIDEO ? 'Video Consultation' : nextApt.meetingType})</p>
                </div>
              ) : (
                <p className="text-xs text-slate-400">
                  No active upcoming appointments scheduled. Book one on the homepage or start a test simulation below.
                </p>
              )}
            </div>
          </div>

          {nextApt && (
            <div className="flex flex-col sm:items-end justify-center w-full sm:w-auto">
              {isWithinFiveMinutes ? (
                <div className="flex flex-col sm:items-end gap-2 w-full">
                  <span className="text-[10px] uppercase font-mono font-extrabold tracking-wider text-rose-600 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
                    Started or starts in: {formatCountdown(nextAptDiffMs)}
                  </span>
                  <button
                    onClick={() => setIsCallActive(true)}
                    id="join-meeting-btn"
                    className="w-full sm:w-auto px-6 py-2.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow-lg hover:shadow-rose-100 transition duration-150 flex items-center justify-center gap-2 uppercase tracking-wider cursor-pointer font-sans"
                  >
                    <Video className="w-4 h-4" />
                    Join Meeting Now
                  </button>
                </div>
              ) : (
                <div className="flex flex-col sm:items-end gap-1">
                  <span className="text-[10px] text-slate-400 uppercase font-mono font-bold tracking-wider">Starts In</span>
                  <span className="text-lg font-bold font-mono text-indigo-600 bg-indigo-50/50 px-3 py-1 rounded-lg border border-indigo-100/40">
                    {formatCountdown(nextAptDiffMs)}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* SIMULATOR ASSIST BAR */}
        <div className="pt-4 border-t border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="px-2 py-0.5 bg-amber-50 text-amber-700 border border-amber-200/50 rounded text-[9px] font-mono font-extrabold uppercase tracking-wide">Developer Sim Utility</span>
            <span className="text-[10px] text-slate-400">Test the countdown and high-fidelity call room instantly:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => startSimulation(3.5)}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-bold rounded-lg transition cursor-pointer"
            >
              ⏱️ Simulate Call (Starts in 3m)
            </button>
            <button
              onClick={() => startSimulation(-1)}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-bold rounded-lg transition cursor-pointer"
            >
              🟢 Simulate Live Meeting (Join immediately)
            </button>
            <button
              onClick={() => {
                // Simulate an appointment scheduled exactly 23 hours and 30 minutes from now (which is < 24 hours)
                const reminderDate = new Date(Date.now() + 23.5 * 60 * 60 * 1000);
                const dateStr = reminderDate.toISOString().split('T')[0];
                const hours = String(reminderDate.getHours()).padStart(2, '0');
                const minutes = String(reminderDate.getMinutes()).padStart(2, '0');
                const timeStr = `${hours}:${minutes}`;

                const newSimApt: Appointment = {
                  id: 'apt-sim-24h',
                  type: AppointmentType.PAID,
                  serviceId: 'srv-1',
                  consultantId: 'con-1',
                  meetingType: MeetingType.VIDEO,
                  date: dateStr,
                  timeSlot: timeStr,
                  clientInfo: {
                    name: clientProfile.name,
                    phone: clientProfile.phone,
                    email: clientProfile.email,
                    companyName: clientProfile.company,
                    address: clientProfile.address,
                    subject: 'Strategic Corporate Joint-Venture Advisory',
                    description: 'This is a simulated high-priority meeting positioned exactly 23.5 hours from now to verify the 24-hour automatic Email & SMS reminder notifications.',
                    clientBio: clientProfile.bio
                  },
                  documents: [],
                  status: AppointmentStatus.CONFIRMED,
                };
                setSimulatedApt(newSimApt);
              }}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-bold rounded-lg transition cursor-pointer"
            >
              📬 Simulate 24h Reminder (Appt in 23h)
            </button>
            {simulatedApt && (
              <button
                onClick={() => setSimulatedApt(null)}
                className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 text-[10px] font-bold rounded-lg transition cursor-pointer"
              >
                🗑️ Clear Simulation
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Upcoming Consultations', value: stats.upcomingCount, color: 'text-indigo-600 bg-indigo-50 border-indigo-100' },
          { label: 'Completed Case Vets', value: stats.completedCount, color: 'text-emerald-600 bg-emerald-50 border-emerald-100' },
          { label: 'Pending Invoice Bills', value: stats.pendingPayment, color: 'text-amber-600 bg-amber-50 border-amber-100' },
          { label: 'Vault Document Files', value: stats.totalDocuments, color: 'text-purple-600 bg-purple-50 border-purple-100' }
        ].map((card, i) => (
          <div key={i} className="bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between h-40">
            <span className="text-[10px] text-slate-500 font-bold tracking-wider uppercase font-mono">{card.label}</span>
            <div className="flex justify-between items-baseline mt-4">
              <span className="text-4xl font-display font-black tracking-tight text-slate-800 font-mono">{card.value}</span>
              <span className={`px-2.5 py-1 rounded text-[9px] font-bold tracking-wider uppercase font-mono ${card.color}`}>Active</span>
            </div>
          </div>
        ))}
      </div>

      {/* Tab Navigation */}
      <div className="flex border-b border-slate-200 overflow-x-auto whitespace-nowrap pb-0.5">
        {[
          { id: 'overview', label: 'Dashboard Overview' },
          { id: 'summary', label: 'Profile Summary' },
          { id: 'free', label: 'Free Appointments' },
          { id: 'paid', label: 'Paid Appointments' },
          { id: 'vault', label: 'Secure Vault' },
          { id: 'profile', label: 'Client Profile' },
          { id: 'support', label: 'Help & Support' }
        ].map((tab) => (
          <button
            key={tab.id}
            id={`tab-btn-${tab.id}`}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-6 py-4 text-xs sm:text-sm font-semibold border-b-2 transition duration-300 cursor-pointer ${
              activeTab === tab.id 
                ? 'border-indigo-600 text-indigo-600 font-bold' 
                : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="min-h-[300px]">
        {/* TAB: PROFILE SUMMARY */}
        {activeTab === 'summary' && (
          <motion.div 
            initial={{ opacity: 0, y: 15 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="space-y-8"
          >
            {/* Upper grid for basic contact and stats */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Contact Details Column */}
              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-md transition duration-300 space-y-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-2xl">
                      <User className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-slate-900 text-sm sm:text-base">Client Contact Details</h4>
                      <p className="text-[11px] text-slate-400">Primary corporate profile on record</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setActiveTab('profile')}
                    className="px-3.5 py-1.5 border border-indigo-100 text-indigo-650 hover:bg-indigo-50 text-[10px] font-bold rounded-xl font-mono uppercase tracking-wider transition cursor-pointer"
                  >
                    Edit Info
                  </button>
                </div>

                <div className="grid sm:grid-cols-2 gap-6 text-xs">
                  <div className="space-y-1.5 bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider font-mono flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-indigo-500" /> Full Representative Name
                    </span>
                    <p className="text-sm font-bold text-slate-800">{clientProfile.name}</p>
                  </div>

                  <div className="space-y-1.5 bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider font-mono flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5 text-indigo-500" /> Professional Email
                    </span>
                    <p className="text-sm font-bold text-slate-800 font-mono truncate">{clientProfile.email}</p>
                  </div>

                  <div className="space-y-1.5 bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider font-mono flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-indigo-500" /> Phone Contact Number
                    </span>
                    <p className="text-sm font-bold text-slate-800 font-mono">{clientProfile.phone}</p>
                  </div>

                  <div className="space-y-1.5 bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider font-mono flex items-center gap-1">
                      <Briefcase className="w-3.5 h-3.5 text-indigo-500" /> Company / Institution
                    </span>
                    <p className="text-sm font-bold text-slate-800 truncate">{clientProfile.company || 'Not Specified'}</p>
                  </div>

                  <div className="sm:col-span-2 space-y-1.5 bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider font-mono flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-indigo-500" /> Business Office Address
                    </span>
                    <p className="text-sm font-bold text-slate-800 leading-relaxed">{clientProfile.address || 'Not Specified'}</p>
                  </div>
                </div>
              </div>

              {/* Statistical Summary Column */}
              <div className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-md transition duration-300 flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex items-center gap-3 border-b border-slate-100 pb-4 mb-6">
                    <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-2xl">
                      <FileSpreadsheet className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-slate-900 text-sm sm:text-base">Consultation Statistics</h4>
                      <p className="text-[11px] text-slate-400">Real-time engagement telemetry</p>
                    </div>
                  </div>

                  {/* 3 Stats Rows / Cards */}
                  <div className="space-y-4">
                    {/* Stat: Upcoming */}
                    <div className="flex items-center justify-between p-4 bg-indigo-50/40 rounded-2xl border border-indigo-100/50">
                      <div className="flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse" />
                        <div>
                          <p className="text-xs font-bold text-slate-850">Upcoming Appointments</p>
                          <p className="text-[10px] text-slate-400">Scheduled or Pending</p>
                        </div>
                      </div>
                      <span className="text-2xl font-black font-mono text-indigo-700 bg-white px-3 py-1 rounded-xl shadow-sm border border-indigo-100">{
                        clientAppointments.filter(apt => 
                          apt.status === AppointmentStatus.APPROVED || 
                          apt.status === AppointmentStatus.CONFIRMED ||
                          apt.status === AppointmentStatus.PENDING ||
                          apt.status === AppointmentStatus.RESCHEDULED
                        ).length
                      }</span>
                    </div>

                    {/* Stat: Completed */}
                    <div className="flex items-center justify-between p-4 bg-emerald-50/40 rounded-2xl border border-emerald-100/50">
                      <div className="flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                        <div>
                          <p className="text-xs font-bold text-slate-850">Completed Case Vets</p>
                          <p className="text-[10px] text-slate-400">Consulted & Vetted</p>
                        </div>
                      </div>
                      <span className="text-2xl font-black font-mono text-emerald-700 bg-white px-3 py-1 rounded-xl shadow-sm border border-emerald-100">{
                        clientAppointments.filter(apt => apt.status === AppointmentStatus.COMPLETED).length
                      }</span>
                    </div>

                    {/* Stat: Cancelled */}
                    <div className="flex items-center justify-between p-4 bg-rose-50/40 rounded-2xl border border-rose-100/50">
                      <div className="flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full bg-rose-400" />
                        <div>
                          <p className="text-xs font-bold text-slate-850">Cancelled Bookings</p>
                          <p className="text-[10px] text-slate-400">Revoked or Declined</p>
                        </div>
                      </div>
                      <span className="text-2xl font-black font-mono text-rose-700 bg-white px-3 py-1 rounded-xl shadow-sm border border-rose-100">{
                        clientAppointments.filter(apt => apt.status === AppointmentStatus.CANCELLED).length
                      }</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100/60 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Advisory Registry: <strong className="font-mono text-slate-700 font-bold">{clientAppointments.length} Total</strong></span>
                  <span className="font-mono uppercase text-indigo-600 font-extrabold tracking-wider bg-indigo-50/60 px-2 py-0.5 rounded">Compliance Ready</span>
                </div>
              </div>

            </div>

            {/* Stored Client Bio & Corporate Background Card */}
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8 hover:shadow-sm transition duration-300 relative overflow-hidden">
              <div className="absolute -bottom-8 -right-8 text-indigo-100/35 select-none pointer-events-none">
                <FileText className="w-32 h-32" />
              </div>
              
              <div className="relative z-10 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/60 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-indigo-600 text-white rounded text-[10px] font-mono font-bold uppercase tracking-wider">Stored dossier context</span>
                    <h4 className="font-display font-black text-slate-900 text-sm sm:text-base">Client Background Bio & Status Brief</h4>
                  </div>
                  <button 
                    onClick={() => setActiveTab('profile')}
                    className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 cursor-pointer hover:underline"
                  >
                    Modify Background Bio &rarr;
                  </button>
                </div>

                <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/70 shadow-inner">
                  {clientProfile.bio ? (
                    <blockquote className="text-slate-700 font-sans italic text-sm sm:text-base leading-relaxed pl-4 border-l-4 border-indigo-500 bg-slate-50/20 py-2">
                      "{clientProfile.bio}"
                    </blockquote>
                  ) : (
                    <div className="text-center py-6">
                      <p className="text-slate-400 italic text-xs leading-relaxed">"No background bio or company description has been stored on your profile yet."</p>
                      <button
                        onClick={() => setActiveTab('profile')}
                        className="mt-3 px-4 py-2 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 text-xs font-bold rounded-xl transition cursor-pointer"
                      >
                        Add Company Bio Now
                      </button>
                    </div>
                  )}
                </div>

                <div className="text-[10px] text-slate-400 flex items-center gap-1.5 leading-relaxed">
                  <Info className="w-3.5 h-3.5 shrink-0 text-indigo-400" />
                  <p>Our partner advisors, legal experts, and chartered accountants review your background bio beforehand to provide high-fidelity tailored consultations.</p>
                </div>
              </div>
            </div>

          </motion.div>
        )}

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid lg:grid-cols-3 gap-8">
            {/* Left Col: Next Pending Actions */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-md transition-all duration-250 space-y-6">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center pb-4 border-b border-slate-100 gap-3">
                  <div>
                    <h3 className="font-display font-bold text-slate-800 text-sm uppercase tracking-wider">Upcoming Schedule</h3>
                    <p className="text-[10px] text-slate-400 font-mono mt-0.5">Live Sync Queue</p>
                  </div>
                  
                  {/* List vs Monthly Calendar View Toggle */}
                  <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200 self-start sm:self-auto">
                    <button
                      onClick={() => setScheduleViewMode('list')}
                      className={`px-3 py-1 text-[11px] font-bold transition duration-150 cursor-pointer rounded-lg ${
                        scheduleViewMode === 'list'
                          ? 'bg-white text-indigo-600 shadow-sm'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      List View
                    </button>
                    <button
                      onClick={() => {
                        setScheduleViewMode('calendar');
                        // Pre-select today's date or the first appointment's date in this view if none is selected
                        const upcoming = clientAppointments.filter(apt => apt.status !== AppointmentStatus.COMPLETED && apt.status !== AppointmentStatus.CANCELLED);
                        if (!selectedCalendarDate) {
                          if (upcoming.length > 0) {
                            setSelectedCalendarDate(upcoming[0].date);
                          } else {
                            setSelectedCalendarDate('2026-07-17'); // Fallback to current local date
                          }
                        }
                      }}
                      className={`px-3 py-1 text-[11px] font-bold transition duration-150 cursor-pointer rounded-lg ${
                        scheduleViewMode === 'calendar'
                          ? 'bg-white text-indigo-600 shadow-sm'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      Monthly Calendar
                    </button>
                  </div>
                </div>

                {scheduleViewMode === 'list' ? (
                  /* ORIGINAL LIST VIEW */
                  clientAppointmentsWithSim.filter(apt => apt.status !== AppointmentStatus.COMPLETED && apt.status !== AppointmentStatus.CANCELLED).length === 0 ? (
                    <div className="p-12 text-center text-slate-400 text-xs font-light">
                      No upcoming consult schedules. Book an appointment from the landing home page!
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {clientAppointmentsWithSim
                        .filter(apt => apt.status !== AppointmentStatus.COMPLETED && apt.status !== AppointmentStatus.CANCELLED)
                        .map((apt) => {
                          const isWithin24h = getIsWithin24Hours(apt);
                          return (
                            <div 
                              key={apt.id} 
                              className={`p-6 border rounded-2xl transition duration-200 space-y-4 shadow-sm ${
                                isWithin24h 
                                  ? 'bg-indigo-50/45 border-indigo-200 hover:border-indigo-300 hover:bg-indigo-50/65 shadow-indigo-100/40' 
                                  : 'bg-slate-50/60 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                              }`}
                            >
                              <div className="flex justify-between items-start">
                                <div>
                                  <div className="flex flex-wrap gap-2 items-center mb-1.5">
                                    <span className={`px-2.5 py-1 rounded text-[9px] font-extrabold uppercase font-mono tracking-wider ${
                                      apt.type === AppointmentType.FREE ? 'bg-indigo-100 text-indigo-700 border border-indigo-200' : 'bg-amber-100 text-amber-700 border border-amber-200'
                                    }`}>
                                      {apt.type} Session
                                    </span>
                                    {isWithin24h && (
                                      <span className="px-2.5 py-1 bg-amber-100 text-amber-800 border border-amber-200 rounded text-[9px] font-bold font-mono uppercase tracking-wide flex items-center gap-1 animate-pulse shadow-sm">
                                        ⏰ Reminder: Upcoming Session
                                      </span>
                                    )}
                                  </div>
                                  <span className="text-xs font-bold text-slate-400 font-mono block mt-1">ID: {apt.id}</span>
                                  <h4 className="font-bold text-slate-800 text-base mt-2">Service: {apt.clientInfo.subject}</h4>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-wide capitalize font-mono ${
                                  apt.status === AppointmentStatus.CONFIRMED || apt.status === AppointmentStatus.APPROVED ? 'bg-emerald-100 text-emerald-800 border border-emerald-200/50' : 
                                  apt.status === AppointmentStatus.PENDING ? 'bg-amber-100 text-amber-800 border border-amber-200/50' : 'bg-slate-200 text-slate-700 border border-slate-300/50'
                                }`}>
                                  {apt.status}
                                </span>
                              </div>

                              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs text-slate-500 font-light border-t border-slate-200/60 pt-4">
                                <div>
                                  <span className="text-[10px] text-slate-400 uppercase font-mono font-bold block">Scheduled Date</span>
                                  <span className="font-semibold text-slate-800 mt-0.5 block">{apt.date}</span>
                                </div>
                                <div>
                                  <span className="text-[10px] text-slate-400 uppercase font-mono font-bold block">Chamber Time</span>
                                  <span className="font-semibold text-slate-800 mt-0.5 block">{apt.timeSlot}</span>
                                </div>
                                <div>
                                  <span className="text-[10px] text-slate-400 uppercase font-mono font-bold block">Meeting Medium</span>
                                  <span className="font-semibold text-slate-800 capitalize mt-0.5 block">{apt.meetingType}</span>
                                </div>
                                <div>
                                  <span className="text-[10px] text-slate-400 uppercase font-mono font-bold block">Client Folder</span>
                                  <span className="font-semibold text-slate-800 underline mt-0.5 block">{apt.documents.length} Files</span>
                                </div>
                              </div>

                              <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-200/40">
                                <button
                                  onClick={() => setUploadingAptId(apt.id)}
                                  className="px-4 py-2 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl cursor-pointer transition shadow-sm hover:shadow"
                                >
                                  + Annex Document
                                </button>
                                <button
                                  onClick={() => {
                                    setReschedulingId(apt.id);
                                    setNewDate(apt.date);
                                    setNewTime(apt.timeSlot);
                                  }}
                                  className="px-4 py-2 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl cursor-pointer transition shadow-sm hover:shadow"
                                >
                                  Reschedule Slot
                                </button>
                                <button
                                  onClick={() => {
                                    if (confirm('Are you absolutely sure you want to cancel this appointment request?')) {
                                      if (apt.id.startsWith('apt-sim')) {
                                        setSimulatedApt(null);
                                      } else {
                                        onCancelAppointment(apt.id);
                                      }
                                    }
                                  }}
                                  className="px-4 py-2 bg-red-50 hover:bg-red-100 border border-red-100 text-red-600 text-xs font-bold rounded-xl cursor-pointer transition shadow-sm hover:shadow"
                                >
                                  Cancel Booking
                                </button>
                              </div>
                            </div>
                          );
                        })}
                    </div>
                  )
                ) : (
                  /* MONTHLY CALENDAR VIEW */
                  <div className="space-y-6">
                    {/* Month Picker Header */}
                    <div className="flex items-center justify-between bg-slate-50 p-4 rounded-2xl border border-slate-150">
                      <button
                        onClick={() => setCurrentCalendarMonth(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1))}
                        className="p-2 hover:bg-slate-200 text-slate-600 rounded-xl transition cursor-pointer"
                        title="Previous Month"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <h4 className="font-display font-black text-slate-800 text-sm sm:text-base">
                        {currentCalendarMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
                      </h4>
                      <button
                        onClick={() => setCurrentCalendarMonth(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1))}
                        className="p-2 hover:bg-slate-200 text-slate-600 rounded-xl transition cursor-pointer"
                        title="Next Month"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Calendar Grid (Days of Week + Days of Month) */}
                    <div className="space-y-2">
                      {/* Weekday headers */}
                      <div className="grid grid-cols-7 text-center text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">
                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                          <div key={day} className="py-1">{day}</div>
                        ))}
                      </div>

                      {/* Day cells */}
                      <div className="grid grid-cols-7 gap-1.5">
                        {(() => {
                          const year = currentCalendarMonth.getFullYear();
                          const month = currentCalendarMonth.getMonth();
                          const firstDay = new Date(year, month, 1);
                          const startDayOfWeek = firstDay.getDay();
                          const daysInMonth = new Date(year, month + 1, 0).getDate();
                          const prevMonthDays = new Date(year, month, 0).getDate();
                          
                          const cells: { date: Date; isCurrentMonth: boolean }[] = [];
                          
                          // Padding previous month
                          for (let i = startDayOfWeek - 1; i >= 0; i--) {
                            cells.push({
                              date: new Date(year, month - 1, prevMonthDays - i),
                              isCurrentMonth: false
                            });
                          }
                          
                          // Current month days
                          for (let i = 1; i <= daysInMonth; i++) {
                            cells.push({
                              date: new Date(year, month, i),
                              isCurrentMonth: true
                            });
                          }
                          
                          // Padding next month to fill standard 42 cell grid (6 rows)
                          const remaining = 42 - cells.length;
                          for (let i = 1; i <= remaining; i++) {
                            cells.push({
                              date: new Date(year, month + 1, i),
                              isCurrentMonth: false
                            });
                          }

                          return cells.map((cell, index) => {
                            const cellFormatted = `${cell.date.getFullYear()}-${String(cell.date.getMonth() + 1).padStart(2, '0')}-${String(cell.date.getDate()).padStart(2, '0')}`;
                            const isToday = cellFormatted === '2026-07-17'; // Match current local date
                            const isSelected = cellFormatted === selectedCalendarDate;
                            
                            // Check appointments for this cell
                            const dayApts = clientAppointmentsWithSim.filter(apt => 
                              apt.date === cellFormatted && 
                              apt.status !== AppointmentStatus.COMPLETED && 
                              apt.status !== AppointmentStatus.CANCELLED
                            );

                            return (
                              <button
                                key={index}
                                onClick={() => setSelectedCalendarDate(cellFormatted)}
                                className={`aspect-square p-1.5 rounded-xl border transition-all duration-150 flex flex-col justify-between items-start cursor-pointer relative ${
                                  cell.isCurrentMonth 
                                    ? isSelected
                                      ? 'bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-100 z-10'
                                      : isToday
                                        ? 'bg-indigo-50/50 border-indigo-400 text-indigo-900 font-bold'
                                        : 'bg-white border-slate-150 text-slate-800 hover:border-slate-300'
                                    : isSelected
                                      ? 'bg-indigo-500 border-indigo-500 text-white shadow-sm z-10'
                                      : 'bg-slate-50 border-slate-100 text-slate-300 hover:bg-slate-100/50'
                                }`}
                              >
                                <span className={`text-[10px] font-mono font-bold ${isSelected ? 'text-white' : cell.isCurrentMonth ? 'text-slate-700' : 'text-slate-300'}`}>
                                  {cell.date.getDate()}
                                </span>

                                {/* Appointment Indicators */}
                                {dayApts.length > 0 && (
                                  <div className="w-full flex justify-end gap-1 mt-auto">
                                    {dayApts.map((apt, aptIdx) => (
                                      <span 
                                        key={apt.id} 
                                        className={`w-1.5 h-1.5 rounded-full ${
                                          isSelected 
                                            ? 'bg-white' 
                                            : getIsWithin24Hours(apt)
                                              ? 'bg-emerald-500 animate-pulse'
                                              : apt.type === AppointmentType.FREE 
                                                ? 'bg-indigo-500' 
                                                : 'bg-amber-500'
                                        }`}
                                        title={`${apt.timeSlot} - ${apt.clientInfo.subject}`}
                                      />
                                    ))}
                                  </div>
                                )}
                              </button>
                            );
                          });
                        })()}
                      </div>
                    </div>

                    {/* Selected Day Agenda Box */}
                    <div className="mt-4 pt-4 border-t border-slate-100">
                      <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200">
                        <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-4">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-indigo-500" />
                            <h5 className="font-display font-bold text-xs text-slate-800 uppercase tracking-wider">
                              Agenda for {selectedCalendarDate ? (() => {
                                const [y, m, d] = selectedCalendarDate.split('-');
                                return new Date(Number(y), Number(m) - 1, Number(d)).toLocaleDateString('default', { month: 'long', day: 'numeric', year: 'numeric' });
                              })() : 'Select a date'}
                            </h5>
                          </div>
                          <span className="text-[9px] text-slate-400 font-mono font-bold uppercase bg-slate-200/55 px-2 py-0.5 rounded">
                            {clientAppointmentsWithSim.filter(apt => apt.date === selectedCalendarDate && apt.status !== AppointmentStatus.COMPLETED && apt.status !== AppointmentStatus.CANCELLED).length} Bookings
                          </span>
                        </div>

                        {/* List appointments for selected date */}
                        {(() => {
                          const list = clientAppointmentsWithSim.filter(apt => 
                            apt.date === selectedCalendarDate && 
                            apt.status !== AppointmentStatus.COMPLETED && 
                            apt.status !== AppointmentStatus.CANCELLED
                          );

                          if (list.length === 0) {
                            return (
                              <div className="text-center py-6 text-slate-400 italic text-xs">
                                No consultations scheduled for this date.
                              </div>
                            );
                          }

                          return (
                            <div className="space-y-4">
                              {list.map((apt) => {
                                const isWithin24h = getIsWithin24Hours(apt);
                                return (
                                  <div 
                                    key={apt.id} 
                                    className={`p-4 rounded-xl border space-y-3 shadow-sm transition ${
                                      isWithin24h
                                        ? 'bg-indigo-50/25 border-indigo-200 hover:border-indigo-300'
                                        : 'bg-white border-slate-200 hover:border-slate-300'
                                    }`}
                                  >
                                    <div className="flex justify-between items-start">
                                      <div>
                                        <div className="flex flex-wrap gap-1.5 items-center mb-1">
                                          <span className={`px-2 py-0.5 rounded text-[8px] font-extrabold uppercase font-mono tracking-wider ${
                                            apt.type === AppointmentType.FREE ? 'bg-indigo-100 text-indigo-700' : 'bg-amber-100 text-amber-700'
                                          }`}>
                                            {apt.type}
                                          </span>
                                          {isWithin24h && (
                                            <span className="px-1.5 py-0.5 bg-amber-100 text-amber-800 border border-amber-200 rounded text-[8px] font-bold font-mono uppercase animate-pulse">
                                              ⏰ Reminder: Upcoming Session
                                            </span>
                                          )}
                                        </div>
                                        <span className="font-mono text-[9px] text-slate-400 font-bold block">#{apt.id}</span>
                                        <h6 className="font-bold text-slate-800 text-xs mt-1.5">{apt.clientInfo.subject}</h6>
                                      </div>
                                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold capitalize font-mono ${
                                        apt.status === AppointmentStatus.CONFIRMED || apt.status === AppointmentStatus.APPROVED ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 
                                        apt.status === AppointmentStatus.PENDING ? 'bg-amber-50 text-amber-700 border border-amber-100' : 'bg-slate-100 text-slate-600 border border-slate-200'
                                      }`}>
                                        {apt.status}
                                      </span>
                                    </div>

                                    <div className="grid grid-cols-2 gap-3 text-[10px] text-slate-500 border-t border-slate-100 pt-3">
                                      <div>
                                        <span className="text-slate-400 font-mono block uppercase text-[8px] font-bold">Scheduled Time</span>
                                        <strong className="text-slate-800">{apt.timeSlot}</strong>
                                      </div>
                                      <div>
                                        <span className="text-slate-400 font-mono block uppercase text-[8px] font-bold">Chamber Type</span>
                                        <strong className="text-slate-800 capitalize">{apt.meetingType}</strong>
                                      </div>
                                    </div>

                                    <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                                      <button
                                        onClick={() => setUploadingAptId(apt.id)}
                                        className="px-3 py-1.5 bg-white border border-slate-200 hover:border-indigo-200 text-slate-600 hover:text-indigo-650 text-[10px] font-bold rounded-lg cursor-pointer transition shadow-sm"
                                      >
                                        + Annex File
                                      </button>
                                      <button
                                        onClick={() => {
                                          setReschedulingId(apt.id);
                                          setNewDate(apt.date);
                                          setNewTime(apt.timeSlot);
                                        }}
                                        className="px-3 py-1.5 bg-white border border-slate-200 hover:border-indigo-200 text-slate-600 hover:text-indigo-655 text-[10px] font-bold rounded-lg cursor-pointer transition shadow-sm"
                                      >
                                        Reschedule
                                      </button>
                                      <button
                                        onClick={() => {
                                          if (confirm('Are you absolutely sure you want to cancel this appointment request?')) {
                                            if (apt.id.startsWith('apt-sim')) {
                                              setSimulatedApt(null);
                                            } else {
                                              onCancelAppointment(apt.id);
                                            }
                                          }
                                        }}
                                        className="px-3 py-1.5 bg-red-50 hover:bg-red-100 border border-red-100 text-red-600 text-[10px] font-bold rounded-lg cursor-pointer transition shadow-sm"
                                      >
                                        Cancel
                                      </button>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            );
                          })()}
                        </div>
                      </div>
                    </div>
                  )}
              </div>
              </div>

            {/* Right Col: Invoice Feed & Active Reminders */}
            <div className="space-y-8">
              {/* Automated Communications Simulator Center */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-8 shadow-sm space-y-6">
                <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg">
                      <MessageSquare className="w-4 h-4" />
                    </span>
                    <h3 className="font-display font-bold text-slate-800 text-sm uppercase tracking-wider">Reminder Dispatch Logs</h3>
                  </div>
                  <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 border border-emerald-200 rounded text-[9px] font-bold font-mono uppercase tracking-wide">Simulation Live</span>
                </div>

                {reminderAppointments.length === 0 ? (
                  <div className="p-6 bg-slate-50/50 border border-dashed border-slate-200 rounded-xl text-center space-y-3">
                    <p className="text-xs text-slate-500 leading-relaxed">
                      No consultations are scheduled within 24 hours. The automated Email/SMS reminder engine is waiting.
                    </p>
                    <p className="text-[10px] text-indigo-600 font-bold bg-indigo-50 px-2 py-1.5 rounded-lg inline-block border border-indigo-100/50">
                      💡 Click the "Simulate 24h Reminder" button above to test the system!
                    </p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {reminderAppointments.map((apt) => {
                      const consultant = consultants.find(c => c.id === apt.consultantId);
                      const consultantName = consultant ? consultant.name : 'your Advisor';
                      const appointmentTime = parseAppointmentDateTime(apt.date, apt.timeSlot);
                      const diffMinutes = Math.max(0, Math.floor((appointmentTime.getTime() - currentTime.getTime()) / (1000 * 60)));
                      const hoursLeft = Math.floor(diffMinutes / 60);
                      const minsLeft = diffMinutes % 60;
                      const countdownText = hoursLeft > 0 ? `${hoursLeft}h ${minsLeft}m` : `${minsLeft}m`;

                      return (
                        <div key={apt.id} className="space-y-4 border border-emerald-200/60 bg-emerald-50/10 p-4 rounded-xl shadow-inner">
                          <div className="flex justify-between items-center">
                            <span className="text-[9px] font-bold font-mono uppercase tracking-wider bg-emerald-100 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                              Transmitted ({"<"} {countdownText} remaining)
                            </span>
                            <span className="text-[9px] text-slate-400 font-mono font-bold">Appt: #{apt.id}</span>
                          </div>

                          {/* SMS Simulation Block */}
                          <div className="bg-white border border-slate-150 p-3.5 rounded-xl space-y-2 text-xs relative overflow-hidden shadow-sm">
                            <div className="flex justify-between items-center border-b border-slate-100 pb-2 mb-2">
                              <span className="text-[9px] uppercase font-mono font-extrabold text-slate-400 flex items-center gap-1">
                                <MessageSquare className="w-3.5 h-3.5 text-indigo-500" />
                                Simulated SMS
                              </span>
                              <span className="text-[8px] font-mono font-bold text-slate-500">To: {apt.clientInfo.phone || '+880 1712-345678'}</span>
                            </div>
                            <p className="text-slate-750 font-mono text-[10px] leading-relaxed bg-slate-50 p-2.5 rounded-lg border border-slate-100 italic">
                              "Dear {apt.clientInfo.name}, your virtual consultation for '{apt.clientInfo.subject}' with {consultantName} is scheduled in {countdownText} at {apt.timeSlot}. Please upload necessary files to your Encrypted Vault. Thank you."
                            </p>
                          </div>

                          {/* Email Simulation Block */}
                          <div className="bg-white border border-slate-150 p-3.5 rounded-xl space-y-2 text-xs relative overflow-hidden shadow-sm">
                            <div className="flex justify-between items-center border-b border-slate-100 pb-2 mb-2">
                              <span className="text-[9px] uppercase font-mono font-extrabold text-slate-400 flex items-center gap-1">
                                <Mail className="w-3.5 h-3.5 text-indigo-500" />
                                Simulated Email
                              </span>
                              <span className="text-[8px] font-mono font-bold text-slate-500">To: {apt.clientInfo.email}</span>
                            </div>
                            <div className="text-[10px] space-y-1 text-slate-650 font-mono">
                              <p className="border-b border-slate-50 pb-1"><strong className="text-slate-800">Subject:</strong> [REMINDER] Consultation in {countdownText} with {consultantName}</p>
                              <div className="pt-1.5 leading-relaxed bg-slate-50 p-2.5 rounded-lg border border-slate-100 italic">
                                Dear {apt.clientInfo.name},<br/><br/>
                                This is an automated reminder that your consultation regarding <strong>{apt.clientInfo.subject}</strong> is starting in {countdownText} ({apt.date} at {apt.timeSlot}).<br/><br/>
                                Please log in and check your upcoming schedule to join. Thank you.
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
              {/* Invoice List */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-md transition-all duration-250 space-y-6">
                <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                  <h3 className="font-display font-bold text-slate-800 text-sm uppercase tracking-wider">Accounting Ledger</h3>
                  <span className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider">Invoice Records</span>
                </div>

                <div className="space-y-4">
                  {invoices.map((inv) => (
                    <div key={inv.id} className="p-4 bg-slate-50/70 border border-slate-200 rounded-xl flex justify-between items-center text-xs shadow-sm hover:bg-slate-50 transition">
                      <div className="space-y-1 pr-2">
                        <p className="font-bold text-slate-800">{inv.invoiceNumber}</p>
                        <p className="text-slate-500 font-light leading-normal">{inv.serviceName}</p>
                        <p className="text-primary-600 font-bold font-mono text-sm">৳{inv.total.toLocaleString()}</p>
                      </div>
                      <div className="text-right space-y-2 shrink-0">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold font-mono uppercase block text-center border ${
                          inv.status === 'paid' ? 'bg-emerald-100 text-emerald-800 border-emerald-200' : 'bg-amber-100 text-amber-800 border-amber-200'
                        }`}>
                          {inv.status}
                        </span>
                        <button
                          onClick={() => onDownloadInvoice(inv)}
                          className="px-3.5 py-2 bg-white hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 rounded-xl text-[10px] text-indigo-600 font-bold flex items-center gap-1 cursor-pointer transition shadow-sm hover:shadow"
                        >
                          <Download className="w-3.5 h-3.5" /> Get Receipt
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 2: FREE APPOINTMENTS */}
        {activeTab === 'free' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <div className="bg-primary-50 border border-primary-200 rounded-xl p-4 flex gap-3 text-xs text-primary-800 leading-relaxed">
              <Info className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Free Preliminary Consultation Vetting Rules</p>
                <p className="font-light mt-0.5">Free consultations are strictly limited to {systemSettings.freeSessionDuration} per client monthly quota. These slots allow you to pitch your case domain for advisor procedural validation. High-fidelity legal audit drafting is only available under Paid Appointments.</p>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto no-scrollbar" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-800 text-white uppercase font-mono font-bold border-b border-slate-700">
                    <th className="p-4 pl-6">Appt ID</th>
                    <th className="p-4">Case Subject</th>
                    <th className="p-4">Advisor Consultant</th>
                    <th className="p-4">Date & Time</th>
                    <th className="p-4">Meeting Medium</th>
                    <th className="p-4 pr-6">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600">
                  {freeAppointments.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-slate-400 font-light">
                        No free consultation records found.
                      </td>
                    </tr>
                  ) : (
                    freeAppointments.map((apt) => {
                      const isWithin24h = getIsWithin24Hours(apt);
                      return (
                        <tr key={apt.id} className="hover:bg-slate-50/50">
                          <td className="p-4 font-bold font-mono text-slate-900">{apt.id}</td>
                          <td className="p-4 font-semibold">
                            <div className="space-y-1">
                              <div>{apt.clientInfo.subject}</div>
                              {isWithin24h && (
                                <span className="inline-block px-1.5 py-0.5 bg-amber-100 text-amber-800 border border-amber-200 rounded text-[8px] font-bold font-mono uppercase animate-pulse">
                                  ⏰ Reminder: Upcoming Session
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="p-4">{apt.consultantId}</td>
                          <td className="p-4">
                            {apt.date} @ {apt.timeSlot}
                            <span className="text-[10px] font-mono text-indigo-500 font-bold ml-1.5 bg-indigo-50 px-1.5 py-0.5 rounded border border-indigo-100">
                              {apt.duration || '30 mins'}
                            </span>
                          </td>
                          <td className="p-4 capitalize">{apt.meetingType}</td>
                          <td className="p-4">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                              apt.status === AppointmentStatus.COMPLETED ? 'bg-slate-100 text-slate-600' :
                              apt.status === AppointmentStatus.APPROVED ? 'bg-emerald-100 text-emerald-800' :
                              apt.status === AppointmentStatus.PENDING ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'
                            }`}>
                              {apt.status}
                            </span>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 3: PAID APPOINTMENTS */}
        {activeTab === 'paid' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto no-scrollbar" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-800 text-white uppercase font-mono font-bold border-b border-slate-700">
                    <th className="p-4 pl-6">Appt ID</th>
                    <th className="p-4">Strategic Advisory Service</th>
                    <th className="p-4">Scheduled Date & Time</th>
                    <th className="p-4">Chamber Medium</th>
                    <th className="p-4">Paid Total</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 pr-6">Files</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600">
                  {paidAppointments.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-slate-400 font-light">
                        No paid advisory records found.
                      </td>
                    </tr>
                  ) : (
                    paidAppointments.map((apt) => {
                      const isWithin24h = getIsWithin24Hours(apt);
                      return (
                        <tr key={apt.id} className="hover:bg-slate-50/50">
                          <td className="p-4 font-bold font-mono text-slate-900">{apt.id}</td>
                          <td className="p-4 font-semibold">
                            <div className="space-y-1">
                              <div>{apt.clientInfo.subject}</div>
                              {isWithin24h && (
                                <span className="inline-block px-1.5 py-0.5 bg-amber-100 text-amber-800 border border-amber-200 rounded text-[8px] font-bold font-mono uppercase animate-pulse">
                                  ⏰ Reminder: Upcoming Session
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="p-4">{apt.date} @ {apt.timeSlot}</td>
                          <td className="p-4 capitalize">{apt.meetingType}</td>
                          <td className="p-4 font-mono font-bold text-slate-900">৳{apt.paymentDetails?.amount?.toLocaleString() || 'Due'}</td>
                          <td className="p-4">
                            <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                              apt.status === AppointmentStatus.CONFIRMED ? 'bg-emerald-100 text-emerald-800' :
                              apt.status === AppointmentStatus.WAITING_PAYMENT ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600'
                            }`}>
                              {apt.status}
                            </span>
                          </td>
                          <td className="p-4 font-mono text-slate-400 font-medium">{apt.documents.length} files</td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 4: SECURE VAULT */}
        {activeTab === 'vault' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="bg-slate-800 text-white rounded-2xl p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border border-slate-700">
              <div className="space-y-1">
                <h4 className="font-display font-bold text-base">Encrypted Document Vault</h4>
                <p className="text-xs text-slate-300 font-light">All audit balance sheets, RJSC drafts, and NID PDFs are stored with military-grade client confidentiality standards.</p>
              </div>
              <button
                onClick={() => {
                  if (clientAppointments.length > 0) {
                    setUploadingAptId(clientAppointments[0].id);
                  } else {
                    alert('You must have at least one appointment scheduled to upload vault files.');
                  }
                }}
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer shadow transition-all duration-200"
              >
                <Plus className="w-4 h-4" /> Upload New File
              </button>
            </div>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
              {clientAppointments.map((apt) => 
                apt.documents.map((file) => (
                  <div key={file.id} className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between h-40 shadow-sm hover:shadow-md transition duration-200">
                    <div className="space-y-2">
                      <div className="flex justify-between items-start">
                        <span className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
                          <FileText className="w-5 h-5" />
                        </span>
                        <span className="text-[9px] font-bold font-mono px-2 py-0.5 bg-slate-150 text-slate-600 rounded uppercase border border-slate-200/50">
                          {file.category}
                        </span>
                      </div>
                      <div>
                        <h5 className="font-bold text-slate-900 text-xs truncate">{file.name}</h5>
                        <p className="text-[10px] text-slate-400 mt-0.5">Uploaded under Appt ID: {apt.id}</p>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-3 border-t border-slate-100 text-[10px] text-slate-400">
                      <span>Size: {file.fileSize}</span>
                      <button
                        onClick={() => alert(`Simulating file download: ${file.name}`)}
                        className="p-1.5 text-indigo-600 bg-indigo-50 rounded-lg hover:bg-indigo-600 hover:text-white transition cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}

              {stats.totalDocuments === 0 && (
                <div className="sm:col-span-3 text-center p-12 bg-white border border-slate-100 rounded-xl text-slate-400 text-xs font-light">
                  Your Secure Vault is currently empty.
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* TAB 5: CLIENT PROFILE */}
        {activeTab === 'profile' && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            {/* Left Column: Contact info & Preferences */}
            <div className="lg:col-span-7 space-y-8">
              {/* Card 1: Contact Details */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-slate-900 text-base">Contact Information</h3>
                    <p className="text-xs text-slate-500">Update your firm registration details and contact point</p>
                  </div>
                </div>

                {/* Profile Picture Customization Section */}
                <div className="mb-8 p-5 bg-slate-50 border border-slate-150 rounded-2xl">
                  <span className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-3">Custom Profile Picture</span>
                  <div className="flex flex-col sm:flex-row items-center gap-6">
                    {/* Picture Preview */}
                    <div className="relative shrink-0">
                      <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-indigo-150 bg-slate-100 flex items-center justify-center relative shadow-sm">
                        {clientProfile.avatar ? (
                          <img 
                            src={clientProfile.avatar} 
                            alt="Profile Avatar" 
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <User className="w-10 h-10 text-slate-400" />
                        )}
                      </div>
                      
                      {profilePicSuccess && (
                        <div className="absolute -top-1 -right-1 bg-emerald-500 text-white rounded-full p-1 border-2 border-white shadow animate-bounce">
                          <CheckCircle className="w-3.5 h-3.5" />
                        </div>
                      )}
                    </div>

                    {/* Controls */}
                    <div className="flex-1 space-y-3 w-full sm:w-auto">
                      <p className="text-[11px] text-slate-500 leading-relaxed font-light text-center sm:text-left">
                        Take a fresh photo via your webcam or upload an image file (PNG, JPG) to customize your corporate client profile.
                      </p>
                      
                      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                        {/* Camera Trigger */}
                        <button
                          type="button"
                          onClick={() => {
                            if (isCameraActive) {
                              stopCamera();
                            } else {
                              startCamera();
                            }
                          }}
                          className={`px-3.5 py-2 font-bold rounded-xl text-[10px] uppercase tracking-wider transition cursor-pointer flex items-center gap-1.5 shadow-sm ${
                            isCameraActive
                              ? 'bg-rose-650 hover:bg-rose-700 text-white'
                              : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                          }`}
                        >
                          <Camera className="w-3.5 h-3.5" />
                          <span>{isCameraActive ? 'Turn Off Camera' : 'Capture via Camera'}</span>
                        </button>

                        {/* Upload Trigger */}
                        <label className="px-3.5 py-2 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 hover:border-slate-300 font-bold rounded-xl text-[10px] uppercase tracking-wider transition cursor-pointer flex items-center gap-1.5 shadow-sm">
                          <Upload className="w-3.5 h-3.5 text-slate-500" />
                          <span>Upload Image File</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="hidden"
                          />
                        </label>

                        {/* Reset / Preset */}
                        {clientProfile.avatar && (
                          <button
                            type="button"
                            onClick={() => {
                              const updated = { ...clientProfile, avatar: undefined };
                              setClientProfile(updated);
                              onUpdateClientProfile(updated);
                            }}
                            className="px-2.5 py-2 text-[10px] uppercase font-bold text-slate-500 hover:text-slate-800 transition cursor-pointer hover:underline"
                          >
                            Reset
                          </button>
                        )}
                      </div>

                      {/* Video Stream & Capture Button (Webcam Mode) */}
                      {isCameraActive && (
                        <div className="mt-4 p-4 bg-slate-900 rounded-2xl border border-slate-800 flex flex-col items-center gap-3">
                          {cameraError ? (
                            <p className="text-xs text-rose-400 font-medium text-center p-2">{cameraError}</p>
                          ) : (
                            <div className="relative w-48 h-48 rounded-xl overflow-hidden border border-slate-700 bg-black">
                              <video
                                ref={videoRef}
                                autoPlay
                                playsInline
                                muted
                                className="w-full h-full object-cover scale-x-[-1]"
                              />
                            </div>
                          )}
                          
                          <div className="flex gap-2 w-full max-w-[240px]">
                            {!cameraError && (
                              <button
                                type="button"
                                onClick={capturePhoto}
                                className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] uppercase tracking-wider rounded-lg transition cursor-pointer text-center"
                              >
                                Take Photo
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={stopCamera}
                              className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-[10px] uppercase tracking-wider rounded-lg transition cursor-pointer text-center"
                            >
                              Close
                            </button>
                          </div>
                          
                          <canvas ref={canvasRef} className="hidden" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <form onSubmit={handleProfileUpdate} className="space-y-5 text-xs">
                  <div>
                    <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-1.5">Your Full Name *</label>
                    <input 
                      type="text"
                      required
                      value={clientProfile.name}
                      onChange={(e) => setClientProfile({ ...clientProfile, name: e.target.value })}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 shadow-sm transition bg-slate-50/50"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-1.5">Email Address (Primary)</label>
                      <input 
                        type="email"
                        value={clientProfile.email}
                        disabled
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-400 bg-slate-50 cursor-not-allowed font-medium"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-1.5">Mobile Hotline *</label>
                      <input 
                        type="text"
                        required
                        value={clientProfile.phone}
                        onChange={(e) => setClientProfile({ ...clientProfile, phone: e.target.value })}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 shadow-sm transition bg-slate-50/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-1.5">Enterprise Corporation</label>
                    <input 
                      type="text"
                      value={clientProfile.company}
                      onChange={(e) => setClientProfile({ ...clientProfile, company: e.target.value })}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 shadow-sm transition bg-slate-50/50"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-1.5">Registered Chamber/Office Address</label>
                    <textarea 
                      rows={2}
                      value={clientProfile.address}
                      onChange={(e) => setClientProfile({ ...clientProfile, address: e.target.value })}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 shadow-sm transition bg-slate-50/50"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-1.5">Bio (Business Goals & Background) *</label>
                    <textarea 
                      id="client-profile-bio-input"
                      rows={4}
                      placeholder="Enter details about your company's business goals, background, and other notes to share with consultants..."
                      value={clientProfile.bio}
                      onChange={(e) => setClientProfile({ ...clientProfile, bio: e.target.value })}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 shadow-sm transition bg-slate-50/50 placeholder-slate-400"
                    />
                    <p className="text-[10px] text-slate-400 mt-1">This bio and business goals description will be saved to your profile and displayed to consultants during your sessional reviews.</p>
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      id="update-profile-btn"
                      className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl cursor-pointer transition uppercase tracking-wider shadow-sm hover:shadow text-[10px]"
                    >
                      Save Profile Changes
                    </button>

                    {profileSuccess && (
                      <span className="text-emerald-600 font-bold text-xs flex items-center gap-1">
                        <CheckCircle className="w-4 h-4 shrink-0" /> Saved!
                      </span>
                    )}
                  </div>
                </form>
              </div>

              {/* Card 2: Document Upload Preferences */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-slate-900 text-base">Document Upload Preferences</h3>
                    <p className="text-xs text-slate-500">Manage encryption standards and default filing configurations</p>
                  </div>
                </div>

                <form onSubmit={handlePrefsUpdate} className="space-y-5 text-xs">
                  {/* Toggles */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-150">
                      <div className="space-y-0.5">
                        <span className="text-xs font-bold text-slate-800 block">Automatic AES-256 Encryption</span>
                        <span className="text-[10px] text-slate-400 font-light block">Secure files with corporate-grade vault keying upon upload</span>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={docPrefs.autoEncrypt}
                          onChange={(e) => setDocPrefs({ ...docPrefs, autoEncrypt: e.target.checked })}
                          className="sr-only peer"
                        />
                        <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
                      </label>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-150">
                      <div className="space-y-0.5">
                        <span className="text-xs font-bold text-slate-800 block">Email Upload Confirmation</span>
                        <span className="text-[10px] text-slate-400 font-light block">Receive automated receipt when new legal annexes are synced</span>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={docPrefs.notifyOnSuccess}
                          onChange={(e) => setDocPrefs({ ...docPrefs, notifyOnSuccess: e.target.checked })}
                          className="sr-only peer"
                        />
                        <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
                      </label>
                    </div>
                  </div>

                  {/* Dropdowns */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-1.5">Preferred File Format</label>
                      <select 
                        value={docPrefs.preferredFormat}
                        onChange={(e) => setDocPrefs({ ...docPrefs, preferredFormat: e.target.value })}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 text-xs shadow-sm bg-slate-50/50"
                      >
                        <option value="pdf">Adobe PDF Format (.pdf)</option>
                        <option value="docx">Microsoft Word (.docx)</option>
                        <option value="img">Lossless Images (.png, .jpg)</option>
                        <option value="any">Any Supported Format</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-1.5">Default Category</label>
                      <select 
                        value={docPrefs.defaultCategory}
                        onChange={(e) => setDocPrefs({ ...docPrefs, defaultCategory: e.target.value as any })}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 text-xs shadow-sm bg-slate-50/50"
                      >
                        {Object.values(DocumentCategory).map((cat) => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-1.5">Compliance Retention Period</label>
                    <select 
                      value={docPrefs.retentionDays}
                      onChange={(e) => setDocPrefs({ ...docPrefs, retentionDays: parseInt(e.target.value) })}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 text-xs shadow-sm bg-slate-50/50"
                    >
                      <option value="30">30 Days Sandbox Storage</option>
                      <option value="90">90 Days Regular Filing</option>
                      <option value="180">180 Days Full Case Cycle</option>
                      <option value="365">365 Days Extended Audit</option>
                      <option value="0">Indefinite (Until Deleted)</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      id="save-prefs-btn"
                      className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl cursor-pointer transition uppercase tracking-wider shadow-sm hover:shadow text-[10px]"
                    >
                      Save Preferences
                    </button>

                    {prefsSuccess && (
                      <span className="text-emerald-600 font-bold text-xs flex items-center gap-1">
                        <CheckCircle className="w-4 h-4 shrink-0" /> Updated!
                      </span>
                    )}
                  </div>
                </form>
              </div>
            </div>
            {/* Right Column: Organized Booking Timeline */}
            <div className="lg:col-span-5">
              <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm h-full flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-2xl">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-slate-900 text-base">Booking Timeline</h3>
                      <p className="text-xs text-slate-500">Organized chronicle of your consultations</p>
                    </div>
                  </div>
                  
                  {/* Sort Order Toggle */}
                  <button
                    onClick={() => setHistorySortOrder(prev => prev === 'desc' ? 'asc' : 'desc')}
                    className="flex items-center gap-1 px-2.5 py-1.5 text-[10px] font-bold text-indigo-600 hover:text-indigo-850 bg-indigo-50 hover:bg-indigo-100 rounded-lg cursor-pointer transition font-mono uppercase tracking-wider"
                    title={historySortOrder === 'desc' ? "Showing newest first" : "Showing oldest first"}
                  >
                    <span>Sort: {historySortOrder === 'desc' ? 'Newest' : 'Oldest'}</span>
                  </button>
                </div>

                {/* Timeline mini-stats badges */}
                <div className="grid grid-cols-3 gap-2 p-3 bg-slate-50 rounded-2xl border border-slate-150 mb-5 text-[10px]">
                  <div className="text-center">
                    <span className="block text-xs font-black font-mono text-indigo-700">
                      {clientAppointments.filter(apt => 
                        apt.status === AppointmentStatus.APPROVED || 
                        apt.status === AppointmentStatus.CONFIRMED ||
                        apt.status === AppointmentStatus.PENDING ||
                        apt.status === AppointmentStatus.RESCHEDULED
                      ).length}
                    </span>
                    <span className="text-slate-500 font-bold uppercase tracking-wider">Upcoming</span>
                  </div>
                  <div className="text-center border-x border-slate-200">
                    <span className="block text-xs font-black font-mono text-emerald-700">
                      {clientAppointments.filter(apt => apt.status === AppointmentStatus.COMPLETED).length}
                    </span>
                    <span className="text-slate-500 font-bold uppercase tracking-wider">Completed</span>
                  </div>
                  <div className="text-center">
                    <span className="block text-xs font-black font-mono text-rose-700">
                      {clientAppointments.filter(apt => apt.status === AppointmentStatus.CANCELLED).length}
                    </span>
                    <span className="text-slate-500 font-bold uppercase tracking-wider">Cancelled</span>
                  </div>
                </div>

                {/* Search Bar */}
                <div className="mb-4">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search by advisor name or service..."
                      className="w-full pl-9 pr-8 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition duration-150 shadow-sm"
                    />
                    {searchQuery && (
                      <button 
                        onClick={() => setSearchQuery('')}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Filters */}
                <div className="mb-6">
                  <div className="flex flex-wrap gap-1 bg-slate-100/70 p-1 rounded-xl border border-slate-150">
                    {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map((filterState) => (
                      <button
                        key={filterState}
                        onClick={() => setHistoryFilter(filterState)}
                        className={`flex-1 py-1 px-1.5 rounded-lg text-[9px] font-bold capitalize transition duration-150 cursor-pointer text-center ${
                          historyFilter === filterState
                            ? 'bg-indigo-600 text-white shadow-sm'
                            : 'text-slate-500 hover:text-slate-800 hover:bg-slate-200/50'
                        }`}
                      >
                        {filterState}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Interactive Timeline list */}
                <div className="flex-1 overflow-y-auto max-h-[580px] pr-1 pl-4 relative border-l border-slate-200/80 ml-2.5 space-y-6">
                  {(() => {
                    const sortedHistory = [...filteredHistory].sort((a, b) => {
                      const timeA = parseAppointmentDateTime(a.date, a.timeSlot).getTime();
                      const timeB = parseAppointmentDateTime(b.date, b.timeSlot).getTime();
                      return historySortOrder === 'desc' ? timeB - timeA : timeA - timeB;
                    });

                    if (sortedHistory.length === 0) {
                      return (
                        <div className="text-center py-16 text-slate-400 font-light text-xs -ml-4">
                          No matching timeline events found.
                        </div>
                      );
                    }

                    return sortedHistory.map((apt, index) => {
                      const service = services.find(s => s.id === apt.serviceId);
                      const consultant = consultants.find(c => c.id === apt.consultantId);
                      const isExpanded = expandedAptId === apt.id;
                      
                      // Status styling helper
                      let statusBg = "bg-indigo-50 border-indigo-100 text-indigo-700";
                      let dotColor = "bg-indigo-650 ring-indigo-100";
                      if (apt.status === AppointmentStatus.COMPLETED) {
                        statusBg = "bg-emerald-50 border-emerald-100 text-emerald-700";
                        dotColor = "bg-emerald-500 ring-emerald-100";
                      } else if (apt.status === AppointmentStatus.CANCELLED) {
                        statusBg = "bg-rose-50 border-rose-100 text-rose-700";
                        dotColor = "bg-rose-500 ring-rose-100";
                      } else if (apt.status === AppointmentStatus.PENDING) {
                        statusBg = "bg-amber-50 border-amber-100 text-amber-700";
                        dotColor = "bg-amber-500 ring-amber-100";
                      }

                      return (
                        <div key={apt.id} className="relative group pl-3">
                          {/* Timeline Node Icon Pin */}
                          <div className={`absolute -left-[27px] top-1 w-5 h-5 rounded-full border-2 border-white flex items-center justify-center ring-4 ${dotColor} transition duration-200 z-10 text-[9px] font-bold text-white shadow`}>
                            {apt.status === AppointmentStatus.COMPLETED ? "✓" : index + 1}
                          </div>

                          {/* Event card */}
                          <div className="bg-slate-50/50 hover:bg-slate-50 border border-slate-200/80 rounded-2xl p-4 transition duration-200 text-xs shadow-sm group-hover:shadow group-hover:border-slate-300">
                            {/* Card upper */}
                            <div className="flex justify-between items-start gap-2.5">
                              <div>
                                <div className="flex flex-wrap items-center gap-1.5 mb-1">
                                  <span className={`px-2 py-0.5 rounded text-[8px] font-extrabold uppercase font-mono tracking-wider ${
                                    apt.type === AppointmentType.FREE 
                                      ? 'bg-indigo-100 text-indigo-700' 
                                      : 'bg-amber-100 text-amber-700'
                                  }`}>
                                    {apt.type}
                                  </span>
                                  <span className="font-mono text-[9px] text-slate-400 font-bold">#{apt.id}</span>
                                </div>
                                <h4 className="font-bold text-slate-900 text-xs leading-snug">{apt.clientInfo.subject}</h4>
                              </div>

                              <span className={`px-2 py-0.5 rounded-lg text-[9px] font-extrabold tracking-wide uppercase font-mono shrink-0 border ${statusBg}`}>
                                {apt.status}
                              </span>
                            </div>

                            {/* Simple details summary */}
                            <div className="mt-2 space-y-1 text-slate-600 text-[11px]">
                              {service && (
                                <p className="font-medium text-slate-700">
                                  <span className="text-slate-400 font-normal">Service:</span> {service.name}
                                </p>
                              )}
                              {consultant && (
                                <p>
                                  <span className="text-slate-400">Advisor:</span> <span className="font-semibold text-slate-850">{consultant.name}</span>
                                </p>
                              )}
                              <p className="flex items-center gap-1 text-indigo-655 font-medium mt-1">
                                <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                                <span>{apt.date}</span>
                                <span className="text-slate-300">•</span>
                                <Clock className="w-3.5 h-3.5 text-indigo-500" />
                                <span>{apt.timeSlot}</span>
                              </p>
                            </div>

                            {/* Collapse/Expand toggle */}
                            <div className="mt-3 pt-3 border-t border-slate-150 flex items-center justify-between text-[10px]">
                              <span className="text-slate-400 font-mono capitalize">Chamber: {apt.meetingType}</span>
                              <button
                                onClick={() => setExpandedAptId(isExpanded ? null : apt.id)}
                                className="text-indigo-600 hover:text-indigo-850 font-bold flex items-center gap-0.5 cursor-pointer hover:underline"
                              >
                                <span>{isExpanded ? 'Hide Details' : 'Expand Details'}</span>
                                <ChevronRight className={`w-3 h-3 transition duration-150 ${isExpanded ? 'rotate-90' : ''}`} />
                              </button>
                            </div>

                            {/* Expanded Details section */}
                            {isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                transition={{ duration: 0.2 }}
                                className="mt-3 pt-3 border-t border-slate-200/50 space-y-3 bg-white -mx-4 -mb-4 p-4 rounded-b-2xl border-t-0 shadow-inner"
                              >
                                <div className="space-y-1">
                                  <span className="text-[9px] uppercase font-mono font-bold text-slate-400 block">Case Brief Description</span>
                                  <p className="text-slate-700 text-xs leading-relaxed italic bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                                    {apt.clientInfo.description || "No case description provided."}
                                  </p>
                                </div>

                                <div className="grid grid-cols-2 gap-3 text-[11px]">
                                  <div className="bg-slate-50 p-2 rounded-xl border border-slate-100">
                                    <span className="text-[8px] text-slate-400 uppercase tracking-wider block font-mono">Meeting Chamber</span>
                                    <strong className="text-slate-800 capitalize">{apt.meetingType}</strong>
                                  </div>
                                  <div className="bg-slate-50 p-2 rounded-xl border border-slate-100">
                                    <span className="text-[8px] text-slate-400 uppercase tracking-wider block font-mono">Filing Status</span>
                                    <strong className="text-slate-800 capitalize">RJSC-Ready</strong>
                                  </div>
                                </div>

                                {/* Dynamic Action shortcuts */}
                                <div className="flex gap-2 pt-1.5">
                                  {apt.status === AppointmentStatus.CONFIRMED && (
                                    <button
                                      onClick={() => {
                                        setIsCallActive(true);
                                      }}
                                      className="flex-1 px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg text-center text-[10px] uppercase tracking-wider transition cursor-pointer flex items-center justify-center gap-1.5 shadow-sm"
                                    >
                                      <Video className="w-3.5 h-3.5" /> Join Meeting
                                    </button>
                                  )}

                                  <button
                                    onClick={() => setUploadingAptId(apt.id)}
                                    className="flex-1 px-3 py-2 border border-indigo-150 hover:bg-indigo-50 text-indigo-650 font-bold rounded-lg text-center text-[10px] uppercase tracking-wider transition cursor-pointer flex items-center justify-center gap-1.5"
                                  >
                                    <Upload className="w-3.5 h-3.5" /> Upload File
                                  </button>
                                </div>
                              </motion.div>
                            )}
                          </div>
                        </div>
                      );
                    });
                  })()}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 6: HELP & SUPPORT (FAQ) */}
        {activeTab === 'support' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="space-y-8"
          >
            {/* Header / Intro section */}
            <div className="bg-gradient-to-r from-indigo-900 to-slate-800 text-white rounded-3xl p-8 border border-indigo-950 shadow-md relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 text-indigo-200/10 pointer-events-none select-none">
                <HelpCircle className="w-48 h-48 -mr-12 -mt-12" />
              </div>
              <div className="relative z-10 max-w-2xl space-y-3">
                <span className="px-2.5 py-0.5 bg-indigo-500/30 text-indigo-300 border border-indigo-500/20 rounded text-[10px] font-mono font-bold uppercase tracking-wider">
                  Enterprise Support Hub
                </span>
                <h2 className="text-2xl sm:text-3xl font-display font-black tracking-tight font-sans">Help & Support Resource Center</h2>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Have questions about your corporate advisory bookings, scheduling deadlines, legal documents, or payment receipts? Check out our quick answers below or open a direct priority support ticket with our administrative desk.
                </p>
              </div>
            </div>

            {/* Main Content Layout Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Side: Category Filter & FAQs Accordion */}
              <div className="lg:col-span-8 space-y-6">
                {/* Search & Category Filter bar */}
                <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-sm">
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={faqSearchQuery}
                      onChange={(e) => setFaqSearchQuery(e.target.value)}
                      placeholder="Type keywords to search FAQs (e.g. reschedule, bkash, vault)..."
                      className="w-full pl-11 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition duration-150 shadow-sm"
                    />
                    {faqSearchQuery && (
                      <button
                        type="button"
                        onClick={() => setFaqSearchQuery('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-650 p-1.5 transition"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: 'all', label: 'All FAQs', icon: HelpCircle },
                      { id: 'booking', label: 'Booking Processes', icon: Calendar },
                      { id: 'rescheduling', label: 'Rescheduling Rules', icon: Clock },
                      { id: 'payments', label: 'Payments & Bills', icon: CreditCard }
                    ].map((cat) => {
                      const CatIcon = cat.icon;
                      const isSelected = selectedFaqCategory === cat.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => {
                            setSelectedFaqCategory(cat.id as any);
                            setExpandedFaqId(null);
                          }}
                          className={`py-2 px-3.5 rounded-xl text-[10px] sm:text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
                            isSelected
                              ? 'bg-indigo-600 text-white shadow'
                              : 'bg-slate-50 border border-slate-150 text-slate-500 hover:text-slate-800 hover:bg-slate-100'
                          }`}
                        >
                          <CatIcon className="w-3.5 h-3.5" />
                          <span>{cat.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* FAQ Expandable Accordion List */}
                <div className="space-y-4">
                  {(() => {
                    const filtered = SUPPORT_FAQS.filter((faq) => {
                      const matchesCategory = selectedFaqCategory === 'all' || faq.category === selectedFaqCategory;
                      const matchesSearch = 
                        faq.question.toLowerCase().includes(faqSearchQuery.toLowerCase()) ||
                        faq.answer.toLowerCase().includes(faqSearchQuery.toLowerCase());
                      return matchesCategory && matchesSearch;
                    });

                    if (filtered.length === 0) {
                      return (
                        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-slate-400 text-xs sm:text-sm font-light shadow-sm">
                          <AlertTriangle className="w-8 h-8 text-amber-500 mx-auto mb-3" />
                          <p className="font-semibold text-slate-700">No matching FAQs found</p>
                          <p className="text-[11px] text-slate-400 mt-1">Try resetting your category filters or searching for different keywords.</p>
                          <button
                            type="button"
                            onClick={() => {
                              setFaqSearchQuery('');
                              setSelectedFaqCategory('all');
                            }}
                            className="mt-4 px-4 py-2 bg-indigo-550 hover:bg-indigo-650 text-white font-bold text-xs rounded-xl transition cursor-pointer"
                          >
                            Reset Search Filters
                          </button>
                        </div>
                      );
                    }

                    return filtered.map((faq, idx) => {
                      const faqId = idx;
                      const isExpanded = expandedFaqId === faqId;
                      return (
                        <div
                          key={faqId}
                          className="bg-white border border-slate-200 rounded-2xl shadow-sm hover:border-slate-300 transition duration-150 overflow-hidden"
                        >
                          <button
                            type="button"
                            onClick={() => setExpandedFaqId(isExpanded ? null : faqId)}
                            className="w-full px-5 sm:px-6 py-4 flex justify-between items-center text-left gap-4 font-semibold text-slate-800 hover:text-indigo-650 transition cursor-pointer text-xs sm:text-sm"
                          >
                            <span className="flex items-center gap-3">
                              <span className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg shrink-0">
                                <HelpCircle className="w-3.5 h-3.5" />
                              </span>
                              <span className="font-bold leading-relaxed">{faq.question}</span>
                            </span>
                            <ChevronDown
                              className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                                isExpanded ? 'rotate-180 text-indigo-600' : ''
                              }`}
                            />
                          </button>
                          
                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="border-t border-slate-100 bg-slate-50/40"
                              >
                                <div className="p-5 sm:p-6 text-xs sm:text-sm text-slate-650 leading-relaxed font-light">
                                  {faq.answer}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    });
                  })()}
                </div>
              </div>

              {/* Right Side: Quick Actions & Help Ticket Submission Form */}
              <div className="lg:col-span-4 space-y-6">
                {/* Card 1: Quick Shortcut Actions */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
                  <h4 className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-400 border-b border-slate-100 pb-2">
                    Quick Help Shortcuts
                  </h4>
                  <div className="space-y-2.5 text-xs">
                    <button
                      type="button"
                      onClick={() => setActiveTab('overview')}
                      className="w-full p-3.5 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-250 border border-slate-150 rounded-xl text-left font-bold text-slate-800 transition flex items-center justify-between group cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5">
                        <Calendar className="w-4 h-4 text-indigo-555" />
                        <span>Book/Reschedule Advisor</span>
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 transition" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveTab('paid')}
                      className="w-full p-3.5 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-250 border border-slate-150 rounded-xl text-left font-bold text-slate-800 transition flex items-center justify-between group cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5">
                        <CreditCard className="w-4 h-4 text-indigo-555" />
                        <span>View Invoices & Payments</span>
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 transition" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveTab('vault')}
                      className="w-full p-3.5 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-250 border border-slate-150 rounded-xl text-left font-bold text-slate-800 transition flex items-center justify-between group cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5">
                        <FileText className="w-4 h-4 text-indigo-555" />
                        <span>Access Document Vault</span>
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 transition" />
                    </button>
                  </div>
                </div>

                {/* Card 2: Support Ticket Submission Form */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
                  <div className="space-y-1">
                    <h4 className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-400">
                      Still need assistance?
                    </h4>
                    <h3 className="font-display font-bold text-slate-900 text-sm sm:text-base">
                      Submit a Priority Ticket
                    </h3>
                    <p className="text-[11px] text-slate-400 font-light leading-relaxed">
                      If you couldn't find an answer in our FAQ, describe your issue below. Our support administrators will respond within 4 hours.
                    </p>
                  </div>

                  {ticketSuccess ? (
                    <motion.div
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 text-center space-y-3"
                    >
                      <CheckCircle className="w-8 h-8 text-emerald-600 mx-auto" />
                      <div>
                        <h4 className="text-xs font-bold text-emerald-800">Support Ticket Received!</h4>
                        <p className="text-[10px] text-emerald-600 mt-1 leading-relaxed">
                          Your support ID is <span className="font-mono font-bold">#TK-{(Math.random() * 9000 + 1000).toFixed(0)}</span>. A priority notification has been broadcasted to the support team.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setTicketSuccess(false)}
                        className="py-1.5 px-3 bg-white hover:bg-slate-50 text-[10px] font-bold text-slate-700 border border-slate-200 rounded-lg transition"
                      >
                        Submit Another Ticket
                      </button>
                    </motion.div>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!ticketSubject || !ticketMessage) return;
                        setTicketSuccess(true);
                      }}
                      className="space-y-3.5 text-xs"
                    >
                      <div>
                        <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-1">
                          Issue Category *
                        </label>
                        <select
                          value={ticketCategory}
                          onChange={(e) => setTicketCategory(e.target.value)}
                          className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 bg-slate-50/50"
                        >
                          <option value="booking">Consultation Booking Issue</option>
                          <option value="rescheduling">Cancellation or Rescheduling</option>
                          <option value="payments">Invoicing / bKash Payment Failure</option>
                          <option value="vault">Secure Vault Document Upload</option>
                          <option value="other">General Inquiries / Account Issues</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-1">
                          Subject Headline *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Brief summary of your query..."
                          value={ticketSubject}
                          onChange={(e) => setTicketSubject(e.target.value)}
                          className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 bg-slate-50/50"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-1">
                          Detailed Description *
                        </label>
                        <textarea
                          required
                          rows={4}
                          placeholder="Describe your issue with dates or invoice references where possible..."
                          value={ticketMessage}
                          onChange={(e) => setTicketMessage(e.target.value)}
                          className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 bg-slate-50/50 resize-none placeholder-slate-400"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl tracking-wider uppercase text-[10px] transition duration-200 flex items-center justify-center gap-1.5 shadow-sm"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Submit Support Ticket</span>
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Reschedule Modal Simulation */}
      <AnimatePresence>
        {reschedulingId && (
          <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-sm w-full border border-slate-100 shadow-xl overflow-hidden"
            >
              <div className="bg-slate-800 px-6 py-5 text-white flex justify-between items-center border-b border-slate-700">
                <div>
                  <h4 className="font-display font-bold text-sm sm:text-base">Reschedule Time Slot</h4>
                  <p className="text-[10px] text-slate-300 mt-1 font-mono">Appt ID: {reschedulingId}</p>
                </div>
                <button 
                  onClick={() => setReschedulingId(null)}
                  className="text-slate-400 hover:text-white transition p-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 space-y-5 text-xs text-slate-700 bg-white">
                <div>
                  <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-1.5">New Consultation Date</label>
                  <input 
                    type="date" 
                    value={newDate} 
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 font-mono text-xs shadow-sm bg-slate-50/50"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-1.5">New Booking Hour</label>
                  <select 
                    value={newTime} 
                    onChange={(e) => setNewTime(e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 font-mono text-xs shadow-sm bg-slate-50/50"
                  >
                    <option value="09:00">09:00 AM</option>
                    <option value="10:00">10:00 AM</option>
                    <option value="11:30">11:30 AM</option>
                    <option value="14:00">02:00 PM</option>
                    <option value="15:30">03:30 PM</option>
                    <option value="16:00">04:00 PM</option>
                  </select>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                  <button
                    onClick={() => setReschedulingId(null)}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-650 font-bold rounded-xl cursor-pointer transition text-xs shadow-sm"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      if (reschedulingId.startsWith('apt-sim') && simulatedApt) {
                        setSimulatedApt({
                          ...simulatedApt,
                          date: newDate,
                          timeSlot: newTime
                        });
                      } else {
                        onRescheduleAppointment(reschedulingId, newDate, newTime);
                      }
                      setReschedulingId(null);
                      alert('Appointment rescheduled successfully!');
                    }}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl cursor-pointer transition text-xs shadow-sm hover:shadow"
                  >
                    Confirm Change
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Upload Document Dialog */}
      <AnimatePresence>
        {uploadingAptId && (
          <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-sm w-full border border-slate-100 shadow-xl overflow-hidden"
            >
              <div className="bg-slate-800 px-6 py-5 text-white flex justify-between items-center border-b border-slate-700">
                <div>
                  <h4 className="font-display font-bold text-sm sm:text-base">Upload Document Vault Item</h4>
                  <p className="text-[10px] text-slate-300 mt-1 font-mono">Annex paper files to Appt ID: {uploadingAptId}</p>
                </div>
                <button 
                  onClick={() => setUploadingAptId(null)}
                  className="text-slate-400 hover:text-white transition p-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleUploadDocument} className="p-6 space-y-5 text-xs text-slate-700 bg-white">
                <div>
                  <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-1.5">File Name</label>
                  <input 
                    type="text" 
                    value={docName}
                    onChange={(e) => setDocName(e.target.value)}
                    placeholder="e.g. Trade_License_Copy.pdf"
                    required
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 text-xs shadow-sm bg-slate-50/50"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-1.5">Document Category</label>
                  <select 
                    value={docCategory} 
                    onChange={(e) => setDocCategory(e.target.value as any)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 text-xs shadow-sm bg-slate-50/50"
                  >
                    {Object.values(DocumentCategory).map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setUploadingAptId(null)}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-650 font-bold rounded-xl cursor-pointer transition text-xs shadow-sm"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl cursor-pointer transition text-xs shadow-sm hover:shadow"
                  >
                    Upload Item
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}

        {isProfileSummaryModalOpen && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl max-w-2xl w-full border border-slate-100 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
              id="profile-summary-modal-card"
            >
              {/* Header */}
              <div className="bg-slate-800 px-6 py-5 text-white flex justify-between items-center border-b border-slate-750">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-indigo-600 rounded-xl">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm sm:text-base">Client Profile Summary</h4>
                    <p className="text-[10px] text-indigo-300 mt-0.5">Corporate identity & compliance dossier</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsProfileSummaryModalOpen(false)}
                  className="text-slate-400 hover:text-white transition p-1.5 hover:bg-slate-700/50 rounded-lg cursor-pointer"
                  id="close-profile-summary-modal-btn"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="p-6 sm:p-8 space-y-6 overflow-y-auto text-slate-700 bg-white">
                
                {/* Stats Section */}
                <div className="space-y-3">
                  <h5 className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-400">Appointment Statistics</h5>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-indigo-50/40 p-4 rounded-2xl border border-indigo-100/50 text-center">
                      <span className="text-xl font-black font-mono text-indigo-700 block">{
                        clientAppointments.filter(apt => 
                          apt.status === AppointmentStatus.APPROVED || 
                          apt.status === AppointmentStatus.CONFIRMED ||
                          apt.status === AppointmentStatus.PENDING ||
                          apt.status === AppointmentStatus.RESCHEDULED
                        ).length
                      }</span>
                      <span className="text-[10px] text-indigo-600 font-bold block mt-1">Upcoming</span>
                    </div>
                    <div className="bg-emerald-50/40 p-4 rounded-2xl border border-emerald-100/50 text-center">
                      <span className="text-xl font-black font-mono text-emerald-700 block">{
                        clientAppointments.filter(apt => apt.status === AppointmentStatus.COMPLETED).length
                      }</span>
                      <span className="text-[10px] text-emerald-600 font-bold block mt-1">Completed</span>
                    </div>
                    <div className="bg-rose-50/40 p-4 rounded-2xl border border-rose-100/50 text-center">
                      <span className="text-xl font-black font-mono text-rose-700 block">{
                        clientAppointments.filter(apt => apt.status === AppointmentStatus.CANCELLED).length
                      }</span>
                      <span className="text-[10px] text-rose-650 font-bold block mt-1">Cancelled</span>
                    </div>
                  </div>
                </div>

                {/* Contact Details Grid */}
                <div className="space-y-3">
                  <h5 className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-400">Contact & Organization</h5>
                  <div className="grid sm:grid-cols-2 gap-4 text-xs">
                    <div className="flex items-start gap-2.5 p-3.5 bg-slate-50 border border-slate-100 rounded-xl">
                      {clientProfile.avatar ? (
                        <img 
                          src={clientProfile.avatar} 
                          alt={clientProfile.name} 
                          className="w-8 h-8 rounded-full object-cover shrink-0 border border-indigo-150"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <User className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-mono">Full Name</span>
                        <strong className="text-slate-850 text-xs mt-0.5 block">{clientProfile.name}</strong>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5 p-3.5 bg-slate-50 border border-slate-100 rounded-xl">
                      <Mail className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-mono">Email Address</span>
                        <strong className="text-slate-800 text-xs mt-0.5 block font-mono truncate">{clientProfile.email}</strong>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5 p-3.5 bg-slate-50 border border-slate-100 rounded-xl">
                      <Phone className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-mono">Phone Number</span>
                        <strong className="text-slate-800 text-xs mt-0.5 block font-mono">{clientProfile.phone}</strong>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5 p-3.5 bg-slate-50 border border-slate-100 rounded-xl">
                      <Briefcase className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-mono">Company Name</span>
                        <strong className="text-slate-800 text-xs mt-0.5 block truncate">{clientProfile.company || 'Not Specified'}</strong>
                      </div>
                    </div>
                    <div className="sm:col-span-2 flex items-start gap-2.5 p-3.5 bg-slate-50 border border-slate-100 rounded-xl">
                      <MapPin className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-mono">Corporate Address</span>
                        <strong className="text-slate-800 text-xs mt-0.5 block leading-relaxed">{clientProfile.address || 'Not Specified'}</strong>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Client Bio Section */}
                <div className="space-y-3">
                  <h5 className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-400">Client Bio & Business Background</h5>
                  <div className="bg-slate-50 p-5 rounded-2xl border border-slate-150 shadow-inner">
                    {clientProfile.bio ? (
                      <p className="text-slate-755 text-xs leading-relaxed italic pl-3 border-l-2 border-indigo-500">
                        "{clientProfile.bio}"
                      </p>
                    ) : (
                      <p className="text-slate-400 text-xs italic text-center">
                        No background bio has been stored yet. Add one in the Profile settings.
                      </p>
                    )}
                  </div>
                </div>

              </div>

              {/* Footer Actions */}
              <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-between items-center shrink-0">
                <span className="text-[10px] text-slate-400 font-mono">Status: Verified Account</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setIsProfileSummaryModalOpen(false);
                      setActiveTab('profile');
                    }}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition cursor-pointer text-xs shadow-sm hover:shadow"
                  >
                    Edit Full Profile
                  </button>
                  <button
                    onClick={() => setIsProfileSummaryModalOpen(false)}
                    className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold rounded-xl transition cursor-pointer text-xs"
                  >
                    Close Summary
                  </button>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* IMMERSIVE CONSULTATION LIVE MEETING PORTAL OVERLAY */}
      <AnimatePresence>
        {isCallActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/95 z-50 overflow-hidden flex flex-col font-sans text-white"
          >
            {/* Header */}
            <div className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-3">
                <span className="p-2 bg-rose-600 text-white rounded-lg animate-pulse">
                  <Video className="w-4 h-4" />
                </span>
                <div>
                  <h2 className="font-display font-bold text-sm sm:text-base text-white">E-Lawyers Live Portal</h2>
                  <p className="text-[10px] text-slate-400 font-mono">
                    Secure 256-bit Encrypted Consultation Room • Appt #{nextApt?.id || 'sim-01'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 text-xs font-mono font-bold flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  {String(Math.floor(meetingTimeElapsed / 60)).padStart(2, '0')}:{String(meetingTimeElapsed % 60).padStart(2, '0')}
                </div>
                <button
                  onClick={() => setIsCallActive(false)}
                  className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Main Video & Chat Grid */}
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 overflow-hidden min-h-0">
              
              {/* Left Column: Video Feeds (8 cols on lg) */}
              <div className="lg:col-span-8 flex flex-col gap-6 h-full overflow-y-auto pr-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
                  
                  {/* Consultant Screen */}
                  <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden relative flex flex-col justify-between p-4 min-h-[280px] group shadow-inner">
                    {/* Top indicator bar */}
                    <div className="flex justify-between items-center z-10">
                      <span className="px-2.5 py-1 bg-slate-950/80 backdrop-blur-md rounded-lg text-[9px] font-bold font-mono tracking-wider uppercase text-emerald-400 flex items-center gap-1.5 border border-emerald-500/20">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                        Host (Live)
                      </span>
                      <span className="text-[10px] font-semibold text-slate-400 bg-slate-950/60 px-2 py-1 rounded-lg">
                        1080p Stream
                      </span>
                    </div>

                    {/* Middle: Video Stream representation */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-slate-950/25">
                      <div className="relative">
                        <img 
                          src={
                            consultants.find(c => c.id === nextApt?.consultantId)?.image || 
                            'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=256'
                          } 
                          alt="Advisor"
                          className="w-24 h-24 rounded-full object-cover border-4 border-slate-800 shadow-xl"
                        />
                        {/* Audio equalizer animation */}
                        <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white p-1.5 rounded-full border-2 border-slate-900">
                          <Mic className="w-3.5 h-3.5" />
                        </div>
                      </div>
                      <div className="text-center">
                        <h4 className="font-bold text-sm text-white">
                          {consultants.find(c => c.id === nextApt?.consultantId)?.name || 'Barrister S. M. Ahmed'}
                        </h4>
                        <p className="text-[10px] text-indigo-400 font-medium">
                          {consultants.find(c => c.id === nextApt?.consultantId)?.position || 'Senior Advisor'}
                        </p>
                      </div>
                    </div>

                    {/* Bottom overlay bar */}
                    <div className="z-10 flex justify-between items-center mt-auto bg-slate-950/70 p-3 rounded-xl border border-slate-800/60 backdrop-blur-sm">
                      <span className="text-xs font-bold">Audio Connection Stable</span>
                      <div className="flex gap-1 items-end h-3 px-1.5 font-mono">
                        <span className="w-1 h-2 bg-emerald-500 animate-bounce" style={{ animationDelay: '0.1s' }} />
                        <span className="w-1 h-3 bg-emerald-500 animate-bounce" style={{ animationDelay: '0.3s' }} />
                        <span className="w-1 h-1.5 bg-emerald-500 animate-bounce" style={{ animationDelay: '0.5s' }} />
                        <span className="w-1 h-2.5 bg-emerald-500 animate-bounce" style={{ animationDelay: '0.2s' }} />
                      </div>
                    </div>
                  </div>

                  {/* Client Screen */}
                  <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden relative flex flex-col justify-between p-4 min-h-[280px] group shadow-inner">
                    {/* Top status */}
                    <div className="flex justify-between items-center z-10">
                      <span className="px-2.5 py-1 bg-slate-950/80 backdrop-blur-md rounded-lg text-[9px] font-bold font-mono tracking-wider uppercase text-indigo-400 border border-indigo-500/20">
                        Client Participant
                      </span>
                      {videoEnabled ? (
                        <span className="text-[10px] font-semibold text-emerald-400 bg-slate-950/60 px-2 py-1 rounded-lg">
                          Webcam Active
                        </span>
                      ) : (
                        <span className="text-[10px] font-semibold text-rose-400 bg-slate-950/60 px-2 py-1 rounded-lg">
                          Camera Muted
                        </span>
                      )}
                    </div>

                    {/* Middle: Video Stream representation */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-slate-950/20">
                      <div className="relative">
                        <div className="w-24 h-24 rounded-full bg-slate-800 border-4 border-slate-700 flex items-center justify-center overflow-hidden shadow-xl">
                          {videoEnabled ? (
                            clientProfile.avatar ? (
                              <img 
                                src={clientProfile.avatar} 
                                alt={clientProfile.name} 
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                            ) : (
                              <User className="w-10 h-10 text-slate-400" />
                            )
                          ) : (
                            <VideoOff className="w-10 h-10 text-rose-500" />
                          )}
                        </div>
                        <div className={`absolute -bottom-1 -right-1 p-1.5 rounded-full border-2 border-slate-900 ${
                          micEnabled ? 'bg-indigo-500 text-white' : 'bg-rose-500 text-white'
                        }`}>
                          {micEnabled ? <Mic className="w-3.5 h-3.5" /> : <MicOff className="w-3.5 h-3.5" />}
                        </div>
                      </div>
                      <div className="text-center">
                        <h4 className="font-bold text-sm text-white">{clientProfile.name}</h4>
                        <p className="text-[10px] text-slate-400">Representative</p>
                      </div>
                    </div>

                    {/* Bottom overlay bar */}
                    <div className="z-10 flex justify-between items-center mt-auto bg-slate-950/70 p-3 rounded-xl border border-slate-800/60 backdrop-blur-sm">
                      <span className="text-xs font-bold">You</span>
                      <span className="text-[10px] text-indigo-400">Client Console</span>
                    </div>
                  </div>

                </div>

                {/* Call action triggers bar */}
                <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex justify-center items-center gap-4 shadow-lg shrink-0">
                  <button
                    onClick={() => setMicEnabled(!micEnabled)}
                    className={`p-3.5 rounded-xl border transition duration-150 cursor-pointer ${
                      micEnabled 
                        ? 'bg-slate-800 border-slate-700 text-slate-100 hover:bg-slate-700' 
                        : 'bg-rose-600/20 border-rose-500/30 text-rose-400 hover:bg-rose-600/35'
                    }`}
                    title={micEnabled ? "Mute Microphone" : "Unmute Microphone"}
                  >
                    {micEnabled ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
                  </button>

                  <button
                    onClick={() => setVideoEnabled(!videoEnabled)}
                    className={`p-3.5 rounded-xl border transition duration-150 cursor-pointer ${
                      videoEnabled 
                        ? 'bg-slate-800 border-slate-700 text-slate-100 hover:bg-slate-700' 
                        : 'bg-rose-600/20 border-rose-500/30 text-rose-400 hover:bg-rose-600/35'
                    }`}
                    title={videoEnabled ? "Stop Camera" : "Start Camera"}
                  >
                    {videoEnabled ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
                  </button>

                  <button
                    onClick={() => {
                      setScreenSharing(!screenSharing);
                      alert(screenSharing ? "Screen sharing terminated." : "Simulating screen sharing of your dashboard artifacts...");
                    }}
                    className={`p-3.5 rounded-xl border transition duration-150 cursor-pointer ${
                      screenSharing 
                        ? 'bg-emerald-600/20 border-emerald-500/30 text-emerald-400 hover:bg-emerald-600/35' 
                        : 'bg-slate-800 border-slate-700 text-slate-100 hover:bg-slate-700'
                    }`}
                    title="Share Screen"
                  >
                    <Monitor className="w-5 h-5" />
                  </button>

                  <button
                    onClick={() => {
                      setIsCallActive(false);
                      alert("You have disconnected from the video consultation room. Your consulting draft has been automatically saved.");
                    }}
                    className="p-3.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl shadow-lg hover:shadow-rose-900/30 transition duration-150 cursor-pointer"
                    title="End Call"
                  >
                    <PhoneOff className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Right Column: Interactive Chat Log (4 cols on lg) */}
              <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col overflow-hidden h-full">
                <div className="p-4 border-b border-slate-800 flex justify-between items-center shrink-0 bg-slate-950/20">
                  <h3 className="font-display font-bold text-xs text-white tracking-wider uppercase flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-indigo-400" />
                    Meeting Case Chat
                  </h3>
                  <span className="text-[10px] px-2 py-0.5 bg-indigo-500/10 text-indigo-400 font-mono rounded-full">Secure SSL</span>
                </div>

                {/* Messages pane */}
                <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs font-sans">
                  {meetingMessages.map((msg, idx) => (
                    <div key={idx} className={`flex flex-col ${msg.sender === 'You' ? 'items-end' : 'items-start'}`}>
                      <div className="flex items-center gap-2 mb-1 text-[10px] text-slate-400">
                        <span className="font-bold">{msg.sender}</span>
                        <span>•</span>
                        <span className="font-mono">{msg.time}</span>
                      </div>
                      <div className={`p-3 rounded-2xl max-w-[85%] leading-relaxed break-words shadow-sm ${
                        msg.sender === 'You' 
                          ? 'bg-indigo-600 text-white rounded-tr-none' 
                          : 'bg-slate-800 text-slate-100 rounded-tl-none'
                      }`}>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Send Input */}
                <form onSubmit={handleSendMeetingMessage} className="p-4 border-t border-slate-800 flex gap-2 shrink-0 bg-slate-950/10">
                  <input
                    type="text"
                    value={newMessageText}
                    onChange={(e) => setNewMessageText(e.target.value)}
                    placeholder="Ask your advisor or send details..."
                    className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition"
                  />
                  <button
                    type="submit"
                    className="p-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
