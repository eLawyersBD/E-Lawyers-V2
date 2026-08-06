import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Helmet } from 'react-helmet-async';
import { 
  Briefcase, 
  Award, 
  Target, 
  Scale, 
  Shield, 
  CheckCircle2, 
  Clock, 
  Users, 
  Calendar, 
  FileText, 
  MessageSquare,
  ArrowRight,
  ChevronRight,
  X,
  ExternalLink,
  Info,
  Sparkles,
  Building
} from 'lucide-react';

interface ClientItem {
  id: number;
  name: string;
  industry: string;
  logoUrl: string;
  desc: string;
  successStory: string;
  renderedServices: string[];
  partnerSince: string;
}

const clientItems: ClientItem[] = [
  {
    id: 1,
    name: "Leading Mobile Network Operator (MNO)",
    industry: "Telecommunications",
    logoUrl: "https://i.ibb.co.com/PGMB63wz/18-1.png",
    desc: "A major telecommunications provider with millions of subscribers across Bangladesh.",
    successStory: "Successfully restructured nationwide telecom infrastructure compliance, resolved complex tax audit disputes with NBR, and provided ongoing corporate advisory for strategic spectrum acquisitions.",
    renderedServices: ["Telecom Regulatory Advisory", "Tax Auditing & Dispute Resolution", "RJSC Corporate Structuring", "Agreement & Lease Vetting"],
    partnerSince: "2021"
  },
  {
    id: 2,
    name: "Premier Internet Service Provider (ISP)",
    industry: "IT & Telecommunications",
    logoUrl: "https://i.ibb.co.com/BV52PJx2/17-1.png",
    desc: "One of Bangladesh's largest enterprise and retail fiber-optic internet and data service operators.",
    successStory: "Assisted in licensing renewals and BTRC compliance audits, drafted multi-party ISP sharing agreements, and structured VAT optimization strategies.",
    renderedServices: ["ISP Licensing & Compliance", "VAT Optimization Strategy", "Joint Venture Drafting", "Corporate Legal Counsel"],
    partnerSince: "2020"
  },
  {
    id: 3,
    name: "Leading Real Estate Developer",
    industry: "Real Estate & Infrastructure",
    logoUrl: "https://i.ibb.co.com/35NRMWpQ/16-1.png",
    desc: "A premium luxury residential and commercial property developer in Dhaka's diplomatic zones.",
    successStory: "Handled comprehensive land title searching, resolved complex partition disputes, drafted joint-venture agreements between land owners and developers, and ensured environmental clearance approvals.",
    renderedServices: ["Land Title Vetting", "Joint-Venture Flat Sharing Agreements", "Dispute Resolution Advisory", "RERA Legal Vetting"],
    partnerSince: "2019"
  },
  {
    id: 4,
    name: "Multinational Tech & Logistics Platform",
    industry: "E-Commerce & Delivery Services",
    logoUrl: "https://i.ibb.co.com/99yh0YPw/15-1.png",
    desc: "A prominent ride-sharing, food delivery, and tech-logistics platform active nationwide.",
    successStory: "Structured regulatory clearance frameworks for logistics fleets, provided gig-economy labor law compliance, and registered multiple entities with RJSC.",
    renderedServices: ["Gig-Economy Labor Law Compliance", "Fleet Licensing & Local Permissions", "RJSC Subsidiary Filing", "Corporate Legal Vetting"],
    partnerSince: "2022"
  },
  {
    id: 5,
    name: "Top-Tier Mobile Financial Services (MFS)",
    industry: "Fintech & Banking",
    logoUrl: "https://i.ibb.co.com/1Y7qkqz0/14-1.png",
    desc: "A leading digital wallet and payment gateway system trusted by millions of merchants and users.",
    successStory: "Provided comprehensive regulatory compliance frameworks under Bangladesh Bank payment regulations, drafted strategic merchant agreements, and handled personal data privacy compliance audits.",
    renderedServices: ["Fintech Licensing Support", "Bangladesh Bank Compliance", "Data Privacy Vetting", "Merchant Agreement Drafting"],
    partnerSince: "2021"
  },
  {
    id: 6,
    name: "Leading BPO & Customer Care Center",
    industry: "Business Process Outsourcing",
    logoUrl: "https://i.ibb.co.com/Tqd4wqrQ/13-1.png",
    desc: "A nationwide outsourcing call center providing 24/7 service to global telecom and utility corporations.",
    successStory: "Structured night-shift labor law compliance frameworks, handled complex payroll outsourcing services, and registered international trademarks.",
    renderedServices: ["BPO Licensing Support", "Labor Law & Shift Compliance", "Payroll Outsourcing Integration", "Trademark Enlistment"],
    partnerSince: "2018"
  },
  {
    id: 7,
    name: "Leading Cable Operator & Media Distributor",
    industry: "Broadcasting & Media",
    logoUrl: "https://i.ibb.co.com/60KFW3sB/12-1.png",
    desc: "A pioneer in digital cable television networks and high-definition local broadcasting distributions.",
    successStory: "Drafted broadcasting syndication rights, resolved copyright piracy disputes, and structured administrative compliance audits with ministry guidelines.",
    renderedServices: ["IPR & Copyright Litigation Support", "Broadcasting Right Agreements", "Tax Return Filing", "Ministry Clearance Support"],
    partnerSince: "2020"
  },
  {
    id: 8,
    name: "Premium Software Development Firm",
    industry: "Software & Technology",
    logoUrl: "https://i.ibb.co.com/b59Jm7M6/11-1.png",
    desc: "A fast-growing custom software development house exporting high-quality code to European markets.",
    successStory: "Registered for cash incentives on technology exports, drafted software IP agreements, and provided tax-exemption certificate management under current SROs.",
    renderedServices: ["Tech Cash Incentive Claims", "Software IP & Copyright Vetting", "IT Tax Exemption Certificate", "Employment Lifecycle Management"],
    partnerSince: "2021"
  },
  {
    id: 9,
    name: "Leading Garments Manufacturing Conglomerate",
    industry: "Apparel & Manufacturing",
    logoUrl: "https://i.ibb.co.com/DZnqt48/10-1.png",
    desc: "A major export-oriented RMG sector giant with modern green factories supplying global clothing brands.",
    successStory: "Handled full labor law compliance audits, managed employee provident and gratuity fund registrations, and cleared complex customs duty tax refund claims.",
    renderedServices: ["Provident & Gratuity Fund Setup", "Labor Law Vetting & Audits", "Customs duty tax refunds", "Corporate Compliance Advisory"],
    partnerSince: "2017"
  },
  {
    id: 10,
    name: "Global Shipping & Freight Forwarder",
    industry: "Logistics & Supply Chain",
    logoUrl: "https://i.ibb.co.com/21FXgVDm/9-2.png",
    desc: "A major international container logistics, port services, and freight-forwarding agency in Bangladesh.",
    successStory: "Drafted cross-border supply chain logistics covenants, represented in customs board disputes, and structured dynamic import/export VAT return compliance models.",
    renderedServices: ["Customs & Maritime Legal Support", "Logistics Agreement Drafting", "Import/Export VAT Filing", "Foreign Remittance Advisory"],
    partnerSince: "2019"
  },
  {
    id: 11,
    name: "Pioneering Consumer Electronics Manufacturer",
    industry: "Manufacturing & Retail",
    logoUrl: "https://i.ibb.co.com/gFw8LsC4/8-4.png",
    desc: "A household name in electronics, home appliances, and local manufacturing pipelines.",
    successStory: "Protected industrial designs and registered trade names, provided corporate secretarial support for board restructurings, and audited factory compliance standards.",
    renderedServices: ["Industrial Design & Trademark Protection", "RJSC Corporate Secretarial", "Factory Compliance Auditing", "Vendor Agreement Vetting"],
    partnerSince: "2018"
  },
  {
    id: 12,
    name: "Leading Private Healthcare Provider",
    industry: "Healthcare & Pharmaceuticals",
    logoUrl: "https://i.ibb.co.com/zV3ThrH9/7-3.png",
    desc: "A state-of-the-art multi-specialty hospital group providing medical treatments in major hubs.",
    successStory: "Drafted professional medical equipment leasing contracts, structured liability agreements, and successfully managed individual DCT tax hearings for medical consultants.",
    renderedServices: ["Hospital Liability Review", "Equipment Lease Vetting", "Doctor Tax Hearing Representation", "Service Enlistment Licensing"],
    partnerSince: "2020"
  },
  {
    id: 13,
    name: "Leading Private University Foundation",
    industry: "Education & Non-Profit",
    logoUrl: "https://i.ibb.co.com/sJwWMjWZ/6-3.png",
    desc: "A prestigious higher education trust providing professional degree programs to thousands of students.",
    successStory: "Managed NGO trust tax return compliance, drafted employment terms for international faculty members, and successfully updated the land records for campus expansions.",
    renderedServices: ["Trust Tax Filing & Compliance", "Faculty Employment Agreements", "Educational Land Title Vetting", "Compliance Advising"],
    partnerSince: "2019"
  },
  {
    id: 14,
    name: "Prominent Pharmaceutical Manufacturer",
    industry: "Pharmaceuticals & Biotech",
    logoUrl: "https://i.ibb.co.com/LD8tcqz3/5-3.png",
    desc: "An export-oriented pharmaceutical giant producing life-saving drug formulations.",
    successStory: "Structured drug licensing clearances, protected global medicine trademarks, and drafted distribution agreements for international markets.",
    renderedServices: ["Drug Regulatory Support", "International Trademark Filing", "Export Distribution Agreements", "Tax Assessment Hearings"],
    partnerSince: "2021"
  },
  {
    id: 15,
    name: "National Commercial Bank Limited",
    industry: "Banking & Financial Services",
    logoUrl: "https://i.ibb.co.com/S7tyRxHx/4-2.png",
    desc: "A major private commercial bank active in retail, corporate, and agricultural banking networks.",
    successStory: "Drafted corporate syndicate financing loan covenants, represented in High Court writ divisions for non-performing asset collections, and vetted mortgage legal compliance.",
    renderedServices: ["High Court Writ Representation", "Syndicated Financing Vetting", "Mortgage Title Compliance", "Financial Risk Advisory"],
    partnerSince: "2016"
  },
  {
    id: 16,
    name: "Major Power Generation Company",
    industry: "Energy & Utilities",
    logoUrl: "https://elawyersbd.com/wp-content/uploads/2024/12/3-3.png",
    desc: "A pioneer in private independent power plant construction and grid distributions.",
    successStory: "Assisted in public procurement bids, drafted Power Purchase Agreements (PPA) with national electricity boards, and structured tax exemptions for energy investments.",
    renderedServices: ["Power Purchase Agreement Drafting", "Utilities Regulatory Compliance", "Investment Tax Incentives", "Environmental Clearance Vetting"],
    partnerSince: "2018"
  },
  {
    id: 17,
    name: "Prominent International Hotel Franchise",
    industry: "Hospitality & Leisure",
    logoUrl: "https://elawyersbd.com/wp-content/uploads/2024/12/2-5.png",
    desc: "A leading 5-star international hotel chain in Dhaka serving business travelers.",
    successStory: "Structured international franchise licensing compliance, audited luxury service VAT returns under Mushak forms, and managed foreign currency profit remittance models with Bangladesh Bank.",
    renderedServices: ["Franchise Agreement Support", "Hotel Service VAT Compliance", "Bangladesh Bank Currency Remittance", "Labor Compliance Audits"],
    partnerSince: "2019"
  },
  {
    id: 18,
    name: "Leading Multi-Sector Conglomerate",
    industry: "Industrial & Manufacturing",
    logoUrl: "https://elawyersbd.com/wp-content/uploads/2024/12/1-4.png",
    desc: "A massive conglomerate operating in paper, steel, cement, and FMCG sectors across Bangladesh.",
    successStory: "Coordinated authorized capital increases at RJSC, audited factory environmental labor standards, and managed NBR customs clearing disputes for heavy machinery imports.",
    renderedServices: ["NBR Customs Duty Representation", "Authorized Capital Restructuring", "Industrial Environmental Audits", "FMCG Trademark Registrations"],
    partnerSince: "2015"
  }
];

const clientReasons = [
  {
    title: "Industry Expertise",
    desc: "Our team brings deep knowledge and years of experience in telecom, IT, finance, real estate, and corporate law.",
    icon: Briefcase,
    color: "blue"
  },
  {
    title: "Trusted by Leading Brands",
    desc: "We serve major mobile network operators (MNOs), internet service providers (ISPs), cable operators, call centers, and other high-profile companies.",
    icon: Award,
    color: "indigo"
  },
  {
    title: "Tailored Solutions",
    desc: "Every client receives personalized legal, tax, and regulatory support designed to match their business model and operational needs.",
    icon: Target,
    color: "emerald"
  },
  {
    title: "End-to-End Services",
    desc: "From company formation to compliance, VAT & tax advisory, agreement drafting, and dispute resolution—we offer complete solutions.",
    icon: Scale,
    color: "purple"
  },
  {
    title: "Client Confidentiality & Integrity",
    desc: "We strictly maintain confidentiality and uphold the highest ethical standards in every client engagement.",
    icon: Shield,
    color: "amber"
  },
  {
    title: "Proven Track Record",
    desc: "Our results speak for themselves—we’ve successfully handled complex legal challenges for startups and large enterprises.",
    icon: CheckCircle2,
    color: "rose"
  },
  {
    title: "Responsive & Reliable",
    desc: "Our team ensures timely communication, quick turnaround, and dependable legal support when it matters most.",
    icon: Clock,
    color: "cyan"
  },
  {
    title: "Long-Term Partnerships",
    desc: "Many of our clients have stayed with us for years, relying on our strategic advice and ongoing legal counsel.",
    icon: Users,
    color: "teal"
  }
];

const colorTokens: Record<string, {
  icon: string;
  badge: string;
  glow: string;
  border: string;
  topBar: string;
  orb: string;
}> = {
  blue: {
    icon: "text-blue-600 bg-blue-50 dark:bg-blue-950/40",
    badge: "border-blue-200/55 text-blue-700 bg-blue-50 dark:bg-blue-900/30",
    glow: "group-hover:shadow-blue-500/10 group-hover:border-blue-300/60 dark:group-hover:border-blue-700/40",
    border: "border-l-blue-500",
    topBar: "from-blue-500 to-indigo-500",
    orb: "bg-blue-400/20"
  },
  indigo: {
    icon: "text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40",
    badge: "border-indigo-200/55 text-indigo-700 bg-indigo-50 dark:bg-indigo-900/30",
    glow: "group-hover:shadow-indigo-500/10 group-hover:border-indigo-300/60 dark:group-hover:border-indigo-700/40",
    border: "border-l-indigo-500",
    topBar: "from-indigo-500 to-purple-500",
    orb: "bg-indigo-400/20"
  },
  emerald: {
    icon: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40",
    badge: "border-emerald-200/55 text-emerald-700 bg-emerald-50 dark:bg-emerald-900/30",
    glow: "group-hover:shadow-emerald-500/10 group-hover:border-emerald-300/60 dark:group-hover:border-emerald-700/40",
    border: "border-l-emerald-500",
    topBar: "from-emerald-500 to-teal-500",
    orb: "bg-emerald-400/20"
  },
  purple: {
    icon: "text-purple-600 bg-purple-50 dark:bg-purple-950/40",
    badge: "border-purple-200/55 text-purple-700 bg-purple-50 dark:bg-purple-900/30",
    glow: "group-hover:shadow-purple-500/10 group-hover:border-purple-300/60 dark:group-hover:border-purple-700/40",
    border: "border-l-purple-500",
    topBar: "from-purple-500 to-pink-500",
    orb: "bg-purple-400/20"
  },
  amber: {
    icon: "text-amber-600 bg-amber-50 dark:bg-amber-950/40",
    badge: "border-amber-200/55 text-amber-700 bg-amber-50 dark:bg-amber-900/30",
    glow: "group-hover:shadow-amber-500/10 group-hover:border-amber-300/60 dark:group-hover:border-amber-700/40",
    border: "border-l-amber-500",
    topBar: "from-amber-500 to-orange-500",
    orb: "bg-amber-400/20"
  },
  rose: {
    icon: "text-rose-600 bg-rose-50 dark:bg-rose-950/40",
    badge: "border-rose-200/55 text-rose-700 bg-rose-50 dark:bg-rose-900/30",
    glow: "group-hover:shadow-rose-500/10 group-hover:border-rose-300/60 dark:group-hover:border-rose-700/40",
    border: "border-l-rose-500",
    topBar: "from-rose-500 to-pink-500",
    orb: "bg-rose-400/20"
  },
  cyan: {
    icon: "text-cyan-600 bg-cyan-50 dark:bg-cyan-950/40",
    badge: "border-cyan-200/55 text-cyan-700 bg-cyan-50 dark:bg-cyan-900/30",
    glow: "group-hover:shadow-cyan-500/10 group-hover:border-cyan-300/60 dark:group-hover:border-cyan-700/40",
    border: "border-l-cyan-500",
    topBar: "from-cyan-500 to-blue-500",
    orb: "bg-cyan-400/20"
  },
  teal: {
    icon: "text-teal-600 bg-teal-50 dark:bg-teal-950/40",
    badge: "border-teal-200/55 text-teal-700 bg-teal-50 dark:bg-teal-900/30",
    glow: "group-hover:shadow-teal-500/10 group-hover:border-teal-300/60 dark:group-hover:border-teal-700/40",
    border: "border-l-teal-500",
    topBar: "from-teal-500 to-emerald-500",
    orb: "bg-teal-400/20"
  }
};

const getIndustryColor = (industry: string) => {
  const ind = industry.toLowerCase();
  if (ind.includes('telecom') || ind.includes('fintech') || ind.includes('software') || ind.includes('technology')) {
    return 'blue';
  } else if (ind.includes('real estate') || ind.includes('energy') || ind.includes('power') || ind.includes('infrastructure')) {
    return 'emerald';
  } else if (ind.includes('manufacturing') || ind.includes('apparel') || ind.includes('logistics') || ind.includes('shipping')) {
    return 'purple';
  } else if (ind.includes('healthcare') || ind.includes('hospital') || ind.includes('education') || ind.includes('trust') || ind.includes('non-profit')) {
    return 'amber';
  } else if (ind.includes('hospitality') || ind.includes('hotel') || ind.includes('media') || ind.includes('broadcasting')) {
    return 'indigo';
  }
  return 'cyan';
};

const Clients: React.FC = () => {
  const navigate = useNavigate();
  const lang = 'en'; 

  const [selectedClient, setSelectedClient] = useState<ClientItem | null>(null);
  const [copied, setCopied] = useState(false);

  // Share client reference link functionality
  const handleShare = () => {
    if (!selectedClient) return;
    const shareUrl = `${window.location.origin}/our-clients?client=${encodeURIComponent(selectedClient.name)}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  // Open client modal from query param on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const clientName = params.get('client');
    if (clientName) {
      const client = clientItems.find(c => c.name === clientName);
      if (client) {
        setSelectedClient(client);
      }
    }
  }, []);

  return (
    <div className="bg-white dark:bg-slate-950 min-h-screen">
      <Helmet>
        <title>Our Valued Clients | E-Lawyers Bangladesh</title>
        <meta name="description" content="E-Lawyers is proud to serve leading businesses and multinational companies in telecom, finance, real estate, IT, and corporate sectors across Bangladesh." />
        <meta name="keywords" content="clients E-Lawyers, valued clients Bangladesh, trusted legal partner Dhaka, business portfolio Bangladesh" />
        <link rel="canonical" href="https://elawyersbd.com/our-clients" />
      </Helmet>

      {/* Hero Header Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1.05 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=2000" 
            alt="Clients Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/90 via-blue-950/70 to-slate-900/80 transition-colors duration-500"></div>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-500/15 rounded-full blur-3xl animate-pulse" style={{animationDelay:'1.2s'}} />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 mb-6 px-5 py-2 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-black tracking-[0.2em] uppercase"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            Our Portfolio
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-[0.92] drop-shadow-lg"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-indigo-300">Trusted By Our Valued Clients</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl/8 text-slate-300 max-w-3xl mx-auto font-light opacity-90 mb-10"
          >
            Delivering tailored legal, compliance, tax, VAT, and business solutions that ensure long-term corporate success and growth in Bangladesh.
          </motion.p>
        </div>
      </section>

      {/* Valued Clients Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-[0.2em] mb-4">
            Valued Partners
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tighter mb-6">
            Our Valued Clients
          </h2>
          <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
            E-Lawyers is proud to be the legal and compliance advisor for a diverse portfolio of companies and institutions. Whether it's supporting regulatory requirements, handling cross-border agreements, or managing tax and VAT matters—our clients rely on our strategic insight and responsive service. Click on any client to view our engagement, project impact, and key services provided.
          </p>
        </div>

        {/* Client Logos Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 items-center justify-center">
          {clientItems.map((client) => (
            <motion.div
              key={client.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (client.id % 6) * 0.05, duration: 0.4 }}
              whileHover={{ y: -5, scale: 1.05 }}
              onClick={() => setSelectedClient(client)}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/80 shadow-sm hover:shadow-lg flex items-center justify-center h-28 group transition-all duration-300 select-none cursor-pointer"
            >
              <img 
                src={client.logoUrl} 
                alt={`${client.name} Logo`} 
                className="max-h-full max-w-full object-contain filter grayscale group-hover:grayscale-0 dark:brightness-90 dark:group-hover:brightness-100 transition-all duration-300"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-slate-50 dark:bg-slate-900 py-24 border-y border-slate-150 dark:border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase tracking-[0.2em] mb-4">
              Commitment to Excellence
            </span>
            <h3 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tighter mb-6">
              Why Clients Choose E-Lawyers
            </h3>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
              We are proud to serve a diverse portfolio of national and multinational clients across various industries. At E-Lawyers, we are committed to delivering tailored legal, tax, VAT, and accounting solutions that ensure compliance, efficiency, and long-term success for each of our clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clientReasons.map((reason, idx) => {
              const tokens = colorTokens[reason.color] || colorTokens.blue;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (idx % 3) * 0.08, duration: 0.4 }}
                  whileHover={{ y: -5 }}
                  className={`group relative bg-white dark:bg-slate-955 p-7 rounded-3xl border border-slate-200/60 dark:border-slate-800/80 shadow-sm hover:shadow-xl ${tokens.glow} transition-all duration-300 flex flex-col justify-between`}
                >
                  <div className="flex gap-4 items-start">
                    <div className={`p-3 rounded-2xl border border-slate-200/20 dark:border-slate-800/20 shrink-0 ${tokens.icon} transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                      <reason.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="text-lg font-black text-slate-900 dark:text-white mb-2.5 transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400">
                        {reason.title}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                        {reason.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Appointment & Services Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-slate-900 rounded-[3rem] border border-slate-200/60 dark:border-slate-800/80 shadow-xl overflow-hidden p-8 sm:p-12">
          <div className="flex flex-col lg:flex-row gap-12 items-stretch">
            
            {/* Left Block */}
            <div className="flex-1 flex flex-col justify-center">
              <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-300 text-[10px] font-black uppercase tracking-widest mb-4 w-fit">
                Consultation Options
              </span>
              <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight mb-6">
                Appointment with E-Lawyers
              </h3>
              <p className="text-slate-655 dark:text-slate-350 leading-relaxed font-medium text-sm sm:text-base">
                পেশাদার আইনগত এবং ব্যবসায়িক পরামর্শ সেশনের জন্য এখানে অ্যাপয়েন্টমেন্ট বুক করুন। আপনি চাইলে অনলাইন মিটিং বুক করতে পারবেন অথবা ‘Request for Service’ অপশনে ক্লিক করে আমাদের কন্টাক্ট পেজে গিয়ে আপনার অনুরোধ পাঠাতে পারবেন। এছাড়াও সরাসরি WhatsApp এর মাধ্যমে আমাদের সাথে যোগাযোগ করতে পারেন।
              </p>
            </div>

            {/* Right Block */}
            <div className="lg:w-[35%] flex flex-col gap-4 justify-center">
              
              {/* Option 1: Calendar */}
              <div 
                onClick={() => navigate('/contact?tab=consultation')}
                className="group flex items-center gap-4 p-5 bg-white dark:bg-slate-950 rounded-2xl border border-slate-150 dark:border-slate-850 hover:shadow-lg border-l-4 border-l-blue-500 cursor-pointer hover:-translate-y-1 transition-all duration-300"
              >
                <div className="p-3 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 rounded-xl shrink-0 group-hover:scale-110 transition-transform">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-sm font-black text-blue-600 dark:text-blue-400 block">
                    Book Appointment
                  </span>
                  <span className="text-[11px] text-slate-400 font-medium">
                    Schedule online or offline consultation
                  </span>
                </div>
                <ChevronRight className="h-4 w-4 ml-auto text-slate-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
              </div>

              {/* Option 2: Request */}
              <div 
                onClick={() => navigate('/contact?tab=inquiry')}
                className="group flex items-center gap-4 p-5 bg-white dark:bg-slate-950 rounded-2xl border border-slate-150 dark:border-slate-850 hover:shadow-lg border-l-4 border-l-orange-500 cursor-pointer hover:-translate-y-1 transition-all duration-300"
              >
                <div className="p-3 bg-orange-50 dark:bg-orange-950/40 text-orange-500 dark:text-orange-400 rounded-xl shrink-0 group-hover:scale-110 transition-transform">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-sm font-black text-orange-500 dark:text-orange-400 block">
                    Request for Service
                  </span>
                  <span className="text-[11px] text-slate-400 font-medium">
                    Send detailed query to our team
                  </span>
                </div>
                <ChevronRight className="h-4 w-4 ml-auto text-slate-300 group-hover:text-orange-500 group-hover:translate-x-1 transition-all" />
              </div>

              {/* Option 3: WhatsApp */}
              <a 
                href="https://wa.me/8801313583838"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 p-5 bg-white dark:bg-slate-950 rounded-2xl border border-slate-150 dark:border-slate-850 hover:shadow-lg border-l-4 border-l-emerald-500 cursor-pointer hover:-translate-y-1 transition-all duration-300 no-underline"
              >
                <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-500 dark:text-emerald-400 rounded-xl shrink-0 group-hover:scale-110 transition-transform">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <span className="text-sm font-black text-emerald-600 dark:text-emerald-400 block">
                    Call on WhatsApp
                  </span>
                  <span className="text-[11px] text-slate-400 font-medium">
                    Connect instantly with our representative
                  </span>
                </div>
                <ChevronRight className="h-4 w-4 ml-auto text-slate-300 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
              </a>

            </div>
          </div>
        </div>
      </section>

      {/* Client Detail Modal */}
      <AnimatePresence>
        {selectedClient && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedClient(null)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5, bounce: 0.15 }}
              className="relative bg-white dark:bg-slate-900 w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col border border-slate-200/50 dark:border-slate-800/80 my-8 max-h-[85vh] z-10"
            >
              {/* Dynamic Industry Glowing Orb */}
              <div className={`absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none opacity-40 dark:opacity-20 transition-all ${
                colorTokens[getIndustryColor(selectedClient.industry)]?.orb || colorTokens.blue.orb
              }`} />

              {/* Top Gradient Line */}
              <div className={`h-1.5 bg-gradient-to-r ${colorTokens[getIndustryColor(selectedClient.industry)]?.topBar || colorTokens.blue.topBar}`} />

              {/* Header */}
              <div className="p-6 sm:p-8 border-b border-slate-100 dark:border-slate-800/80 flex justify-between items-start bg-slate-50/50 dark:bg-slate-900/40 backdrop-blur-sm z-10">
                <div className="flex gap-4 items-center">
                  <div className="p-3.5 bg-white dark:bg-slate-950 rounded-2xl border border-slate-200/40 dark:border-slate-800/60 shadow-inner flex items-center justify-center shrink-0 w-16 h-16 hover:scale-105 transition-transform duration-300">
                    <img 
                      src={selectedClient.logoUrl} 
                      alt={`${selectedClient.name} Logo`} 
                      className="max-h-full max-w-full object-contain filter dark:brightness-100"
                    />
                  </div>
                  <div>
                    <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full border ${
                      colorTokens[getIndustryColor(selectedClient.industry)]?.badge || colorTokens.blue.badge
                    }`}>
                      {selectedClient.industry}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1.5 tracking-tight leading-tight">
                      {selectedClient.name}
                    </h2>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  {/* Share button */}
                  <button 
                    onClick={handleShare}
                    className="p-2.5 hover:bg-slate-200/60 dark:hover:bg-slate-800/60 rounded-full transition-colors bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-805 shadow-sm shrink-0 flex items-center justify-center relative group cursor-pointer"
                    title={lang === 'en' ? 'Copy share link' : 'শেয়ার লিংক কপি করুন'}
                  >
                    {copied ? (
                      <CheckCircle2 size={18} className="text-emerald-500" />
                    ) : (
                      <ExternalLink size={18} className="text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-200" />
                    )}
                    <AnimatePresence>
                      {copied && (
                        <motion.span 
                          initial={{ opacity: 0, y: 5, scale: 0.9 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 5, scale: 0.9 }}
                          className="absolute -top-9 left-1/2 -translate-x-1/2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[10px] font-black px-2.5 py-1 rounded-lg shadow-lg whitespace-nowrap z-20"
                        >
                          {lang === 'en' ? 'Link Copied!' : 'লিংক কপি হয়েছে!'}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>

                  {/* Close button */}
                  <button 
                    onClick={() => setSelectedClient(null)}
                    className="p-2.5 hover:bg-slate-200/60 dark:hover:bg-slate-800/60 rounded-full transition-colors bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm cursor-pointer"
                  >
                    <X size={18} className="text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-200" />
                  </button>
                </div>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
                {/* Client Profile */}
                <div>
                  <h4 className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-2 ml-1 flex items-center gap-1.5">
                    <Info className="h-3.5 w-3.5" />
                    {lang === 'en' ? 'Client Profile' : 'ক্লায়েন্ট প্রোফাইল'}
                  </h4>
                  <p className="text-slate-700 dark:text-slate-350 font-semibold leading-relaxed bg-slate-50/50 dark:bg-slate-950/20 p-4.5 rounded-[2rem] border border-slate-100 dark:border-slate-850">
                    {selectedClient.desc}
                  </p>
                </div>

                {/* Case Study / Project Engagement Success */}
                <div>
                  <h4 className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-2.5 ml-1 flex items-center gap-1.5">
                    <Sparkles className="h-4 w-4 text-indigo-500 animate-pulse" />
                    {lang === 'en' ? 'Project Impact & Success Story' : 'প্রকল্পের প্রভাব ও সফলতার গল্প'}
                  </h4>
                  <div className="bg-gradient-to-br from-indigo-50/20 to-blue-50/10 dark:from-slate-900/40 dark:to-slate-800/20 p-5 rounded-[2.2rem] border border-indigo-100/20 dark:border-slate-800 shadow-inner">
                    <p className="text-xs text-slate-650 dark:text-slate-300 italic font-semibold leading-relaxed pl-1">
                      "{selectedClient.successStory}"
                    </p>
                  </div>
                </div>

                {/* Services Rendered tags */}
                <div>
                  <h4 className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-3.5 ml-1 flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                    {lang === 'en' ? 'Key Services Provided' : 'প্রদত্ত মূল সেবাসমূহ'}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedClient.renderedServices.map((service, idx) => (
                      <div key={idx} className="flex gap-2.5 bg-slate-50/50 dark:bg-slate-955/10 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-850/50 hover:scale-[1.01] transition-transform duration-200">
                        <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="text-xs text-slate-700 dark:text-slate-330 font-semibold leading-tight">{service}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Partner metrics info */}
                <div className="bg-slate-50/50 dark:bg-slate-950/30 p-5 rounded-[2rem] border border-slate-150 dark:border-slate-850 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-1">
                      {lang === 'en' ? 'Partnership Status' : 'অংশীদারিত্বের সময়কাল'}
                    </span>
                    <span className="text-xs text-slate-700 dark:text-slate-350 font-black">
                      {lang === 'en' ? `Active since ${selectedClient.partnerSince}` : `${selectedClient.partnerSince} থেকে সক্রিয়`}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 border border-emerald-200/50 dark:border-emerald-800/40">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    {lang === 'en' ? 'Active Reference' : 'সক্রিয় অংশীদার'}
                  </span>
                </div>

              </div>

              {/* Footer */}
              <div className="p-6 sm:p-8 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/40 backdrop-blur-sm flex flex-col sm:flex-row gap-4 items-center justify-end">
                <button
                  onClick={() => setSelectedClient(null)}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-2xl font-black text-[10px] uppercase tracking-widest text-slate-600 bg-slate-100 hover:bg-slate-200 dark:bg-slate-850 dark:text-slate-300 dark:hover:bg-slate-800 transition-all cursor-pointer text-center border border-transparent hover:border-slate-300/30 dark:hover:border-slate-700/50 shadow-sm cursor-pointer"
                >
                  {lang === 'en' ? 'Close' : 'বন্ধ করুন'}
                </button>
                <button
                  onClick={() => {
                    setSelectedClient(null);
                    navigate(`/contact?subject=${encodeURIComponent(`Query regarding corporate reference: ${selectedClient.name}`)}&message=${encodeURIComponent(
                      lang === 'en'
                        ? `Hello, we would like to get professional legal or compliance advice. We are in the ${selectedClient.industry} sector.`
                        : `হ্যালো, আমরা আমাদের ব্যবসায়ের জন্য আইনগত বা কমপ্লায়েন্স পরামর্শ নিতে চাই। আমরা ${selectedClient.industry} সেক্টরে যুক্ত আছি।`
                    )}`);
                  }}
                  className={`w-full sm:w-auto flex items-center justify-center gap-1.5 bg-gradient-to-r ${
                    colorTokens[getIndustryColor(selectedClient.industry)]?.topBar || colorTokens.blue.topBar
                  } text-white px-7 py-3.5 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:opacity-95 transition-all shadow-lg hover:-translate-y-0.5 cursor-pointer`}
                >
                  <span>{lang === 'en' ? 'Discuss Similar Project' : 'অনুরূপ প্রকল্প আলোচনা'}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Clients;
