export enum AppointmentType {
  FREE = 'free',
  PAID = 'paid'
}

export enum AppointmentStatus {
  PENDING = 'pending',
  WAITING_PAYMENT = 'waiting_payment',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  CONFIRMED = 'confirmed',
  RESCHEDULED = 'rescheduled',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  EXPIRED = 'expired',
  REFUNDED = 'refunded',
  NO_SHOW = 'no_show'
}

export enum MeetingType {
  PHYSICAL = 'physical',
  VIDEO = 'video',
  PHONE = 'phone'
}

export enum DocumentCategory {
  NID = 'NID',
  PASSPORT = 'Passport',
  COMPANY_DOCUMENT = 'Company Document',
  TAX_FILE = 'Tax File',
  AGREEMENT = 'Agreement',
  OTHERS = 'Others'
}

export interface Service {
  id: string;
  name: string;
  description: string;
  duration: string; // e.g. "30 mins", "Unlimited"
  price: number;
  consultantIds: string[];
  category?: string;
}

export interface Consultant {
  id: string;
  name: string;
  position: string;
  experience: string; // e.g., "10+ Years"
  expertise: string[];
  languages: string[];
  availableDays: string[]; // e.g., ["Monday", "Tuesday", "Wednesday"]
  availableTimeSlots: string[]; // e.g., ["09:00", "09:30", "10:00", ...]
  rating: number;
  image: string;
}

export interface ClientInfo {
  name: string;
  phone: string;
  email: string;
  companyName?: string;
  address?: string;
  subject: string;
  description: string;
  clientBio?: string;
}

export interface DocumentFile {
  id: string;
  name: string;
  category: DocumentCategory;
  fileSize: string;
  uploadDate: string;
  fileType: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  clientName: string;
  clientEmail: string;
  consultantName: string;
  serviceName: string;
  date: string;
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  status: 'paid' | 'due' | 'refunded';
}

export interface Appointment {
  id: string;
  type: AppointmentType;
  serviceId: string;
  consultantId: string;
  meetingType: MeetingType;
  date: string; // YYYY-MM-DD
  timeSlot: string; // HH:MM
  clientInfo: ClientInfo;
  documents: DocumentFile[];
  status: AppointmentStatus;
  paymentDetails?: {
    gateway: string;
    amount: number;
    transactionId: string;
    paymentDate: string;
    status: 'success' | 'pending' | 'failed' | 'refunded';
  };
  invoiceId?: string;
  consultationNotes?: string;
  convertedToPaid?: boolean;
  duration?: string; // e.g. "10 mins", "30 mins", "Unlimited"
}

export interface SystemSettings {
  freeAppointmentEnabled: boolean;
  freeSessionDuration: '10 mins' | '30 mins';
  maxFreeAppointmentsPerDay: number;
  maxFreeAppointmentsPerWeek: number;
  maxFreeAppointmentsPerMonth: number; // per client
  requireFreeApproval: boolean;
  
  paidAppointmentEnabled: boolean;
  defaultConsultationFee: number;
  vatRate: number; // e.g., 15%
  currency: string; // e.g., "BDT" or "USD"
  timezone: string;
  
  officeHours: {
    start: string; // HH:MM
    end: string; // HH:MM
  };
  holidays: string[]; // YYYY-MM-DD
  
  smtpHost: string;
  smsApiUrl: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  role: 'admin' | 'consultant' | 'client' | 'system';
  action: string;
  details: string;
}
