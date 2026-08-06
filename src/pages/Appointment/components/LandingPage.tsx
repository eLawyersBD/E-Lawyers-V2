import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Scale, 
  FileText, 
  Landmark, 
  Users, 
  Clock, 
  ArrowRight, 
  Shield, 
  Award, 
  Sparkles, 
  Phone, 
  Mail, 
  MapPin, 
  CheckCircle, 
  ChevronDown, 
  Star,
  Zap,
  DollarSign,
  ChevronLeft,
  ChevronRight,
  Quote,
  Search,
  Filter
} from 'lucide-react';
import { Service, Consultant } from '../types';

interface LandingPageProps {
  services: Service[];
  consultants: Consultant[];
  onStartBooking: (serviceId?: string, consultantId?: string) => void;
  onNavigateToRole: (role: string) => void;
  globalSearchQuery?: string;
}

export default function LandingPage({ 
  services, 
  consultants, 
  onStartBooking,
  onNavigateToRole,
  globalSearchQuery = ''
}: LandingPageProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isHoveringTestimonial, setIsHoveringTestimonial] = useState(false);

  // Service Search, Filter, and Lazy Loading states
  const [serviceSearch, setServiceSearch] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [visibleCount, setVisibleCount] = useState<number>(6);

  // Synchronize local search with global navbar search
  React.useEffect(() => {
    if (globalSearchQuery !== undefined) {
      setServiceSearch(globalSearchQuery);
      if (globalSearchQuery !== '') {
        setVisibleCount(24); // Show more matches when searched
      } else {
        setVisibleCount(6); // Reset to default when empty
      }
    }
  }, [globalSearchQuery]);

  // Filter consultants by search term
  const filteredConsultants = React.useMemo(() => {
    const term = (globalSearchQuery || serviceSearch).trim().toLowerCase();
    if (!term) return consultants;
    return consultants.filter(con => 
      con.name.toLowerCase().includes(term) ||
      con.position.toLowerCase().includes(term) ||
      con.expertise.some(exp => exp.toLowerCase().includes(term))
    );
  }, [consultants, globalSearchQuery, serviceSearch]);

  // Compile unique service categories from the services array
  const serviceCategories = React.useMemo(() => {
    const cats = new Set<string>();
    services.forEach(s => {
      if (s.category && s.category.trim().length > 0) {
        cats.add(s.category);
      }
    });
    return ['All', ...Array.from(cats)];
  }, [services]);

  // Filter services by search text and category
  const filteredServices = React.useMemo(() => {
    return services.filter(srv => {
      const matchesCategory = selectedCategory === 'All' || srv.category === selectedCategory;
      const matchesSearch = srv.name.toLowerCase().includes(serviceSearch.toLowerCase()) || 
                            srv.description.toLowerCase().includes(serviceSearch.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [services, selectedCategory, serviceSearch]);

  const stats = [
    { value: '1,200+', label: 'Registered Corporations', icon: Landmark },
    { value: '99.4%', label: 'Consultancy Success Rate', icon: Shield },
    { value: '15+', label: 'Years of Corporate Trust', icon: Award },
    { value: '4.9/5', label: 'Client Satisfaction Score', icon: Star },
  ];

  const testimonials = [
    {
      quote: "E-Lawyers team guided us seamlessly through a complex joint-venture RJSC registration and foreign board approvals in Dhaka. Their professionalism is peerless.",
      author: "Adnan Chowdhury",
      position: "Co-Founder, Banyan Tech BD",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=128"
    },
    {
      quote: "We were facing severe compliance audit issues. Ekramul Islam Khandaker meticulously reviewed our accounts and saved us millions in potential tax penalties.",
      author: "Farhana Parveen",
      position: "Finance Director, Rosewood Garments",
      rating: 5,
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=128"
    },
    {
      quote: "Their secure online portal let us track our trademark application and upload board resolutions in real-time. Unmatched transparency in corporate advisory!",
      author: "Tasnim Rahman",
      position: "Managing Director, Apex Logistics BD",
      rating: 5,
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=128"
    },
    {
      quote: "We needed complex regulatory licensing and automated VAT setup in a tight timeframe. E-Lawyers handled the filings, name clearances, and corporate bank accounts meticulously.",
      author: "Imran Khan",
      position: "CEO, Shurjopay Bangladesh",
      rating: 5,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=128"
    },
    {
      quote: "The firm resolved multi-million Taka labor compliance and payroll tax disputes for our 200+ employee team efficiently. Exceptional legal advocacy.",
      author: "Saima Chowdhury",
      position: "Head of HR, Zenith Fintech",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=128"
    }
  ];

  React.useEffect(() => {
    if (isHoveringTestimonial) return;
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isHoveringTestimonial, testimonials.length]);

  const faqs = [
    {
      q: "What is the difference between Free and Paid consultations?",
      a: "Free appointments (maximum 10 or 30 minutes) are intended for preliminary case discussions, scope analysis, and quick procedural inquiries. Paid appointments are full, unlimited sessions dedicated to detailed legal audits, customized tax planning, or drafting documents with a partner."
    },
    {
      q: "How do I upload documents for my consultant to review?",
      a: "When booking any appointment, you will find a secure document upload section supporting PDF, DOCX, and JPG formats. For clients with accounts, you can access your personal Document Vault to manage all tax files and deeds securely."
    },
    {
      q: "Which payment options are supported for paid sessions?",
      a: "We support direct local gateways including bKash, Nagad, Rocket, and SSLCommerz, alongside international credit cards like Visa, Mastercard, and Stripe."
    },
    {
      q: "Can I reschedule or cancel my booked appointment?",
      a: "Yes, registered clients can easily reschedule or cancel appointments up to 24 hours before the scheduled time slot directly from their Client Dashboard."
    }
  ];

  return (
    <div id="landing-page-root" className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary-900/20 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/10 border border-indigo-400/20 rounded-full text-indigo-300 text-sm font-medium">
                <Sparkles className="w-4 h-4" />
                <span><span>Premier Corporate Advisory in Bangladesh</span></span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight leading-none text-white">
                Expert Legal & <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-indigo-300">
                  Business Consultancy
                </span>
              </h1>
              <p className="text-lg text-slate-300 max-w-2xl font-light leading-relaxed">
                Empower your enterprise with enterprise-grade RJSC registrations, tax compliance auditing, trademark filings, and robust legal mediation under one roof.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-4">
                <button
                  id="hero-book-paid-btn"
                  onClick={() => onStartBooking()}
                  className="px-6 py-3.5 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 flex items-center gap-2 cursor-pointer"
                >
                  Book Consultation <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  id="hero-view-services-btn"
                  onClick={() => {
                    const el = document.getElementById('services-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-medium rounded-lg transition-all duration-200 cursor-pointer"
                >
                  Explore Services
                </button>
              </div>

              <div className="flex items-center gap-6 pt-6 border-t border-slate-700/50 text-slate-400 text-sm">
                <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-emerald-400" /> Physical & Video</span>
                <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-emerald-400" /> Free Slots Available</span>
                <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-emerald-400" /> 24/7 Client Portal</span>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative bg-slate-800/80 backdrop-blur-md border border-slate-700 rounded-2xl p-6 shadow-2xl space-y-6">
                <div className="flex justify-between items-center pb-4 border-b border-slate-700">
                  <span className="font-display font-semibold text-lg text-white">Direct Booking Engine</span>
                  <span className="text-xs font-mono px-2 py-0.5 bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-500/20">LIVE</span>
                </div>
                
                <div className="space-y-4">
                  <div className="p-4 bg-slate-900/60 border border-slate-700/50 rounded-xl hover:bg-slate-900 transition duration-200">
                    <div className="flex items-start gap-3">
                      <div className="p-2.5 bg-primary-600/10 text-primary-400 rounded-lg">
                        <Zap className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-medium text-white text-sm">Free Introductory Session</h4>
                        <p className="text-xs text-slate-400">Strictly 10-30 minute preliminary brief. Perfect for general procedural queries.</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-900/60 border border-slate-700/50 rounded-xl hover:bg-slate-900 transition duration-200">
                    <div className="flex items-start gap-3">
                      <div className="p-2.5 bg-amber-600/10 text-amber-400 rounded-lg">
                        <DollarSign className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-medium text-white text-sm">Paid Comprehensive Advisory</h4>
                        <p className="text-xs text-slate-400">Unlimited duration. Detailed review of contracts, tax return configurations, or corporate laws.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  id="hero-quick-start-booking"
                  onClick={() => onStartBooking()}
                  className="w-full py-3 bg-gradient-to-r from-primary-600 to-indigo-600 hover:from-primary-700 hover:to-indigo-700 text-white font-medium rounded-lg shadow-lg transition duration-200 text-center text-sm cursor-pointer"
                >
                  Get Appointment Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Statistics */}
      <section className="bg-white py-10 border-b border-slate-100 shadow-sm relative z-20 -mt-8 mx-4 max-w-7xl lg:mx-auto rounded-xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 px-6 divide-y md:divide-y-0 md:divide-x divide-slate-100 text-center">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="space-y-2 pt-4 md:pt-0">
                <div className="inline-flex p-2 bg-primary-50 text-primary-600 rounded-lg">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-2xl sm:text-3xl font-display font-bold text-slate-950">{stat.value}</div>
                <div className="text-xs text-slate-500 font-medium uppercase tracking-wider">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Services Section */}
      <section id="services-section" className="py-20 bg-slate-50/50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 tracking-tight">
              Our Professional Legal & Business Services
            </h2>
            <p className="text-slate-600 font-light text-sm">
              We offer bespoke strategic advisory designed to guarantee complete corporate compliance, asset protection, and tax optimization for local and multi-national enterprises.
            </p>
          </div>

          {/* Search & Categories Console */}
          <div className="max-w-4xl mx-auto bg-white border border-slate-200 shadow-sm rounded-2xl p-6 mb-10 space-y-6">
            <div className="grid md:grid-cols-12 gap-4 items-center">
              <div className="md:col-span-6 relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                  <Search className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  placeholder="Search 96 official business services..."
                  value={serviceSearch}
                  onChange={(e) => {
                    setServiceSearch(e.target.value);
                    setVisibleCount(6);
                  }}
                  className="w-full pl-10 pr-4 py-2.5 text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition"
                />
                {serviceSearch && (
                  <button
                    onClick={() => {
                      setServiceSearch('');
                      setVisibleCount(6);
                    }}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-xs text-slate-400 hover:text-slate-600 font-medium"
                  >
                    Clear
                  </button>
                )}
              </div>

              <div className="md:col-span-6 md:text-right text-[11px] text-slate-400 font-mono">
                Showing <strong className="text-slate-800">{Math.min(visibleCount, filteredServices.length)}</strong> of <strong className="text-slate-800">{filteredServices.length}</strong> available matches (96 total registered filings)
              </div>
            </div>

            {/* Department Categories Filter */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider flex items-center gap-1.5">
                <Filter className="w-3.5 h-3.5" /> Filter by Professional Department:
              </span>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {serviceCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setVisibleCount(6);
                    }}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-semibold tracking-wide transition cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Service Cards Grid */}
          {filteredServices.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredServices.slice(0, visibleCount).map((service) => (
                <div 
                  key={service.id} 
                  id={`service-card-${service.id}`}
                  className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-7 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-200 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-start gap-4">
                      <div className="text-[9px] uppercase tracking-wider font-mono font-bold text-indigo-600 bg-indigo-50/50 px-2 py-0.5 rounded">
                        {service.category || 'Tax & Corporate'}
                      </div>
                      <span className="text-[10px] font-mono font-semibold px-2 py-0.5 bg-slate-100 text-slate-600 rounded whitespace-nowrap">
                        {service.duration}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-slate-900 text-sm leading-snug line-clamp-2 h-10">{service.name}</h3>
                      <p className="text-xs text-slate-500 font-light mt-2 line-clamp-3 leading-relaxed">{service.description}</p>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-[9px] text-slate-400 block uppercase font-mono">Government & Service Fee</span>
                      <span className="text-base font-bold text-slate-900 font-mono">
                        ৳{service.price.toLocaleString('en-US')}
                      </span>
                    </div>
                    <button
                      id={`book-service-${service.id}`}
                      onClick={() => onStartBooking(service.id)}
                      className="px-3.5 py-1.5 bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white font-semibold text-xs rounded-lg transition duration-200 flex items-center gap-1 cursor-pointer"
                    >
                      Book Now <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white border border-slate-200 rounded-2xl max-w-md mx-auto space-y-4">
              <p className="text-xs text-slate-500 font-light">No professional services match your search or filters.</p>
              <button
                onClick={() => {
                  setServiceSearch('');
                  setSelectedCategory('All');
                }}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg shadow-md transition"
              >
                Clear Search & Filters
              </button>
            </div>
          )}

          {/* Lazy Loading Actions */}
          {filteredServices.length > 6 && (
            <div className="flex justify-center items-center gap-3 mt-12">
              {visibleCount < filteredServices.length && (
                <button
                  onClick={() => setVisibleCount(prev => Math.min(prev + 12, filteredServices.length))}
                  className="px-6 py-2.5 bg-white border border-slate-200 hover:border-slate-300 text-slate-700 font-semibold text-xs rounded-xl shadow-sm transition cursor-pointer"
                >
                  Load More Services ({filteredServices.length - visibleCount} remaining)
                </button>
              )}
              {visibleCount > 6 && (
                <button
                  onClick={() => setVisibleCount(6)}
                  className="px-6 py-2.5 bg-slate-100 hover:bg-slate-250 text-slate-600 font-semibold text-xs rounded-xl transition cursor-pointer"
                >
                  Show Less
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* About Firm */}
      <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-indigo-950/40 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-xs font-semibold tracking-wider text-primary-400 uppercase font-mono">Our Firm DNA</span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold">Uncompromising Integrity. Seamless Compliance.</h2>
              <p className="text-slate-300 font-light leading-relaxed">
                Established as a multi-disciplinary legal and business consultancy firm in Dhaka, E-Lawyers provides a full suite of services that integrate business incorporation, taxation strategy, trademark registries, and legal advocacy.
              </p>
              <p className="text-slate-300 font-light leading-relaxed">
                We remove the administrative and bureaucratic barriers of doing business in Bangladesh. Whether dealing with RJSC filings, board permissions, labor unions, or complex legal disputes, our senior partners deliver results.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="space-y-2">
                  <h4 className="font-display font-semibold text-white">Full Transparency</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">Upfront pricing, detailed legal scopes, and instant automated digital invoices.</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-display font-semibold text-white">Document Vault</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">Encrypted cloud document storage for your NID, company deeds, and tax logs.</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800 border border-slate-700 rounded-2xl p-8 space-y-6">
              <h3 className="font-display font-bold text-xl text-white">Why Choose E-Lawyers?</h3>
              
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="p-1 bg-primary-500/10 text-primary-400 rounded">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-medium text-sm text-white">Bespoke Strategic Advice</h5>
                    <p className="text-xs text-slate-400">Our senior partners evaluate your corporate charter to ensure long-term tax and licensing safety.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="p-1 bg-primary-500/10 text-primary-400 rounded">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-medium text-sm text-white">Direct Consultant Access</h5>
                    <p className="text-xs text-slate-400">Select physical meetings, high-definition video consultations, or private direct phone consultations.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="p-1 bg-primary-500/10 text-primary-400 rounded">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-medium text-sm text-white">Automated Reminder & Sync</h5>
                    <p className="text-xs text-slate-400">Automated email, SMS, and dashboard reminders. Easy calendar updates with real-time slot lockouts.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Consultants Page Section */}
      <section id="consultants-section" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 tracking-tight">
              Our Elite Consultants
            </h2>
            <p className="text-slate-600 font-light">
              Consult directly with our industry-leading legal partners, chartered accountants, and regulatory licensing practitioners.
            </p>
            {(globalSearchQuery || serviceSearch) && (
              <p className="text-xs text-indigo-600 font-mono">
                Showing <strong className="font-bold">{filteredConsultants.length}</strong> matching advisors for "{(globalSearchQuery || serviceSearch)}"
              </p>
            )}
          </div>

          {filteredConsultants.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredConsultants.map((con) => (
                <div 
                  key={con.id} 
                  id={`consultant-card-${con.id}`}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-64 overflow-hidden bg-slate-100">
                      <img 
                        src={con.image} 
                        alt={con.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top hover:scale-105 transition duration-300"
                      />
                      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold text-slate-900 flex items-center gap-1 shadow-sm">
                        <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                        {con.rating.toFixed(1)}
                      </div>
                    </div>

                    <div className="p-6 space-y-4">
                      <div>
                        <h3 className="font-display font-bold text-slate-900 leading-snug">{con.name}</h3>
                        <p className="text-xs text-primary-600 font-medium mt-0.5">{con.position}</p>
                        <p className="text-xs text-slate-400 font-medium mt-1">Experience: {con.experience}</p>
                      </div>

                      <div className="space-y-1.5">
                        <span className="text-[10px] text-slate-400 uppercase font-mono font-bold block">Expertise</span>
                        <div className="flex flex-wrap gap-1">
                          {con.expertise.map((exp, i) => (
                            <span key={i} className="text-[10px] bg-slate-50 border border-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                              {exp}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="text-xs space-y-1 text-slate-500 font-light pt-2 border-t border-slate-50">
                        <p><span className="font-medium text-slate-700">Languages:</span> {con.languages.join(', ')}</p>
                        <p className="truncate"><span className="font-medium text-slate-700">Days:</span> {con.availableDays.join(', ')}</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <button
                      id={`book-consultant-${con.id}`}
                      onClick={() => onStartBooking(undefined, con.id)}
                      className="w-full py-2.5 bg-slate-900 hover:bg-primary-600 text-white font-medium text-xs rounded-lg transition duration-200 text-center cursor-pointer"
                    >
                      Book Appointment
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white border border-slate-200 rounded-2xl max-w-md mx-auto space-y-4">
              <p className="text-xs text-slate-500 font-light">No advisors match your search term.</p>
              <button
                onClick={() => {
                  setServiceSearch('');
                }}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg shadow-md transition"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="bg-white py-20 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
            <span className="text-xs font-semibold tracking-wider text-primary-600 uppercase font-mono">Client Success</span>
            <h2 className="text-3xl font-display font-bold text-slate-900 tracking-tight sm:text-4xl">
              Backed by Leading Enterprises
            </h2>
            <p className="text-slate-600 font-light text-sm sm:text-base">
              See how we help startups, growing companies, and established industrial houses navigate corporate regulation and legal strategy in Bangladesh.
            </p>
          </div>

          <div 
            id="testimonials-carousel-container"
            className="max-w-4xl mx-auto relative px-4 sm:px-12"
            onMouseEnter={() => setIsHoveringTestimonial(true)}
            onMouseLeave={() => setIsHoveringTestimonial(false)}
          >
            {/* Carousel Main Card wrapper */}
            <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
              {/* Quotation Watermark */}
              <div className="absolute top-6 right-8 text-indigo-100 opacity-40 select-none">
                <Quote className="w-20 h-20 rotate-180" />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTestimonial}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6 sm:space-y-8 relative z-10"
                >
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1">
                    {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                    ))}
                  </div>

                  {/* Quote text */}
                  <blockquote className="text-lg sm:text-xl text-slate-800 font-light italic leading-relaxed font-sans">
                    "{testimonials[activeTestimonial].quote}"
                  </blockquote>

                  {/* Author Meta */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-slate-200/60">
                    <div className="flex items-center gap-4">
                      <img 
                        src={testimonials[activeTestimonial].image} 
                        alt={testimonials[activeTestimonial].author}
                        referrerPolicy="no-referrer"
                        className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm ring-4 ring-slate-100"
                      />
                      <div>
                        <h5 className="font-display font-bold text-slate-900 text-sm sm:text-base">
                          {testimonials[activeTestimonial].author}
                        </h5>
                        <p className="text-xs text-slate-500 font-medium">
                          {testimonials[activeTestimonial].position}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-start sm:self-center bg-indigo-50/50 border border-indigo-100/40 px-3 py-1.5 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                      <span className="text-[10px] uppercase tracking-wider font-mono font-extrabold text-indigo-600">Verified Advisory</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation buttons: absolute positioned relative to container */}
            <div className="absolute top-1/2 -translate-y-1/2 left-0 -ml-2 sm:-ml-4 z-20">
              <button
                id="prev-testimonial-btn"
                onClick={() => {
                  setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
                  setIsHoveringTestimonial(true);
                }}
                className="p-3 bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 rounded-full shadow-md border border-slate-100 transition cursor-pointer flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-indigo-100"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </div>

            <div className="absolute top-1/2 -translate-y-1/2 right-0 -mr-2 sm:-mr-4 z-20">
              <button
                id="next-testimonial-btn"
                onClick={() => {
                  setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
                  setIsHoveringTestimonial(true);
                }}
                className="p-3 bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 rounded-full shadow-md border border-slate-100 transition cursor-pointer flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-indigo-100"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Progress Dots / Selectors */}
            <div className="flex justify-center items-center gap-2 mt-6">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  id={`dot-testimonial-${idx}`}
                  onClick={() => {
                    setActiveTestimonial(idx);
                    setIsHoveringTestimonial(true);
                  }}
                  className={`h-2 transition-all duration-300 rounded-full cursor-pointer focus:outline-none ${
                    activeTestimonial === idx 
                      ? 'w-6 bg-indigo-600' 
                      : 'w-2 bg-slate-300 hover:bg-slate-400'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl font-display font-bold text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-600 font-light">
              Get answers to immediate inquiries regarding consultation models, document safety, and billing.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className="bg-white border border-slate-100 rounded-xl overflow-hidden shadow-sm"
              >
                <button
                  id={`faq-toggle-${idx}`}
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-slate-50 transition duration-150 cursor-pointer"
                >
                  <span className="font-display font-semibold text-slate-900 text-sm sm:text-base">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${activeFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence initial={false}>
                  {activeFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="px-6 pb-5 pt-1 border-t border-slate-50 text-xs sm:text-sm text-slate-500 font-light leading-relaxed bg-slate-50/50">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 shadow-xl grid md:grid-cols-2 gap-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary-900/10 via-transparent to-transparent" />
            
            <div className="space-y-6 relative z-10">
              <span className="text-xs font-semibold tracking-wider text-primary-400 uppercase font-mono">Reach Out</span>
              <h2 className="text-3xl font-display font-bold">Need Specialized Legal or Tax Assistance?</h2>
              <p className="text-slate-300 font-light leading-relaxed">
                Our central firm chambers are situated in the heart of Dhaka’s commercial hub. Book an appointment online, call our support hotline, or drop by our offices during working hours.
              </p>

              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-slate-800 border border-slate-700 rounded-lg text-primary-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-medium text-sm text-white">Gulshan Chambers</h5>
                    <p className="text-xs text-slate-400">Level 5, Suite B, Tower 9, Road 45, Gulshan 2, Dhaka 1212</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-slate-800 border border-slate-700 rounded-lg text-primary-400">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-medium text-sm text-white">Chamber Hotline</h5>
                    <p className="text-xs text-slate-400">+880 1744-418822</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-slate-800 border border-slate-700 rounded-lg text-primary-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-medium text-sm text-white">Official Correspondence</h5>
                    <p className="text-xs text-slate-400">info@elawyersbd.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 sm:p-8 space-y-4 relative z-10">
              <h3 className="font-display font-bold text-xl">Quick Inquiry Form</h3>
              <p className="text-xs text-slate-400">Our administrative officer will review your preliminary inquiry and recommend the ideal consultant category within 2 business hours.</p>
              
              <div className="space-y-3 pt-2">
                <div>
                  <label className="text-[10px] text-slate-400 uppercase font-mono font-bold block mb-1">Your Full Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Mahbub Alam" 
                    className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-primary-500 transition"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] text-slate-400 uppercase font-mono font-bold block mb-1">Phone Number</label>
                    <input 
                      type="text" 
                      placeholder="017xxxxxxxx" 
                      className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-primary-500 transition"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-400 uppercase font-mono font-bold block mb-1">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="name@company.com" 
                      className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-primary-500 transition"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 uppercase font-mono font-bold block mb-1">What legal/business help do you need?</label>
                  <textarea 
                    rows={3}
                    placeholder="Describe your legal compliance or business licensing needs..." 
                    className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-primary-500 transition"
                  ></textarea>
                </div>

                <button
                  id="submit-inquiry-btn"
                  onClick={() => alert('Thank you! Your quick inquiry was submitted. Our client coordinator will contact you shortly.')}
                  className="w-full py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-semibold text-xs rounded-lg transition duration-200 text-center uppercase tracking-wider cursor-pointer"
                >
                  Send Urgent Inquiry
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>


    </div>
  );
}
