import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  Clock, 
  User, 
  Briefcase, 
  FileText, 
  Upload, 
  CreditCard, 
  CheckCircle, 
  ChevronLeft, 
  ChevronRight, 
  Video, 
  PhoneCall, 
  MapPin, 
  File, 
  Trash2, 
  ShieldCheck, 
  ShieldAlert,
  Info,
  DollarSign,
  Gift,
  Search,
  Filter
} from 'lucide-react';
import { 
  Service, 
  Consultant, 
  Appointment, 
  AppointmentType, 
  AppointmentStatus, 
  MeetingType, 
  DocumentCategory, 
  DocumentFile, 
  SystemSettings 
} from '../types';

interface BookingFlowProps {
  appointments: Appointment[];
  services: Service[];
  consultants: Consultant[];
  systemSettings: SystemSettings;
  preSelectedServiceId?: string;
  preSelectedConsultantId?: string;
  onBookingComplete: (newAppointment: Appointment) => void;
  onCancel: () => void;
}

export default function BookingFlow({
  appointments,
  services,
  consultants,
  systemSettings,
  preSelectedServiceId,
  preSelectedConsultantId,
  onBookingComplete,
  onCancel
}: BookingFlowProps) {
  // Wizard Step
  const [currentStep, setCurrentStep] = useState<number>(0);

  // Selections
  const [apptType, setApptType] = useState<AppointmentType | null>(null);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(preSelectedServiceId || services[0]?.id || '');
  const [selectedConsultantId, setSelectedConsultantId] = useState<string>(preSelectedConsultantId || consultants[0]?.id || '');
  const [meetingType, setMeetingType] = useState<MeetingType>(MeetingType.VIDEO);
  const [selectedDate, setSelectedDate] = useState<string>('2026-07-16');
  const [selectedSlot, setSelectedSlot] = useState<string>('');

  // Service Search and Categorization
  const [serviceSearch, setServiceSearch] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Compile unique service categories from the services array
  const serviceCategories = useMemo(() => {
    const cats = new Set<string>();
    services.forEach(s => {
      if (srvHasCategory(s)) {
        cats.add(s.category!);
      }
    });
    return ['All', ...Array.from(cats)];
  }, [services]);

  function srvHasCategory(srv: any): srv is { category: string } {
    return typeof srv.category === 'string' && srv.category.trim().length > 0;
  }

  // Filter services by search text and category
  const filteredServices = useMemo(() => {
    return services.filter(srv => {
      const matchesCategory = selectedCategory === 'All' || srv.category === selectedCategory;
      const matchesSearch = srv.name.toLowerCase().includes(serviceSearch.toLowerCase()) || 
                            srv.description.toLowerCase().includes(serviceSearch.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [services, selectedCategory, serviceSearch]);

  // Client Details
  const [clientName, setClientName] = useState<string>('');
  const [clientPhone, setClientPhone] = useState<string>('');
  const [clientEmail, setClientEmail] = useState<string>('');
  const [companyName, setCompanyName] = useState<string>('');
  const [address, setAddress] = useState<string>('');
  const [subject, setSubject] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [clientBio, setClientBio] = useState<string>('');

  // Configurable free session duration chosen by the user (defaulting to system settings)
  const [freeSessionDurationSelected, setFreeSessionDurationSelected] = useState<'10 mins' | '30 mins'>(
    systemSettings.freeSessionDuration || '30 mins'
  );

  // Compute validation errors based on free appointment limits (slots per day/week, client monthly limit)
  const freeLimitsError = useMemo(() => {
    if (apptType !== AppointmentType.FREE) return null;

    // 1. Daily limit check (only relevant if step >= 4 where date is selected)
    if (currentStep >= 4 && selectedDate) {
      const dailyCount = appointments.filter(apt => 
        apt.type === AppointmentType.FREE && 
        apt.date === selectedDate && 
        apt.status !== AppointmentStatus.CANCELLED &&
        apt.status !== AppointmentStatus.REJECTED
      ).length;
      
      if (dailyCount >= systemSettings.maxFreeAppointmentsPerDay) {
        return {
          type: 'daily',
          message: `Daily Limit Exceeded: There are already ${dailyCount} free sessions scheduled for ${selectedDate}. Max limit is ${systemSettings.maxFreeAppointmentsPerDay} per day. Please select a different date or book a Paid Appointment.`
        };
      }

      // 2. Weekly limit check
      const getWeekStart = (dateStr: string) => {
        const d = new Date(dateStr);
        const day = d.getDay();
        const diff = d.getDate() - day + (day === 0 ? -6 : 1);
        const wStart = new Date(d.setDate(diff));
        return wStart.toISOString().split('T')[0];
      };

      const targetWeekStart = getWeekStart(selectedDate);
      const weeklyCount = appointments.filter(apt => 
        apt.type === AppointmentType.FREE && 
        getWeekStart(apt.date) === targetWeekStart && 
        apt.status !== AppointmentStatus.CANCELLED &&
        apt.status !== AppointmentStatus.REJECTED
      ).length;

      if (weeklyCount >= systemSettings.maxFreeAppointmentsPerWeek) {
        return {
          type: 'weekly',
          message: `Weekly Limit Exceeded: There are already ${weeklyCount} free sessions booked for the week starting ${targetWeekStart}. Max limit is ${systemSettings.maxFreeAppointmentsPerWeek} per week. Please select a different week or book a Paid Appointment.`
        };
      }
    }

    // 3. Monthly client usage limit check
    if (currentStep >= 5 && clientEmail) {
      const userEmailClean = clientEmail.trim().toLowerCase();
      if (userEmailClean) {
        const monthYearStr = selectedDate.substring(0, 7); // "YYYY-MM"
        const clientMonthlyCount = appointments.filter(apt => 
          apt.type === AppointmentType.FREE && 
          apt.clientInfo.email.trim().toLowerCase() === userEmailClean && 
          apt.status !== AppointmentStatus.CANCELLED &&
          apt.status !== AppointmentStatus.REJECTED &&
          apt.date.substring(0, 7) === monthYearStr
        ).length;

        if (clientMonthlyCount >= systemSettings.maxFreeAppointmentsPerMonth) {
          const monthName = new Date(selectedDate).toLocaleString('default', { month: 'long', year: 'numeric' });
          return {
            type: 'client_usage',
            message: `Usage Limit Exceeded: The email "${clientEmail}" has already registered a free consultation in ${monthName}. Clients are allowed at most ${systemSettings.maxFreeAppointmentsPerMonth} free appointment per calendar month. Please upgrade to a Paid Appointment for comprehensive, immediate legal support.`
          };
        }
      }
    }

    return null;
  }, [apptType, currentStep, selectedDate, clientEmail, appointments, systemSettings]);

  // Documents
  const [uploadedFiles, setUploadedFiles] = useState<DocumentFile[]>([]);
  const [selectedDocCategory, setSelectedDocCategory] = useState<DocumentCategory>(DocumentCategory.NID);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  // Payment State
  const [paymentGateway, setPaymentGateway] = useState<string>('bKash');
  const [walletNumber, setWalletNumber] = useState<string>('');
  const [cardName, setCardName] = useState<string>('');
  const [cardNumber, setCardNumber] = useState<string>('');
  const [cardExpiry, setCardExpiry] = useState<string>('');
  const [cardCvv, setCardCvv] = useState<string>('');
  const [isProcessingPayment, setIsProcessingPayment] = useState<boolean>(false);
  const [paymentOtp, setPaymentOtp] = useState<string>('');
  const [paymentStep, setPaymentStep] = useState<'details' | 'otp' | 'success'>('details');

  // Generate date list for the calendar (next 7 days starting tomorrow)
  const availableDates = useMemo(() => {
    const dates = [];
    const today = new Date('2026-07-15T13:30:10-07:00');
    
    for (let i = 1; i <= 7; i++) {
      const nextDate = new Date(today);
      nextDate.setDate(today.getDate() + i);
      const yyyy = nextDate.getFullYear();
      const mm = String(nextDate.getMonth() + 1).padStart(2, '0');
      const dd = String(nextDate.getDate()).padStart(2, '0');
      
      const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const dayName = daysOfWeek[nextDate.getDay()];
      
      // Filter out Fridays (typical weekend in Bangladesh)
      if (dayName !== 'Friday') {
        dates.push({
          dateStr: `${yyyy}-${mm}-${dd}`,
          dayName,
          label: nextDate.toLocaleDateString('en-US', { day: 'numeric', month: 'short' })
        });
      }
    }
    return dates;
  }, []);

  // Filter consultants matching selected service
  const filteredConsultants = useMemo(() => {
    const service = services.find(s => s.id === selectedServiceId);
    if (!service) return consultants;
    return consultants.filter(c => service.consultantIds.includes(c.id));
  }, [selectedServiceId, services, consultants]);

  // Handle selected consultant availability slot generator
  const availableSlots = useMemo(() => {
    const consultant = consultants.find(c => c.id === selectedConsultantId);
    if (!consultant) return [];
    
    let slots = consultant.availableTimeSlots;

    // Filter out slots already booked for this consultant on the selected date
    const bookedSlotsForDate = appointments
      .filter(apt => 
        apt.consultantId === selectedConsultantId && 
        apt.date === selectedDate && 
        apt.status !== AppointmentStatus.CANCELLED &&
        apt.status !== AppointmentStatus.REJECTED
      )
      .map(apt => apt.timeSlot);

    slots = slots.filter(slot => !bookedSlotsForDate.includes(slot));

    // Free appointments: limited to morning briefing slots (before 1:00 PM / 13:00) with a sessional time constraint
    if (apptType === AppointmentType.FREE) {
      return slots.filter(slot => {
        const hour = parseInt(slot.split(':')[0], 10);
        return hour < 13;
      });
    }
    // Paid appointments: unlimited duration, full access to all slots
    return slots;
  }, [selectedConsultantId, consultants, apptType, appointments, selectedDate]);

  // Selected details reference
  const selectedService = services.find(s => s.id === selectedServiceId);
  const selectedConsultant = consultants.find(c => c.id === selectedConsultantId);

  // Form Validation
  const isStepValid = (step: number) => {
    // If free limits are exceeded, block the step progression
    if (apptType === AppointmentType.FREE && freeLimitsError) {
      if (step === 4 && (freeLimitsError.type === 'daily' || freeLimitsError.type === 'weekly')) {
        return false;
      }
      if (step === 5 && freeLimitsError.type === 'client_usage') {
        return false;
      }
    }

    switch(step) {
      case 0:
        return !!apptType;
      case 1:
        return !!selectedServiceId;
      case 2:
        return !!selectedConsultantId;
      case 3:
        return !!meetingType;
      case 4:
        return !!selectedDate && !!selectedSlot;
      case 5: // Client info
        return !!clientName && !!clientPhone && !!clientEmail && !!subject && !!description;
      case 6: // Documents upload (optional)
        return true;
      case 7: // Payment (only required if Paid Appointment)
        if (apptType === AppointmentType.FREE) return true;
        if (paymentGateway === 'bKash' || paymentGateway === 'Nagad' || paymentGateway === 'Rocket') {
          return walletNumber.length >= 11;
        }
        return cardNumber.length >= 16 && cardExpiry.length >= 4 && cardCvv.length >= 3;
      default:
        return true;
    }
  };

  // Mock document drag and drop
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      addMockFile(file.name, file.size);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      addMockFile(file.name, file.size);
    }
  };

  const addMockFile = (name: string, size: number) => {
    const formattedSize = size > 1024 * 1024 
      ? `${(size / (1024 * 1024)).toFixed(1)} MB` 
      : `${(size / 1024).toFixed(0)} KB`;
      
    const newDoc: DocumentFile = {
      id: `doc-${Date.now()}`,
      name,
      category: selectedDocCategory,
      fileSize: formattedSize,
      uploadDate: new Date().toISOString().split('T')[0],
      fileType: name.split('.').pop() || 'pdf'
    };
    setUploadedFiles([...uploadedFiles, newDoc]);
  };

  const removeFile = (id: string) => {
    setUploadedFiles(uploadedFiles.filter(f => f.id !== id));
  };

  // Pricing calculation
  const subtotal = selectedService?.price || 0;
  const tax = Math.round(subtotal * (systemSettings.vatRate / 100));
  const discount = apptType === AppointmentType.FREE ? subtotal + tax : 0; // 100% off if free
  const total = apptType === AppointmentType.FREE ? 0 : subtotal + tax;

  // Handle Payment Process
  const handleNextOrSubmit = () => {
    if (apptType === AppointmentType.PAID && currentStep === 7 && paymentStep === 'details') {
      // Trigger simulation OTP
      setIsProcessingPayment(true);
      setTimeout(() => {
        setIsProcessingPayment(false);
        setPaymentStep('otp');
      }, 1500);
      return;
    }

    if (apptType === AppointmentType.PAID && currentStep === 7 && paymentStep === 'otp') {
      // Validate OTP and confirm booking
      setIsProcessingPayment(true);
      setTimeout(() => {
        setIsProcessingPayment(false);
        setPaymentStep('success');
        // Proceed to generate appointment
        completeBooking();
      }, 1500);
      return;
    }

    if (currentStep === 7 && apptType === AppointmentType.FREE) {
      completeBooking();
      return;
    }

    if (currentStep < 7) {
      setCurrentStep(currentStep + 1);
    }
  };

  const completeBooking = () => {
    const aptId = `apt-${Math.floor(100000 + Math.random() * 900000)}`;
    const invId = apptType === AppointmentType.PAID ? `inv-${Math.floor(200 + Math.random() * 800)}` : undefined;

    const newAppointment: Appointment = {
      id: aptId,
      type: apptType as AppointmentType,
      serviceId: selectedServiceId,
      consultantId: selectedConsultantId,
      meetingType,
      date: selectedDate,
      timeSlot: selectedSlot,
      clientInfo: {
        name: clientName,
        phone: clientPhone,
        email: clientEmail,
        companyName,
        address,
        subject,
        description,
        clientBio
      },
      documents: uploadedFiles,
      status: apptType === AppointmentType.FREE 
        ? (systemSettings.requireFreeApproval ? AppointmentStatus.PENDING : AppointmentStatus.CONFIRMED)
        : AppointmentStatus.CONFIRMED,
      paymentDetails: apptType === AppointmentType.PAID ? {
        gateway: paymentGateway,
        amount: total,
        transactionId: `${paymentGateway.toUpperCase()}${Math.floor(1000000 + Math.random() * 9000000)}`,
        paymentDate: new Date().toISOString().split('T')[0],
        status: 'success'
      } : undefined,
      invoiceId: invId,
      duration: apptType === AppointmentType.FREE ? freeSessionDurationSelected : 'Unlimited'
    };

    onBookingComplete(newAppointment);
  };

  const stepLabels = [
    'Consultation Type',
    'Select Service',
    'Select Advisor',
    'Meeting Channel',
    'Select Date & Time',
    'Client Particulars',
    'Document Annexure',
    'Billing Details'
  ];

  return (
    <div id="booking-flow-root" className="w-full max-w-[98%] mx-auto bg-white border border-slate-200 shadow-xl transition-all duration-300 rounded-2xl overflow-hidden my-8">
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
      {/* Header */}
      <div className="bg-slate-800 px-8 py-6 text-white flex justify-between items-center border-b border-slate-700 shadow-sm">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-indigo-400 font-mono font-bold">Appointment Engine v2.1</span>
          <h2 className="text-xl sm:text-2xl font-display font-bold tracking-tight text-white mt-0.5">Schedule Consultation</h2>
        </div>
        <button 
          id="close-booking-flow"
          onClick={onCancel}
          className="px-4 py-2 bg-slate-900/50 hover:bg-slate-900/80 text-slate-100 hover:text-white rounded-xl text-xs font-bold cursor-pointer transition shadow-sm hover:shadow border border-slate-700"
        >
          Cancel Booking
        </button>
      </div>

      {/* Progress Tracker */}
      <div className="bg-slate-50/50 border-b border-slate-200/60 px-8 py-5 overflow-x-auto whitespace-nowrap flex items-center gap-3 no-scrollbar">
        {stepLabels.map((label, idx) => {
          const isActive = currentStep === idx;
          const isCompleted = currentStep > idx;
          return (
            <React.Fragment key={idx}>
              <div className="flex items-center gap-2 shrink-0">
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold font-mono transition duration-200 ${
                  isActive ? 'bg-indigo-600 text-white shadow-sm ring-2 ring-indigo-100' : 
                  isCompleted ? 'bg-emerald-100 text-emerald-700 border border-emerald-200/50' : 'bg-slate-200/80 text-slate-500'
                }`}>
                  {isCompleted ? '✓' : idx}
                </span>
                <span className={`text-xs font-semibold tracking-wide transition duration-200 ${isActive ? 'text-indigo-600 font-bold' : 'text-slate-500'}`}>
                  {label}
                </span>
              </div>
              {idx < stepLabels.length - 1 && <span className="text-slate-300 font-light px-1">/</span>}
            </React.Fragment>
          );
        })}
      </div>

      <div className="p-8 lg:p-10 min-h-[420px]">
        {/* STEP 0: Choose Appointment Type */}
        {currentStep === 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="text-center space-y-2 max-w-lg mx-auto">
              <h3 className="text-xl font-display font-bold text-slate-800 tracking-tight">Select consultation mode to get started</h3>
              <p className="text-xs text-slate-500 font-light leading-relaxed">We offer both preliminary brief discussions for free and unlimited, deep-dive strategic paid legal advisory.</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-8 max-w-3xl mx-auto pt-4">
              {/* Free Option */}
              <button
                id="select-free-type"
                onClick={() => setApptType(AppointmentType.FREE)}
                className={`p-8 text-left rounded-2xl border-2 transition duration-250 flex flex-col justify-between h-64 cursor-pointer shadow-sm hover:shadow-md ${
                  apptType === AppointmentType.FREE 
                    ? 'border-indigo-600 bg-indigo-50/40 shadow-md ring-1 ring-indigo-600' 
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="space-y-4">
                  <div className="inline-flex p-3 bg-indigo-100/80 text-indigo-600 rounded-xl">
                    <Gift className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-slate-800 text-lg">Free Appointment</h4>
                    <span className="text-xs text-indigo-600 font-bold tracking-wider uppercase font-mono mt-0.5 block">(10/30 min limit)</span>
                    <p className="text-xs text-slate-500 font-light mt-2 leading-relaxed">
                      Preliminary brief consultation. Best for brief case vetting, general procedures, and standard fee inquiries. Capped at {systemSettings.freeSessionDuration}.
                    </p>
                  </div>
                </div>
                <div className="text-xs font-bold text-indigo-600 uppercase tracking-widest font-mono">৳0 Free of Cost</div>
              </button>

              {/* Paid Option */}
              <button
                id="select-paid-type"
                onClick={() => setApptType(AppointmentType.PAID)}
                className={`p-8 text-left rounded-2xl border-2 transition duration-250 flex flex-col justify-between h-64 cursor-pointer shadow-sm hover:shadow-md ${
                  apptType === AppointmentType.PAID 
                    ? 'border-indigo-600 bg-indigo-50/40 shadow-md ring-1 ring-indigo-600' 
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="space-y-4">
                  <div className="inline-flex p-3 bg-amber-100/80 text-amber-600 rounded-xl">
                    <DollarSign className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-slate-800 text-lg">Paid Appointment</h4>
                    <span className="text-xs text-amber-600 font-bold tracking-wider uppercase font-mono mt-0.5 block">(Unlimited duration)</span>
                    <p className="text-xs text-slate-500 font-light mt-2 leading-relaxed">
                      Comprehensive corporate or private consultation with unlimited length. Deep-dive reviews, detailed contract audit, and direct partner counsel.
                    </p>
                  </div>
                </div>
                <div className="text-xs font-bold text-amber-600 uppercase tracking-widest font-mono">Service-fee Based</div>
              </button>
            </div>

            {/* Configurable Free Appointment Duration Choice */}
            {apptType === AppointmentType.FREE && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ duration: 0.2 }}
                className="max-w-3xl mx-auto p-5 bg-indigo-50/50 border border-indigo-100 rounded-2xl space-y-3 shadow-inner"
              >
                <div className="flex items-center gap-2 text-indigo-900 font-bold">
                  <Gift className="w-4 h-4 text-indigo-600" />
                  <h4 className="text-xs uppercase font-mono tracking-wider">Configure Free Session Duration</h4>
                </div>
                <p className="text-[11px] text-slate-500 leading-normal">
                  Our initial consultations have a configurable duration. Select either a brief check-in or standard preliminary case vetting:
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { val: '10 mins', label: '10 Minutes Brief Session', desc: 'Suitable for simple regulatory questions & quick vetting.' },
                    { val: '30 mins', label: '30 Minutes Standard Session', desc: 'Sufficient for general legal guidance & fee estimation.' }
                  ].map((item) => (
                    <button
                      key={item.val}
                      type="button"
                      id={`free-dur-choice-${item.val.replace(' ', '-')}`}
                      onClick={() => setFreeSessionDurationSelected(item.val as '10 mins' | '30 mins')}
                      className={`p-4 text-left rounded-xl border transition-all duration-200 cursor-pointer ${
                        freeSessionDurationSelected === item.val
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-md ring-2 ring-indigo-200'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="block font-bold text-xs">{item.label}</span>
                        {freeSessionDurationSelected === item.val && (
                          <span className="text-[9px] bg-white text-indigo-700 font-bold px-1.5 py-0.5 rounded uppercase font-mono shadow-sm">Selected</span>
                        )}
                      </div>
                      <span className={`block text-[10px] mt-1.5 leading-relaxed font-light ${
                        freeSessionDurationSelected === item.val ? 'text-indigo-100' : 'text-slate-400'
                      }`}>{item.desc}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* STEP 1: Choose Service */}
        {currentStep === 1 && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="text-center space-y-2 max-w-lg mx-auto">
              <h3 className="text-xl font-display font-bold text-slate-800 tracking-tight">Choose a primary service category</h3>
              <p className="text-xs text-slate-500 font-light leading-relaxed">Select the domain that matches your current business requirements.</p>
            </div>

            {/* Search and Filters */}
            <div className="space-y-4 pt-2">
              <div className="relative max-w-md mx-auto">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                  <Search className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  placeholder="Search 96 services..."
                  value={serviceSearch}
                  onChange={(e) => setServiceSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition"
                />
                {serviceSearch && (
                  <button
                    onClick={() => setServiceSearch('')}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-xs text-slate-400 hover:text-slate-600 font-medium"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Scrollable Categories List */}
              <div className="flex items-center gap-2 max-w-4xl mx-auto overflow-x-auto pb-1 pt-1 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none">
                <span className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider shrink-0 flex items-center gap-1">
                  <Filter className="w-3 h-3" /> Dept:
                </span>
                {serviceCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-semibold tracking-wide whitespace-nowrap transition cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="text-[10px] text-slate-400 font-mono flex justify-between items-center px-1">
                <span>Total: 96 offerings</span>
                <span>Found: {filteredServices.length} {filteredServices.length === 1 ? 'service' : 'services'}</span>
              </div>
            </div>

            {/* Services Grid (Scrollable for UX layout precision) */}
            {filteredServices.length > 0 ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 max-h-[400px] overflow-y-auto pr-1">
                {filteredServices.map((srv) => (
                  <button
                    key={srv.id}
                    id={`srv-select-${srv.id}`}
                    onClick={() => setSelectedServiceId(srv.id)}
                    className={`p-4 text-left border rounded-xl flex justify-between items-start transition duration-150 cursor-pointer shadow-sm hover:shadow-md ${
                      selectedServiceId === srv.id 
                        ? 'border-indigo-600 bg-indigo-50/20 ring-1 ring-indigo-600 shadow-md' 
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="space-y-1 pr-4">
                      <div className="text-[9px] uppercase tracking-wider font-mono font-bold text-indigo-600 mb-0.5">
                        {srv.category}
                      </div>
                      <h4 className="font-semibold text-slate-800 text-xs tracking-tight leading-snug">{srv.name}</h4>
                      <p className="text-[11px] text-slate-400 font-light line-clamp-2 mt-0.5 leading-relaxed">{srv.description}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-xs font-bold text-slate-800 font-mono block">
                        ৳{apptType === AppointmentType.FREE ? '0' : srv.price.toLocaleString()}
                      </span>
                      <span className="text-[9px] text-slate-400 block font-mono mt-0.5 whitespace-nowrap">{srv.duration}</span>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-slate-50 border border-slate-200/60 rounded-2xl max-w-md mx-auto space-y-3">
                <p className="text-xs text-slate-500 font-light">No services match your search or filter criteria.</p>
                <button
                  onClick={() => {
                    setServiceSearch('');
                    setSelectedCategory('All');
                  }}
                  className="px-4 py-2 bg-white border border-slate-200 hover:border-slate-300 text-indigo-600 text-xs font-semibold rounded-lg shadow-sm transition"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </motion.div>
        )}

        {/* STEP 2: Choose Consultant */}
        {currentStep === 2 && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="text-center space-y-2 max-w-lg mx-auto">
              <h3 className="text-xl font-display font-bold text-slate-800 tracking-tight">Select your advisory consultant</h3>
              <p className="text-xs text-slate-500 font-light leading-relaxed">These professionals are specialized in your selected domain.</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pt-4">
              {filteredConsultants.map((con) => (
                <button
                  key={con.id}
                  id={`con-select-${con.id}`}
                  onClick={() => setSelectedConsultantId(con.id)}
                  className={`p-6 border rounded-2xl flex gap-5 text-left transition duration-200 cursor-pointer shadow-sm hover:shadow-md ${
                    selectedConsultantId === con.id 
                      ? 'border-indigo-600 bg-indigo-50/40 ring-1 ring-indigo-600 shadow-md' 
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <img 
                    src={con.image} 
                    alt={con.name}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 rounded-xl object-cover object-top border border-slate-200 shadow-sm shrink-0"
                  />
                  <div className="space-y-1 flex-1 min-w-0">
                    <h4 className="font-bold text-slate-800 text-sm truncate tracking-tight">{con.name}</h4>
                    <p className="text-xs text-indigo-600 font-semibold truncate">{con.position}</p>
                    <p className="text-[10px] text-slate-400 font-medium mt-0.5 font-mono">Exp: {con.experience} • Rating: ★{con.rating.toFixed(1)}</p>
                    
                    <div className="flex flex-wrap gap-1 mt-2">
                      {con.expertise.slice(0, 2).map((exp, i) => (
                        <span key={i} className="text-[9px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-medium">
                          {exp}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* STEP 3: Choose Meeting Type */}
        {currentStep === 3 && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="text-center space-y-2 max-w-lg mx-auto">
              <h3 className="text-xl font-display font-bold text-slate-800 tracking-tight">Choose consultation medium</h3>
              <p className="text-xs text-slate-500 font-light leading-relaxed">We can meet physically at our Gulshan chambers or virtually via video/phone call.</p>
            </div>

            <div className="grid grid-cols-3 gap-6 max-w-xl mx-auto pt-4">
              {/* Video */}
              <button
                id="select-meeting-video"
                onClick={() => setMeetingType(MeetingType.VIDEO)}
                className={`p-6 rounded-2xl border transition duration-200 flex flex-col items-center gap-4 text-center cursor-pointer shadow-sm hover:shadow-md ${
                  meetingType === MeetingType.VIDEO 
                    ? 'border-indigo-600 bg-indigo-50/40 text-indigo-600 font-bold ring-1 ring-indigo-600' 
                    : 'border-slate-200 bg-white hover:border-slate-300 text-slate-600'
                }`}
              >
                <div className="p-3.5 bg-indigo-50 text-indigo-600 rounded-full shadow-sm">
                  <Video className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-slate-800">Video Meeting</h4>
                  <p className="text-[10px] text-slate-400 font-medium">Google Meet/Zoom</p>
                </div>
              </button>

              {/* Physical */}
              <button
                id="select-meeting-physical"
                onClick={() => setMeetingType(MeetingType.PHYSICAL)}
                className={`p-6 rounded-2xl border transition duration-200 flex flex-col items-center gap-4 text-center cursor-pointer shadow-sm hover:shadow-md ${
                  meetingType === MeetingType.PHYSICAL 
                    ? 'border-indigo-600 bg-indigo-50/40 text-indigo-600 ring-1 ring-indigo-600' 
                    : 'border-slate-200 bg-white hover:border-slate-300 text-slate-600'
                }`}
              >
                <div className="p-3.5 bg-emerald-50 text-emerald-600 rounded-full shadow-sm">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-slate-800">Physical Chamber</h4>
                  <p className="text-[10px] text-slate-400 font-medium">Gulshan 2, Dhaka</p>
                </div>
              </button>

              {/* Phone */}
              <button
                id="select-meeting-phone"
                onClick={() => setMeetingType(MeetingType.PHONE)}
                className={`p-6 rounded-2xl border transition duration-200 flex flex-col items-center gap-4 text-center cursor-pointer shadow-sm hover:shadow-md ${
                  meetingType === MeetingType.PHONE 
                    ? 'border-indigo-600 bg-indigo-50/40 text-indigo-600 ring-1 ring-indigo-600' 
                    : 'border-slate-200 bg-white hover:border-slate-300 text-slate-600'
                }`}
              >
                <div className="p-3.5 bg-indigo-50 text-indigo-600 rounded-full shadow-sm">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-slate-800">Direct Phone</h4>
                  <p className="text-[10px] text-slate-400 font-medium">Direct Audio Dial</p>
                </div>
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 4: Choose Date & Time */}
        {currentStep === 4 && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="text-center space-y-2 max-w-lg mx-auto">
              <h3 className="text-xl font-display font-bold text-slate-800 tracking-tight">Schedule your slot</h3>
              <p className="text-xs text-slate-500 font-light leading-relaxed">Select a date and available office time slot. Fridays are closed.</p>
            </div>

            {/* Limit Validation Error Alert */}
            {freeLimitsError && (freeLimitsError.type === 'daily' || freeLimitsError.type === 'weekly') && (
              <motion.div 
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="p-4 bg-red-50 border border-red-200 rounded-2xl text-xs text-red-800 flex gap-3 items-start shadow-sm max-w-2xl mx-auto"
              >
                <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5 text-red-600 animate-pulse" />
                <div>
                  <span className="font-bold block mb-0.5">Sessional Capacity Limit Reached</span>
                  <p className="text-red-700 leading-relaxed font-light">
                    {freeLimitsError.message}
                  </p>
                </div>
              </motion.div>
            )}

            <div className="space-y-6">
              <div>
                <label className="text-[10px] text-slate-400 uppercase font-mono font-bold block mb-3 tracking-widest">1. Select Date</label>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                  {availableDates.map((d) => (
                    <button
                      key={d.dateStr}
                      id={`date-select-${d.dateStr}`}
                      onClick={() => {
                        setSelectedDate(d.dateStr);
                        setSelectedSlot(''); // Reset slot on date change
                      }}
                      className={`p-3.5 border rounded-2xl flex flex-col items-center gap-2 transition duration-200 cursor-pointer shadow-sm hover:shadow ${
                        selectedDate === d.dateStr 
                          ? 'border-indigo-600 bg-indigo-50/40 font-bold text-indigo-600 ring-1 ring-indigo-600' 
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <span className="text-[9px] text-slate-400 font-mono font-bold uppercase tracking-wider">{d.dayName.slice(0, 3)}</span>
                      <span className="text-xs font-bold text-slate-800">{d.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                {apptType === AppointmentType.FREE ? (
                  <div className="mb-4 p-4 bg-blue-50/50 border border-blue-100 rounded-2xl text-xs text-blue-800 flex gap-3 items-start shadow-sm">
                    <Info className="w-4 h-4 shrink-0 mt-0.5 text-blue-600" />
                    <div>
                      <span className="font-semibold block mb-0.5">Free Consultation Mode Active</span>
                      <p className="text-blue-700/90 leading-relaxed font-light">
                        Introductory briefings are capped at a strict <strong>{systemSettings.freeSessionDuration}</strong> case vetting limit and filtered exclusively to morning briefing slots (before 1:00 PM).
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="mb-4 p-4 bg-amber-50/50 border border-amber-100 rounded-2xl text-xs text-amber-800 flex gap-3 items-start shadow-sm">
                    <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
                    <div>
                      <span className="font-semibold block mb-0.5">Premium Paid Consultation Mode Active</span>
                      <p className="text-amber-700/90 leading-relaxed font-light">
                        Unlimited sessional duration, in-depth legal reviews, document auditing, and access to all general office slots.
                      </p>
                    </div>
                  </div>
                )}

                <label className="text-[10px] text-slate-400 uppercase font-mono font-bold block mb-3 tracking-widest">
                  2. Available Slots for {selectedDate} ({apptType === AppointmentType.FREE ? `${systemSettings.freeSessionDuration} Free Duration` : 'Unlimited sessional duration'})
                </label>
                
                {availableSlots.length === 0 ? (
                  <div className="p-6 bg-slate-50 border border-slate-150 rounded-2xl text-xs text-center text-slate-500 font-light shadow-sm">
                    No open slots found for this advisor on this date.
                  </div>
                ) : (
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
                    {availableSlots.map((slot) => {
                      const isBooked = selectedDate === '2026-07-16' && (slot === '09:00' || slot === '14:30'); // Mocked lockout
                      const isSelected = selectedSlot === slot;
                      
                      return (
                        <button
                          key={slot}
                          id={`slot-select-${slot}`}
                          disabled={isBooked}
                          onClick={() => setSelectedSlot(slot)}
                          className={`p-3 border rounded-2xl text-xs font-bold text-center transition duration-200 cursor-pointer shadow-sm hover:shadow ${
                            isBooked ? 'bg-slate-50 text-slate-300 border-slate-150 cursor-not-allowed shadow-none' :
                            isSelected ? 'border-indigo-600 bg-indigo-600 text-white font-bold shadow shadow-indigo-200' :
                            'border-slate-200 bg-white hover:border-slate-300 text-slate-700'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* STEP 5: Client Information */}
        {currentStep === 5 && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="text-center space-y-2 max-w-lg mx-auto">
              <h3 className="text-xl font-display font-bold text-slate-800 tracking-tight">Provide client particulars</h3>
              <p className="text-xs text-slate-500 font-light leading-relaxed">These details are required to generate legal case files and billing records.</p>
            </div>

            {/* Usage limit warning alert */}
            {freeLimitsError && freeLimitsError.type === 'client_usage' && (
              <motion.div 
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="p-4 bg-red-50 border border-red-200 rounded-2xl text-xs text-red-800 flex gap-3 items-start shadow-sm max-w-2xl mx-auto text-left"
              >
                <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5 text-red-600 animate-pulse" />
                <div>
                  <span className="font-bold block mb-0.5">Free Consultation Limit Exceeded</span>
                  <p className="text-red-700 leading-relaxed font-light">
                    {freeLimitsError.message}
                  </p>
                </div>
              </motion.div>
            )}

            <div className="grid sm:grid-cols-2 gap-6 pt-2">
              <div>
                <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-2 tracking-wider">Full Name *</label>
                <input 
                  id="client-name-input"
                  type="text" 
                  value={clientName} 
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g. Mahbub Alam" 
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 transition shadow-sm bg-slate-50/20"
                />
              </div>

              <div>
                <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-2 tracking-wider">Phone Number *</label>
                <input 
                  id="client-phone-input"
                  type="text" 
                  value={clientPhone} 
                  onChange={(e) => setClientPhone(e.target.value)}
                  placeholder="e.g. 01712345678" 
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 transition shadow-sm bg-slate-50/20"
                />
              </div>

              <div>
                <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-2 tracking-wider">Email Address *</label>
                <input 
                  id="client-email-input"
                  type="email" 
                  value={clientEmail} 
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="e.g. name@company.com" 
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 transition shadow-sm bg-slate-50/20"
                />
              </div>

              <div>
                <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-2 tracking-wider">Company Name (Optional)</label>
                <input 
                  id="client-company-input"
                  type="text" 
                  value={companyName} 
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Acme Tech Bangladesh" 
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 transition shadow-sm bg-slate-50/20"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-2 tracking-wider">Registered Address (Optional)</label>
                <input 
                  id="client-address-input"
                  type="text" 
                  value={address} 
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="e.g. Suite 4A, Concord Tower, Banani, Dhaka" 
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 transition shadow-sm bg-slate-50/20"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-2 tracking-wider">Consultation Subject *</label>
                <input 
                  id="client-subject-input"
                  type="text" 
                  value={subject} 
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. RJSC private limited company registration inquiry" 
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 transition shadow-sm bg-slate-50/20 font-medium"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-2 tracking-wider">Brief Description of Needs *</label>
                <textarea 
                  id="client-desc-input"
                  rows={4} 
                  value={description} 
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Please list any specific legal questions or business constraints..." 
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 transition shadow-sm bg-slate-50/20 leading-relaxed"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-2 tracking-wider">Client Bio & Business Background (Optional)</label>
                <textarea 
                  id="client-bio-input"
                  rows={3} 
                  value={clientBio} 
                  onChange={(e) => setClientBio(e.target.value)}
                  placeholder="Provide a short summary of your company's business background, industry, or corporate status to help our advisors prepare..." 
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 transition shadow-sm bg-slate-50/20 leading-relaxed placeholder-slate-400"
                />
                <p className="text-[10px] text-slate-400 mt-1">This context helps consultants prepare optimal advice before meeting you.</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* STEP 6: Upload Documents */}
        {currentStep === 6 && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="text-center space-y-2 max-w-lg mx-auto">
              <h3 className="text-xl font-display font-bold text-slate-800 tracking-tight">Annex preliminary documentation</h3>
              <p className="text-xs text-slate-500 font-light leading-relaxed">Supporting paperwork helps our advisors prepare prior to the consult. Supported: PDF, DOCX, Images, ZIP.</p>
            </div>

            <div className="grid sm:grid-cols-3 gap-8 pt-2">
              <div className="space-y-4">
                <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block tracking-wider">1. Select Document Category</label>
                <div className="space-y-1.5">
                  {Object.values(DocumentCategory).map((cat) => (
                    <button
                      key={cat}
                      id={`doc-cat-select-${cat}`}
                      onClick={() => setSelectedDocCategory(cat)}
                      className={`w-full text-left px-4 py-2.5 text-xs font-bold rounded-xl border transition duration-150 cursor-pointer ${
                        selectedDocCategory === cat 
                          ? 'bg-indigo-50 text-indigo-600 border-indigo-300 shadow-sm' 
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="sm:col-span-2 space-y-4">
                <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block tracking-wider">2. Upload File under "{selectedDocCategory}"</label>
                
                {/* Drag and drop zone */}
                <div
                  id="drag-and-drop-zone"
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-2xl p-8 text-center transition duration-200 flex flex-col items-center justify-center min-h-[160px] relative shadow-inner ${
                    isDragging 
                      ? 'border-indigo-600 bg-indigo-50/40' 
                      : 'border-slate-200 bg-slate-50/40 hover:border-slate-300'
                  }`}
                >
                  <input
                    type="file"
                    id="file-input"
                    onChange={handleFileSelect}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  <div className="p-3 bg-white border border-slate-200 rounded-full shadow-sm mb-3">
                    <Upload className="w-6 h-6 text-slate-500" />
                  </div>
                  <p className="text-xs text-slate-600 font-bold">Drag & drop files here, or <span className="text-indigo-600 underline">browse files</span></p>
                  <p className="text-[10px] text-slate-400 mt-1 font-mono">Maximum file size: 10MB</p>
                </div>

                {/* Uploaded files list */}
                {uploadedFiles.length > 0 && (
                  <div className="space-y-2 pt-2">
                    <span className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider">Uploaded Vault Contents ({uploadedFiles.length})</span>
                    <div className="max-h-36 overflow-y-auto space-y-2">
                      {uploadedFiles.map((file) => (
                        <div key={file.id} className="flex justify-between items-center bg-white border border-slate-200/80 rounded-xl px-4 py-3 text-xs shadow-sm hover:shadow transition duration-150">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                              <File className="w-4 h-4" />
                            </div>
                            <div>
                              <p className="font-bold text-slate-800 truncate max-w-[180px] sm:max-w-xs">{file.name}</p>
                              <p className="text-[10px] text-slate-400 mt-0.5 font-mono">{file.category} • {file.fileSize}</p>
                            </div>
                          </div>
                          <button
                            onClick={() => removeFile(file.id)}
                            className="p-1.5 bg-white hover:bg-red-50 text-slate-400 hover:text-red-500 border border-slate-150 hover:border-red-200 rounded-lg transition cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* STEP 7: Payment & Checkout */}
        {currentStep === 7 && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="text-center space-y-2 max-w-lg mx-auto">
              <h3 className="text-xl font-display font-bold text-slate-800 tracking-tight">Billing & Final confirmation</h3>
              <p className="text-xs text-slate-500 font-light leading-relaxed">Verify appointment details and process final authorization.</p>
            </div>

            <div className="grid md:grid-cols-12 gap-8 pt-2">
              {/* Left Side: Summary Card */}
              <div className="md:col-span-5 bg-slate-50/50 border border-slate-200/80 rounded-2xl p-6 space-y-5 shadow-sm">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500 block">Appointment Summary</span>
                
                <div className="space-y-4 divide-y divide-slate-200/60">
                  <div className="space-y-2 text-xs">
                    <p className="font-bold text-slate-800 text-sm tracking-tight">{selectedService?.name}</p>
                    <p className="text-slate-500 font-medium">Advisor: {selectedConsultant?.name}</p>
                    <p className="text-slate-500 font-medium">Date: {selectedDate} @ {selectedSlot}</p>
                    <p className="text-slate-500 font-medium capitalize">Medium: {meetingType} Meeting</p>
                  </div>

                  <div className="space-y-2 pt-4 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-medium">Advisory Fee</span>
                      <span className="font-mono text-slate-800 font-semibold">৳{subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-medium">Govt VAT ({systemSettings.vatRate}%)</span>
                      <span className="font-mono text-slate-800 font-semibold">৳{tax.toLocaleString()}</span>
                    </div>
                    {apptType === AppointmentType.FREE && (
                      <div className="flex justify-between text-emerald-600 font-medium">
                        <span>Free Quota Discount</span>
                        <span className="font-mono font-bold">-৳{discount.toLocaleString()}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex justify-between items-center pt-4 font-bold text-sm">
                    <span className="text-slate-800">Total Payable</span>
                    <span className="font-mono text-indigo-600 text-lg font-bold">৳{total.toLocaleString()}</span>
                  </div>
                </div>

                <div className="p-4 bg-indigo-50/50 border border-indigo-200/50 rounded-2xl text-[10px] text-indigo-950 flex gap-2.5 leading-relaxed shadow-sm">
                  <Info className="w-4 h-4 shrink-0 mt-0.5 text-indigo-600" />
                  <p className="font-medium">
                    {apptType === AppointmentType.FREE 
                      ? 'No card or wallet required. Your free session requests direct scheduling pending coordinator manual approval.' 
                      : 'Immediate secure payment is mandatory to lock this slot in. Refundable with 24h cancellations.'}
                  </p>
                </div>
              </div>

              {/* Right Side: Gateway / Process */}
              <div className="md:col-span-7">
                {apptType === AppointmentType.FREE ? (
                  <div className="bg-emerald-50/40 border border-emerald-100 rounded-2xl p-8 text-center space-y-5 flex flex-col items-center justify-center h-full shadow-sm">
                    <div className="p-4 bg-emerald-100/80 text-emerald-600 rounded-full shadow-sm">
                      <ShieldCheck className="w-8 h-8" />
                    </div>
                    <div className="space-y-1.5">
                      <h4 className="font-display font-bold text-emerald-900 text-lg">Zero Payment Required</h4>
                      <p className="text-xs text-emerald-600/90 font-light leading-relaxed max-w-sm">
                        You are submitting a Free Consultation booking. Click the button below to directly complete your request and alert our chambers.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-5">
                    <span className="text-[10px] text-slate-500 uppercase font-mono font-bold block tracking-wider">Select Payment Channel</span>
                    
                    {/* Payment Steps: Details or OTP */}
                    {paymentStep === 'details' ? (
                      <div className="space-y-5">
                        <div className="grid grid-cols-4 gap-2.5">
                          {['bKash', 'Nagad', 'Stripe', 'Visa'].map((gw) => (
                            <button
                               key={gw}
                               id={`gw-select-${gw}`}
                               onClick={() => setPaymentGateway(gw)}
                               className={`p-3 border rounded-xl text-xs font-bold text-center transition duration-200 cursor-pointer shadow-sm hover:shadow ${
                                 paymentGateway === gw 
                                   ? 'border-indigo-600 bg-indigo-50/40 text-indigo-600 ring-1 ring-indigo-600 font-bold shadow-md shadow-indigo-50' 
                                   : 'border-slate-200 bg-white hover:border-slate-300 text-slate-600'
                               }`}
                            >
                              {gw}
                            </button>
                          ))}
                        </div>

                        {/* Gateway Input fields */}
                        <AnimatePresence mode="wait">
                          {(paymentGateway === 'bKash' || paymentGateway === 'Nagad' || paymentGateway === 'Rocket') ? (
                            <motion.div
                              key="wallet"
                              initial={{ opacity: 0, y: 5 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -5 }}
                              className="space-y-4 bg-slate-50/50 p-5 rounded-2xl border border-slate-200/60 shadow-inner"
                            >
                              <h5 className="text-xs font-bold text-slate-800">{paymentGateway} Mobile Wallet</h5>
                              <div>
                                <label className="text-[9px] text-slate-500 font-mono font-bold block mb-2 uppercase tracking-wider">Account Number (e.g. 017xxxxxxxx)</label>
                                <input 
                                  id="payment-wallet-number"
                                  type="text"
                                  value={walletNumber}
                                  onChange={(e) => setWalletNumber(e.target.value.replace(/\D/g, ''))}
                                  placeholder="01700000000"
                                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-xs bg-white focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 font-mono shadow-sm"
                                />
                              </div>
                            </motion.div>
                          ) : (
                            <motion.div
                              key="card"
                              initial={{ opacity: 0, y: 5 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -5 }}
                              className="space-y-4 bg-slate-50/50 p-5 rounded-2xl border border-slate-200/60 text-left shadow-inner"
                            >
                              <h5 className="text-xs font-bold text-slate-800">Credit or Debit Card Gateway</h5>
                              <div className="space-y-3">
                                <div>
                                  <label className="text-[9px] text-slate-500 font-mono font-bold block mb-1.5 uppercase tracking-wider">Cardholder Name</label>
                                  <input 
                                    id="payment-card-name"
                                    type="text"
                                    value={cardName}
                                    onChange={(e) => setCardName(e.target.value)}
                                    placeholder="e.g. Mahbub Alam"
                                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs bg-white focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 shadow-sm"
                                  />
                                </div>
                                <div>
                                  <label className="text-[9px] text-slate-500 font-mono font-bold block mb-1.5 uppercase tracking-wider">Card Number</label>
                                  <input 
                                    id="payment-card-number"
                                    type="text"
                                    value={cardNumber}
                                    onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, ''))}
                                    placeholder="4242 4242 4242 4242"
                                    maxLength={16}
                                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs bg-white focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 font-mono shadow-sm"
                                  />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <label className="text-[9px] text-slate-500 font-mono font-bold block mb-1.5 uppercase tracking-wider">Expiry MM/YY</label>
                                    <input 
                                      id="payment-card-expiry"
                                      type="text"
                                      value={cardExpiry}
                                      onChange={(e) => setCardExpiry(e.target.value)}
                                      placeholder="12/28"
                                      maxLength={5}
                                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs bg-white focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 font-mono shadow-sm"
                                    />
                                  </div>
                                  <div>
                                    <label className="text-[9px] text-slate-500 font-mono font-bold block mb-1.5 uppercase tracking-wider">CVC/CVV</label>
                                    <input 
                                      id="payment-card-cvv"
                                      type="password"
                                      value={cardCvv}
                                      onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                                      placeholder="***"
                                      maxLength={4}
                                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs bg-white focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 font-mono shadow-sm"
                                    />
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-slate-800 text-white p-6 rounded-2xl space-y-4 text-center shadow-md"
                      >
                        <LockIndicator gateway={paymentGateway} />
                        <div className="space-y-1.5">
                          <h4 className="font-bold text-sm tracking-tight">2-Factor Security Authorization</h4>
                          <p className="text-[11px] text-slate-300 font-light">
                            Enter the secure 6-digit transaction PIN sent via SMS/Email to authorize ৳{total.toLocaleString()}.
                          </p>
                        </div>
                        <div className="max-w-xs mx-auto">
                           <input 
                            id="payment-otp-input"
                            type="password" 
                            maxLength={6}
                            value={paymentOtp}
                            onChange={(e) => setPaymentOtp(e.target.value.replace(/\D/g, ''))}
                            placeholder="******" 
                            className="w-32 tracking-[1em] text-center bg-slate-900 border border-slate-700 rounded-xl py-2.5 text-lg focus:outline-none focus:border-indigo-500 font-mono shadow-inner text-white"
                          />
                        </div>
                        <p className="text-[10px] text-slate-400 font-mono">Transaction ID reference: SEC-72883-BD</p>
                      </motion.div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Footer Navigation */}
      <div className="bg-slate-50 border-t border-slate-100 px-8 py-5 flex justify-between items-center">
        <button
          id="prev-step-btn"
          disabled={currentStep === 0 || isProcessingPayment}
          onClick={() => setCurrentStep(currentStep - 1)}
          className={`px-5 py-2.5 text-xs font-bold rounded-xl flex items-center gap-1.5 transition ${
            currentStep === 0 
              ? 'text-slate-300 cursor-not-allowed' 
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 cursor-pointer shadow-sm border border-slate-200'
          }`}
        >
          <ChevronLeft className="w-4 h-4" /> Back
        </button>

        <button
          id="next-step-btn"
          disabled={!isStepValid(currentStep) || isProcessingPayment}
          onClick={handleNextOrSubmit}
          className={`px-6 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow-sm hover:shadow ${
            !isStepValid(currentStep) || isProcessingPayment
              ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
              : currentStep === 7 
                ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-100' 
                : 'bg-slate-900 hover:bg-slate-800 text-white'
          }`}
        >
          {isProcessingPayment ? (
            <span>Processing...</span>
          ) : currentStep === 7 ? (
            apptType === AppointmentType.FREE ? 'Confirm Appointment' : paymentStep === 'details' ? 'Authorize Payment' : 'Verify & Submit'
          ) : (
            <>Next <ChevronRight className="w-4 h-4" /></>
          )}
        </button>
      </div>
    </div>
  );
}

function LockIndicator({ gateway }: { gateway: string }) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-900 rounded-full border border-slate-700 text-[10px] text-slate-300 font-mono font-bold mx-auto">
      <CreditCard className="w-3.5 h-3.5 text-indigo-400" /> Secure {gateway} Gateway
    </div>
  );
}
