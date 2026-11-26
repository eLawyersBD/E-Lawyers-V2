import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { members } from '../data';
import { QRCodeSVG } from 'qrcode.react';
import { 
  Mail, 
  Phone, 
  Calendar, 
  ArrowLeft, 
  ArrowRight,
  Download,
  Share2,
  Briefcase,
  GraduationCap,
  ShieldCheck,
  X,
  Copy,
  Check,
  MessageCircle,
  ChevronRight,
  ChevronLeft,
  Star,
  MapPin,
  Sparkles,
  ExternalLink,
  Award,
  Zap,
  Users,
  Video,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Helmet } from 'react-helmet-async';
import { submitWebsiteRequest } from '../lib/websiteRequestIntake';

// ── Social icons ──────────────────────────────────────────────────
const LinkedInIcon = ({ className = 'h-5 w-5' }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);
const FacebookIcon = ({ className = 'h-5 w-5' }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);
const YoutubeIcon = ({ className = 'h-5 w-5' }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M23.498 6.163c-.272-1.016-1.07-1.815-2.085-2.087C19.565 3.545 12 3.545 12 3.545s-7.565 0-9.413.531c-1.016.272-1.814 1.071-2.085 2.087C0 8.01 0 12 0 12s0 3.99.502 5.837c.271 1.016 1.069 1.815 2.085 2.087C4.435 20.455 12 20.455 12 20.455s7.565 0 9.413-.531c1.016-.272 1.813-1.071 2.085-2.087C24 15.99 24 12 24 12s0-3.99-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);
const WhatsappIcon = ({ className = 'h-5 w-5' }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.5-5.729-1.446L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.858.002-2.634-1.023-5.11-2.884-6.973C16.53 1.912 14.058.887 11.43.887c-5.44 0-9.864 4.42-9.869 9.858-.002 1.727.46 3.418 1.34 4.922L1.82 20.677l5.05-1.328c1.554.848 3.12 1.278 4.777 1.278zm9.833-7.027c-.274-.136-1.62-.8-1.87-.892-.252-.09-.435-.136-.617.136-.182.274-.707.89-.867 1.072-.16.182-.32.204-.594.068-.273-.136-1.157-.426-2.204-1.36-.814-.727-1.365-1.625-1.524-1.898-.16-.273-.017-.42.12-.556.124-.121.274-.32.41-.48.136-.16.182-.273.273-.455.09-.182.046-.34-.023-.48-.069-.136-.617-1.488-.845-2.036-.222-.533-.443-.46-.617-.47l-.527-.01c-.182 0-.477.067-.73.342-.252.274-.96.938-.96 2.29 0 1.35.984 2.656 1.12 2.84.137.182 1.938 2.96 4.697 4.15.656.283 1.168.453 1.567.58.66.21 1.26.18 1.73.11.525-.08 1.62-.662 1.85-1.3.23-.638.23-1.186.16-1.3-.07-.113-.252-.204-.526-.34z"/>
  </svg>
);

// ── Main Component ─────────────────────────────────────────────────
export default function TeamMemberPage() {
  const { name, id } = useParams<{ name?: string; id?: string }>();
  const navigate = useNavigate();

  const memberIndex = React.useMemo(() => {
    const lookUpParam = name || id;
    const decodedParam = decodeURIComponent(lookUpParam || '');
    return members.findIndex(
      (m) => m.shortName.toLowerCase() === decodedParam.toLowerCase() || m.id === lookUpParam
    );
  }, [name, id]);

  const member = memberIndex >= 0 ? members[memberIndex] : null;
  const prevMember = memberIndex > 0 ? members[memberIndex - 1] : null;
  const nextMember = memberIndex < members.length - 1 ? members[memberIndex + 1] : null;

  React.useEffect(() => {
    if (member && window.location.pathname.startsWith('/team/')) {
      navigate(`/our-team/${encodeURIComponent(member.shortName)}`, { replace: true });
    }
  }, [member, navigate]);

  const [isShareModalOpen, setIsShareModalOpen] = React.useState(false);
  const [recipientNumber, setRecipientNumber] = React.useState('');
  const [copied, setCopied] = React.useState(false);
  const [linkCopied, setLinkCopied] = React.useState(false);
  const [imgLoaded, setImgLoaded] = React.useState(false);

  const shareMessage = React.useMemo(() => {
    if (!member) return '';
    const origin = window.location.origin.includes('localhost') ? 'https://elawyersbd.com' : window.location.origin;
    return `👨‍💼 Professional Profile: ${member.name}
E-Lawyers | Legal & Business Consultancy Firm

Position: ${member.position}
Specialization: ${member.specialization || 'Consultant'}
Expertise: ${member.expertise}

Phone: ${member.phone}
Email: ${member.email}

Bio:
"${member.bio}"

View Full Profile & Save Contact:
${origin}/our-team/${encodeURIComponent(member.shortName)}`;
  }, [member]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const handleCopyLink = async () => {
    try {
      if (!member) return;
      const origin = window.location.origin.includes('localhost') ? 'https://elawyersbd.com' : window.location.origin;
      await navigator.clipboard.writeText(`${origin}/our-team/${encodeURIComponent(member.shortName)}`);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    } catch {}
  };

  const handleWhatsAppShare = () => {
    const cleanNumber = recipientNumber.replace(/[^0-9]/g, '');
    const encodedText = encodeURIComponent(shareMessage);
    window.open(cleanNumber
      ? `https://api.whatsapp.com/send?phone=${cleanNumber}&text=${encodedText}`
      : `https://api.whatsapp.com/send?text=${encodedText}`, '_blank');
  };

  const generateVCard = () => {
    if (!member) return;
    const vcard = `BEGIN:VCARD\nVERSION:3.0\nFN:${member.name}\nTITLE:${member.position}\nORG:E-Lawyers Bangladesh\nTEL;TYPE=WORK,VOICE:${member.phone}\nEMAIL:${member.email}\nURL:${window.location.origin.includes('localhost') ? 'https://elawyersbd.com' : window.location.origin}/contact\nEND:VCARD`;
    const blob = new Blob([vcard], { type: 'text/vcard' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `${member.name.replace(/\s+/g, '_')}.vcf`; a.click();
    URL.revokeObjectURL(url);
  };

  if (!member) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-950">
        <div className="text-center p-12 bg-slate-50 dark:bg-slate-900 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-2xl">
          <div className="w-20 h-20 bg-red-50 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShieldCheck className="h-10 w-10 text-red-600" />
          </div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-4">Member not found</h1>
          <button onClick={() => navigate('/our-team')} className="px-8 py-3 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20">
            Back to Team
          </button>
        </div>
      </div>
    );
  }

  const expertiseTags = member.expertise.split(' • ');
  const edu = (member as any).education as string[] | undefined;
  const exp = (member as any).experience as string[] | undefined;
  const skills = (member as any).skills as string[] | undefined;
  const subTitle = (member as any).subTitle as string | undefined;
  const credentialBadges = (member as any).credentialBadges as Array<{ label: string; desc: string }> | undefined;
  const detailedExp = (member as any).detailedExperience as Array<{ role: string; company: string; period: string; location?: string; summary?: string; bullets: string[] }> | undefined;
  const groupedCompetencies = (member as any).groupedCompetencies as Array<{ category: string; items: string[] }> | undefined;
  const selectedCapabilities = (member as any).selectedCapabilities as Array<{ title: string; desc: string }> | undefined;
  const educationQualifications = (member as any).educationQualifications as Array<{ degree: string; institution: string; period: string; details: string[] }> | undefined;
  const trainings = (member as any).trainings as Array<{ topic: string; provider: string }> | undefined;
  const memberships = (member as any).membershipsLeadership as string[] | undefined;
  const technicalSkills = (member as any).technicalSkills as Array<{ name: string; level: string }> | undefined;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 selection:bg-blue-100 selection:text-blue-900">
      <Helmet>
        <title>{`${member.name} - ${member.position} | E-Lawyers Bangladesh`}</title>
        <meta name="description" content={`Professional profile of ${member.name}, ${member.position} at E-Lawyers. Expert in ${member.expertise}. Book a legal consultation.`} />
        <meta name="keywords" content={`${member.name}, E-Lawyers team, corporate lawyer Bangladesh, tax consultant Dhaka, VAT advisor BD`} />
        <link rel="canonical" href={`https://elawyersbd.com/our-team/${encodeURIComponent(member.shortName)}`} />
        <meta property="og:title" content={`${member.name} - ${member.position} | E-Lawyers`} />
        <meta property="og:description" content={`Consult with ${member.name}, specialized in ${member.expertise}. Professional legal, tax, and business consultancy in Bangladesh.`} />
        <meta property="og:url" content={`https://elawyersbd.com/our-team/${encodeURIComponent(member.shortName)}`} />
        <meta property="og:type" content="profile" />
        <meta property="og:image" content={member.img} />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://elawyersbd.com/" },
            { "@type": "ListItem", "position": 2, "name": "Our Team", "item": "https://elawyersbd.com/our-team" },
            { "@type": "ListItem", "position": 3, "name": member.name, "item": `https://elawyersbd.com/our-team/${encodeURIComponent(member.shortName)}` }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          "name": member.name,
          "jobTitle": member.position,
          "worksFor": {
            "@type": "LegalService",
            "name": "E-Lawyers",
            "url": "https://elawyersbd.com"
          },
          "image": member.img,
          "description": member.bio,
          "email": member.email,
          "telephone": member.phone,
          "knowsAbout": member.expertise.split(' • ')
        })}</script>
      </Helmet>

      {/* ── IMMERSIVE HERO BANNER ──────────────────────────────────────── */}
      <section className="relative pt-24 sm:pt-28 pb-20 sm:pb-24 overflow-hidden bg-gradient-to-br from-[#071324] via-[#0c213f] to-[#091930] border-b border-white/10">
        {/* Subtle architectural grid & ambient radial lighting */}
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-500/20 rounded-full blur-[110px] pointer-events-none" />
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-24 left-1/3 w-80 h-80 bg-indigo-500/15 rounded-full blur-[100px] pointer-events-none" />

        {/* Gold hairline top accent */}
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400/60 to-transparent" />

        {/* Nav + Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => navigate('/our-team')}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-white transition-all font-semibold text-xs uppercase tracking-widest group mb-8 backdrop-blur-md"
          >
            <ArrowLeft className="h-3.5 w-3.5 group-hover:-translate-x-0.5 transition-transform" />
            Back to Our Team
          </motion.button>

          {/* Hero identity */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="flex flex-col md:flex-row items-center md:items-center gap-7 md:gap-10 text-center md:text-left"
          >
            {/* Portrait Avatar */}
            <div className="relative shrink-0">
              <div className="absolute -inset-1.5 bg-gradient-to-br from-amber-400/50 via-blue-500/50 to-indigo-600/50 rounded-[2rem] blur-md opacity-75" />
              <div className="relative w-36 h-40 sm:w-44 sm:h-48 rounded-[1.75rem] overflow-hidden border-2 border-white/25 shadow-2xl bg-gradient-to-b from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900">
                <img
                  src={member.img}
                  alt={member.name}
                  onLoad={() => setImgLoaded(true)}
                  className={`w-full h-full object-cover object-top transition-all duration-700 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
                  referrerPolicy="no-referrer"
                />
                {!imgLoaded && <div className="absolute inset-0 bg-slate-800 animate-pulse" />}
              </div>
              {/* Verified / Available badge */}
              <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500 text-white text-[10px] font-black uppercase tracking-wider shadow-lg border-2 border-[#091930] whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                Verified Profile
              </div>
            </div>

            <div className="flex-1 min-w-0">
              {/* Position & Firm pill row */}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 mb-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/35 backdrop-blur-sm">
                  <Briefcase className="h-3.5 w-3.5 text-blue-300" />
                  <span className="text-[11px] font-black text-blue-100 uppercase tracking-[0.16em]">{member.position}</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-200 text-[11px] font-bold">
                  <Star className="h-3 w-3 text-amber-400 fill-amber-400" />
                  <span>E-Lawyers | Bangladesh</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-300 text-[11px] font-medium">
                  <MapPin className="h-3 w-3 text-blue-400" />
                  <span>Dhaka, Bangladesh</span>
                </div>
              </div>

              {/* Member Name */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.08] mb-2.5 drop-shadow-md">
                {member.name}
              </h1>

              {/* Subtitle */}
              {subTitle && (
                <p className="text-sm sm:text-lg font-semibold text-blue-200/90 mb-5 max-w-3xl leading-snug">
                  {subTitle}
                </p>
              )}

              {/* Credential Badges */}
              {credentialBadges && credentialBadges.length > 0 && (
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 pt-1">
                  {credentialBadges.map((badge, idx) => (
                    <div
                      key={idx}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 backdrop-blur-md shadow-sm transition-all"
                    >
                      <span className="text-[11px] font-black text-amber-300 tracking-wider uppercase">{badge.label}</span>
                      <span className="w-px h-3.5 bg-white/20" />
                      <span className="text-xs font-semibold text-white/95">{badge.desc}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── MAIN CONTENT ──────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 pb-24">
        <div className="flex flex-col lg:flex-row gap-8 items-start">

          {/* ── LEFT SIDEBAR ─────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="w-full lg:w-[340px] shrink-0 space-y-5 lg:sticky lg:top-28"
          >
            {/* Contact Card */}
            <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-xl overflow-hidden">
              <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                  <Zap className="h-3.5 w-3.5 text-blue-500" /> Contact Information
                </p>
                <div className="space-y-3">
                  <a
                    href={`mailto:${member.email}`}
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-blue-50 dark:hover:bg-blue-950/30 group transition-all"
                  >
                    <div className="w-9 h-9 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center shrink-0 group-hover:bg-blue-600 transition-colors">
                      <Mail className="h-4 w-4 text-blue-600 dark:text-blue-400 group-hover:text-white transition-colors" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Email</p>
                      <p className="text-sm font-bold text-slate-900 dark:text-white truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{member.email}</p>
                    </div>
                  </a>
                  <a
                    href={`tel:${member.phone}`}
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 group transition-all"
                  >
                    <div className="w-9 h-9 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center shrink-0 group-hover:bg-emerald-600 transition-colors">
                      <Phone className="h-4 w-4 text-emerald-600 dark:text-emerald-400 group-hover:text-white transition-colors" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Phone</p>
                      <p className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">{member.phone}</p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Action buttons */}
              <div className="p-4 space-y-2.5">
                <button
                  onClick={() => navigate(`/contact?tab=consultation&consultant=${encodeURIComponent(member.name)}`)}
                  className="w-full flex items-center justify-center gap-2.5 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl font-black text-xs uppercase tracking-widest transition-all shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Calendar className="h-4 w-4" /> Book Appointment
                </button>
                {/* Quick Shortcuts */}
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => navigate(`/contact?tab=meeting&consultant=${encodeURIComponent(member.name)}`)}
                    className="flex flex-col items-center justify-center py-2 px-1 bg-indigo-50/50 dark:bg-indigo-950/20 hover:bg-indigo-100/50 dark:hover:bg-indigo-900/40 text-indigo-650 dark:text-indigo-400 rounded-xl transition-all border border-indigo-100 dark:border-indigo-900/50 group"
                    title="Instant Video Call"
                  >
                    <Video className="h-4 w-4 mb-1 group-hover:scale-110 transition-transform" />
                    <span className="text-[9px] font-black uppercase tracking-wider">Video</span>
                  </button>
                  <button
                    onClick={() => navigate('/contact?tab=whatsapp')}
                    className="flex flex-col items-center justify-center py-2 px-1 bg-emerald-50/50 dark:bg-emerald-950/20 hover:bg-emerald-100/50 dark:hover:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 rounded-xl transition-all border border-emerald-100 dark:border-emerald-900/50 group"
                    title="Chat on WhatsApp"
                  >
                    <MessageCircle className="h-4 w-4 mb-1 group-hover:scale-110 transition-transform" />
                    <span className="text-[9px] font-black uppercase tracking-wider">WhatsApp</span>
                  </button>
                  <button
                    onClick={() => navigate('/contact?tab=sms')}
                    className="flex flex-col items-center justify-center py-2 px-1 bg-blue-50/50 dark:bg-blue-950/20 hover:bg-blue-100/50 dark:hover:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-xl transition-all border border-blue-100 dark:border-blue-900/50 group"
                    title="Send SMS"
                  >
                    <Mail className="h-4 w-4 mb-1 group-hover:scale-110 transition-transform" />
                    <span className="text-[9px] font-black uppercase tracking-wider">SMS</span>
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => setIsShareModalOpen(true)}
                    className="flex items-center justify-center gap-2 py-3 bg-emerald-50 dark:bg-emerald-900/20 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 rounded-xl font-black text-[11px] uppercase tracking-wider transition-all border border-emerald-100 dark:border-emerald-800/50"
                  >
                    <Share2 className="h-3.5 w-3.5" /> Share
                  </button>
                  <button
                    onClick={generateVCard}
                    className="flex items-center justify-center gap-2 py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl font-black text-[11px] uppercase tracking-wider transition-all"
                  >
                    <Download className="h-3.5 w-3.5" /> vCard
                  </button>
                </div>
              </div>

              {/* Social links */}
              <div className="px-4 pb-4">
                <div className="flex gap-2.5 flex-wrap">
                  {member.linkedin && (
                    <a href={member.linkedin} target="_blank" rel="noopener noreferrer"
                      className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-[#0A66C2] transition-all border border-slate-100 dark:border-slate-700 hover:scale-110 hover:border-[#0A66C2]">
                      <LinkedInIcon className="h-4 w-4 fill-current" />
                    </a>
                  )}
                  {member.facebook && (
                    <a href={member.facebook} target="_blank" rel="noopener noreferrer"
                      className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-[#1877F2] transition-all border border-slate-100 dark:border-slate-700 hover:scale-110 hover:border-[#1877F2]">
                      <FacebookIcon className="h-4 w-4 fill-current" />
                    </a>
                  )}
                  {member.youtube && (
                    <a href={member.youtube} target="_blank" rel="noopener noreferrer"
                      className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-[#FF0000] transition-all border border-slate-100 dark:border-slate-700 hover:scale-110 hover:border-[#FF0000]">
                      <YoutubeIcon className="h-4 w-4 fill-current" />
                    </a>
                  )}
                  {member.whatsapp && (
                    <a href={member.whatsapp} target="_blank" rel="noopener noreferrer"
                      className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-[#25D366] transition-all border border-slate-100 dark:border-slate-700 hover:scale-110 hover:border-[#25D366]">
                      <WhatsappIcon className="h-4 w-4 fill-current" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* QR Code Card */}
            <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-xl p-6 text-center">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 flex items-center justify-center gap-2">
                <Share2 className="h-3.5 w-3.5" /> Scan to Share
              </p>
              <div className="inline-block bg-white p-3 rounded-2xl shadow-sm border border-slate-100 mb-3">
                <QRCodeSVG value={window.location.href} size={120} />
              </div>
              <p className="text-[10px] text-slate-400 font-medium">Scan QR code to open this profile</p>
            </div>

            {/* Member navigation */}
            <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-xl overflow-hidden">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-5 pt-5 pb-3 flex items-center gap-2">
                <Users className="h-3.5 w-3.5" /> Team Navigation
              </p>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {prevMember && (
                  <button
                    onClick={() => navigate(`/our-team/${encodeURIComponent(prevMember.shortName)}`)}
                    className="w-full flex items-center gap-3 px-5 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group text-left"
                  >
                    <ChevronLeft className="h-4 w-4 text-slate-400 group-hover:text-blue-600 transition-colors shrink-0" />
                    <img src={prevMember.img} alt={prevMember.name} className="w-9 h-9 rounded-xl object-cover object-top shrink-0 border border-slate-100 dark:border-slate-700" />
                    <div className="min-w-0">
                      <p className="text-[9px] text-slate-400 uppercase tracking-widest font-bold">Previous</p>
                      <p className="text-xs font-black text-slate-700 dark:text-slate-200 truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{prevMember.name}</p>
                    </div>
                  </button>
                )}
                {nextMember && (
                  <button
                    onClick={() => navigate(`/our-team/${encodeURIComponent(nextMember.shortName)}`)}
                    className="w-full flex items-center gap-3 px-5 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group text-left"
                  >
                    <div className="flex-1 flex items-center gap-3 justify-end">
                      <div className="min-w-0 text-right">
                        <p className="text-[9px] text-slate-400 uppercase tracking-widest font-bold">Next</p>
                        <p className="text-xs font-black text-slate-700 dark:text-slate-200 truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{nextMember.name}</p>
                      </div>
                      <img src={nextMember.img} alt={nextMember.name} className="w-9 h-9 rounded-xl object-cover object-top shrink-0 border border-slate-100 dark:border-slate-700" />
                    </div>
                    <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-blue-600 transition-colors shrink-0" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>

          {/* ── RIGHT MAIN PANEL ──────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="flex-1 min-w-0 space-y-5"
          >
            {/* ── Identity & expertise card ── */}
            <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-xl overflow-hidden">
              {/* Top gradient bar */}
              <div className="h-1.5 bg-gradient-to-r from-blue-600 via-indigo-500 to-amber-500" />
              <div className="p-8 md:p-10">
                <div className="flex flex-wrap items-center gap-2 mb-6">
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-200/60 dark:border-blue-800/60">
                    <Sparkles className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                    <span className="text-[11px] font-black text-blue-700 dark:text-blue-300 uppercase tracking-widest">{member.specialization || member.position}</span>
                  </div>
                  {expertiseTags.map((tag, i) => (
                    <span key={i} className="px-3.5 py-1.5 bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 rounded-full text-[11px] font-bold uppercase tracking-wider border border-slate-200/60 dark:border-slate-700/60">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Professional Profile narrative */}
                <div className="relative p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50 dark:from-slate-800/50 dark:via-blue-950/20 dark:to-slate-800/40 border border-slate-200/70 dark:border-slate-800 mb-7">
                  <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400 mb-2.5">
                    <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400" />
                    Professional Profile
                  </div>
                  <p className="text-base sm:text-[17px] text-slate-700 dark:text-slate-200 leading-[1.75] font-medium">
                    {member.bio}
                  </p>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
                  {[
                    {
                      icon: Award,
                      label: 'Practice Focus',
                      value: member.specialization || 'Consultant',
                      iconWrap: 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border-blue-100 dark:border-blue-900/50',
                    },
                    {
                      icon: Star,
                      label: 'Client Rating',
                      value: '5.0 / 5.0 Verified',
                      iconWrap: 'bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border-amber-100 dark:border-amber-900/50',
                    },
                    {
                      icon: MapPin,
                      label: 'Chamber Location',
                      value: 'Panthapath, Dhaka',
                      iconWrap: 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/50',
                    },
                  ].map(({ icon: Icon, label, value, iconWrap }) => (
                    <div
                      key={label}
                      className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-50/80 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800"
                    >
                      <div className={`w-11 h-11 rounded-xl shrink-0 flex items-center justify-center border ${iconWrap}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">{label}</p>
                        <p className="text-sm font-black text-slate-900 dark:text-white truncate">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ── Selected Professional Capabilities ── */}
            {selectedCapabilities && selectedCapabilities.length > 0 && (
              <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-xl p-8 md:p-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/30 flex items-center justify-center">
                    <Sparkles className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-black text-slate-900 dark:text-white text-lg tracking-tight">Selected Professional Capabilities</h3>
                    <p className="text-xs text-slate-500 font-medium">Core technical and advisory pillars</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedCapabilities.map((cap, i) => (
                    <div
                      key={i}
                      className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-900 transition-all"
                    >
                      <h4 className="text-sm font-black text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0" />
                        {cap.title}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 font-medium leading-relaxed">{cap.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── Professional Experience ── */}
            {detailedExp ? (
              <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-xl p-8 md:p-10">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 flex items-center justify-center">
                    <Briefcase className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="font-black text-slate-900 dark:text-white text-lg tracking-tight">Professional Experience</h3>
                    <p className="text-xs text-slate-500 font-medium">{(member as any).experienceSubtitle || '10+ Years of progressive leadership, practice & operations'}</p>
                  </div>
                </div>

                <div className="relative border-l-2 border-slate-200 dark:border-slate-800 pl-6 sm:pl-8 space-y-8">
                  {detailedExp.map((expItem, idx) => (
                    <div key={idx} className="relative group">
                      <div className="absolute -left-[1.95rem] sm:-left-[2.45rem] top-1.5 w-4 h-4 rounded-full bg-emerald-500 border-4 border-white dark:border-slate-900 shadow-md group-hover:scale-125 transition-transform" />
                      
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-1.5">
                        <h4 className="text-base font-black text-slate-900 dark:text-white leading-tight">
                          {expItem.role}
                        </h4>
                        <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200/50 dark:border-emerald-800/40 shrink-0 w-fit">
                          {expItem.period}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-blue-600 dark:text-blue-400 mb-2">
                        <span>{expItem.company}</span>
                        {expItem.location && (
                          <>
                            <span className="text-slate-300">•</span>
                            <span className="text-slate-500 font-medium">{expItem.location}</span>
                          </>
                        )}
                      </div>

                      {expItem.summary && (
                        <p className="text-xs text-slate-600 dark:text-slate-300 font-medium leading-relaxed mb-3 italic">
                          {expItem.summary}
                        </p>
                      )}

                      <ul className="space-y-1.5">
                        {expItem.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ) : exp && (
              <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-xl p-8 md:p-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 flex items-center justify-center">
                    <Briefcase className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <h3 className="font-black text-slate-900 dark:text-white text-lg tracking-tight">Experience</h3>
                </div>
                <div className="relative border-l-2 border-dashed border-emerald-200 dark:border-emerald-800 pl-6 space-y-5">
                  {exp.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.35 + i * 0.08 }}
                      className="relative"
                    >
                      <div className="absolute -left-[1.85rem] top-1.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-900 shadow-sm" />
                      <p className="text-sm text-slate-600 dark:text-slate-300 font-semibold leading-relaxed">{item}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* ── Core Competencies ── */}
            {groupedCompetencies ? (
              <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-xl p-8 md:p-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/30 flex items-center justify-center">
                    <ShieldCheck className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <h3 className="font-black text-slate-900 dark:text-white text-lg tracking-tight">Core Competencies</h3>
                    <p className="text-xs text-slate-500 font-medium">Domain expertise, technical standards & strategic focus</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {groupedCompetencies.map((group, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 flex flex-col"
                    >
                      <h4 className="text-xs font-black uppercase tracking-wider text-purple-700 dark:text-purple-400 mb-2.5">
                        {group.category}
                      </h4>
                      <div className="flex flex-wrap gap-1.5 mt-auto">
                        {group.items.map((item, itIdx) => (
                          <span
                            key={itIdx}
                            className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 text-[11px] font-semibold text-slate-700 dark:text-slate-200 border border-slate-200/60 dark:border-slate-700"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : skills && (
              <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-xl p-8 md:p-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/30 flex items-center justify-center">
                    <ShieldCheck className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <h3 className="font-black text-slate-900 dark:text-white text-lg tracking-tight">Core Competencies</h3>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {skills.map((skill, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + i * 0.05 }}
                      className="px-4 py-2.5 bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-950/30 dark:to-indigo-950/30 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold border border-purple-100 dark:border-purple-800/40 hover:scale-105 hover:shadow-sm transition-all cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            )}

            {/* ── Education & Professional Qualifications ── */}
            {educationQualifications ? (
              <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-xl p-8 md:p-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/30 flex items-center justify-center">
                    <GraduationCap className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-black text-slate-900 dark:text-white text-lg tracking-tight">Education & Professional Qualifications</h3>
                    <p className="text-xs text-slate-500 font-medium">Academic degrees, certifications & professional credentials</p>
                  </div>
                </div>
                <div className="space-y-4">
                  {educationQualifications.map((item, i) => (
                    <div
                      key={i}
                      className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-1">
                        <h4 className="text-sm font-black text-slate-900 dark:text-white leading-tight">
                          {item.degree}
                        </h4>
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border border-blue-200/50 dark:border-blue-800/40 w-fit">
                          {item.period}
                        </span>
                      </div>
                      <p className="text-xs font-bold text-blue-600 dark:text-blue-400 mb-2">{item.institution}</p>
                      {item.details && item.details.length > 0 && (
                        <ul className="space-y-1.5 mt-2">
                          {item.details.map((d, dIdx) => (
                            <li key={dIdx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : edu && (
              <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-xl p-8 md:p-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/30 flex items-center justify-center">
                    <GraduationCap className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="font-black text-slate-900 dark:text-white text-lg tracking-tight">Education</h3>
                </div>
                <div className="space-y-4">
                  {edu.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + i * 0.08 }}
                      className="flex gap-3 items-start"
                    >
                      <div className="mt-1.5 w-2 h-2 rounded-full bg-blue-500 shrink-0" />
                      <p className="text-sm text-slate-600 dark:text-slate-300 font-semibold leading-relaxed">{item}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* ── Technical Skills Matrix ── */}
            {technicalSkills && technicalSkills.length > 0 && (
              <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-xl p-8 md:p-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/30 flex items-center justify-center">
                    <Award className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <div>
                    <h3 className="font-black text-slate-900 dark:text-white text-lg tracking-tight">Technical & Professional Proficiencies</h3>
                    <p className="text-xs text-slate-500 font-medium">Software, ERP tools & functional mastery</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {technicalSkills.map((tech, i) => (
                    <div
                      key={i}
                      className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 flex flex-col justify-between"
                    >
                      <span className="text-xs font-black text-slate-800 dark:text-white mb-2">{tech.name}</span>
                      <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md w-fit ${
                        tech.level === 'Advanced'
                          ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300'
                          : 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300'
                      }`}>
                        {tech.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── Training & Memberships ── */}
            {(trainings || memberships) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {trainings && (
                  <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-xl p-6 sm:p-8">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/30 flex items-center justify-center">
                        <Zap className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                      </div>
                      <h3 className="font-black text-slate-900 dark:text-white text-base tracking-tight">Training & Development</h3>
                    </div>
                    <div className="space-y-3">
                      {trainings.map((t, idx) => (
                        <div key={idx} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                          <p className="text-xs font-black text-slate-900 dark:text-white mb-0.5">{t.topic}</p>
                          <p className="text-[11px] text-slate-500 font-medium">{t.provider}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {memberships && (
                  <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-xl p-6 sm:p-8">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/30 flex items-center justify-center">
                        <Users className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                      </div>
                      <h3 className="font-black text-slate-900 dark:text-white text-base tracking-tight">Memberships & Leadership</h3>
                    </div>
                    <ul className="space-y-2.5">
                      {memberships.map((m, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300 font-semibold leading-relaxed">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* ── Why work with me card ── */}
            <div className="bg-gradient-to-br from-blue-600 via-indigo-700 to-slate-900 rounded-[2rem] p-8 md:p-10 relative overflow-hidden shadow-2xl shadow-blue-600/20">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-indigo-500/20 rounded-full blur-2xl" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center border border-white/20">
                    <Star className="h-5 w-5 text-amber-400 fill-amber-400" />
                  </div>
                  <h3 className="font-black text-white text-lg tracking-tight">Why Choose This Expert?</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {[
                    'Deep domain expertise & proven track record',
                    'Personalized, client-first approach',
                    'Transparent communication at every step',
                    'Compliance-driven with zero-miss accuracy',
                  ].map((point, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <div className="w-5 h-5 rounded-full bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="h-3 w-3 text-emerald-400" />
                      </div>
                      <span className="text-sm text-blue-100 font-medium leading-relaxed">{point}</span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => navigate(`/contact?tab=consultation&consultant=${encodeURIComponent(member.name)}`)}
                    className="flex-1 flex items-center justify-center gap-2.5 py-4 bg-white text-blue-700 rounded-xl font-black text-sm hover:bg-blue-50 transition-all shadow-xl hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <Calendar className="h-4 w-4" /> Book Free Consultation
                  </button>
                  {member.whatsapp && (
                    <a
                      href={member.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2.5 py-4 bg-emerald-500 hover:bg-emerald-400 text-white rounded-xl font-black text-sm transition-all shadow-xl hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <WhatsappIcon className="h-4 w-4" /> WhatsApp Now
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* ── Direct Inquiry Form ── */}
            <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-xl overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-emerald-400 to-teal-500" />
              <div className="p-8 md:p-10">
                <DirectInquiryForm memberName={member.name} />
              </div>
            </div>

            {/* ── Member navigation footer ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {prevMember ? (
                <button
                  onClick={() => navigate(`/our-team/${encodeURIComponent(prevMember.shortName)}`)}
                  className="flex items-center gap-4 p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-lg hover:shadow-xl hover:border-blue-200 dark:hover:border-blue-800 transition-all group text-left"
                >
                  <ArrowLeft className="h-5 w-5 text-slate-400 group-hover:text-blue-600 transition-colors shrink-0" />
                  <img src={prevMember.img} alt={prevMember.name} className="w-12 h-12 rounded-xl object-cover object-top shrink-0 border border-slate-100 dark:border-slate-700" />
                  <div className="min-w-0">
                    <p className="text-[9px] text-slate-400 uppercase tracking-widest font-bold mb-0.5">Previous</p>
                    <p className="text-sm font-black text-slate-900 dark:text-white truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{prevMember.name}</p>
                    <p className="text-[10px] text-slate-400 truncate">{prevMember.position}</p>
                  </div>
                </button>
              ) : <div />}
              {nextMember ? (
                <button
                  onClick={() => navigate(`/our-team/${encodeURIComponent(nextMember.shortName)}`)}
                  className="flex items-center gap-4 p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-lg hover:shadow-xl hover:border-blue-200 dark:hover:border-blue-800 transition-all group text-right justify-end"
                >
                  <div className="min-w-0">
                    <p className="text-[9px] text-slate-400 uppercase tracking-widest font-bold mb-0.5">Next</p>
                    <p className="text-sm font-black text-slate-900 dark:text-white truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{nextMember.name}</p>
                    <p className="text-[10px] text-slate-400 truncate">{nextMember.position}</p>
                  </div>
                  <img src={nextMember.img} alt={nextMember.name} className="w-12 h-12 rounded-xl object-cover object-top shrink-0 border border-slate-100 dark:border-slate-700" />
                  <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-blue-600 transition-colors shrink-0" />
                </button>
              ) : <div />}
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── SHARE MODAL ──────────────────────────────────────────────── */}
      <AnimatePresence>
        {isShareModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[250] bg-slate-950/60 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-t-[2.5rem] sm:rounded-[2.5rem] shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden max-h-[90vh] sm:max-h-none flex flex-col"
            >
              <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800 shrink-0">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center text-emerald-600">
                    <Share2 className="h-4 w-4" />
                  </div>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white tracking-tighter">Share Contact Details</h3>
                </div>
                <button onClick={() => setIsShareModalOpen(false)} className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-6 space-y-5 overflow-y-auto">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Recipient WhatsApp Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      type="tel"
                      value={recipientNumber}
                      onChange={e => setRecipientNumber(e.target.value)}
                      placeholder="e.g., 8801335230170"
                      className="w-full pl-10 pr-4 py-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all font-bold placeholder:text-slate-300 dark:placeholder:text-slate-600 text-sm"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Message Preview</label>
                  <div className="p-4 bg-slate-50 dark:bg-slate-950/50 rounded-xl border border-slate-100 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 whitespace-pre-wrap max-h-40 overflow-y-auto leading-relaxed font-medium select-all">
                    {shareMessage}
                  </div>
                </div>
              </div>
              <div className="p-6 bg-slate-50 dark:bg-slate-950/40 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-3 shrink-0">
                <div className="grid grid-cols-2 gap-3">
                  <button onClick={handleCopy} className="flex items-center justify-center gap-2 py-3.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-white rounded-xl font-black text-xs uppercase tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all">
                    {copied ? <><Check className="h-4 w-4 text-emerald-600" /> Copied!</> : <><Copy className="h-4 w-4" /> Copy Text</>}
                  </button>
                  <button onClick={handleCopyLink} className="flex items-center justify-center gap-2 py-3.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-white rounded-xl font-black text-xs uppercase tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all">
                    {linkCopied ? <><Check className="h-4 w-4 text-emerald-600" /> Copied!</> : <><ExternalLink className="h-4 w-4" /> Copy Link</>}
                  </button>
                </div>
                <button onClick={handleWhatsAppShare} className="w-full flex items-center justify-center gap-2 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-emerald-600/20">
                  <MessageCircle className="h-4 w-4" /> Share on WhatsApp
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Direct Inquiry Form ──────────────────────────────────────────────
function DirectInquiryForm({ memberName }: { memberName: string }) {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [message, setMessage] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setIsSubmitting(true);
    try {
      await submitWebsiteRequest({
        requestType: 'Direct Consultant Inquiry',
        name: name.trim(),
        email: email.trim(),
        consultant: memberName,
        subject: `Direct Inquiry to ${memberName}`,
        message: message.trim(),
      });
    } finally {
      setIsSubmitting(false);
      setIsSuccess(true);
      setName(''); setEmail(''); setMessage('');
    }
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 flex items-center justify-center">
          <Mail className="h-5 w-5 text-emerald-600 dark:text-emerald-400 animate-pulse" />
        </div>
        <div>
          <h3 className="font-black text-slate-900 dark:text-white text-lg tracking-tight">Direct Inquiry to {memberName}</h3>
          <p className="text-xs text-slate-400 mt-0.5">Have a question? Send it directly and get expert guidance.</p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {isSuccess ? (
          <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-10">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-full mb-4">
              <Check className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h4 className="text-xl font-black text-slate-900 dark:text-white mb-2">Inquiry Sent!</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto mb-6">
              Your message has been routed to {memberName}. They will reply via email shortly.
            </p>
            <button onClick={() => setIsSuccess(false)} className="px-6 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
              Send Another Message
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text" required value={name} onChange={e => setName(e.target.value)}
                placeholder="Your Name"
                className="w-full px-4 py-3.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm font-semibold placeholder:text-slate-300 dark:placeholder:text-slate-500"
              />
              <input
                type="email" required value={email} onChange={e => setEmail(e.target.value)}
                placeholder="Your Email"
                className="w-full px-4 py-3.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm font-semibold placeholder:text-slate-300 dark:placeholder:text-slate-500"
              />
            </div>
            <textarea
              required rows={4} value={message} onChange={e => setMessage(e.target.value)}
              placeholder="Your message or consultation request..."
              className="w-full px-4 py-3.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm font-semibold resize-none placeholder:text-slate-300 dark:placeholder:text-slate-500"
            />
            <button
              type="submit" disabled={isSubmitting}
              className="w-full py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-60 text-white rounded-xl font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 hover:shadow-emerald-600/30 hover:scale-[1.01] active:scale-[0.99]"
            >
              {isSubmitting
                ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                : <><Mail className="w-4 h-4" /> Send Direct Message <ArrowRight className="w-4 h-4" /></>
              }
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
