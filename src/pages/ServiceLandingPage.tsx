import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'motion/react';
import {
  Scale, Calculator, Receipt, Building, PieChart, Users, GraduationCap,
  ChevronRight, MessageSquare, ArrowRight, Star, X, ShieldCheck, Award,
  Clock, Phone, Mail, FileText, CheckCircle2, ListChecks, Download,
  Check, AlertTriangle, HelpCircle, UserPlus, Info, Calendar, ArrowLeftRight
} from 'lucide-react';
import { getLandingPageData, LandingPageData, slugify, isTaxReturnFilingSlug, TAX_RETURN_FILING_URL, isRjscSlug, RJSC_URL } from '../data/servicesLandingData';
import { serviceCategories } from '../servicesData';
import { members } from '../data';
import { sendLeadToCRM } from '../lib/crmWebhook';

// ── Tracking helpers ───────────────────────────────────────────────────────
function fbPixel(event: string, params?: Record<string, unknown>) {
  try { if (typeof (window as any).fbq === 'function') (window as any).fbq('track', event, params ?? {}); } catch {}
}
function fbCustom(event: string, params?: Record<string, unknown>) {
  try { if (typeof (window as any).fbq === 'function') (window as any).fbq('trackCustom', event, params ?? {}); } catch {}
}
function gaEvent(name: string, params?: Record<string, unknown>) {
  try { if (typeof (window as any).gtag === 'function') (window as any).gtag('event', name, params ?? {}); } catch {}
}

const ServiceLandingPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [data, setData] = useState<LandingPageData | null>(null);
  const lang: 'en' | 'bn' = 'en';

  // Interactive Tabs
  const [activeTab, setActiveTab] = useState<'overview' | 'docs' | 'process' | 'scope'>('overview');

  // FAQ Accordion State
  const [openFaqs, setOpenFaqs] = useState<Record<number, boolean>>({});

  // Contact Form State
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientMessage, setClientMessage] = useState("");
  const [isSubmittingForm, setIsSubmittingForm] = useState(false);
  const [showThankYouScreen, setShowThankYouScreen] = useState(false);

  // Track form focus (InitiateCheckout) only once per page visit
  const checkoutFired = useRef(false);
  const handleFormFocus = () => {
    if (checkoutFired.current || !data) return;
    checkoutFired.current = true;
    fbPixel('InitiateCheckout', {
      content_name: data.sheetKey,
      content_category: data.category?.en ?? 'Legal Service',
      value: 3000,
      currency: 'BDT',
      num_items: 1,
    });
    gaEvent('begin_checkout', {
      currency: 'BDT', value: 3000,
      items: [{ item_name: data.sheetKey, price: 3000 }],
    });
  };

  // Load landing page data based on slug
  useEffect(() => {
    if (slug) {
      if (isTaxReturnFilingSlug(slug)) {
        window.location.href = TAX_RETURN_FILING_URL;
        return;
      }
      if (isRjscSlug(slug)) {
        window.location.href = RJSC_URL;
        return;
      }
      const lowerSlug = slug.toLowerCase();
      if (lowerSlug.includes('trade-license-registration') || lowerSlug === 'trade-license-registration-in-bangladesh') {
        window.location.replace('https://tradelicense.elawyersbd.com/');
        return;
      }
      const pageData = getLandingPageData(slug);
      if (pageData) {
        setData(pageData);
        // Reset state
        setActiveTab('overview');
        setOpenFaqs({});
        setClientName("");
        setClientEmail("");
        setClientPhone("");
        setClientMessage("");
        setShowThankYouScreen(false);
        checkoutFired.current = false;

        // ── ViewContent: fires when service page is loaded ──
        setTimeout(() => {
          fbPixel('ViewContent', {
            content_name: pageData.sheetKey,
            content_category: pageData.category?.en ?? 'Legal Service',
            content_type: 'legal_service',
            value: 3000,
            currency: 'BDT',
          });
          gaEvent('view_item', {
            currency: 'BDT', value: 3000,
            items: [{ item_name: pageData.sheetKey, item_category: pageData.category?.en, price: 3000 }],
          });
        }, 500);
      } else {
        navigate('/services', { replace: true });
      }
    }
  }, [slug, navigate]);

  if (!data) {
    return (
      <div className="flex h-[80vh] items-center justify-center bg-slate-50 text-slate-800">
        <div className="text-center flex flex-col items-center gap-4">
          <div className="relative flex h-14 w-14 items-center justify-center">
            <div className="absolute inset-0 rounded-full border-4 border-slate-200 border-t-blue-600 animate-spin" />
            <span className="text-xl">⚖️</span>
          </div>
          <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Loading Service Page...</p>
        </div>
      </div>
    );
  }

  // Toggle FAQ Accordion
  const toggleFaq = (index: number) => {
    setOpenFaqs((prev) => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  // Handle Contact Form Submission
  const handleContactFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientEmail.trim() || !clientPhone.trim()) {
      alert(lang === 'en' ? "Please fill in all fields." : "দয়া করে সব ঘর পূরণ করুন।");
      return;
    }

    setIsSubmittingForm(true);
    try {
      const subjectLine = `Service Inquiry: ${data.sheetKey}`;
      const messageText = `Client interested in "${data.sheetKey}" landing page.
Client Details:
- Name: ${clientName}
- Email: ${clientEmail}
- Phone: ${clientPhone}
- Message: ${clientMessage}`;

      const response = await fetch('/api/contact-submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: subjectLine,
          name: clientName,
          email: clientEmail,
          phone: clientPhone,
          message: messageText
        })
      });

      if (!response.ok) throw new Error("Submission failed");

      // Dispatch lead directly to CRM Lead Webhook
      sendLeadToCRM({
        name: clientName,
        phone: clientPhone,
        email: clientEmail,
        message: clientMessage,
        product: data.sheetKey || 'Income Tax & Corporate Advisory',
        source: `elawyersbd.com Service Landing Page (${data.sheetKey})`
      }).catch(err => console.warn('ServiceLandingPage CRM Webhook dispatch notice:', err));
      
      // ── Lead Event ────────────────────────────────────────────
      fbPixel('Lead', {
        content_name: data.sheetKey,
        content_category: data.category?.en ?? 'Legal Service',
        value: 3000, currency: 'BDT',
        source: 'service_landing_page_form',
      });
      gaEvent('generate_lead', {
        currency: 'BDT', value: 3000,
        lead_source: 'service_landing_page_form',
        service_name: data.sheetKey,
      });
      fbCustom('FormSubmit', { service: data.sheetKey, has_email: !!clientEmail });
      // ─────────────────────────────────────────────────────────

      setShowThankYouScreen(true);
      // Reset form
      setClientMessage("");
    } catch (err) {
      console.error(err);
      // ── Lead (fallback) ───────────────────────────────────────
      fbPixel('Lead', { content_name: data.sheetKey, value: 3000, currency: 'BDT', source: 'service_landing_fallback' });
      gaEvent('generate_lead', { service_name: data.sheetKey, lead_source: 'fallback' });
      // ─────────────────────────────────────────────────────────
      // Trigger fallback modal anyway for good UX
      setShowThankYouScreen(true);
    } finally {
      setIsSubmittingForm(false);
    }
  };

  // ── WhatsApp CTA tracker ────────────────────────────────────────────────
  const handleWhatsAppClick = () => {
    fbPixel('Contact', { content_name: data?.sheetKey, method: 'WhatsApp' });
    fbCustom('WhatsAppClick', { service: data?.sheetKey, source: 'service_landing_hero' });
    gaEvent('contact', { method: 'WhatsApp', service_name: data?.sheetKey });
  };

  // ── Phone CTA tracker ───────────────────────────────────────────────────
  const handlePhoneClick = () => {
    fbPixel('Contact', { content_name: data?.sheetKey, method: 'Phone' });
    gaEvent('contact', { method: 'Phone', service_name: data?.sheetKey });
  };

  // Related Services Filter (returns 3 services in the same category)
  const getRelatedServices = () => {
    const relatedList: { name: string; slug: string }[] = [];
    for (const cat of serviceCategories) {
      if (cat.subheads.includes(data.sheetKey)) {
        cat.subheads.forEach((sh) => {
          if (sh !== data.sheetKey && relatedList.length < 3) {
            relatedList.push({ name: sh, slug: slugify(sh) });
          }
        });
      }
    }
    return relatedList;
  };

  // Map category to dedicated team experts dynamically
  const getAssignedExperts = () => {
    const categoryEn = data.category.en;
    if (categoryEn.includes('Tax') || categoryEn.includes('VAT') || categoryEn.includes('Finance')) {
      // Returns Ekram and Hanif
      return members.filter(m => m.id === 'team1' || m.id === 'team3');
    }
    if (categoryEn.includes('Legal')) {
      // Returns Anamul
      return members.filter(m => m.id === 'team2');
    }
    // Default to Hanif and Ekram for corporate/HR
    return members.filter(m => m.id === 'team3' || m.id === 'team1');
  };

  const relatedServices = getRelatedServices();
  const assignedExperts = getAssignedExperts();

  // Schemas Generation
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": data.sheetKey,
    "description": data.meta.description.en,
    "provider": {
      "@type": "Organization",
      "name": "E-Lawyers",
      "url": "https://elawyersbd.com",
      "logo": "https://elawyersbd.com/assets/favicon.png"
    },
    "areaServed": "BD",
    "offers": {
      "@type": "Offer",
      "priceCurrency": "BDT",
      "price": data.hero.price === 'Premium / Custom' ? '0' : data.hero.price.replace(/[^0-9]/g, '')
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": data.faqs.map(faq => ({
      "@type": "Question",
      "name": faq.q.en,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a.en
      }
    }))
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://elawyersbd.com" },
      { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://elawyersbd.com/services" },
      { "@type": "ListItem", "position": 3, "name": data.category.en, "item": `https://elawyersbd.com/services#${data.category.en.toLowerCase().replace(/\s+/g, '-')}` },
      { "@type": "ListItem", "position": 4, "name": data.sheetKey, "item": `https://elawyersbd.com/service/${data.slug}` }
    ]
  };

  const categoryEn = data.category.en.toLowerCase();
  let heroBgImage = "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=2000"; // default corporate
  if (categoryEn.includes("tax") || categoryEn.includes("vat") || categoryEn.includes("finance")) {
    heroBgImage = "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=2000";
  } else if (categoryEn.includes("legal") || categoryEn.includes("litigation")) {
    heroBgImage = "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=2000";
  } else if (categoryEn.includes("hr") || categoryEn.includes("payroll")) {
    heroBgImage = "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=2000";
  }

  // Priority order: explicit image override, then check popular banners, then undefined
  const SERVICE_BANNERS: Record<string, string> = {
    "civil-litigation": "https://pub-1d8caf41922f46e1952565fc23269fb3.r2.dev/Service/Civil%20Litigation.png",
    "individual-income-tax-return-submission": "/services_banners/tax-1.png",
    "criminal-case-representation": "/services_banners/leg-5.png",
    "bail-anticipatory-bail": "/services_banners/leg-6.png",
    "complaint-case-handling": "/services_banners/leg-7.png",
    "case-filing-documentation": "/services_banners/leg-16.png",
    "court-petition-drafting": "/services_banners/leg-17.png",
    "rjsc-annual-return-filing": "https://i.ibb.co.com/20fVQZyV/f31f97f7-362a-462f-8929-c0339019afae.png",
    "appointment-of-director-rjsc": "https://i.ibb.co.com/4gRL4YDy/28f631ac-9284-4394-aff6-e13193aaf75c.png",
    "director-appointment-change": "https://i.ibb.co.com/4gRL4YDy/28f631ac-9284-4394-aff6-e13193aaf75c.png",
    "share-transfer-allotment": "https://i.ibb.co.com/tw8LpJRy/2f0083d0-ce85-40b4-8507-91a849b8467f.png",
    "share-transfer-share-allotment": "https://i.ibb.co.com/tw8LpJRy/2f0083d0-ce85-40b4-8507-91a849b8467f.png",
    "increase-of-authorized-capital-rjsc": "https://i.ibb.co.com/CKddJRxN/55941a29-3331-437b-ab5e-28cf083e22ea.png",
    "authorized-capital-increase": "https://i.ibb.co.com/CKddJRxN/55941a29-3331-437b-ab5e-28cf083e22ea.png",
    "company-name-change": "https://i.ibb.co.com/bjLgvRgJ/06968e5f-30b7-4187-8613-f2806636d533.png",
    "memorandum-articles-amendment": "https://i.ibb.co.com/d0PnGsP4/9915dbaf-a9a6-42b9-bfda-fcef511cdef6.png",
    "increase-of-paid-up-capital-rjsc": "https://i.ibb.co.com/bjxvcLvY/146d1f53-b266-4a6e-b1e7-8f5288b56744.png",
    "paid-up-capital-increase": "https://i.ibb.co.com/bjxvcLvY/146d1f53-b266-4a6e-b1e7-8f5288b56744.png",
    "winding-up-of-company-rjsc": "https://i.ibb.co.com/hxykwnPd/d3ad3b76-3456-4e78-8e55-2e87ff96ddcf.png",
    "company-winding-up-closure": "https://i.ibb.co.com/hxykwnPd/d3ad3b76-3456-4e78-8e55-2e87ff96ddcf.png",
    "business-ownership-change": "https://i.ibb.co.com/4RZ47NV0/ef8d99b8-c7b4-49b5-86c8-079c28538318.png",
    "rjsc-company-registration-foreign-shareholder": "https://i.ibb.co.com/cqxFVRm/2300bf6b-c9a2-47dd-bb42-71eec5cff399.png",
    "share-allotment-foreign-director": "https://i.ibb.co.com/cqxFVRm/2300bf6b-c9a2-47dd-bb42-71eec5cff399.png",
    "foreign-director-investor-compliance": "https://i.ibb.co.com/cqxFVRm/2300bf6b-c9a2-47dd-bb42-71eec5cff399.png",
    "partnership-firm-registration-rjsc": "https://i.ibb.co.com/1fChnVpg/0e0d0ffb-250f-4004-9830-875c25216878.png",
    "partnership-firm-return": "https://i.ibb.co.com/1fChnVpg/0e0d0ffb-250f-4004-9830-875c25216878.png",
    "partnership-firm-compliance": "https://i.ibb.co.com/1fChnVpg/0e0d0ffb-250f-4004-9830-875c25216878.png",
    "winding-up-of-partnership-firm": "https://i.ibb.co.com/ZRfRtPjC/d6cc8324-562e-4653-9326-a3c59539578f.png",
    "partnership-firm-dissolution": "https://i.ibb.co.com/ZRfRtPjC/d6cc8324-562e-4653-9326-a3c59539578f.png",
    "rjsc-documentation-compliance-support": "https://i.ibb.co.com/whxWGkgL/350c37a1-405c-4eae-a783-647c697b9e5d.png",
    "corporate-documentation-support": "https://i.ibb.co.com/whxWGkgL/350c37a1-405c-4eae-a783-647c697b9e5d.png",
    "removal-of-director-rjsc": "https://i.ibb.co.com/HfL5JGGS/2aff04a2-2ab7-453e-84c0-1e58b45b9e12.png",
    "director-removal": "https://i.ibb.co.com/HfL5JGGS/2aff04a2-2ab7-453e-84c0-1e58b45b9e12.png",
  };
  const serviceImage = data.image || SERVICE_BANNERS[data.slug];

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 pb-20 pt-28 font-sans selection:bg-blue-600/10">
      <Helmet>
        <title>{data.meta.title[lang]}</title>
        <meta name="description" content={data.meta.description[lang]} />
        <meta name="keywords" content={data.meta.keywords[lang]} />
        <link rel="canonical" href={`https://elawyersbd.com/service/${data.slug}`} />
        <meta property="og:title" content={data.meta.ogTitle[lang]} />
        <meta property="og:description" content={data.meta.ogDesc[lang]} />
        <meta property="og:url" content={`https://elawyersbd.com/service/${data.slug}`} />
        
        {/* Schema Injections */}
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      {/* --- PREMIUM FULL-BLEED HERO SECTION --- */}
      <section className="relative w-full overflow-hidden bg-slate-950 text-white pt-0 pb-8 md:pb-20 lg:pb-24 -mt-28 mb-10 md:mb-16">
        {/* Background & Overlays */}
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1.05 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src={heroBgImage} 
            alt={data.sheetKey} 
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/98 via-slate-900/90 to-blue-950/80"></div>
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] animate-pulse" />
        </div>

        <div className="relative z-10 max-w-[1300px] mx-auto px-4 sm:px-6 pt-16 md:pt-28">
          {/* Breadcrumbs Row */}
          <div className="flex items-center justify-between gap-4 mb-5 md:mb-8 pb-4 border-b border-white/10">
            <div className="flex items-center space-x-2 text-xs font-semibold text-slate-300">
              <Link to="/" className="hover:text-white transition-colors text-slate-300">Home</Link>
              <ChevronRight size={12} className="text-slate-500" />
              <Link to="/services" className="hover:text-white transition-colors text-slate-300">Services</Link>
              <ChevronRight size={12} className="text-slate-500" />
              <span className="text-white font-bold truncate max-w-[300px] sm:max-w-none">{data.sheetKey}</span>
            </div>
          </div>

          {/* Main Hero Content Area */}
          {serviceImage ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">

              {/* Mobile-only: Compact image strip ABOVE text */}
              <div className="lg:hidden w-full">
                <div className="relative rounded-2xl overflow-hidden border border-white/10 aspect-[16/7] bg-slate-950">
                  <img
                    src={serviceImage}
                    alt={data.sheetKey}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                  <div className="absolute bottom-2 left-3 flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                    <span className="text-[9px] font-black uppercase tracking-wider text-white/80">Online Case Portal</span>
                  </div>
                </div>
              </div>

              {/* Left Column: Text Content & Actions */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                {/* Badges / Category info */}
                <div className="flex flex-wrap gap-2 mb-4 md:mb-6">
                  <span className="bg-blue-500/20 border border-blue-400/30 text-blue-200 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-xl">
                    {data.category[lang]}
                  </span>
                  <span className="bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                    <Clock size={12} /> SLA: {data.hero.sla[lang]}
                  </span>
                  <span className="bg-purple-500/20 border border-purple-400/30 text-purple-200 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-xl">
                    {lang === 'en' ? 'Govt. Compliant' : 'সরকারি নিয়মাবলী সম্বলিত'}
                  </span>
                </div>

                {/* Title & Desc */}
                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-3 md:mb-4 text-white leading-tight">
                  {data.hero.h1[lang]}
                </h1>
                <p className="text-sm sm:text-lg text-blue-300 font-bold mb-3 md:mb-6 leading-relaxed">
                  {data.hero.subheading[lang]}
                </p>
                {/* Short desc: hidden on mobile to keep hero tight */}
                <p className="hidden sm:block text-sm text-slate-300 mb-10 leading-relaxed font-semibold">
                  {data.hero.shortDesc[lang]}
                </p>

                {/* CTA + Price Row */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6 pt-4 sm:pt-6 border-t border-white/10">
                  <div>
                    <span className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5">
                      {lang === 'en' ? 'PROFESSIONAL FEE STARTS AT' : 'পেশাদার পরামর্শ ফি শুরু'}
                    </span>
                    <span className="text-2xl sm:text-3xl font-black text-emerald-400 tracking-tight">
                      {data.hero.price === 'Premium / Custom' ? (lang === 'en' ? 'Custom Quote' : 'আলোচনা সাপেক্ষ') : `৳${data.hero.price}`}
                    </span>
                  </div>

                  <div className="flex flex-row items-stretch gap-2 sm:gap-3 sm:ml-auto">
                    <a
                      href={`https://wa.me/8801313583838?text=${encodeURIComponent(
                        `Hi E-Lawyers, I would like to query about the "${data.sheetKey}" service listed on your website.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleWhatsAppClick}
                      className="flex-1 sm:flex-none px-4 sm:px-6 py-3 sm:py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-black rounded-2xl text-[10px] sm:text-xs uppercase tracking-widest transition-all shadow-md shadow-emerald-500/10 text-center flex items-center justify-center gap-1.5 sm:gap-2"
                    >
                      <MessageSquare size={14} className="fill-white text-emerald-600" />
                      <span className="whitespace-nowrap">{lang === 'en' ? 'WhatsApp' : 'হোয়াটসঅ্যাপ'}</span>
                    </a>
                    <a
                      href="#contact-form-section"
                      className="flex-1 sm:flex-none px-4 sm:px-6 py-3 sm:py-4 bg-white/10 hover:bg-white/20 border border-white/15 text-white font-black rounded-2xl text-[10px] sm:text-xs uppercase tracking-widest transition-all text-center flex items-center justify-center gap-1.5"
                    >
                      <UserPlus size={14} />
                      <span className="whitespace-nowrap">{lang === 'en' ? 'Free Consult' : 'ফ্রি পরামর্শ'}</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column: Premium Visual Card — desktop only */}
              <div className="hidden lg:flex lg:col-span-5 w-full justify-end">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="relative group w-full max-w-[420px]"
                >
                  {/* Outer Ambient Glow */}
                  <div className="absolute -inset-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[2.25rem] blur-xl opacity-20 group-hover:opacity-35 transition duration-1000" />
                  
                  {/* Main Card */}
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    whileHover={{ scale: 1.02 }}
                    className="relative overflow-hidden bg-slate-900/60 backdrop-blur-xl border border-white/10 p-3.5 rounded-[2.25rem] shadow-2xl transition-all duration-300"
                  >
                    {/* Inner Image Frame */}
                    <div className="relative rounded-[1.75rem] overflow-hidden border border-white/5 bg-slate-950 aspect-[4/3]">
                      <img
                        src={serviceImage}
                        alt={data.sheetKey}
                        className="w-full h-full object-cover"
                      />
                      {/* Interactive Glass Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60" />
                    </div>

                    {/* Bottom Details/Badge Row */}
                    <div className="mt-3.5 px-2.5 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                        <span className="text-[10px] font-black uppercase tracking-wider text-slate-300">
                          {lang === 'en' ? 'Online Case Portal' : 'অনলাইন আইনি সেবা'}
                        </span>
                      </div>
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest border border-white/10 px-2 py-0.5 rounded-md">
                        {data.hero.authority[lang] ? (lang === 'en' ? 'Verified Service' : 'যাচাইকৃত সেবা') : 'E-Lawyers'}
                      </span>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          ) : (
            <>
              {/* Badges / Category info */}
              <div className="flex flex-wrap gap-2.5 mb-6">
                <span className="bg-blue-500/20 border border-blue-400/30 text-blue-200 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-xl">
                  {data.category[lang]}
                </span>
                <span className="bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                  <Clock size={12} /> SLA: {data.hero.sla[lang]}
                </span>
                <span className="bg-purple-500/20 border border-purple-400/30 text-purple-200 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-xl">
                  {lang === 'en' ? 'Govt. Compliant' : 'সরকারি নিয়মাবলী সম্বলিত'}
                </span>
              </div>

              {/* Title & Desc */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-4 max-w-4xl text-white leading-tight">
                {data.hero.h1[lang]}
              </h1>
              <p className="text-base sm:text-lg text-blue-300 font-bold mb-6 max-w-3xl leading-relaxed">
                {data.hero.subheading[lang]}
              </p>
              <p className="text-sm text-slate-300 mb-10 max-w-4xl leading-relaxed font-semibold">
                {data.hero.shortDesc[lang]}
              </p>

              {/* CTA + Price Row */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6 pt-6 border-t border-white/10">
                <div>
                  <span className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">
                    {lang === 'en' ? 'PROFESSIONAL FEE STARTS AT' : 'পেশাদার পরামর্শ ফি শুরু'}
                  </span>
                  <span className="text-2xl sm:text-3xl font-black text-emerald-400 tracking-tight">
                    {data.hero.price === 'Premium / Custom' ? (lang === 'en' ? 'Custom Quote' : 'আলোচনা সাপেক্ষ') : `৳${data.hero.price}`}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch gap-3 sm:ml-auto">
                  <a
                    href={`https://wa.me/8801313583838?text=${encodeURIComponent(
                      `Hi E-Lawyers, I would like to query about the "${data.sheetKey}" service listed on your website.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-black rounded-2xl text-xs uppercase tracking-widest transition-all shadow-md shadow-emerald-500/10 text-center flex items-center justify-center gap-2 hover:-translate-y-0.5"
                  >
                    <MessageSquare size={16} className="fill-white text-emerald-600" />
                    {lang === 'en' ? 'WhatsApp Advisor' : 'হোয়াটসঅ্যাপে আলাপ করুন'}
                  </a>
                  <a
                    href="#contact-form-section"
                    className="px-6 py-4 bg-white/10 hover:bg-white/20 border border-white/15 text-white font-black rounded-2xl text-xs uppercase tracking-widest transition-all text-center flex items-center justify-center gap-1.5"
                  >
                    <UserPlus size={16} />
                    {lang === 'en' ? 'Book Free Consultation' : 'ফ্রি পরামর্শ বুক করুন'}
                  </a>
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {/* --- TRUST SIGNALS GRID --- */}
      <section className="max-w-[1300px] mx-auto px-4 sm:px-6 mb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-sm">
          {data.trust[lang].map((item, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                <ShieldCheck size={18} />
              </div>
              <span className="text-xs font-bold text-slate-750 leading-tight">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* --- MAIN PAGE CONTENT GRID --- */}
      <section className="max-w-[1300px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* --- LEFT COL: MAIN CONTENT DETAILS (8 COLS) --- */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* Overview / Introduction */}
            <div className="bg-white border border-slate-200 rounded-[2rem] p-6 sm:p-8 shadow-sm">
              {data.overviewCoverImage && (
                <div className="w-full aspect-[21/9] sm:aspect-[3/1] overflow-hidden rounded-2xl mb-6 border border-slate-100 shadow-sm bg-slate-50">
                  <img
                    src={data.overviewCoverImage}
                    alt={lang === 'en' ? 'Service Cover Picture' : 'সেবা কভার ছবি'}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-wider mb-4 border border-blue-100">
                <Info size={12} /> {lang === 'en' ? 'Overview' : 'বিস্তারিত বিবরণ'}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-4 tracking-tight">
                {lang === 'en' ? `Service Scope & Legal Overview` : `${data.sheetKey} সেবার গুরুত্ব`}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed font-semibold">
                {data.overview[lang]}
              </p>
            </div>

            {/* Who Needs This Service? */}
            <div className="bg-slate-100/50 border border-slate-200/80 p-8 rounded-[2rem]">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-wider mb-4 border border-blue-100">
                <Users size={12} /> {lang === 'en' ? 'Target Audience' : 'সেবা গ্রহীতা'}
              </span>
              <h3 className="text-xl font-black text-slate-900 mb-5 tracking-tight">
                {lang === 'en' ? 'Who Requires This Service?' : 'কারা এই সেবাটি গ্রহণ করবেন?'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {data.whoNeeds[lang].map((target, idx) => (
                  <div key={idx} className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-blue-500/40 transition-colors duration-200 shadow-sm">
                    <div className="h-8 w-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
                      <Star size={16} className="fill-blue-500/10 text-blue-600" />
                    </div>
                    <h4 className="text-xs font-black text-slate-800 mb-2 uppercase tracking-wide">{target.name}</h4>
                    <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">{target.reason}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Major Benefits Grid */}
            <div className="bg-slate-100/30 border border-slate-200/60 p-8 rounded-[2rem]">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase tracking-wider mb-4 border border-emerald-100">
                <Award size={12} /> {lang === 'en' ? 'Benefits' : 'প্রধান সুবিধা'}
              </span>
              <h3 className="text-xl font-black text-slate-900 mb-5 tracking-tight">
                {lang === 'en' ? 'Key Benefits & Legal Protection' : 'আইনি সুবিধা ও নিয়মতান্ত্রিক বাধ্যবাধকতা'}
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className={`${data.benefits.image ? 'lg:col-span-2' : 'lg:col-span-3'} grid grid-cols-1 sm:grid-cols-2 gap-4`}>
                  {data.benefits[lang].map((benefit, idx) => (
                    <div key={idx} className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-emerald-500/40 border-l-4 border-l-emerald-500 transition-all duration-200 flex items-start gap-4 shadow-sm">
                      <div className="h-8 w-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                        <CheckCircle2 size={16} />
                      </div>
                      <div>
                        <h4 className="text-xs font-black text-slate-800 mb-1.5 uppercase tracking-wide">{benefit.title}</h4>
                        <p className="text-xs text-slate-500 leading-relaxed font-semibold">{benefit.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                {data.benefits.image && (
                  <div className="flex items-center justify-center bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
                    <img
                      src={data.benefits.image}
                      alt={lang === 'en' ? 'Benefits of Service' : 'সেবার সুবিধাসমূহ'}
                      className="rounded-xl max-h-[350px] w-auto object-contain"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* --- COMPLIANCE DETAIL TABBED CONTENT PANELS --- */}
            <div className="bg-slate-100/30 border border-slate-200/80 p-8 rounded-[2rem]">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 text-purple-600 text-[10px] font-black uppercase tracking-wider mb-4 border border-purple-100">
                <ListChecks size={12} /> {lang === 'en' ? 'Scope & Steps' : 'সেবার পরিধি ও ধাপসমূহ'}
              </span>

              {/* Tab Toggles */}
              <div className="flex bg-slate-200/50 p-1.5 rounded-2xl border border-slate-200 mb-6 overflow-x-auto scrollbar-none">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`flex-1 py-3 px-4 rounded-xl text-[10px] font-black uppercase tracking-widest cursor-pointer whitespace-nowrap transition-all ${
                    activeTab === 'overview' ? 'bg-blue-605 bg-blue-600 text-white shadow-sm' : 'text-slate-550 hover:text-slate-800'
                  }`}
                >
                  {lang === 'en' ? 'Scope of Service' : 'সেবার পরিধি'}
                </button>
                <button
                  onClick={() => setActiveTab('docs')}
                  className={`flex-1 py-3 px-4 rounded-xl text-[10px] font-black uppercase tracking-widest cursor-pointer whitespace-nowrap transition-all ${
                    activeTab === 'docs' ? 'bg-blue-605 bg-blue-600 text-white shadow-sm' : 'text-slate-550 hover:text-slate-800'
                  }`}
                >
                  {lang === 'en' ? 'Required Documents' : 'প্রয়োজনীয় কাগজপত্র'}
                </button>
                <button
                  onClick={() => setActiveTab('process')}
                  className={`flex-1 py-3 px-4 rounded-xl text-[10px] font-black uppercase tracking-widest cursor-pointer whitespace-nowrap transition-all ${
                    activeTab === 'process' ? 'bg-blue-605 bg-blue-600 text-white shadow-sm' : 'text-slate-550 hover:text-slate-800'
                  }`}
                >
                  {lang === 'en' ? 'Step-by-Step Process' : 'ধাপে ধাপে প্রক্রিয়া'}
                </button>
              </div>

              {/* Tab 1: Scope */}
              {activeTab === 'overview' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-sm">
                  <div>
                    <h4 className="text-xs font-black text-emerald-600 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <Check size={16} /> {lang === 'en' ? 'What is Included' : 'যা যা অন্তর্ভুক্ত রয়েছে'}
                    </h4>
                    <ul className="space-y-3">
                      {data.scope[lang].includes.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-650 font-semibold leading-relaxed">
                          <CheckCircle2 size={14} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-black text-rose-600 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <X size={16} /> {lang === 'en' ? 'What is Excluded' : 'যা অন্তর্ভুক্ত নয়'}
                    </h4>
                    <ul className="space-y-3">
                      {data.scope[lang].excludes.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-500 font-semibold leading-relaxed">
                          <X size={14} className="text-rose-500 flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Tab 2: Required Documents */}
              {activeTab === 'docs' && (
                <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-sm">
                  <div className={`grid grid-cols-1 ${data.documents.image ? 'lg:grid-cols-12' : ''} gap-6`}>
                    <div className={data.documents.image ? 'lg:col-span-7 space-y-6' : 'space-y-6'}>
                      <div>
                        <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest mb-4 flex items-center gap-2">
                          <ListChecks size={16} className="text-blue-600" />
                          {lang === 'en' ? 'Mandatory Documents' : 'অবশ্যই প্রয়োজনীয় কাগজপত্র'}
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {data.documents[lang].required.map((doc, idx) => (
                            <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                              <div className="text-xs font-black text-slate-800 mb-1">{doc.name}</div>
                              <div className="text-[10px] text-slate-500 leading-relaxed font-semibold">{doc.desc}</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {data.documents[lang].optional.length > 0 && (
                        <div className="pt-4 border-t border-slate-200">
                          <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                            <Info size={16} />
                            {lang === 'en' ? 'Optional / Case-Specific Documents' : 'অতিরিক্ত / পরিস্থিতি সাপেক্ষে কাগজপত্র'}
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {data.documents[lang].optional.map((doc, idx) => (
                              <div key={idx} className="bg-slate-50/50 border border-slate-200/60 rounded-xl p-4">
                                <div className="text-xs font-black text-slate-500 mb-1">{doc.name}</div>
                                <div className="text-[10px] text-slate-500 leading-relaxed font-semibold">{doc.desc}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    {data.documents.image && (
                      <div className="lg:col-span-5 flex items-center justify-center bg-slate-50 border border-slate-200 rounded-xl p-4">
                        <img
                          src={data.documents.image}
                          alt={lang === 'en' ? 'Required Documents Checklist' : 'প্রয়োজনীয় কাগজপত্র'}
                          className="rounded-xl max-h-[450px] w-auto object-contain shadow-sm"
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Tab 3: Process Timeline */}
              {activeTab === 'process' && (
                <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-sm">
                  <div className={`grid grid-cols-1 ${data.process.image ? 'lg:grid-cols-12' : ''} gap-6`}>
                    <div className={data.process.image ? 'lg:col-span-7' : ''}>
                      <div className="relative border-l border-slate-200 ml-4 pl-6 space-y-8 py-2">
                        {data.process[lang].map((step, idx) => (
                          <div key={idx} className="relative">
                            <div className="absolute -left-[37px] top-1 h-6 w-6 rounded-full bg-white border-2 border-blue-500 flex items-center justify-center text-[10px] font-black text-blue-600 shadow-sm">
                              {step.step}
                            </div>
                            
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                              <h4 className="text-sm font-black text-slate-800 tracking-tight">{step.title}</h4>
                              <span className="bg-blue-50 text-blue-700 text-[10px] font-bold px-2.5 py-1 rounded-lg self-start sm:self-auto">
                                {step.duration}
                              </span>
                            </div>
                            <p className="text-xs text-slate-500 leading-relaxed font-semibold">{step.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    {data.process.image && (
                      <div className="lg:col-span-5 flex items-center justify-center bg-slate-50 border border-slate-200 rounded-xl p-4">
                        <img
                          src={data.process.image}
                          alt={lang === 'en' ? 'Submission Process Flowchart' : 'জমাদানের প্রক্রিয়া'}
                          className="rounded-xl max-h-[450px] w-auto object-contain shadow-sm"
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Detailed Pricing & Transparency Panel */}
            <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-[2rem] shadow-sm">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-wider mb-4 border border-blue-100">
                <Calculator size={12} /> {lang === 'en' ? 'Pricing & Milestones' : 'পেমেন্ট ও ফি'}
              </span>
              <h3 className="text-xl font-black text-slate-900 mb-2 tracking-tight">
                {lang === 'en' ? 'Pricing Structure & Payment Terms' : 'ফি কাঠামো ও পেমেন্ট শর্তাবলী'}
              </h3>
              <p className="text-xs text-slate-500 mb-6 font-semibold">
                {lang === 'en' ? 'Fully transparent pricing structure. All payments are verified with treasury receipts.' : 'সম্পূর্ণ স্বচ্ছ হিসাব পদ্ধতি। সরকারি ফির জন্য ব্যাংক চালানের কপি প্রদান করা হয়।'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <span className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">
                    {lang === 'en' ? 'Government Fees' : 'সরকারি ফি'}
                  </span>
                  <span className="text-sm font-black text-slate-800">{data.pricing.govFees[lang]}</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <span className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">
                    {lang === 'en' ? 'VAT & TAX' : 'কর ও ভ্যাট'}
                  </span>
                  <span className="text-sm font-black text-slate-800">{data.pricing.vat[lang]}</span>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-100 rounded-xl p-4.5 mb-6 flex gap-3">
                <Info size={18} className="text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-black text-blue-650 mb-1">{lang === 'en' ? 'Payment Milestones' : 'পেমেন্ট মাইলস্টোন'}</div>
                  <div className="text-xs text-slate-600 leading-relaxed font-semibold">{data.pricing.paymentTerms[lang]}</div>
                </div>
              </div>

              <div className="text-[10px] text-slate-400 leading-relaxed italic border-t border-slate-100 pt-4">
                * {data.pricing.disclaimer[lang]}
              </div>
            </div>

            {/* --- DEDICATED EXPERTS SECTION --- */}
            <div className="bg-slate-100/35 border border-slate-200/80 p-6 sm:p-8 rounded-[2rem]">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-wider mb-4 border border-blue-100">
                <Users size={12} /> {lang === 'en' ? 'Dedicated Advisors' : 'আমাদের ডেডিকেটেড অ্যাডভাইজার'}
              </span>
              <h3 className="text-xl font-black text-slate-900 mb-2 tracking-tight">
                {lang === 'en' ? 'Assigned Case Managers' : 'দায়িত্বপ্রাপ্ত আইনজীবী ও কনসালটেন্টস'}
              </h3>
              <p className="text-xs text-slate-500 mb-6 font-semibold">
                {lang === 'en' ? 'These professional specialists will handle your documentation, filing, and coordination.' : 'আপনার নথিপত্র প্রস্তুত, ড্রাফটিং ও লাইসেন্স ফাইলিংয়ের কাজ সরাসরি আমাদের এই পার্টনাররা সম্পন্ন করবেন।'}
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {assignedExperts.map((exp, idx) => (
                  <div key={idx} className="bg-white border border-slate-200 rounded-2xl p-5 flex gap-4 hover:border-blue-550 hover:border-blue-500/40 transition-colors duration-200 shadow-sm">
                    <img 
                      src={exp.img} 
                      alt={exp.name} 
                      className="h-16 w-16 rounded-xl object-cover border border-slate-200 shrink-0" 
                    />
                    <div>
                      <h4 className="text-xs font-black text-slate-800 mb-1 leading-tight">{exp.name}</h4>
                      <p className="text-[10px] text-blue-605 text-blue-600 font-bold uppercase tracking-wider mb-2">{exp.position}</p>
                      <p className="text-[10px] text-slate-500 leading-relaxed font-semibold line-clamp-2">{exp.bio}</p>
                      <a 
                        href={`https://wa.me/8801313583838?text=${encodeURIComponent(
                          `Hi, I want to book a consultation session for the "${data.sheetKey}" service with ${exp.name}.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-blue-600 hover:text-blue-700 transition-colors mt-2"
                      >
                        Consult with Advisor <ChevronRight size={10} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Government Authority Card */}
            <div className="bg-white border border-slate-200 p-6 rounded-2xl flex gap-4 shadow-sm">
              <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                <Building size={20} />
              </div>
              <div>
                <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-1.5">
                  {lang === 'en' ? 'Government Authority' : 'সরকারি নিয়ন্ত্রক সংস্থা'}
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                  {data.authorityInfo[lang]}
                </p>
              </div>
            </div>

            {/* --- LONG SEO CONTENT AREA (1,500+ WORDS) --- */}
            <div className="prose prose-slate max-w-none border-t border-slate-200 pt-10">
              <div 
                dangerouslySetInnerHTML={{ __html: data.longSeoContent[lang] }} 
                className="text-xs sm:text-sm text-slate-550 leading-relaxed font-semibold space-y-6"
              />
            </div>

            {/* FAQ ACCORDION SECTION */}
            <div className="pt-10 border-t border-slate-200 bg-slate-100/30 border border-slate-200/80 p-8 rounded-[2rem]">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-wider mb-4 border border-blue-100">
                <HelpCircle size={12} /> {lang === 'en' ? 'FAQ' : 'জিজ্ঞাসা'}
              </span>
              <h3 className="text-xl font-black text-slate-900 mb-6 tracking-tight flex items-center gap-2">
                {lang === 'en' ? 'Frequently Asked Questions' : 'সাধারণ জিজ্ঞাসা ও উত্তর'}
              </h3>
              
              <div className="space-y-3">
                {data.faqs.map((faq, index) => {
                  const isOpen = !!openFaqs[index];
                  return (
                    <div 
                      key={index}
                      className="bg-white border border-slate-200 rounded-2xl overflow-hidden transition-all duration-300 shadow-sm"
                    >
                      <button
                        onClick={() => toggleFaq(index)}
                        className="w-full px-6 py-4 flex items-center justify-between text-left cursor-pointer"
                      >
                        <span className="text-xs sm:text-sm font-black text-slate-800 tracking-tight pr-4">
                          {faq.q[lang]}
                        </span>
                        <ChevronRight 
                          size={18} 
                          className={`text-slate-500 transition-transform duration-350 ${isOpen ? 'rotate-90 text-blue-600' : ''}`} 
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-slate-500 font-semibold leading-relaxed border-t border-slate-100">
                              {faq.a[lang]}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* CLIENT TESTIMONIALS */}
            <div className="pt-10 border-t border-slate-200 bg-slate-100/10 border border-slate-200/40 p-8 rounded-[2rem]">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 text-purple-600 text-[10px] font-black uppercase tracking-wider mb-4 border border-purple-100">
                <Star size={12} /> {lang === 'en' ? 'Reviews' : 'রিভিউসমূহ'}
              </span>
              <h3 className="text-lg font-black text-slate-900 mb-6 tracking-tight">
                {lang === 'en' ? 'What Our Clients Say' : 'ক্লায়েন্টদের মতামত'}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {data.testimonials.map((test, idx) => (
                  <div key={idx} className="bg-white border border-slate-200 rounded-3xl p-6 relative shadow-sm">
                    <div className="flex items-center gap-1 text-amber-500 mb-3">
                      {[...Array(test.rating)].map((_, i) => (
                        <Star key={i} size={14} className="fill-amber-400 text-amber-500" />
                      ))}
                    </div>
                    <p className="text-xs text-slate-600 italic mb-5 leading-relaxed font-semibold">
                      "{test.text[lang]}"
                    </p>
                    <div className="border-t border-slate-150 pt-3">
                      <div className="text-xs font-black text-slate-800">{test.name[lang]}</div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{test.company[lang]}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* --- CONTACT FORM BLOCK --- */}
            <div id="contact-form-section" className="bg-white border border-slate-200 p-6 sm:p-8 rounded-[2rem] shadow-lg">
              <h3 className="text-xl font-black text-slate-900 mb-2 tracking-tight">
                {lang === 'en' ? 'Get Advice / Request a Quote' : 'পরামর্শ বা কোটেশন অনুরোধ পাঠান'}
              </h3>
              <p className="text-xs text-slate-500 mb-6 leading-relaxed font-semibold">
                {lang === 'en' ? 'Fill out the form. A compliance lawyer or accountant will reach out within 2 hours.' : 'নিচের ফর্মটি পূরণ করুন। আমাদের বিশেষজ্ঞ টিম ২ ঘণ্টার মধ্যে আপনার সাথে যোগাযোগ করবে।'}
              </p>

              <form onSubmit={handleContactFormSubmit} onFocus={handleFormFocus} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400 mb-1.5 ml-1">
                      {lang === 'en' ? 'Your Full Name' : 'আপনার পুরো নাম'}
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full bg-slate-50 text-slate-805 border border-slate-250 rounded-xl px-4 py-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                      placeholder={lang === 'en' ? 'e.g. John Doe' : 'যেমন: মো: করিম'}
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400 mb-1.5 ml-1">
                      {lang === 'en' ? 'Phone Number' : 'মোবাইল নম্বর'}
                    </label>
                    <input
                      type="tel"
                      required
                      className="w-full bg-slate-50 text-slate-805 border border-slate-250 rounded-xl px-4 py-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                      placeholder={lang === 'en' ? 'e.g. +88017XXXXXXXX' : 'যেমন: ০১৭XXXXXXXX'}
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400 mb-1.5 ml-1">
                    {lang === 'en' ? 'Email Address' : 'ইমেল ঠিকানা'}
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full bg-slate-50 text-slate-805 border border-slate-250 rounded-xl px-4 py-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                    placeholder="name@example.com"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400 mb-1.5 ml-1">
                    {lang === 'en' ? 'Message / Case Requirements' : 'আইনি বা ব্যবসায়িক সমস্যাটির সংক্ষিপ্ত বিবরণ'}
                  </label>
                  <textarea
                    rows={4}
                    className="w-full bg-slate-50 text-slate-805 border border-slate-250 rounded-xl px-4 py-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none"
                    placeholder={lang === 'en' ? 'Details of your legal query...' : 'আপনার সমস্যাটি সংক্ষেপে লিখুন...'}
                    value={clientMessage}
                    onChange={(e) => setClientMessage(e.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmittingForm}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-55 text-white py-3.5 rounded-xl font-black text-xs uppercase tracking-widest transition-all shadow-md shadow-blue-500/10 cursor-pointer text-center"
                >
                  {isSubmittingForm ? (
                    lang === 'en' ? 'Submitting...' : 'জমা হচ্ছে...'
                  ) : (
                    lang === 'en' ? 'Send Submission Request' : 'অনুরোধ পাঠান'
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* --- RIGHT COL: SIDEBAR STATIC WIDGETS (4 COLS) --- */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            
            {/* Quick Summary Widget */}
            <div className="bg-white border border-slate-200 rounded-[2rem] p-6 shadow-sm">
              <h4 className="text-xs font-black text-slate-450 uppercase tracking-widest mb-4">
                {lang === 'en' ? 'Service Quick Info' : 'সেবার সংক্ষিপ্ত তথ্য'}
              </h4>

              <div className="space-y-4">
                <div>
                  <span className="block text-[9px] font-black text-slate-400 uppercase tracking-wider mb-1">
                    {lang === 'en' ? 'STARTING PRICE' : 'ন্যূনতম ফি'}
                  </span>
                  <div className="text-lg font-black text-slate-800">
                    {data.hero.price === 'Premium / Custom' ? (lang === 'en' ? 'Custom Quote' : 'আলোচনা সাপেক্ষ') : `৳${data.hero.price}`}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <span className="block text-[9px] font-black text-slate-400 uppercase tracking-wider mb-1">
                    {lang === 'en' ? 'TIMELINE (SLA)' : 'প্রক্রিয়াকরণ সময়কাল'}
                  </span>
                  <div className="text-xs font-black text-slate-700">
                    {data.hero.sla[lang]}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <span className="block text-[9px] font-black text-slate-400 uppercase tracking-wider mb-1">
                    {lang === 'en' ? 'AUTHORITY' : 'কর্তৃপক্ষ'}
                  </span>
                  <div className="text-xs font-bold text-slate-650">
                    {data.hero.authority[lang]}
                  </div>
                </div>

                <a
                  href="#contact-form-section"
                  className="w-full mt-4 flex items-center justify-center gap-2 py-3.5 bg-blue-600 hover:bg-blue-750 text-white rounded-xl font-black text-[10px] uppercase tracking-widest transition-all shadow-md shadow-blue-500/10"
                >
                  <ArrowRight size={14} /> {lang === 'en' ? 'Order Online' : 'অনলাইনে অর্ডার করুন'}
                </a>
              </div>
            </div>

            {/* Document Checklist Widget */}
            <div className="bg-white border border-slate-200 rounded-[2rem] p-6 shadow-sm">
              <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-3.5 flex items-center gap-2">
                <ListChecks size={16} className="text-blue-600" />
                {lang === 'en' ? 'Doc Checklist' : 'প্রয়োজনীয় নথির চেকলিস্ট'}
              </h4>
              
              <ul className="space-y-2.5">
                {data.documents[lang].required.map((doc, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-slate-650 font-semibold leading-relaxed">
                    <Check size={14} className="text-blue-650 flex-shrink-0 mt-0.5" />
                    <span>{doc.name}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Download Resources Widget */}
            <div className="bg-white border border-slate-200 rounded-[2rem] p-6 shadow-sm">
              <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Download size={16} className="text-blue-600" />
                {lang === 'en' ? 'Download Resources' : 'রিসোর্স ডাউনলোড'}
              </h4>

              <div className="space-y-2.5">
                <a
                  href="#"
                  onClick={(e) => { e.preventDefault(); alert("Document template downloading is currently unavailable. Contact our team to request it."); }}
                  className="w-full flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl transition-all cursor-pointer group shadow-sm"
                >
                  <span className="text-xs font-bold text-slate-700 group-hover:text-blue-600 transition-colors">
                    {lang === 'en' ? 'Required Documents.pdf' : 'নথির চেকলিস্ট.pdf'}
                  </span>
                  <Download size={14} className="text-slate-500 group-hover:text-blue-600 transition-colors" />
                </a>
                <a
                  href="#"
                  onClick={(e) => { e.preventDefault(); alert("Compliance flowchart downloading is currently unavailable. Contact our team to request it."); }}
                  className="w-full flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl transition-all cursor-pointer group shadow-sm"
                >
                  <span className="text-xs font-bold text-slate-700 group-hover:text-blue-600 transition-colors">
                    {lang === 'en' ? 'Compliance Flowchart.pdf' : 'কমপ্লায়েন্স ফ্লোচার্ট.pdf'}
                  </span>
                  <Download size={14} className="text-slate-500 group-hover:text-blue-600 transition-colors" />
                </a>
              </div>
            </div>

            {/* Related Services Widget */}
            {relatedServices.length > 0 && (
              <div className="bg-white border border-slate-200 rounded-[2rem] p-6 shadow-sm">
                <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <ArrowLeftRight size={16} className="text-blue-600" />
                  {lang === 'en' ? 'Related Services' : 'সম্পর্কিত অন্যান্য সেবা'}
                </h4>

                <div className="space-y-2">
                  {relatedServices.map((srv, idx) => (
                    <Link
                      key={idx}
                      to={`/service/${srv.slug}`}
                      className="flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl transition-all text-xs font-bold text-slate-650 hover:text-slate-850"
                    >
                      <span className="truncate max-w-[200px]">{srv.name}</span>
                      <ChevronRight size={14} />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* --- FLOATING STICKY ACTION BUTTONS --- */}
      <div className="fixed bottom-6 right-6 z-[120] flex flex-col gap-2 md:hidden">
        <a
          href="tel:+8801313583838"
          className="h-12 w-12 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/20 hover:bg-blue-700 hover:scale-105 active:scale-95 transition-all"
        >
          <Phone size={20} />
        </a>
        <a
          href={`https://wa.me/8801313583838?text=${encodeURIComponent(
            `Hi E-Lawyers, I would like to query about the "${data.sheetKey}" service listed on your website.`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="h-12 w-12 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg shadow-emerald-500/20 hover:bg-emerald-600 hover:scale-105 active:scale-95 transition-all"
        >
          <MessageSquare size={20} className="fill-white text-emerald-500" />
        </a>
      </div>

      {/* --- THANK YOU SCREEN / OVERLAY --- */}
      <AnimatePresence>
        {showThankYouScreen && (
          <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowThankYouScreen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-200 p-8 z-10 text-center"
            >
              <div className="w-16 h-16 bg-emerald-50 border border-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={36} />
              </div>

              <h3 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">
                {lang === 'en' ? 'Thank You!' : 'ধন্যবাদ!'}
              </h3>
              <p className="text-xs text-slate-500 mb-6 leading-relaxed font-semibold">
                {lang === 'en'
                  ? 'Your service request has been successfully submitted. Our team will contact you very soon.'
                  : 'আপনার সেবার অনুরোধটি সফলভাবে জমা দেওয়া হয়েছে। আমাদের টিম খুব শীঘ্রই আপনার সাথে যোগাযোগ করবে।'}
              </p>

              <div className="space-y-3">
                <a
                  href={`https://wa.me/8801313583838?text=${encodeURIComponent(
                    `Hi, I just submitted an inquiry for "${data.sheetKey}" on your service landing page. My name is ${clientName}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 bg-emerald-505 bg-emerald-500 hover:bg-emerald-600 text-white font-black rounded-xl text-xs uppercase tracking-widest transition-all shadow-md shadow-emerald-500/10 flex items-center justify-center gap-2 hover:-translate-y-0.5 cursor-pointer"
                >
                  <MessageSquare className="h-4.5 w-4.5 fill-white text-emerald-550" />
                  {lang === 'en' ? 'Connect via WhatsApp' : 'হোয়াটসঅ্যাপে যোগাযোগ করুন'}
                </a>
                <button
                  type="button"
                  onClick={() => setShowThankYouScreen(false)}
                  className="w-full py-3.5 rounded-xl font-black text-[10px] uppercase tracking-widest text-slate-500 bg-slate-100 hover:bg-slate-200 text-center transition-all cursor-pointer border border-transparent"
                >
                  {lang === 'en' ? 'Close Window' : 'উইন্ডো বন্ধ করুন'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ServiceLandingPage;
