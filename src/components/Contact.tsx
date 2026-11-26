import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  MessageCircle, 
  Clock, 
  CheckCircle2, 
  ShieldCheck, 
  Globe, 
  ChevronRight, 
  Facebook, 
  Linkedin, 
  Youtube, 
  Instagram, 
  Twitter, 
  Loader2,
  Copy,
  Check,
  ExternalLink,
  Lock,
  ArrowUpRight,
  HelpCircle,
  ChevronDown,
  Video,
  Star,
  Users,
  Zap,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { JitsiMeeting } from '@jitsi/react-sdk';
import { sendLeadToCRM } from '../lib/crmWebhook';
import { submitWebsiteRequest } from '../lib/websiteRequestIntake';
import { getStoredUTMs } from '../lib/utm';
import { QRCodeSVG } from 'qrcode.react';
import { members } from '../data';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    phone: '',
    consultant: '',
    dateTime: '',
    message: '',
    honeypot: '' // spam trap field — must stay empty
  });
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [showThankYouModal, setShowThankYouModal] = useState(false);
  const [summaryData, setSummaryData] = useState<any>(null);
  
  // Interactive UI states
  const [activeTab, setActiveTab] = useState<'inquiry' | 'consultation' | 'portal' | 'meeting' | 'whatsapp' | 'sms'>('inquiry');
  const [copiedType, setCopiedType] = useState<'email' | 'phone' | 'whatsapp' | null>(null);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [officeStatus, setOfficeStatus] = useState({ isOpen: false, text: '', subtext: '', color: '' });
  const [dhakaTime, setDhakaTime] = useState('');
  const [charCount, setCharCount] = useState(0);
  const MAX_CHARS = 1000;

  // Jitsi Meet states
  const [jitsiJoined, setJitsiJoined] = useState(false);
  const [jitsiRoom, setJitsiRoom] = useState('');
  const [jitsiDisplayName, setJitsiDisplayName] = useState('');
  const [jitsiEmail, setJitsiEmail] = useState('');
  const [jitsiBriefing, setJitsiBriefing] = useState('');
  const [jitsiTopic, setJitsiTopic] = useState('General Inquiry');
  const [callDuration, setCallDuration] = useState(0);
  const [copiedRoom, setCopiedRoom] = useState(false);

  // Live call timer
  useEffect(() => {
    if (!jitsiJoined) { setCallDuration(0); return; }
    const id = setInterval(() => setCallDuration(s => s + 1), 1000);
    return () => clearInterval(id);
  }, [jitsiJoined]);

  const formatDuration = (secs: number) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return h > 0
      ? `${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`
      : `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  };

  const handleCopyRoom = () => {
    navigator.clipboard.writeText(jitsiRoom);
    setCopiedRoom(true);
    setTimeout(() => setCopiedRoom(false), 2000);
  };

  const handleStartJitsi = (e: React.FormEvent) => {
    e.preventDefault();
    if (!jitsiDisplayName.trim()) return;
    const randomSuffix = Math.random().toString(36).substring(2, 8).toUpperCase();
    const roomName = `ELawyers-Room-${randomSuffix}`;
    setJitsiRoom(roomName);
    setJitsiJoined(true);

    // Sync instant video meeting request to unified intake & Notion
    submitWebsiteRequest({
      requestId: `EL-MEET-${randomSuffix}-${Date.now()}`,
      requestType: 'Meeting Request',
      name: jitsiDisplayName.trim(),
      email: jitsiEmail?.trim() || undefined,
      subject: jitsiTopic || 'Instant Video Consultation',
      meetingDateTime: new Date().toISOString(),
      meetingLink: `https://meet.jit.si/${roomName}`,
      status: 'Scheduled',
      priority: 'High',
      message: `Client started an instant Jitsi video consultation room (${roomName}).`,
      extraFields: {
        'Meeting Platform': 'Jitsi Instant Video',
        'Room Name': roomName,
        ...(jitsiTopic ? { Topic: jitsiTopic } : {}),
      },
    }).catch((err) => console.warn('Jitsi intake sync notice:', err));
  };

  const handleEndJitsi = () => {
    setJitsiJoined(false);
    setJitsiRoom('');
    setCallDuration(0);
  };

  const location = useLocation();

  // Smart URL Parameter Mapping
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const subjectParam = params.get('subject');
    const msgParam = params.get('message');
    const consultantParam = params.get('consultant');
    const dateParam = params.get('dateTime');
    const tabParam = params.get('tab');
    
    if (subjectParam) {
      setFormData(prev => ({ ...prev, subject: subjectParam }));
    }
    if (msgParam) {
      setFormData(prev => ({ ...prev, message: msgParam }));
    }
    if (consultantParam) {
      setFormData(prev => ({ ...prev, consultant: consultantParam }));
    }
    if (dateParam) {
      setFormData(prev => ({ ...prev, dateTime: dateParam }));
    }
    
    if (tabParam === 'inquiry' || tabParam === 'consultation' || tabParam === 'portal' || tabParam === 'meeting' || tabParam === 'whatsapp' || tabParam === 'sms') {
      setActiveTab(tabParam as any);
    } else if (consultantParam || dateParam) {
      setActiveTab('consultation');
    }
  }, [location.search]);

  // Live Dhaka clock
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const bdTime = now.toLocaleTimeString('en-US', {
        timeZone: 'Asia/Dhaka',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      });
      setDhakaTime(bdTime);
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  // Live Bangladesh (GMT+6) Office Status Checker
  useEffect(() => {
    const checkStatus = () => {
      const now = new Date();
      // Get current date/time string converted to Asia/Dhaka
      const bdBloc = now.toLocaleString("en-US", { timeZone: "Asia/Dhaka" });
      const bdTime = new Date(bdBloc);
      
      const day = bdTime.getDay(); // 0 = Sunday, 1 = Monday, ..., 5 = Friday, 6 = Saturday
      const hour = bdTime.getHours();
      const min = bdTime.getMinutes();
      const totalMinutes = hour * 60 + min;
      
      const startMinutes = 9 * 60; // 9:00 AM
      const endMinutes = 18 * 60; // 6:00 PM
      
      const isOpenDay = day !== 5; // Friday is closed
      const isOpenHour = totalMinutes >= startMinutes && totalMinutes < endMinutes;
      
      if (isOpenDay && isOpenHour) {
        setOfficeStatus({
          isOpen: true,
          text: "Open Now",
          subtext: "Our team is active. Expect a response in 2–4 hours.",
          color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20 dark:bg-emerald-950/30"
        });
      } else {
        let opening = "Opens Saturday at 9:00 AM";
        if (day === 5) {
          opening = "Opens Saturday at 9:00 AM";
        } else if (day === 4 && totalMinutes >= endMinutes) {
          opening = "Opens Saturday at 9:00 AM";
        } else if (totalMinutes < startMinutes) {
          opening = "Opens today at 9:00 AM";
        } else {
          opening = "Opens tomorrow at 9:00 AM";
        }
        
        setOfficeStatus({
          isOpen: false,
          text: "Closed Now",
          subtext: opening,
          color: "text-amber-500 bg-amber-500/10 border-amber-500/20 dark:bg-amber-950/30"
        });
      }
    };
    
    checkStatus();
    const interval = setInterval(checkStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (name === 'message') setCharCount(value.length);
  };

  const handleCopy = (text: string, type: 'email' | 'phone' | 'whatsapp') => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Honeypot check — bots fill hidden fields
    if (formData.honeypot) return;
    if (!privacyConsent) {
      setSubmitError('Please accept the Privacy Policy to continue.');
      return;
    }
    setIsSubmitting(true);
    setSubmitError('');

    try {
      // Clean consultant and dateTime if submitting a general inquiry
      const { honeypot: _hp, ...submissionData } = formData as any;
      if (activeTab === 'inquiry') {
        submissionData.consultant = '';
        submissionData.dateTime = '';
      }

      const utm = getStoredUTMs();
      const response = await fetch('/api/contact-submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...submissionData,
          requestType: activeTab === 'consultation' ? 'Consultation' : 'Contact Inquiry',
          sourcePage: window.location.href,
          utm: {
            source: utm.utm_source || null,
            medium: utm.utm_medium || null,
            campaign: utm.utm_campaign || null,
            term: utm.utm_term || null,
            content: utm.utm_content || null,
          },
        }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || 'Failed to send message');
      }

      // Dispatch lead directly to CRM Lead Webhook
      sendLeadToCRM({
        name: submissionData.name,
        phone: submissionData.phone || '',
        email: submissionData.email,
        message: submissionData.message,
        product: submissionData.subject || 'Income Tax & Corporate Advisory',
        source: 'elawyersbd.com Contact Form'
      }).catch(err => console.warn('Client CRM Webhook dispatch notice:', err));

      // Store summary data before resetting form
      setSummaryData({
        ...submissionData,
        type: activeTab
      });
      setShowThankYouModal(true);

      // Trigger automatic WhatsApp redirect
      const messageHeader = `📋 NEW SUBMISSION - E-LAWYERS\n------------------------------\n`;
      const messageBody = `👤 Name: ${submissionData.name}\n✉️ Email: ${submissionData.email}\n📞 Phone: ${submissionData.phone}\n📝 Subject: ${submissionData.subject}\n`;
      const messageConsultant = activeTab === 'consultation' 
        ? `👨‍💼 Consultant: ${submissionData.consultant}\n📅 Date & Time: ${submissionData.dateTime}\n`
        : '';
      const messageMsg = `💬 Message:\n${submissionData.message}`;
      const fullMessage = `${messageHeader}${messageBody}${messageConsultant}${messageMsg}`;
      const whatsappUrl = `https://wa.me/8801313583838?text=${encodeURIComponent(fullMessage)}`;

      try {
        window.open(whatsappUrl, '_blank');
      } catch (err) {
        console.warn("Auto-redirect popup blocked by browser, user can click modal button", err);
      }

      setSubmitSuccess(true);
      setCharCount(0);
      setFormData({
        name: '',
        email: '',
        subject: activeTab === 'consultation' ? 'Legal Services' : 'General Inquiry',
        phone: '',
        consultant: '',
        dateTime: '',
        message: '',
        honeypot: ''
      });

      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Failed to send message');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppRedirect = () => {
    if (!summaryData) return;
    const messageHeader = `📋 NEW SUBMISSION - E-LAWYERS\n------------------------------\n`;
    const messageBody = `👤 Name: ${summaryData.name}\n✉️ Email: ${summaryData.email}\n📞 Phone: ${summaryData.phone}\n📝 Subject: ${summaryData.subject}\n`;
    const messageConsultant = summaryData.type === 'consultation' 
      ? `👨‍💼 Consultant: ${summaryData.consultant}\n📅 Date & Time: ${summaryData.dateTime}\n`
      : '';
    const messageMsg = `💬 Message:\n${summaryData.message}`;
    const fullMessage = `${messageHeader}${messageBody}${messageConsultant}${messageMsg}`;
    const whatsappUrl = `https://wa.me/8801313583838?text=${encodeURIComponent(fullMessage)}`;
    window.open(whatsappUrl, '_blank');
  };

  // Find currently selected consultant details
  const selectedMember = members.find(m => m.name === formData.consultant);

  const faqs = [
    {
      q: "How quickly will E-Lawyers respond to my inquiry?",
      a: "Our legal and business advisors typically respond within 2 to 4 business hours during working days (Saturday to Thursday, 9:00 AM - 6:00 PM). Inquiries submitted after hours are addressed immediately the following morning."
    },
    {
      q: "Are initial virtual consultations paid or free?",
      a: "Initial quick questions and general queries submitted via our website form are free. However, dedicated 1-on-1 virtual sessions (via Zoom/Google Meet) for in-depth legal advice, document vetting, or corporate restructuring require a prior booking deposit through our Client Portal."
    },
    {
      q: "Can I drop by your office without a booking?",
      a: "We highly recommend scheduling a slot online prior to visiting. This ensures that the specialist in your required domain (e.g., RJSC company compliance, high-court litigation, or NBR tax audits) is fully available to focus on your case when you arrive."
    },
    {
      q: "Do you handle international client queries or FDI?",
      a: "Yes. E-Lawyers routinely advises foreign investors and overseas companies on setting up operations in Bangladesh, securing BIDA licenses, handling corporate compliance, and navigating joint ventures. Consultations can be coordinated across multiple time zones."
    },
    {
      q: "How secure is the client data shared with E-Lawyers?",
      a: "We treat client confidentiality with the highest priority. All documents, case details, and financial reports uploaded to our Client Portal are stored on encrypted servers with strict internal access controls. Standard NDAs can be signed upon request."
    },
    {
      q: "What services does E-Lawyers provide?",
      a: "E-Lawyers offers a wide range of services including company registration (RJSC), income tax return filing, VAT registration & return, TIN certificate, trade license, legal drafting & contract review, civil & criminal litigation, BIDA registration for foreign investors, audit & accounting, HR & payroll, and business consultancy."
    },
    {
      q: "How can I register a company in Bangladesh?",
      a: "Company registration (incorporation) in Bangladesh requires RJSC filing with a Memorandum of Association, Articles of Association, Form I and Form XII. E-Lawyers manages the entire process from name clearance to certificate delivery. Typical timeline is 7–15 business days. Contact us to begin."
    },
    {
      q: "What are the fees for legal consultancy?",
      a: "Fees vary depending on the complexity and type of service. Initial enquiries submitted via our contact form are assessed free of charge. Our team will provide a transparent, no-obligation quotation after reviewing your specific requirements."
    },
    {
      q: "Do you offer services outside Dhaka?",
      a: "Yes. While our primary office is in Dhaka (BTI Centara Grand, Green Road), we serve clients across all 64 districts of Bangladesh through remote and digital channels. Our virtual consultation and document portal allows seamless collaboration from anywhere in the country."
    },
    {
      q: "Can I reschedule or cancel a booked consultation?",
      a: "Yes. You can reschedule or cancel a booked session by contacting us via WhatsApp or email at least 24 hours in advance. We'll promptly reassign your slot to another available time that suits your schedule."
    }
  ];

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen relative overflow-hidden transition-colors duration-300">
      <Helmet>
        <title>Contact E-Lawyers | Legal &amp; Tax Consultancy in Dhaka, Bangladesh</title>
        <meta name="description" content="Contact E-Lawyers — Bangladesh's top-rated legal, tax, VAT, RJSC &amp; business consultancy. Office at BTI Centara Grand, Green Road, Dhaka. Call, WhatsApp, email or book a consultation online." />
        <meta name="keywords" content="contact E-Lawyers Bangladesh, legal consultancy Dhaka, law firm contact, RJSC consultation Bangladesh, tax advisor Dhaka, VAT consultant Bangladesh, WhatsApp legal help, company registration Bangladesh" />
        <link rel="canonical" href="https://elawyersbd.com/contact" />
        <meta property="og:title" content="Contact E-Lawyers | Legal &amp; Tax Consultancy Dhaka Bangladesh" />
        <meta property="og:description" content="Get in touch with E-Lawyers — Bangladesh's leading legal, tax, and business consultancy. Office at BTI Centara Grand, Green Road, Dhaka. Fast 2–4hr response." />
        <meta property="og:url" content="https://elawyersbd.com/contact" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://i.ibb.co/xTnDkSS/Logo-E-Layers-02.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contact E-Lawyers Bangladesh" />
        <meta name="twitter:description" content="Reach out to E-Lawyers for legal, tax, VAT, RJSC and business advisory services in Bangladesh. Fast response, expert team." />
        <meta name="twitter:image" content="https://i.ibb.co/xTnDkSS/Logo-E-Layers-02.png" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LegalService",
          "@id": "https://elawyersbd.com/#organization",
          "name": "E-Lawyers",
          "description": "Bangladesh's premier legal, tax, VAT, RJSC and business consultancy firm",
          "url": "https://elawyersbd.com",
          "telephone": "+8801313583838",
          "email": "info@elawyersbd.com",
          "image": "https://i.ibb.co/xTnDkSS/Logo-E-Layers-02.png",
          "priceRange": "$$",
          "currenciesAccepted": "BDT",
          "openingHoursSpecification": [
            { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"], "opens": "09:00", "closes": "18:00" }
          ],
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "G-5, BTI Centara Grand, 144-144/1 Green Road, Panthapath",
            "addressLocality": "Dhaka",
            "postalCode": "1205",
            "addressCountry": "BD"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": "23.7509",
            "longitude": "90.3750"
          },
          "hasMap": "https://www.google.com/maps/place/E-Lawyers",
          "sameAs": [
            "https://www.facebook.com/elawyerssbd",
            "https://linkedin.com/company/elawyersbd",
            "https://www.youtube.com/@elawyerssbd",
            "https://blog.elawyersbd.com",
            "https://elawyersbd.com/academy"
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://elawyersbd.com/" },
            { "@type": "ListItem", "position": 2, "name": "Contact", "item": "https://elawyersbd.com/contact" }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": faqs.map(f => ({
            "@type": "Question",
            "name": f.q,
            "acceptedAnswer": { "@type": "Answer", "text": f.a }
          }))
        })}</script>
      </Helmet>
      
      {/* Decorative Floating Blobs */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-indigo-600/5 rounded-full blur-3xl pointer-events-none" />

      {/* Premium Hero Section */}
      <section className="relative py-16 md:py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1.05 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000" 
            alt="Contact Us" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-slate-950/85 to-blue-950/50"></div>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '36px 36px' }} />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-6 md:pt-10">
          {/* Visible breadcrumb nav */}
          <nav aria-label="breadcrumb" className="flex items-center justify-center gap-2 mb-5 text-[11px] font-semibold text-slate-400">
            <a href="/" className="hover:text-blue-300 transition-colors">Home</a>
            <ChevronRight className="h-3 w-3 text-slate-600" aria-hidden="true" />
            <span className="text-blue-300" aria-current="page">Contact</span>
          </nav>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 mb-6 px-5 py-2.5 rounded-full bg-blue-500/15 border border-blue-400/25 text-blue-300 text-xs font-black tracking-[0.2em] uppercase backdrop-blur-sm"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" aria-hidden="true" />
            Connect With Us
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-white mb-5 sm:mb-8 tracking-tighter leading-[0.92] drop-shadow-lg"
          >
            Let's Start a <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-indigo-300 to-violet-300">Conversation.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base md:text-xl/8 text-slate-300 max-w-2xl mx-auto font-light opacity-90 mb-8 md:mb-12"
          >
            Expert legal guidance is just a message away. Reach out to our dedicated team for tailored consultancy in Bangladesh.
          </motion.p>

          {/* Hero Trust Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/8 rounded-2xl overflow-hidden border border-white/10 backdrop-blur-md shadow-2xl w-full max-w-xs sm:max-w-md md:max-w-none mx-auto"
          >
            {[
              { icon: Users, value: '500+', label: 'Happy Clients' },
              { icon: Clock, value: '2–4 hrs', label: 'Avg Response Time' },
              { icon: Star, value: '4.9★', label: 'Client Rating' },
              { icon: ShieldCheck, value: '100%', label: 'Confidential' },
            ].map((s, i) => (
              <div key={i} className="bg-white/5 hover:bg-white/10 transition-colors px-4 py-4 md:px-6 md:py-5 text-center group">
                <s.icon className="h-4 w-4 text-blue-400 mx-auto mb-2 opacity-70 group-hover:opacity-100 transition-opacity" />
                <div className="text-xl font-black text-white">{s.value}</div>
                <div className="text-[10px] text-slate-400 mt-0.5 font-medium">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-20 pb-32">

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          
          {/* Contact Methods Column — shown below form on mobile, left on desktop */}
          <div className="lg:col-span-1 space-y-4 lg:space-y-6 order-2 lg:order-1">
            
            {/* Direct Contact Cards */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-7 shadow-2xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 space-y-3"
            >
              {/* Phone Card — clickable */}
              <a
                href="tel:+8801335230170"
                className="flex items-center justify-between p-4 rounded-2xl hover:bg-blue-50 dark:hover:bg-blue-950/30 border border-transparent hover:border-blue-100 dark:hover:border-blue-900/40 transition-all group/item"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center text-white shadow-lg shadow-blue-500/25 group-hover/item:scale-110 transition-transform">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-0.5">Direct Call</h4>
                    <p className="text-sm font-black text-slate-900 dark:text-white group-hover/item:text-blue-600 dark:group-hover/item:text-blue-400 transition-colors">+88 01335230170</p>
                  </div>
                </div>
                <button
                  onClick={(e) => { e.preventDefault(); handleCopy('+88 01335230170', 'phone'); }}
                  className="p-2 rounded-lg bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-all flex-shrink-0"
                  title="Copy"
                >
                  {copiedType === 'phone' ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                </button>
              </a>
              
              {/* Email Card — clickable */}
              <a
                href="mailto:info@elawyersbd.com"
                className="flex items-center justify-between p-4 rounded-2xl hover:bg-indigo-50 dark:hover:bg-indigo-950/30 border border-transparent hover:border-indigo-100 dark:hover:border-indigo-900/40 transition-all group/item"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/25 group-hover/item:scale-110 transition-transform">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-0.5">Email Us</h4>
                    <p className="text-sm font-black text-slate-900 dark:text-white group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400 transition-colors">info@elawyersbd.com</p>
                  </div>
                </div>
                <button
                  onClick={(e) => { e.preventDefault(); handleCopy('info@elawyersbd.com', 'email'); }}
                  className="p-2 rounded-lg bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-all flex-shrink-0"
                  title="Copy"
                >
                  {copiedType === 'email' ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                </button>
              </a>

              {/* WhatsApp Card — clickable */}
              <a
                href="https://wa.me/8801313583838"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl hover:bg-emerald-50 dark:hover:bg-emerald-950/30 border border-transparent hover:border-emerald-100 dark:hover:border-emerald-900/40 transition-all group/item"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-600 flex items-center justify-center text-white shadow-lg shadow-emerald-500/25 group-hover/item:scale-110 transition-transform">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-0.5">WhatsApp</h4>
                    <p className="text-sm font-black text-slate-900 dark:text-white group-hover/item:text-emerald-600 dark:group-hover/item:text-emerald-400 transition-colors">+88 01313-583838</p>
                  </div>
                </div>
                <button
                  onClick={(e) => { e.preventDefault(); handleCopy('+88 01313-583838', 'whatsapp'); }}
                  className="p-2 rounded-lg bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-all flex-shrink-0"
                  title="Copy"
                >
                  {copiedType === 'whatsapp' ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                </button>
              </a>
            </motion.div>

            {/* Live Office Hours Status Widget */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-slate-900 dark:bg-slate-900/50 rounded-[2.5rem] p-8 text-white relative overflow-hidden group border border-slate-800"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-5">
                  <h4 className="text-xl font-black">Office Hours</h4>
                  {officeStatus.text && (
                    <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] font-black uppercase tracking-wider ${officeStatus.color}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${officeStatus.isOpen ? 'bg-emerald-500 animate-ping' : 'bg-amber-500'}`} />
                      {officeStatus.text}
                    </div>
                  )}
                </div>

                {/* Live Dhaka Clock */}
                {dhakaTime && (
                  <div className="mb-5 px-4 py-3 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-3">
                    <div className="p-2 bg-blue-500/20 rounded-lg">
                      <Clock className="h-4 w-4 text-blue-400" />
                    </div>
                    <div>
                      <p className="text-[9px] text-slate-500 uppercase tracking-widest font-black">Dhaka Time (GMT+6)</p>
                      <p className="text-base font-black text-white tracking-widest">{dhakaTime}</p>
                    </div>
                  </div>
                )}

                <div className="space-y-3">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-400">Sat – Thu</span>
                    <span className="font-bold">9:00 AM – 6:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-400">Friday</span>
                    <span className="text-amber-400 font-bold uppercase tracking-widest text-[10px]">Closed</span>
                  </div>
                </div>
                {officeStatus.subtext && (
                  <div className="mt-6 pt-5 border-t border-white/10 flex items-center gap-3">
                    <div className="p-2 bg-white/10 rounded-lg shrink-0">
                      <Zap className="h-4 w-4 text-blue-400" />
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed font-medium">
                      {officeStatus.subtext}
                    </p>
                  </div>
                )}
              </div>
              <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:scale-110 transition-transform duration-700 pointer-events-none">
                <Clock className="h-40 w-40" />
              </div>
            </motion.div>

            {/* Premium Connect Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-slate-950 border border-slate-800 rounded-[2.5rem] p-8 text-white relative overflow-hidden group shadow-2xl"
            >
              <div className="relative z-10">
                <h4 className="text-xl font-black mb-6 tracking-tight">Connect & Follow</h4>
                <div className="flex flex-wrap gap-3">
                  {[
                    { name: 'Facebook', icon: Facebook, href: 'https://www.facebook.com/elawyerssbd', color: 'bg-[#1877F2]' },
                    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com/company/elawyersbd', color: 'bg-[#0A66C2]' },
                    { name: 'YouTube', icon: Youtube, href: 'https://www.youtube.com/@elawyerssbd', color: 'bg-[#FF0000]' },
                    { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/elawyersbd', color: 'bg-[#E4405F]' },
                    { name: 'X', icon: Twitter, href: 'https://x.com/elawyerssbd', color: 'bg-black border border-slate-800' },
                    { name: 'Email', icon: Mail, href: 'mailto:info@elawyersbd.com', color: 'bg-[#EA4335]' },
                  ].map((social) => (
                    <a 
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/social"
                      title={social.name}
                    >
                      <div className={`w-10 h-10 rounded-xl ${social.color} flex items-center justify-center transition-all duration-300 group-hover/social:scale-110 group-hover/social:-rotate-6 shadow-lg shadow-black/40`}>
                        <social.icon className="h-4 w-4 text-white" />
                      </div>
                    </a>
                  ))}
                </div>

                <div className="mt-8 pt-8 border-t border-white/5">
                  <a
                    href="https://wa.me/8801313583838"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between w-full px-5 py-4 bg-emerald-600/10 hover:bg-emerald-600/20 border border-emerald-500/25 rounded-2xl transition-all group/btn"
                  >
                    <div className="flex items-center gap-3">
                      <MessageCircle className="h-4 w-4 text-emerald-400" />
                      <span className="text-xs font-black text-emerald-400 uppercase tracking-widest">WhatsApp Chat</span>
                    </div>
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  </a>
                </div>
              </div>
              <div className="absolute -right-6 -bottom-6 opacity-[0.02] group-hover:opacity-[0.05] group-hover:scale-110 transition-all duration-700 pointer-events-none">
                <Globe className="h-48 w-48" />
              </div>
            </motion.div>
          </div>

          {/* Form & Tab Control Column — shown first on mobile */}
          <div className="lg:col-span-2 order-1 lg:order-2">
            <motion.div 
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-slate-900 rounded-[2rem] md:rounded-[3rem] p-5 sm:p-6 md:p-12 shadow-2xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800"
            >
              {/* Tab Selector Buttons */}
              <div className="flex p-1 bg-slate-100 dark:bg-slate-950 rounded-xl md:rounded-2xl mb-6 md:mb-10 overflow-x-auto gap-0.5 scrollbar-hide">
                {[
                  { id: 'inquiry', name: 'Send Message', desc: 'General queries & support' },
                  { id: 'consultation', name: 'Book Consultation', desc: 'Schedule expert slot' },
                  { id: 'meeting', name: 'Instant Meeting', desc: 'Instant video consult' },
                  { id: 'whatsapp', name: 'WhatsApp Chat', desc: 'Connect on WhatsApp' },
                  { id: 'sms', name: 'Send SMS', desc: 'Text our hotline' },
                  { id: 'portal', name: 'Client Portal', desc: 'File vault & trackers' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id as any);
                      // Adjust defaults based on active tab
                      setFormData(prev => ({
                        ...prev,
                        subject: tab.id === 'consultation' ? 'Legal Services' : 'General Inquiry'
                      }));
                      if (tab.id === 'meeting' && formData.name && !jitsiDisplayName) {
                        setJitsiDisplayName(formData.name);
                      }
                    }}
                    className={`flex-1 min-w-[100px] md:min-w-0 py-2.5 md:py-3.5 px-2 md:px-4 rounded-lg md:rounded-xl text-[10px] md:text-xs font-black uppercase tracking-tight md:tracking-wider transition-all relative shrink-1 ${
                      activeTab === tab.id 
                        ? 'text-blue-600 dark:text-blue-400 bg-white dark:bg-slate-900 shadow-md' 
                        : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    <span className="block leading-tight">{tab.name}</span>
                  </button>
                ))}
              </div>

              {/* Form Content */}
              <AnimatePresence mode="wait">
                {activeTab === 'inquiry' || activeTab === 'consultation' ? (
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                  >
                    {/* ── Tab Header Banner ── */}
                    {activeTab === 'inquiry' ? (
                      <div className="relative rounded-2xl md:rounded-3xl overflow-hidden mb-6 md:mb-8 p-5 md:p-7 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-700 text-white shadow-2xl shadow-blue-500/20">
                        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
                        <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
                        <div className="relative z-10 flex items-start gap-5">
                          <div className="w-14 h-14 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0 shadow-lg">
                            <MessageCircle className="h-5 w-5 md:h-7 md:w-7 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-blue-200 text-[10px] font-black uppercase tracking-[0.2em] mb-1">Get In Touch</p>
                            <h3 className="text-xl md:text-3xl font-black tracking-tight mb-1 md:mb-2">Send a Direct Message</h3>
                            <p className="text-blue-100/80 text-xs md:text-sm font-medium leading-relaxed max-w-md hidden sm:block">
                              General queries, training questions, or office support — we respond within 2–4 business hours.
                            </p>
                          </div>
                        </div>
                        <div className="relative z-10 flex flex-wrap gap-3 mt-5 pt-5 border-t border-white/10">
                          {[
                            { icon: Clock, text: '2–4 hr response' },
                            { icon: ShieldCheck, text: '100% confidential' },
                            { icon: CheckCircle2, text: 'Free consultation' },
                          ].map(({ icon: Icon, text }) => (
                            <div key={text} className="flex items-center gap-1.5 text-[11px] font-bold text-blue-100">
                              <Icon className="h-3.5 w-3.5 text-blue-200" />{text}
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="relative rounded-2xl md:rounded-3xl overflow-hidden mb-6 md:mb-8 p-5 md:p-7 bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 text-white shadow-2xl shadow-indigo-500/20">
                        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
                        <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
                        <div className="relative z-10 flex items-start gap-5">
                          <div className="w-14 h-14 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0 shadow-lg">
                            <Clock className="h-5 w-5 md:h-7 md:w-7 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-indigo-200 text-[10px] font-black uppercase tracking-[0.2em] mb-1">Expert Appointment</p>
                            <h3 className="text-xl md:text-3xl font-black tracking-tight mb-1 md:mb-2">Schedule a Session</h3>
                            <p className="text-indigo-100/80 text-xs md:text-sm font-medium leading-relaxed max-w-md hidden sm:block">
                              Book a 1-on-1 appointment with a specialized advocate, tax lawyer, or corporate consultant.
                            </p>
                          </div>
                        </div>
                        <div className="relative z-10 flex flex-wrap gap-3 mt-5 pt-5 border-t border-white/10">
                          {[
                            { icon: Users, text: '12+ specialists' },
                            { icon: ShieldCheck, text: 'NDA available' },
                            { icon: CheckCircle2, text: 'Confirmed within 1hr' },
                          ].map(({ icon: Icon, text }) => (
                            <div key={text} className="flex items-center gap-1.5 text-[11px] font-bold text-indigo-100">
                              <Icon className="h-3.5 w-3.5 text-indigo-200" />{text}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <form className="space-y-5" onSubmit={handleSubmit}>
                      {/* Row 1: Name + Email */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="space-y-1.5">
                          <label className="text-xs font-black text-slate-700 dark:text-slate-300 uppercase tracking-wider ml-1 flex items-center gap-1.5">
                            Full Name <span className="text-rose-500">*</span>
                          </label>
                          <div className="relative">
                            <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                              <Users className="h-4 w-4 text-slate-400 dark:text-slate-600" />
                            </div>
                            <input 
                              type="text" 
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              className="w-full pl-11 pr-5 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-900 dark:text-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-bold placeholder:text-slate-400 dark:placeholder:text-slate-600 text-sm" 
                              placeholder="e.g. Rafiq Ahmed" 
                              required 
                            />
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-black text-slate-700 dark:text-slate-300 uppercase tracking-wider ml-1 flex items-center gap-1.5">
                            Email Address <span className="text-rose-500">*</span>
                          </label>
                          <div className="relative">
                            <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                              <Mail className="h-4 w-4 text-slate-400 dark:text-slate-600" />
                            </div>
                            <input 
                              type="email" 
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              className="w-full pl-11 pr-5 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-900 dark:text-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-bold placeholder:text-slate-400 dark:placeholder:text-slate-600 text-sm" 
                              placeholder="your@email.com" 
                              required 
                            />
                          </div>
                        </div>
                      </div>

                      {/* Row 2: Subject + Phone */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="space-y-1.5">
                          <label className="text-xs font-black text-slate-700 dark:text-slate-300 uppercase tracking-wider ml-1 flex items-center gap-1.5">
                            Subject <span className="text-rose-500">*</span>
                          </label>
                          <div className="relative group/select">
                            <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                              {activeTab === 'inquiry' ? (
                                <Mail className="h-4 w-4 text-blue-500 dark:text-blue-400" />
                              ) : (
                                <Clock className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />
                              )}
                            </div>
                            <select 
                              name="subject"
                              value={formData.subject}
                              onChange={handleChange}
                              className="w-full pl-11 pr-11 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-900 dark:text-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-bold appearance-none cursor-pointer text-sm"
                              required
                            >
                              {!["General Inquiry", "Legal Services", "Tax Services", "VAT Services", "Corporate Support", "Finance & Accounting", "HR & Payroll", "Training & Academy", "Company Registration", "RJSC Filing", "TIN Certificate", "Trade License", "BIDA / Foreign Investment", "Civil Litigation", "Criminal Litigation"].includes(formData.subject) && (
                                <option value={formData.subject}>{formData.subject}</option>
                              )}
                              <option value="General Inquiry">⚖️  General Inquiry</option>
                              <option value="Legal Services">📋  Legal Services</option>
                              <option value="Tax Services">📊  Tax Services</option>
                              <option value="VAT Services">🧾  VAT Services</option>
                              <option value="Company Registration">🏛️  Company Registration (RJSC)</option>
                              <option value="RJSC Filing">📂  RJSC Filing &amp; Compliance</option>
                              <option value="TIN Certificate">🔢  TIN Certificate</option>
                              <option value="Trade License">📜  Trade License</option>
                              <option value="BIDA / Foreign Investment">🌐  BIDA / Foreign Investment</option>
                              <option value="Civil Litigation">⚖️  Civil Litigation</option>
                              <option value="Criminal Litigation">🔏  Criminal Litigation</option>
                              <option value="Corporate Support">🏢  Corporate Support</option>
                              <option value="Finance & Accounting">💼  Finance &amp; Accounting</option>
                              <option value="HR & Payroll">👥  HR &amp; Payroll</option>
                              <option value="Training & Academy">🎓  Training &amp; Academy</option>
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                              <ChevronDown className="h-4 w-4" />
                            </div>
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-black text-slate-700 dark:text-slate-300 uppercase tracking-wider ml-1 flex items-center gap-1.5">
                            Phone Number <span className="text-rose-500">*</span>
                          </label>
                          <div className="relative">
                            <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                              <Phone className="h-4 w-4 text-slate-400 dark:text-slate-600" />
                            </div>
                            <input 
                              type="tel" 
                              name="phone"
                              value={formData.phone}
                              onChange={handleChange}
                              className="w-full pl-11 pr-5 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-900 dark:text-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-bold placeholder:text-slate-400 dark:placeholder:text-slate-600 text-sm" 
                              placeholder="+880..." 
                              required
                            />
                          </div>
                        </div>
                      </div>

                      {/* Consultation-specific fields */}
                      {activeTab === 'consultation' && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="space-y-5 p-6 rounded-3xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/30"
                        >
                          <p className="text-xs font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest flex items-center gap-2">
                            <Users className="h-3.5 w-3.5" /> Appointment Details
                          </p>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="space-y-1.5">
                              <label className="text-xs font-black text-slate-700 dark:text-slate-300 uppercase tracking-wider ml-1">Consultant Name</label>
                              <div className="flex gap-3 items-center">
                                <motion.div
                                  layout
                                  className="w-14 h-14 rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border-2 border-indigo-200 dark:border-indigo-800 flex items-center justify-center shrink-0 shadow-md transition-all duration-300"
                                >
                                  {selectedMember ? (
                                    <img src={selectedMember.img} alt={selectedMember.name} className="w-full h-full object-cover" />
                                  ) : (
                                    <Users className="h-6 w-6 text-slate-400 dark:text-slate-600" />
                                  )}
                                </motion.div>
                                <div className="relative flex-1">
                                  <select 
                                    name="consultant"
                                    value={formData.consultant}
                                    onChange={handleChange}
                                    className="w-full px-4 py-4 bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-800 rounded-2xl text-slate-900 dark:text-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-bold appearance-none cursor-pointer text-sm"
                                    required={activeTab === 'consultation'}
                                  >
                                    <option value="" disabled>Select a Consultant</option>
                                    {members.map(member => (
                                      <option key={member.id} value={member.name}>{member.name}</option>
                                    ))}
                                  </select>
                                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                    <ChevronDown className="h-4 w-4" />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="space-y-1.5">
                              <label className="text-xs font-black text-slate-700 dark:text-slate-300 uppercase tracking-wider ml-1 flex items-center gap-1.5">
                                <Clock className="h-3.5 w-3.5 text-indigo-500" /> Preferred Date & Time
                              </label>
                              <input 
                                type="datetime-local" 
                                name="dateTime"
                                value={formData.dateTime}
                                onChange={handleChange}
                                className="w-full px-5 py-4 bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-800 rounded-2xl text-slate-900 dark:text-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-bold text-sm" 
                                required={activeTab === 'consultation'}
                              />
                            </div>
                          </div>

                          {/* Selected Consultant Profile Preview */}
                          <AnimatePresence>
                            {selectedMember && (
                              <motion.div 
                                initial={{ opacity: 0, y: 10, scale: 0.97 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.97 }}
                                className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-indigo-200/60 dark:border-indigo-800/40 flex gap-4 items-center shadow-sm"
                              >
                                <img 
                                  src={selectedMember.img} 
                                  alt={selectedMember.name} 
                                  className="w-14 h-14 rounded-xl object-cover shrink-0 border-2 border-indigo-100 dark:border-indigo-900 shadow-sm" 
                                />
                                <div className="min-w-0 flex-1">
                                  <span className="text-[9px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">{selectedMember.position}</span>
                                  <h5 className="text-sm font-black text-slate-900 dark:text-white truncate mt-0.5">{selectedMember.name}</h5>
                                  <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold mt-0.5 truncate">{selectedMember.specialization}</p>
                                </div>
                                <a 
                                  href={`/our-team/${encodeURIComponent(selectedMember.shortName)}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950 border border-indigo-200/60 dark:border-indigo-800 hover:bg-indigo-100 dark:hover:bg-indigo-900 hover:text-indigo-600 dark:hover:text-indigo-400 text-slate-500 transition-all shrink-0"
                                  title="View Biography"
                                >
                                  <ArrowUpRight className="h-4 w-4" />
                                </a>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      )}
                      
                      {/* Message / Case Description */}
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between ml-1">
                          <label className="text-xs font-black text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                            {activeTab === 'consultation' ? 'Describe Your Case / Requirements' : 'Your Message'} <span className="text-rose-500">*</span>
                          </label>
                          <span className={`text-[10px] font-black tabular-nums transition-colors ${ charCount > MAX_CHARS * 0.9 ? 'text-rose-500' : 'text-slate-400' }`}>
                            {charCount}/{MAX_CHARS}
                          </span>
                        </div>
                        <textarea 
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          rows={5}
                          maxLength={MAX_CHARS}
                          className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-900 dark:text-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all resize-none font-bold placeholder:text-slate-400 dark:placeholder:text-slate-600 text-sm" 
                          placeholder={activeTab === 'consultation' ? "Outline key facts, relevant documents, contracts, or tax deadlines related to this booking..." : "Type your message or inquiry here..."} 
                          required
                        ></textarea>
                        <div className="h-1 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                          <motion.div
                            className={`h-full rounded-full ${ charCount > MAX_CHARS * 0.9 ? 'bg-rose-500' : activeTab === 'consultation' ? 'bg-indigo-500' : 'bg-blue-500' }`}
                            animate={{ width: `${Math.min((charCount / MAX_CHARS) * 100, 100)}%` }}
                            transition={{ duration: 0.2 }}
                          />
                        </div>
                      </div>

                      {/* Honeypot — hidden from real users, bots fill this */}
                      <div className="absolute opacity-0 pointer-events-none h-0 overflow-hidden" aria-hidden="true">
                        <input
                          type="text"
                          name="honeypot"
                          value={formData.honeypot}
                          onChange={handleChange}
                          tabIndex={-1}
                          autoComplete="off"
                        />
                      </div>

                      {/* Privacy Consent Checkbox */}
                      <div className="pt-1">
                        <label className="flex items-start gap-3 cursor-pointer group/consent">
                          <div className="relative mt-0.5 shrink-0">
                            <input
                              type="checkbox"
                              id="privacyConsent"
                              checked={privacyConsent}
                              onChange={e => setPrivacyConsent(e.target.checked)}
                              className="sr-only"
                              aria-required="true"
                            />
                            <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
                              privacyConsent
                                ? 'bg-blue-600 border-blue-600'
                                : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 group-hover/consent:border-blue-400'
                            }`}>
                              {privacyConsent && <CheckCircle2 className="h-3.5 w-3.5 text-white" aria-hidden="true" />}
                            </div>
                          </div>
                          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                            I have read and agree to the{' '}
                            <a href="/privacy-policy" className="text-blue-600 dark:text-blue-400 hover:underline font-bold">Privacy Policy</a>.
                            {' '}My data will be used solely to respond to this inquiry and treated with full confidentiality.
                            <span className="text-rose-500 ml-0.5">*</span>
                          </span>
                        </label>
                      </div>

                      {/* Submit area */}
                      <div className="pt-2 space-y-4">
                        <AnimatePresence>
                          {submitSuccess && (
                            <motion.div
                              initial={{ opacity: 0, y: -8, scale: 0.97 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.97 }}
                              role="status"
                              aria-live="polite"
                              className="p-4 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200/50 dark:border-emerald-900/30 rounded-2xl flex items-center gap-3"
                            >
                              <div className="w-8 h-8 rounded-xl bg-emerald-500 flex items-center justify-center shrink-0">
                                <CheckCircle2 className="h-4 w-4 text-white" aria-hidden="true" />
                              </div>
                              <p className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
                                {activeTab === 'consultation' ? 'Appointment request sent! We\'ll confirm within 1 hour.' : 'Message sent successfully! We\'ll get back to you shortly.'}
                              </p>
                            </motion.div>
                          )}
                          {submitError && (
                            <motion.div
                              initial={{ opacity: 0, y: -8 }}
                              animate={{ opacity: 1, y: 0 }}
                              role="alert"
                              aria-live="assertive"
                              className="p-4 bg-rose-50 dark:bg-rose-950/30 border border-rose-200/50 dark:border-rose-900/30 rounded-2xl"
                            >
                              <p className="text-sm font-bold text-rose-600 dark:text-rose-400">{submitError}</p>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        <motion.button 
                          type="submit" 
                          disabled={isSubmitting || !privacyConsent}
                          aria-disabled={isSubmitting || !privacyConsent}
                          whileHover={privacyConsent ? { y: -2 } : {}}
                          whileTap={privacyConsent ? { scale: 0.98 } : {}}
                          className={`w-full py-5 text-white font-black rounded-2xl flex items-center justify-center gap-3 transition-all shadow-xl text-sm ${
                            !privacyConsent
                              ? 'opacity-50 cursor-not-allowed bg-slate-400'
                              : activeTab === 'consultation'
                              ? 'bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 shadow-indigo-500/25 disabled:opacity-70'
                              : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-blue-500/25 disabled:opacity-70'
                          }`}
                        >
                          {isSubmitting ? (
                            <><Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /><span>Sending...</span></>
                          ) : activeTab === 'consultation' ? (
                            <>
                              <Clock className="h-5 w-5" aria-hidden="true" />
                              CONFIRM APPOINTMENT
                            </>
                          ) : (
                            <>
                              <Send className="h-5 w-5" aria-hidden="true" />
                              SEND MESSAGE
                            </>
                          )}
                        </motion.button>

                        <p className="text-center text-[10px] text-slate-400 dark:text-slate-500 font-semibold leading-relaxed">
                          🔒 Your information is encrypted and will never be shared with third parties.
                          {!privacyConsent && <span className="block text-rose-400 mt-1">Please accept the Privacy Policy above to submit.</span>}
                        </p>
                      </div>
                    </form>
                  </motion.div>

                ) : activeTab === 'meeting' ? (
                  <motion.div
                    key="meeting-join"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-0"
                  >
                    {!jitsiJoined ? (
                      <>
                        {/* ── Hero Header ── */}
                        <div className="relative rounded-2xl md:rounded-3xl overflow-hidden mb-6 md:mb-8 bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 p-5 sm:p-8 md:p-10 border border-white/8">
                          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.025) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
                          <div className="absolute top-0 right-0 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/3 translate-x-1/4" />
                          <div className="absolute bottom-0 left-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />
                          <div className="relative z-10">
                            <div className="flex items-start justify-between mb-4 md:mb-6">
                              <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-gradient-to-br from-blue-500/30 to-indigo-500/30 border border-blue-400/30 flex items-center justify-center text-blue-300 shadow-xl shadow-blue-900/40">
                                <Video className="h-6 w-6 md:h-8 md:w-8" />
                              </div>
                              <div className="flex flex-wrap gap-1.5 items-start justify-end max-w-[140px] sm:max-w-none">
                                {['Browser-based', 'Encrypted', 'No Download'].map(t => (
                                  <span key={t} className="inline-flex items-center gap-1 px-2 py-1 sm:px-3 sm:py-1.5 rounded-full bg-white/8 border border-white/12 text-[8px] sm:text-[9px] text-slate-300 font-black uppercase tracking-widest">
                                    <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />{t}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <h3 className="text-xl sm:text-2xl md:text-4xl font-black text-white mb-2 md:mb-3 tracking-tight">Instant Video <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-indigo-300">Consultation</span></h3>
                            <p className="text-slate-400 text-xs md:text-sm font-medium leading-relaxed max-w-lg hidden sm:block">
                              Connect face-to-face with our legal and business advisors in seconds. No software downloads, no account — just enter your name and join.
                            </p>
                            <div className="flex flex-wrap gap-2 mt-4 md:mt-6">
                              {[
                                { icon: ShieldCheck, label: 'Encrypted Room' },
                                { icon: Users, label: 'Up to 75 Participants' },
                                { icon: Globe, label: 'Works Globally' },
                                { icon: Zap, label: 'Instant — No Wait' },
                              ].map(({ icon: Icon, label }) => (
                                <div key={label} className="flex items-center gap-1.5 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-white/8 border border-white/12 text-slate-300 text-[10px] md:text-xs font-bold">
                                  <Icon className="h-3.5 w-3.5 text-blue-400" />{label}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* ── How it Works ── */}
                        <div className="grid grid-cols-3 gap-2 md:gap-3 mb-5 md:mb-8">
                          {[
                            { step: '01', title: 'Fill Your Info', desc: 'Enter your name & pick a consultation topic', icon: Users },
                            { step: '02', title: 'Join the Room', desc: 'A unique private room is instantly created', icon: Video },
                            { step: '03', title: 'Talk to a Lawyer', desc: 'Share the Room ID — advisor joins instantly', icon: MessageCircle },
                          ].map(({ step, title, desc, icon: Icon }) => (
                            <div key={step} className="p-2.5 md:p-4 rounded-xl md:rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 text-center group hover:border-blue-300 dark:hover:border-blue-800 hover:shadow-md transition-all">
                              <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-blue-950/50 border border-blue-100 dark:border-blue-900 flex items-center justify-center mx-auto mb-2 group-hover:bg-blue-500 group-hover:border-blue-500 transition-all">
                                <Icon className="h-4 w-4 text-blue-500 group-hover:text-white transition-colors" />
                              </div>
                              <span className="text-[10px] font-black text-blue-500/40 dark:text-blue-400/30 leading-none block">{step}</span>
                              <h5 className="text-[10px] md:text-xs font-black text-slate-900 dark:text-white mt-1 mb-0.5 md:mb-1">{title}</h5>
                              <p className="text-[9px] md:text-[10px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed hidden sm:block">{desc}</p>
                            </div>
                          ))}
                        </div>

                        {/* ── Pre-call Form ── */}
                        <form className="space-y-5" onSubmit={handleStartJitsi}>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="space-y-1.5">
                              <label className="text-xs font-black text-slate-700 dark:text-slate-300 uppercase tracking-wider ml-1 flex items-center gap-1.5">
                                Your Full Name <span className="text-rose-500">*</span>
                              </label>
                              <div className="relative">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                                  <Users className="h-4 w-4 text-blue-500 dark:text-blue-400" />
                                </div>
                                <input
                                  type="text"
                                  value={jitsiDisplayName}
                                  onChange={e => setJitsiDisplayName(e.target.value)}
                                  className="w-full pl-11 pr-5 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-900 dark:text-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-bold placeholder:text-slate-400 dark:placeholder:text-slate-600 text-sm"
                                  placeholder="e.g. Rafiq Ahmed"
                                  required
                                />
                              </div>
                            </div>
                            <div className="space-y-1.5">
                              <label className="text-xs font-black text-slate-700 dark:text-slate-300 uppercase tracking-wider ml-1">
                                Email <span className="text-slate-500 dark:text-slate-400 normal-case font-semibold">(optional)</span>
                              </label>
                              <div className="relative">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                                  <Mail className="h-4 w-4 text-slate-400 dark:text-slate-600" />
                                </div>
                                <input
                                  type="email"
                                  value={jitsiEmail}
                                  onChange={e => setJitsiEmail(e.target.value)}
                                  className="w-full pl-11 pr-5 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-900 dark:text-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-bold placeholder:text-slate-400 dark:placeholder:text-slate-600 text-sm"
                                  placeholder="for post-session follow-up"
                                />
                              </div>
                            </div>
                          </div>

                          {/* Topic cards */}
                          <div className="space-y-2">
                            <label className="text-xs font-black text-slate-700 dark:text-slate-300 uppercase tracking-wider ml-1">Consultation Topic</label>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                              {[
                                { value: 'General Inquiry', emoji: '⚖️', short: 'General Inquiry' },
                                { value: 'Legal Services', emoji: '📋', short: 'Legal Services' },
                                { value: 'Tax Services', emoji: '📊', short: 'Tax Services' },
                                { value: 'VAT Services', emoji: '🧾', short: 'VAT Services' },
                                { value: 'Corporate Support', emoji: '🏢', short: 'Corporate Support' },
                                { value: 'Finance & Accounting', emoji: '💼', short: 'Finance & Accounting' },
                                { value: 'HR & Payroll', emoji: '👥', short: 'HR & Payroll' },
                                { value: 'Training & Academy', emoji: '🎓', short: 'Training & Academy' },
                              ].map(topic => (
                                <button
                                  key={topic.value}
                                  type="button"
                                  onClick={() => setJitsiTopic(topic.value)}
                                  className={`p-3 rounded-2xl border text-left transition-all group ${
                                    jitsiTopic === topic.value
                                      ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-500/25'
                                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 hover:bg-blue-50/50 dark:hover:bg-blue-950/20'
                                  }`}
                                >
                                  <span className="text-xl leading-none block mb-1">{topic.emoji}</span>
                                  <span className={`text-xs font-black block leading-tight ${jitsiTopic === topic.value ? 'text-white' : 'text-slate-800 dark:text-slate-200'}`}>{topic.short}</span>
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-xs font-black text-slate-700 dark:text-slate-300 uppercase tracking-wider ml-1">
                              Brief Context <span className="text-slate-500 dark:text-slate-400 normal-case font-semibold">(optional — helps us prepare)</span>
                            </label>
                            <textarea
                              value={jitsiBriefing}
                              onChange={e => setJitsiBriefing(e.target.value)}
                              rows={3}
                              maxLength={300}
                              className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-900 dark:text-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all resize-none font-bold placeholder:text-slate-400 dark:placeholder:text-slate-600 text-sm"
                              placeholder="Briefly describe your situation so the advisor can prepare..."
                            />
                          </div>

                          {/* Privacy assurances */}
                          <div className="flex flex-wrap gap-5 px-1">
                            {[
                              { icon: ShieldCheck, text: 'Private encrypted room' },
                              { icon: Lock, text: 'No recording by default' },
                              { icon: Globe, text: 'Works on any browser' },
                            ].map(({ icon: Icon, text }) => (
                              <div key={text} className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-bold">
                                <Icon className="h-3.5 w-3.5 text-emerald-500 flex-shrink-0" />{text}
                              </div>
                            ))}
                          </div>

                          <motion.button
                            type="submit"
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full py-5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-black rounded-2xl flex items-center justify-center gap-3 transition-all shadow-2xl shadow-blue-500/30 text-sm tracking-wide"
                          >
                            <Video className="h-5 w-5" />
                            START SECURE VIDEO CALL
                            <ArrowRight className="h-4 w-4 opacity-70" />
                          </motion.button>
                          <p className="text-center text-[10px] text-slate-400 dark:text-slate-600 font-medium">
                            You'll be placed in a private room. Share the Room ID with your assigned advisor to let them join.
                          </p>
                        </form>
                      </>
                    ) : (
                      <div className="space-y-4">
                        {/* ── Live Call Status Bar ── */}
                        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-slate-900 to-slate-950 border border-slate-800 p-5">
                          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
                            <div className="flex items-center gap-4">
                              <div className="relative">
                                <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
                                  <Video className="h-5 w-5 text-emerald-400" />
                                </div>
                                <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-slate-900 animate-pulse" />
                              </div>
                              <div>
                                <div className="flex items-center gap-2 mb-0.5">
                                  <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest">● Live Session</span>
                                </div>
                                <p className="text-sm font-black text-white">{jitsiTopic}</p>
                                <p className="text-[10px] text-slate-500 font-medium mt-0.5">As: {jitsiDisplayName}</p>
                              </div>
                            </div>

                            <div className="flex items-center gap-3 flex-wrap">
                              <div className="px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-center min-w-[90px]">
                                <p className="text-[8px] text-slate-500 uppercase tracking-widest font-black mb-0.5">Duration</p>
                                <p className="text-lg font-black text-white tabular-nums">{formatDuration(callDuration)}</p>
                              </div>

                              <button
                                onClick={handleCopyRoom}
                                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 hover:border-blue-600 transition-colors group"
                                title="Copy Room ID to share with your advisor"
                              >
                                <div>
                                  <p className="text-[8px] text-slate-500 uppercase tracking-widest font-black mb-0.5">Room ID</p>
                                  <p className="text-[11px] font-black text-slate-300 font-mono">{jitsiRoom}</p>
                                </div>
                                {copiedRoom
                                  ? <Check className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                                  : <Copy className="h-4 w-4 text-slate-500 group-hover:text-blue-400 flex-shrink-0 transition-colors" />
                                }
                              </button>

                              <button
                                onClick={handleEndJitsi}
                                className="flex items-center gap-2 px-5 py-3 bg-rose-600 hover:bg-rose-700 text-white font-black rounded-xl text-xs transition-all shadow-lg shadow-rose-900/40 active:scale-95"
                              >
                                <Phone className="h-3.5 w-3.5 rotate-[135deg]" />
                                End Call
                              </button>
                            </div>
                          </div>

                          <div className="mt-4 pt-4 border-t border-slate-800 flex items-center gap-2">
                            <ArrowRight className="h-3.5 w-3.5 text-blue-400 flex-shrink-0" />
                            <p className="text-[10px] text-slate-400 font-medium">
                              Share your <span className="font-black text-slate-300">Room ID</span> with your E-Lawyers advisor so they can join. They will confirm via WhatsApp or email.
                            </p>
                          </div>
                        </div>

                        {/* ── Jitsi iFrame ── */}
                        <div className="rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl bg-slate-950">
                          <JitsiMeeting
                            domain="meet.jit.si"
                            roomName={jitsiRoom}
                            configOverwrite={{
                              startWithAudioMuted: true,
                              startWithVideoMuted: false,
                              prejoinPageEnabled: false,
                              disableThirdPartyRequests: true,
                              enableWelcomePage: false,
                              subject: jitsiTopic,
                            }}
                            interfaceConfigOverwrite={{
                              DISABLE_JOIN_LEAVE_NOTIFICATIONS: true,
                            }}
                            userInfo={{
                              displayName: jitsiDisplayName,
                              email: jitsiEmail || formData.email || 'client@elawyersbd.com',
                            }}
                            onApiReady={externalApi => {
                              externalApi.addEventListener('videoConferenceLeft', handleEndJitsi);
                            }}
                            getIFrameRef={iframeRef => {
                              iframeRef.style.width = '100%';
                              iframeRef.style.height = '560px';
                              iframeRef.style.border = 'none';
                            }}
                          />
                        </div>

                        {/* ── Quick Tips ── */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          {[
                            { icon: ShieldCheck, color: 'text-emerald-500', tip: 'Your room is private and accessible only by those with the Room ID.' },
                            { icon: MessageCircle, color: 'text-blue-500', tip: 'Use the in-call chat to share documents or important case numbers.' },
                            { icon: Zap, color: 'text-amber-500', tip: 'For the best experience, use Chrome or Edge and allow camera/mic access.' },
                          ].map(({ icon: Icon, color, tip }) => (
                            <div key={tip} className="flex gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                              <div className={`w-7 h-7 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0 ${color}`}>
                                <Icon className="h-3.5 w-3.5" />
                              </div>
                              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed">{tip}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>

                ) : activeTab === 'whatsapp' ? (
                  <motion.div
                    key="whatsapp-tab"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-8"
                  >
                    <div className="relative rounded-2xl md:rounded-3xl overflow-hidden p-5 md:p-8 bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-800 text-white shadow-2xl shadow-emerald-500/20">
                      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
                      <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
                      <div className="relative z-10 flex items-start gap-5">
                        <div className="w-14 h-14 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0 shadow-lg">
                          <MessageCircle className="h-5 w-5 md:h-7 md:w-7 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-emerald-200 text-[10px] font-black uppercase tracking-[0.2em] mb-1">Instant Support</p>
                          <h3 className="text-xl md:text-3xl font-black tracking-tight mb-1 md:mb-2">Chat on WhatsApp</h3>
                          <p className="text-emerald-100/80 text-xs md:text-sm font-medium leading-relaxed max-w-md hidden sm:block">
                            Connect directly with our support team or legal consultants. Fast answers, document sharing, and real-time support.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-50 dark:bg-slate-950 p-6 md:p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 flex flex-col md:flex-row items-center gap-6 md:gap-10">
                      <div className="flex-1 text-center md:text-left space-y-4">
                        <h4 className="text-lg font-black text-slate-900 dark:text-white">Why WhatsApp us?</h4>
                        <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-400 font-semibold">
                          <li className="flex items-center gap-2.5 justify-center md:justify-start">
                            <span className="w-2 h-2 rounded-full bg-emerald-500" /> Average response: Under 15 minutes
                          </li>
                          <li className="flex items-center gap-2.5 justify-center md:justify-start">
                            <span className="w-2 h-2 rounded-full bg-emerald-500" /> Share pictures, drafts, and PDF documents easily
                          </li>
                          <li className="flex items-center gap-2.5 justify-center md:justify-start">
                            <span className="w-2 h-2 rounded-full bg-emerald-500" /> Safe, end-to-end encrypted chats
                          </li>
                        </ul>
                        <div className="pt-2 text-sm font-black text-slate-800 dark:text-white">
                          Helpline: <span className="text-emerald-600 dark:text-emerald-400">+88 01313-583838</span>
                        </div>
                      </div>

                      <div className="w-full md:w-auto shrink-0 bg-white p-4 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm text-center">
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2.5">Scan to Chat</p>
                        <div className="inline-block p-1 bg-white">
                          <QRCodeSVG value="https://wa.me/8801313583838" size={110} />
                        </div>
                        <p className="text-[8px] text-slate-400 mt-2 font-medium">Scan on your phone camera</p>
                      </div>
                    </div>

                    <div className="pt-2">
                      <a 
                        href="https://wa.me/8801313583838" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="w-full py-4.5 bg-emerald-650 hover:bg-emerald-750 text-white rounded-2xl font-black text-sm text-center flex items-center justify-center gap-2 transition-all shadow-xl shadow-emerald-600/20 hover:scale-[1.01] active:scale-[0.99] no-underline"
                      >
                        <MessageCircle className="h-4 w-4" /> START WHATSAPP CHAT
                      </a>
                    </div>
                  </motion.div>

                ) : activeTab === 'sms' ? (
                  <motion.div
                    key="sms-tab"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-8"
                  >
                    <div className="relative rounded-2xl md:rounded-3xl overflow-hidden p-5 md:p-8 bg-gradient-to-br from-blue-600 via-indigo-650 to-indigo-800 text-white shadow-2xl shadow-blue-500/20">
                      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
                      <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
                      <div className="relative z-10 flex items-start gap-5">
                        <div className="w-14 h-14 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0 shadow-lg">
                          <Send className="h-5 w-5 md:h-7 md:w-7 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-blue-200 text-[10px] font-black uppercase tracking-[0.2em] mb-1">Mobile Text</p>
                          <h3 className="text-xl md:text-3xl font-black tracking-tight mb-1 md:mb-2">Send Mobile SMS</h3>
                          <p className="text-blue-100/80 text-xs md:text-sm font-medium leading-relaxed max-w-md hidden sm:block">
                            Send an SMS directly to our mobile hotline numbers. Perfect for offline contact or simple callbacks.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-50 dark:bg-slate-950 p-6 md:p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 space-y-5">
                      <h4 className="text-lg font-black text-slate-900 dark:text-white">Our SMS Hotline Numbers</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-2xl flex items-center justify-between">
                          <div>
                            <span className="text-[9px] text-slate-400 dark:text-slate-550 uppercase tracking-widest font-bold">Hotline 1</span>
                            <p className="text-sm font-black text-slate-800 dark:text-white mt-0.5">+880 1313-583838</p>
                          </div>
                          <a href="sms:+8801313583838" className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/50 font-bold text-xs uppercase transition-all">Send SMS</a>
                        </div>
                        <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-2xl flex items-center justify-between">
                          <div>
                            <span className="text-[9px] text-slate-400 dark:text-slate-550 uppercase tracking-widest font-bold">Hotline 2</span>
                            <p className="text-sm font-black text-slate-800 dark:text-white mt-0.5">+880 1335-230170</p>
                          </div>
                          <a href="sms:+8801335230170" className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/50 font-bold text-xs uppercase transition-all">Send SMS</a>
                        </div>
                      </div>

                      <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-2xl text-xs font-semibold text-blue-700 dark:text-blue-300 leading-relaxed">
                        💡 **SMS Tip:** Include your name, company, and a brief sentence about your issue. For example: *"Hello, I am Rafiq. I need tax audit consultation. Please call me back."*
                      </div>
                    </div>

                    <div className="pt-2">
                      <a 
                        href="sms:+8801335230170" 
                        className="w-full py-4.5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black text-sm text-center flex items-center justify-center gap-2 transition-all shadow-xl shadow-blue-500/20 hover:scale-[1.01] active:scale-[0.99] no-underline"
                      >
                        <Send className="h-4 w-4" /> SEND MOBILE SMS NOW
                      </a>
                    </div>
                  </motion.div>

                ) : (
                  // Client Portal Info Tab
                  <motion.div
                    key="portal"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-8"
                  >
                    <div className="mb-6">
                      <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-xl flex items-center justify-center mb-4">
                        <Lock className="h-6 w-6" />
                      </div>
                      <h3 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white mb-3 tracking-tight">Secure Client Workspace</h3>
                      <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed">
                        Are you an existing client or looking for advanced legal tools? Our dedicated Client Portal provides full transparency, secure digital billing, and real-time case updates.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        { title: "Case Progress Tracker", desc: "View real-time status and hearing dates of your active litigation files or corporate applications." },
                        { title: "Document Vault", desc: "Securely upload and retrieve legal drafts, tax return reports, RJSC incorporation deeds, and VAT files." },
                        { title: "Digital Invoices & Payments", desc: "Download professional receipts and pay consultancy fees securely using major local and global channels." },
                        { title: "Smart Legal Tools", desc: "Instant access to tax rate checkers, VAT calculator modules, company formation finders, and deadline alerts." }
                      ].map((feature, idx) => (
                        <div key={idx} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800">
                          <h4 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider mb-2">{feature.title}</h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold leading-relaxed">{feature.desc}</p>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4 space-y-4">
                      <a 
                        href="https://erp.elawyersbd.com" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="w-full py-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 bg-[length:200%_auto] text-white rounded-2xl font-black text-sm text-center flex items-center justify-center gap-2 transition-all shadow-xl shadow-blue-500/10 hover:scale-[1.01] active:scale-[0.99] no-underline"
                      >
                        LAUNCH FREE ERP <ExternalLink className="h-4 w-4" />
                      </a>
                      <a 
                        href="https://wa.me/8801313583838"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-4 border border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-2xl font-black text-sm text-center flex items-center justify-center gap-2 transition-all no-underline"
                      >
                        <MessageCircle className="h-4 w-4" /> CONNECT FOR PORTAL ASSISTANCE
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>

        {/* Location Section */}
        <div className="mt-12 md:mt-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 shadow-2xl shadow-slate-200/50 dark:shadow-none"
          >
            <div className="grid grid-cols-1 lg:grid-cols-5 h-full">
              <div className="lg:col-span-2 p-6 md:p-10 lg:p-12 flex flex-col justify-center">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-amber-50 dark:bg-amber-950/30 flex items-center justify-center text-amber-600 mb-5 md:mb-8 shadow-lg shadow-amber-500/10 border border-amber-200/20">
                  <MapPin className="h-8 w-8" />
                </div>
                <h3 className="text-2xl md:text-4xl font-black text-slate-900 dark:text-white mb-3 md:mb-6 tracking-tighter">Visit Our HQ</h3>
                <p className="text-slate-600 dark:text-slate-400 font-medium mb-5 md:mb-8 leading-relaxed text-sm md:text-base">
                  Located in the heart of Dhaka's commercial hub, our headquarters is fully equipped to serve diverse corporate, tax, and legal requirements.
                </p>
                 <div className="space-y-4">
                  <div className="flex gap-4">
                    <CheckCircle2 className="h-5 w-5 text-blue-500 flex-shrink-0" />
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      G-5, BTI Centara Grand, 144-144/1 Green Road, Panthapath, Dhaka-1205
                    </p>
                  </div>
                </div>
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=G-5+BTI+Centara+Grand+144-144%2F1+Green+Road+Panthapath+Dhaka-1205"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 md:mt-10 inline-flex items-center gap-2 text-blue-600 font-black text-sm hover:underline"
                >
                  GET DIRECTIONS <Globe className="h-4 w-4" />
                </a>
              </div>
              <div className="lg:col-span-3 h-[260px] sm:h-[350px] lg:h-auto bg-slate-100 dark:bg-slate-950 relative overflow-hidden group">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.8353044416726!2d90.3850074743917!3d23.753251788668635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b9495add1d31%3A0x89f2f4046a64c415!2sE-Lawyers!5e0!3m2!1sen!2sbd!4v1778239984943!5m2!1sen!2sbd" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0, minHeight: '260px' }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="E-Lawyers Location Map"
                  className="grayscale dark:invert-[0.9] dark:hue-rotate-180 hover:grayscale-0 dark:hover:invert-0 transition-all duration-700"
                ></iframe>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Interactive FAQ Accordion Section */}
        <div className="mt-14 md:mt-24 max-w-4xl mx-auto">
          <div className="text-center mb-8 md:mb-12">
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-950/30 border border-blue-200/40 dark:border-blue-800/40 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-widest">
              <HelpCircle className="h-3.5 w-3.5" />
              Got Questions?
            </div>
            <h3 className="text-2xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-3">Frequently Asked Questions</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Answers to the most common queries from our clients.</p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = expandedFaq === index;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className={`rounded-2xl overflow-hidden border transition-all duration-300 ${
                    isOpen
                      ? 'border-blue-200 dark:border-blue-800/60 bg-blue-50/50 dark:bg-blue-950/20 shadow-md shadow-blue-500/5'
                      : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-200 dark:hover:border-slate-700'
                  }`}
                >
                  <button
                    onClick={() => setExpandedFaq(isOpen ? null : index)}
                    className="w-full flex justify-between items-start gap-3 px-4 md:px-6 py-4 md:py-5 text-left focus:outline-none"
                  >
                    <div className="flex items-start gap-3 md:gap-4">
                      <span className={`flex-shrink-0 w-7 h-7 rounded-xl flex items-center justify-center text-[10px] font-black transition-colors ${
                        isOpen ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                      }`}>
                        {index + 1}
                      </span>
                      <span className={`font-black text-xs sm:text-sm md:text-base transition-colors ${
                        isOpen ? 'text-blue-700 dark:text-blue-300' : 'text-slate-900 dark:text-white'
                      }`}>{faq.q}</span>
                    </div>
                    <ChevronDown className={`h-5 w-5 flex-shrink-0 mt-0.5 transition-all duration-300 ${
                      isOpen ? 'rotate-180 text-blue-500' : 'text-slate-400'
                    }`} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                      >
                        <div className="px-4 md:px-6 pb-4 md:pb-6 pl-12 md:pl-[4.75rem] text-xs md:text-sm text-slate-600 dark:text-slate-400 font-medium leading-relaxed border-t border-blue-100/60 dark:border-blue-900/30 pt-3 md:pt-4">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Support Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5 mt-14 md:mt-24">
          {[
            { icon: ShieldCheck, title: "Secure Portal", desc: "End-to-end encrypted document sharing", color: 'from-blue-600 to-indigo-600', lightBg: 'bg-blue-50 dark:bg-blue-950/30', lightText: 'text-blue-600 dark:text-blue-400' },
            { icon: Clock, title: "Real-time Tracking", desc: "Instant updates on case milestones", color: 'from-violet-600 to-purple-600', lightBg: 'bg-violet-50 dark:bg-violet-950/30', lightText: 'text-violet-600 dark:text-violet-400' },
            { icon: Globe, title: "Expert Counsel", desc: "Qualified advocates and tax lawyers", color: 'from-emerald-600 to-teal-600', lightBg: 'bg-emerald-50 dark:bg-emerald-950/30', lightText: 'text-emerald-600 dark:text-emerald-400' },
            { icon: MessageCircle, title: "Quick Assistance", desc: "Reach us instantly via WhatsApp", color: 'from-amber-500 to-orange-500', lightBg: 'bg-amber-50 dark:bg-amber-950/30', lightText: 'text-amber-600 dark:text-amber-400' }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="p-4 md:p-6 bg-white dark:bg-slate-900 rounded-2xl md:rounded-3xl border border-slate-100 dark:border-slate-800 text-center group hover:shadow-xl hover:shadow-slate-200/60 dark:hover:shadow-none transition-all duration-300"
            >
              <div className={`w-10 h-10 md:w-14 md:h-14 mx-auto rounded-xl md:rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white mb-3 md:mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <item.icon className="h-4 w-4 md:h-6 md:w-6" />
              </div>
              <h5 className="font-black text-xs md:text-sm text-slate-900 dark:text-white mb-1 md:mb-2">{item.title}</h5>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 md:mt-20 relative overflow-hidden rounded-[1.5rem] md:rounded-[2.5rem] bg-gradient-to-br from-blue-950 via-slate-900 to-indigo-950 p-7 md:p-10 lg:p-14 text-white border border-white/5 shadow-2xl"
        >
          <div className="absolute top-0 left-0 w-72 h-72 bg-blue-600/20 rounded-full blur-3xl -translate-x-1/3 -translate-y-1/3 animate-pulse" />
          <div className="absolute bottom-0 right-0 w-56 h-56 bg-indigo-600/20 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
          <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-8">
            <div>
              <p className="text-blue-300 text-[10px] font-black uppercase tracking-[0.25em] mb-2">Ready to take the next step?</p>
              <h3 className="text-xl md:text-4xl font-black tracking-tight mb-2">Talk to a Legal Expert Today</h3>
              <p className="text-slate-400 text-sm font-medium max-w-lg leading-relaxed">
                Get clear, actionable guidance on your legal or tax matter within 24 hours. Our team is standing by.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0 w-full md:w-auto">
              <a
                href="https://wa.me/8801313583838"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 md:px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-black rounded-2xl transition-all shadow-xl shadow-emerald-900/40 hover:-translate-y-0.5 no-underline text-sm w-full sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp Now
              </a>
              <button
                onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="inline-flex items-center justify-center gap-2 px-6 md:px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/35 text-white font-bold rounded-2xl backdrop-blur-sm transition-all hover:-translate-y-0.5 text-sm w-full sm:w-auto"
              >
                Send a Message <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>

      {/* Thank You Summary Popup Modal */}
      <AnimatePresence>
        {showThankYouModal && summaryData && (
          <div className="fixed inset-0 z-[200] overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowThankYouModal(false)}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-md"
            />

            {/* Modal Box Container */}
            <div className="flex min-h-full items-center justify-center p-4">
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                className="relative w-full max-w-xl bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden flex flex-col z-[201]"
              >
                {/* Visual Header Banner */}
                <div className="relative p-6 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-700 text-white text-center">
                  <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
                  <div className="w-16 h-16 rounded-full bg-white/20 border border-white/30 flex items-center justify-center mx-auto mb-3 shadow-lg">
                    <CheckCircle2 className="h-8 w-8 text-white animate-bounce" />
                  </div>
                  <h3 className="text-2xl font-black tracking-tight">Thank You!</h3>
                  <p className="text-blue-100 text-xs font-semibold uppercase tracking-widest mt-1">Submission Successful</p>
                </div>

                {/* Modal Content */}
                <div className="p-6 md:p-8 space-y-6 max-h-[60vh] overflow-y-auto">
                  <div className="text-center space-y-2">
                    <h4 className="text-base font-black text-slate-900 dark:text-white">We've Received Your Details</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold leading-relaxed">
                      Our legal and corporate consultancy team has been notified. We will contact you very soon (typically within 2–4 hours).
                    </p>
                  </div>

                  {/* Summary Stack */}
                  <div className="rounded-2xl border border-slate-150 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-5 space-y-4">
                    <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest border-b border-slate-200/60 dark:border-slate-800/60 pb-2">
                      Submission Summary
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
                      <div>
                        <span className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Full Name</span>
                        <span className="text-slate-800 dark:text-slate-200 font-black">{summaryData.name}</span>
                      </div>
                      <div>
                        <span className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Email Address</span>
                        <span className="text-slate-800 dark:text-slate-200 truncate block">{summaryData.email}</span>
                      </div>
                      <div>
                        <span className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Phone Number</span>
                        <span className="text-slate-800 dark:text-slate-200 font-black">{summaryData.phone}</span>
                      </div>
                      <div>
                        <span className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Subject</span>
                        <span className="text-slate-800 dark:text-slate-200">{summaryData.subject}</span>
                      </div>
                      {summaryData.type === 'consultation' && (
                        <>
                          <div>
                            <span className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Consultant</span>
                            <span className="text-indigo-600 dark:text-indigo-400 font-black">{summaryData.consultant}</span>
                          </div>
                          <div>
                            <span className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Preferred Date & Time</span>
                            <span className="text-slate-800 dark:text-slate-200 font-bold">{summaryData.dateTime.replace('T', ' ')}</span>
                          </div>
                        </>
                      )}
                    </div>

                    <div className="border-t border-slate-200/60 dark:border-slate-800/60 pt-3">
                      <span className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1">Message / Requirements</span>
                      <p className="text-xs text-slate-600 dark:text-slate-355 leading-relaxed font-semibold italic max-h-32 overflow-y-auto whitespace-pre-wrap">
                        "{summaryData.message}"
                      </p>
                    </div>
                  </div>
                </div>

                {/* Modal Actions */}
                <div className="p-6 bg-slate-50 dark:bg-slate-950/40 border-t border-slate-100 dark:border-slate-800/80 flex flex-col gap-3 shrink-0">
                  <button
                    onClick={handleWhatsAppRedirect}
                    className="w-full flex items-center justify-center gap-2.5 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:scale-[1.01] active:scale-[0.99] transition-all shadow-lg shadow-emerald-600/20"
                  >
                    <MessageCircle className="h-4.5 w-4.5" /> Confirm & Send to WhatsApp Hotline
                  </button>
                  <button
                    onClick={() => setShowThankYouModal(false)}
                    className="w-full py-3.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl font-black text-xs uppercase tracking-widest transition-all"
                  >
                    Close Window
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      </div>
    </div>
  );
};

export default Contact;
