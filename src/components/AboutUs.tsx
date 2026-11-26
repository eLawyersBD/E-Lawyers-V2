import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Helmet } from 'react-helmet-async';
import { Scale, Shield, Users, Award, CheckCircle2, Target, Eye, Briefcase, Building, Star, ChevronRight, ArrowRight, Calculator, Receipt, PieChart, GraduationCap, Handshake, TrendingUp, FileText, Globe, Lightbulb, Layers, Landmark, BarChart3 } from 'lucide-react';

const AboutUs: React.FC = () => {
  const navigate = useNavigate();
  const stats = [
    { label: "Years of Excellence", value: "6+", icon: Award },
    { label: "Satisfied Clients", value: "1,200+", icon: Users },
    { label: "Cases Won / Success Rate", value: "98%", icon: CheckCircle2 },
    { label: "Consultants & Experts", value: "30+", icon: Briefcase },
  ];

  const values = [
    { icon: Scale, title: "Integrity", desc: "Every client engagement is guided by the highest standards of integrity, ethics, and mutual trust." },
    { icon: Shield, title: "Transparency", desc: "We believe in complete transparency in our advice, fees, processes, and service delivery." },
    { icon: Briefcase, title: "Professionalism", desc: "Delivered by an integrated multidisciplinary team of experienced Barristers, Advocates, CAs, ACCAs, and Advisors." },
    { icon: Target, title: "Excellence", desc: "A relentless dedication to providing result-oriented, practical, and long-term value-driven solutions." },
  ];

  const expertise = [
    { title: "Legal Services", icon: Scale, desc: "Expert guidance on civil, criminal, corporate, and commercial legal matters.", color: "text-blue-500 bg-blue-50 dark:bg-blue-950/30 border-blue-100 dark:border-blue-900/20" },
    { title: "Tax Services", icon: Calculator, desc: "Strategic income tax planning, compliance, and dispute resolution for individuals and corporates.", color: "text-emerald-500 bg-emerald-50 dark:bg-emerald-950/30 border-emerald-100 dark:border-emerald-900/20" },
    { title: "VAT Services", icon: Receipt, desc: "End-to-end VAT advisory, registration, return filing, and NBR compliance support.", color: "text-purple-500 bg-purple-50 dark:bg-purple-950/30 border-purple-100 dark:border-purple-900/20" },
    { title: "Corporate Support", icon: Building, desc: "Company formation, RJSC filings, licenses, foreign investment assistance, and regulatory compliance.", color: "text-indigo-500 bg-indigo-50 dark:bg-indigo-950/30 border-indigo-100 dark:border-indigo-900/20" },
    { title: "Finance & Accounting", icon: PieChart, desc: "Professional bookkeeping, financial reporting, CA certification support, and auditing preparation.", color: "text-amber-500 bg-amber-50 dark:bg-amber-950/30 border-amber-100 dark:border-amber-900/20" },
    { title: "HR & Payroll", icon: Users, desc: "HR policy formulation, payroll management, benefits administration, and employment law compliance.", color: "text-rose-500 bg-rose-50 dark:bg-rose-950/30 border-rose-100 dark:border-rose-900/20" },
    { title: "Training & Academy", icon: GraduationCap, desc: "Capacity-building programs, corporate workshops, and certification courses in tax, VAT, and law.", color: "text-cyan-500 bg-cyan-50 dark:bg-cyan-950/30 border-cyan-100 dark:border-cyan-900/20" }
  ];

  const whyChooseUs = [
    { title: "Integrated Team", desc: "Integrated team of legal, finance, tax, and corporate professionals.", icon: Users },
    { title: "Solution-Driven", desc: "Client-focused and solution-driven approach.", icon: Target },
    { title: "Practical Advice", desc: "Practical advice tailored to business and legal needs.", icon: Briefcase },
    { title: "Strong Commitment", desc: "Strong commitment to compliance, ethics, and confidentiality.", icon: Shield },
    { title: "Transparent Delivery", desc: "Timely, transparent, and professional service delivery.", icon: CheckCircle2 },
    { title: "Trusted Partnership", desc: "Trusted partner for individuals, businesses, and investors.", icon: Award },
  ];

  const milestones = [
    { year: "2020", title: "Founded in Dhaka", desc: "Established with a multidisciplinary team of Barristers, Advocates, CAs, and Advisors to redefine professional consultancy in Bangladesh." },
    { year: "2022", title: "Digital ERP Platform", desc: "Launched E-Lawyers ERP — our proprietary client management and legal portal for seamless communication." },
    { year: "2024", title: "Portfolio Integration", desc: "Fully integrated legal, tax, VAT, corporate, financial, and HR solutions under one roof." },
    { year: "2026", title: "Trusted Partner", desc: "A full-service consultancy firm supporting startups, SMEs, corporate organizations, and international investors." },
  ];

  return (
    <div className="bg-white dark:bg-slate-950 min-h-screen">
      <Helmet>
        <title>About E-Lawyers | Your Trusted Legal & Business Consultancy in Bangladesh</title>
        <meta name="description" content="Learn about E-Lawyers — Bangladesh's trusted legal, corporate & business consultancy firm. Established in 2020, delivering reliable tax, VAT, corporate, legal and accounting solutions." />
        <meta name="keywords" content="about E-Lawyers Bangladesh, legal consultancy Bangladesh, top law firm Dhaka, RJSC consultants, tax advisors Bangladesh, business consultancy Dhaka" />
        <link rel="canonical" href="https://elawyersbd.com/about-us" />
        <meta property="og:title" content="About E-Lawyers | Legal, Corporate & Business Excellence" />
        <meta property="og:description" content="E-Lawyers — Modern legal and business consultancy in Bangladesh. Expert advisors for corporate law, tax, VAT, RJSC, finance, and accounting." />
        <meta property="og:url" content="https://elawyersbd.com/about-us" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://elawyersbd.com/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About E-Lawyers | Legal Consultancy Bangladesh" />
        <meta name="twitter:description" content="Meet the team behind E-Lawyers — Bangladesh's premier legal and business consultancy firm established in 2020." />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LegalService",
          "name": "E-Lawyers",
          "description": "E-Lawyers is a modern legal and business consultancy firm in Bangladesh, specializing in corporate law, tax advisory, VAT compliance, RJSC registration, and accounting services.",
          "url": "https://elawyersbd.com/about-us",
          "logo": "https://elawyersbd.com/logo.png",
          "image": "https://elawyersbd.com/og-image.jpg",
          "telephone": "+8801313583838",
          "email": "info@elawyersbd.com",
          "foundingDate": "2020",
          "numberOfEmployees": { "@type": "QuantitativeValue", "value": "30" },
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "G-5, BTI Centara Grand, 144-144/1 Green Road, Panthapath",
            "addressLocality": "Dhaka",
            "postalCode": "1205",
            "addressCountry": "BD"
          },
          "areaServed": { "@type": "Country", "name": "Bangladesh" },
          "knowsAbout": ["Corporate Law", "Tax Advisory", "VAT Compliance", "RJSC Registration", "Intellectual Property", "Labour Law", "Arbitration"]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://elawyersbd.com/" },
            { "@type": "ListItem", "position": 2, "name": "About Us", "item": "https://elawyersbd.com/about-us" }
          ]
        })}</script>
      </Helmet>
      
      {/* Premium Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1.05 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=2000" 
            alt="E-Lawyers Office" 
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
            E-Lawyers
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-[0.92] drop-shadow-lg"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-indigo-300">About E-Lawyers</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-slate-200 max-w-4xl mx-auto font-bold opacity-90 mb-10 tracking-tight leading-relaxed"
          >
            Your Trusted Partner for Legal, Corporate &amp; Business Excellence
          </motion.p>
        </div>
      </section>

      {/* Overlapping Stats Section */}
      <section className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 mb-32">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-slate-900 rounded-3xl p-8 text-center shadow-2xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="w-16 h-16 bg-amber-50 dark:bg-amber-900/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:bg-amber-100 dark:group-hover:bg-amber-900/40 transition-all">
                <s.icon className="h-8 w-8 text-amber-600" />
              </div>
              <div className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-2 tracking-tight">{s.value}</div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Introduction Paragraphs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6">
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-[0.2em] mb-4">
              Who We Are
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-6 tracking-tighter leading-tight">
              Navigating Regulatory &amp; Business Challenges with Confidence
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 font-semibold leading-relaxed mb-6">
              E-Lawyers is a modern legal and business consultancy firm dedicated to helping individuals, entrepreneurs, startups, SMEs, corporate organizations, and international investors navigate legal, financial, and regulatory challenges with confidence.
            </p>
          </div>
          <div className="lg:col-span-6 space-y-6 text-slate-500 dark:text-slate-400 font-medium text-base leading-relaxed">
            <p>
              Established in 2020, we have built our reputation by delivering practical, reliable, and result-oriented professional services through a multidisciplinary team of experienced Barristers, Advocates, Chartered Accountants (CA), ACCA Professionals, Tax Consultants, and Business Advisors. Our collaborative approach enables us to provide comprehensive solutions that support both legal compliance and sustainable business growth.
            </p>
            <p>
              At E-Lawyers, we believe professional advice should go beyond solving today's problems—it should create long-term value, reduce business risks, and empower informed decision-making. Every client engagement is guided by integrity, transparency, professionalism, and a commitment to excellence.
            </p>
            <p>
              Whether you are launching a new business, managing an established company, or seeking trusted legal and corporate guidance, E-Lawyers stands beside you as a reliable professional partner committed to protecting your interests and supporting your success.
            </p>
          </div>
        </div>
      </section>

      {/* Our Expertise Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-32">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-[0.2em] mb-4">
            Practice Areas
          </span>
          <h3 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tighter mb-4">Our Expertise</h3>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-base font-medium">
            Our multidisciplinary team delivers professional solutions across the following core practice areas:
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-center">
          {expertise.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={`p-6 rounded-[2rem] border transition-all duration-300 hover:shadow-xl dark:hover:shadow-none hover:-translate-y-1 bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800/80 group ${
                i === 6 ? 'sm:col-span-2 lg:col-span-3 xl:col-span-1' : ''
              }`}
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 ${exp.color} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                <exp.icon className="h-6 w-6" />
              </div>
              <h4 className="text-lg font-black text-slate-900 dark:text-white mb-2">{exp.title}</h4>
              <p className="text-slate-500 dark:text-slate-400 text-xs font-medium leading-relaxed">{exp.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Mission & Vision (Asymmetric Layout) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 bg-slate-900 rounded-[3rem] p-12 md:p-16 text-white relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3"></div>
            <div className="relative z-10">
              <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 border border-white/10">
                <Target className="h-8 w-8 text-blue-400" />
              </div>
              <h2 className="text-4xl font-black mb-6 tracking-tight">Our Mission</h2>
              <p className="text-slate-300 leading-relaxed text-lg font-medium max-w-xl">
                To empower individuals and businesses with dependable legal, financial, and corporate advisory services while maintaining the highest standards of professionalism, integrity, and client satisfaction.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 bg-blue-50 dark:bg-blue-900/10 rounded-[3rem] p-12 md:p-16 shadow-xl shadow-blue-900/5 border border-blue-100 dark:border-blue-900/20 relative overflow-hidden"
          >
            <div className="absolute bottom-0 right-0 w-48 h-48 bg-amber-500/10 rounded-full blur-[60px] translate-y-1/2 translate-x-1/4"></div>
            <div className="relative z-10 h-full flex flex-col justify-center">
              <div className="w-16 h-16 bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center mb-8 shadow-sm">
                <Eye className="h-8 w-8 text-amber-600" />
              </div>
              <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">Our Vision</h2>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg font-medium">
                To become one of the most trusted legal and business consultancy firms by delivering professional, innovative, and reliable solutions that create lasting value for our clients.
              </p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Core Values (Grid with Hover Cards) */}
      <section className="bg-slate-50 dark:bg-slate-900 py-32 mb-32 border-y border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-[0.2em] mb-4">
              What Drives Us
            </span>
            <h3 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tighter">Our Core Values</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white dark:bg-slate-950 p-8 rounded-[2rem] shadow-lg shadow-slate-200/40 dark:shadow-none border border-slate-100 dark:border-slate-800 hover:border-amber-400 dark:hover:border-amber-500/50 transition-all group hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-slate-50 dark:bg-slate-900 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-amber-50 dark:group-hover:bg-amber-900/20 transition-colors">
                  <v.icon className="h-6 w-6 text-slate-400 group-hover:text-amber-500 transition-colors" />
                </div>
                <h4 className="text-xl font-black text-slate-900 dark:text-white mb-4">{v.title}</h4>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us & Timeline Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          
          {/* Why Choose Us Column */}
          <div className="sticky top-32">
            <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase tracking-[0.2em] mb-4">
              The E-Lawyers Difference
            </span>
            <h3 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-8 tracking-tighter">Why Choose E-Lawyers?</h3>
            <p className="text-lg text-slate-500 dark:text-slate-400 font-medium mb-10 leading-relaxed">
              We stand beside you as a reliable professional partner committed to protecting your interests and supporting your success.
            </p>
            
            <div className="space-y-6">
              {whyChooseUs.map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <CheckCircle2 className="h-6 w-6 text-emerald-500 shrink-0" />
                  <div>
                    <span className="font-black text-slate-900 dark:text-white block mb-1">{item.title}</span>
                    <span className="text-sm font-medium text-slate-500 dark:text-slate-400">{item.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline Column */}
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-[0.2em] mb-4">
              Our Journey
            </span>
            <h3 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-12 tracking-tighter">A Legacy of Excellence</h3>
            
            <div className="relative pl-8 md:pl-0">
              {/* Vertical line */}
              <div className="absolute left-[39px] md:left-[19px] top-4 bottom-4 w-0.5 bg-slate-100 dark:bg-slate-800" />
              
              <div className="space-y-12">
                {milestones.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="relative flex items-start gap-8"
                  >
                    <div className="absolute left-0 md:-left-5 w-10 h-10 bg-white dark:bg-slate-950 rounded-full border-4 border-slate-100 dark:border-slate-800 flex items-center justify-center shrink-0 z-10 shadow-sm">
                      <div className="w-3 h-3 bg-blue-600 rounded-full" />
                    </div>
                    
                    <div className="flex-1 ml-6 md:ml-10">
                      <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-xl shadow-slate-200/40 dark:shadow-none border border-slate-100 dark:border-slate-800 group hover:border-blue-500/50 transition-colors">
                        <span className="text-xs font-black text-blue-600 uppercase tracking-[0.2em] mb-3 block">{m.year}</span>
                        <h4 className="text-xl font-black text-slate-900 dark:text-white mb-3 group-hover:text-blue-600 transition-colors">{m.title}</h4>
                        <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed">{m.desc}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
          
        </div>
      </section>

      {/* Accounticca × E-Lawyers Strategic Ecosystem Partnership */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-32">

        {/* Badge + Title + Intro */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-amber-100 to-blue-100 border border-amber-200 text-slate-700 text-[10px] font-black uppercase tracking-[0.2em] mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            Strategic Ecosystem Partnership
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter mb-4 leading-tight"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-amber-400">Accounticca</span>
            <span className="text-slate-300 mx-4">&times;</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-blue-500">E-Lawyers</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl font-bold text-slate-700 mb-4"
          >
            Building Stronger Businesses Through Integrated Advisory
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-base text-slate-500 max-w-3xl mx-auto font-medium leading-relaxed"
          >
            In today's rapidly evolving business environment, companies require more than individual professional services. Growth, compliance, financial planning, and legal protection are deeply connected — and every major business decision carries both financial and legal implications.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base text-slate-500 max-w-3xl mx-auto font-medium leading-relaxed mt-4"
          >
            To address this growing need, Accounticca and E-Lawyers have established a strategic ecosystem partnership that brings together business advisory, financial intelligence, legal expertise, and regulatory compliance under one unified platform.
          </motion.p>
        </div>

        {/* A New Era — 4 pillars */}
        <div className="flex flex-wrap justify-center gap-3 mb-20">
          {[
            { label: "Business Strategy", icon: Lightbulb, color: "bg-amber-50 border-amber-200 text-amber-700" },
            { label: "Financial Intelligence", icon: BarChart3, color: "bg-emerald-50 border-emerald-200 text-emerald-700" },
            { label: "Legal Expertise", icon: Scale, color: "bg-blue-50 border-blue-200 text-blue-700" },
            { label: "Regulatory Compliance", icon: Shield, color: "bg-indigo-50 border-indigo-200 text-indigo-700" },
          ].map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className={`flex items-center gap-2 px-6 py-3 rounded-full border font-black text-sm ${p.color}`}
            >
              <p.icon className="h-4 w-4" />
              {p.label}
            </motion.div>
          ))}
        </div>

        {/* Accounticca + E-Lawyers side by side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">

          {/* About Accounticca */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-amber-50 rounded-[2.5rem] p-10 border border-amber-100"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-amber-200">
                <BarChart3 className="h-7 w-7 text-white" />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-600">About</span>
                <h3 className="text-2xl font-black text-slate-900 leading-tight">Accounticca</h3>
                <span className="text-xs font-semibold text-slate-500">Business &amp; Financial Advisory Practice</span>
              </div>
            </div>
            <p className="text-slate-600 font-medium leading-relaxed mb-8 text-sm">
              Accounticca focuses on helping organizations improve financial performance, strengthen internal systems, and develop sustainable growth strategies through strategic analysis and financial expertise.
            </p>
            <div className="space-y-4">
              {[
                { title: "Strategic Planning & Market Validation", desc: "Business opportunities, market potential, revenue models, growth pathways, and competitive positioning.", icon: Target },
                { title: "Financial Modeling & Growth Strategy", desc: "Financial forecasting, investment planning, business valuation, and revenue optimization.", icon: TrendingUp },
                { title: "Fractional CFO & Financial Governance", desc: "Financial reporting, budget planning, performance analysis, and cash flow management.", icon: PieChart },
                { title: "Business Process Optimization & Automation", desc: "Operational workflows, internal processes, technology adoption, and business scalability.", icon: Layers },
              ].map((s, i) => (
                <div key={i} className="flex items-start gap-4 bg-white rounded-2xl p-5 border border-amber-100 hover:border-amber-300 transition-colors group">
                  <div className="w-9 h-9 bg-amber-100 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-amber-200 transition-colors">
                    <s.icon className="h-4 w-4 text-amber-600" />
                  </div>
                  <div>
                    <span className="font-black text-slate-900 text-sm block mb-1">{s.title}</span>
                    <span className="text-xs text-slate-500 font-medium leading-relaxed">{s.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* About E-Lawyers */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-blue-50 rounded-[2.5rem] p-10 border border-blue-100"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-blue-200">
                <Scale className="h-7 w-7 text-white" />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600">About</span>
                <h3 className="text-2xl font-black text-slate-900 leading-tight">E-Lawyers</h3>
                <span className="text-xs font-semibold text-slate-500">Legal &amp; Compliance Practice</span>
              </div>
            </div>
            <p className="text-slate-600 font-medium leading-relaxed mb-8 text-sm">
              E-Lawyers provides comprehensive legal and corporate compliance support, helping businesses operate within regulatory frameworks while protecting their interests with experienced legal professionals.
            </p>
            <div className="space-y-4">
              {[
                { title: "Corporate Incorporation & RJSC Compliance", desc: "Company registration, RJSC filings, corporate documentation, and annual compliance requirements.", icon: Building },
                { title: "Commercial Contracts & Agreements", desc: "Business agreements, partnership contracts, vendor documentation, and commercial negotiations.", icon: FileText },
                { title: "Corporate Tax & VAT Advisory", desc: "Corporate tax compliance, VAT matters, regulatory obligations, and tax planning structures.", icon: Calculator },
                { title: "Foreign Investment & BIDA Advisory", desc: "BIDA approval, foreign investment structuring, and business expansion requirements.", icon: Globe },
                { title: "Intellectual Property Protection", desc: "Trademark registration, IP protection, brand security, and legal ownership management.", icon: Landmark },
              ].map((s, i) => (
                <div key={i} className="flex items-start gap-4 bg-white rounded-2xl p-5 border border-blue-100 hover:border-blue-300 transition-colors group">
                  <div className="w-9 h-9 bg-blue-100 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-blue-200 transition-colors">
                    <s.icon className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <span className="font-black text-slate-900 text-sm block mb-1">{s.title}</span>
                    <span className="text-xs text-slate-500 font-medium leading-relaxed">{s.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

        {/* Power of One Ecosystem */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-black uppercase tracking-[0.2em] mb-4">
              The Power of One Unified Ecosystem
            </span>
            <h3 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tighter mb-4">
              Complete Business Support Through One Advisory Relationship
            </h3>
            <p className="text-slate-500 max-w-2xl mx-auto font-medium text-sm">
              Businesses no longer need to coordinate multiple disconnected service providers.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Strategic Support", desc: "Business planning, market analysis, and growth direction.", icon: Target, color: "from-amber-500 to-orange-500" },
              { title: "Financial Intelligence", desc: "Financial systems, forecasting, and performance improvement.", icon: BarChart3, color: "from-emerald-500 to-teal-600" },
              { title: "Legal Protection", desc: "Corporate compliance, contracts, and regulatory guidance.", icon: Shield, color: "from-blue-600 to-indigo-600" },
              { title: "Growth Enablement", desc: "Expansion planning, investment readiness, and operational improvement.", icon: TrendingUp, color: "from-purple-600 to-violet-600" },
            ].map((b, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-lg shadow-slate-100/70 hover:-translate-y-1 transition-transform group text-center"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${b.color} rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform shadow-lg`}>
                  <b.icon className="h-6 w-6 text-white" />
                </div>
                <h4 className="text-lg font-black text-slate-900 mb-3">{b.title}</h4>
                <p className="text-slate-500 text-sm font-medium leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Who Can Benefit */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-blue-600 text-[10px] font-black uppercase tracking-[0.2em] mb-4">
              Who Can Benefit
            </span>
            <h3 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tighter">
              Built for Every Stage of Business
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Startups",
                icon: Lightbulb,
                color: "from-amber-500 to-orange-500",
                items: ["Company formation support", "Business model validation", "Financial planning", "Legal foundation setup"]
              },
              {
                title: "Small & Medium Enterprises",
                icon: Building,
                color: "from-emerald-500 to-teal-500",
                items: ["Growth strategy", "Accounting systems", "Compliance management", "Operational improvement"]
              },
              {
                title: "Established Companies",
                icon: Briefcase,
                color: "from-blue-600 to-indigo-600",
                items: ["Corporate restructuring", "Expansion planning", "Tax strategy", "Governance improvement"]
              },
              {
                title: "Foreign Investors",
                icon: Globe,
                color: "from-purple-600 to-violet-600",
                items: ["Investment advisory", "Regulatory approvals", "Business setup support", "Compliance management"]
              },
            ].map((a, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-[2rem] border border-slate-100 shadow-lg shadow-slate-100/70 overflow-hidden hover:-translate-y-1 transition-transform group"
              >
                <div className={`bg-gradient-to-br ${a.color} p-6`}>
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4">
                    <a.icon className="h-6 w-6 text-white" />
                  </div>
                  <h4 className="text-xl font-black text-white leading-tight">{a.title}</h4>
                </div>
                <div className="p-6">
                  <ul className="space-y-2">
                    {a.items.map((item, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Why Integrated Advisory Matters */}
        <div className="bg-slate-900 rounded-[2.5rem] p-12 mb-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-72 h-72 bg-blue-500/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-56 h-56 bg-amber-500/10 rounded-full blur-[60px] translate-y-1/2 -translate-x-1/4" />
          <div className="relative z-10">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-slate-300 text-[10px] font-black uppercase tracking-[0.2em] mb-4">Why It Matters</span>
              <h3 className="text-3xl md:text-4xl font-black text-white tracking-tighter">Why Integrated Advisory Matters</h3>
              <p className="text-slate-400 mt-4 font-medium text-sm max-w-xl mx-auto">
                By connecting these disciplines, Accounticca and E-Lawyers help businesses approach challenges with a complete perspective.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { text: "A financial decision can create legal consequences.", icon: BarChart3, color: "text-amber-400" },
                { text: "A legal decision can affect business strategy.", icon: Scale, color: "text-blue-400" },
                { text: "A growth decision requires financial preparation.", icon: TrendingUp, color: "text-emerald-400" },
              ].map((p, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex flex-col items-center text-center gap-4 bg-white/5 rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-colors"
                >
                  <p.icon className={`h-8 w-8 ${p.color}`} />
                  <p className="text-slate-300 font-semibold text-base leading-relaxed">{p.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Closing Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-gradient-to-r from-amber-500 via-orange-500 to-blue-600 rounded-[2.5rem] p-14 text-center overflow-hidden"
        >
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_50%,white,transparent_70%)]" />
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/3 translate-x-1/3" />
          <div className="relative z-10">
            <Handshake className="h-10 w-10 text-white mx-auto mb-4 opacity-90" />
            <h3 className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-4">
              ACCOUNTICCA &times; E-LAWYERS
            </h3>
            <p className="text-white/90 text-xl font-bold mb-2">Complete Business Support. One Ecosystem.</p>
            <p className="text-white/75 text-base font-medium">Where Business Strategy Meets Legal Excellence.</p>
            <div className="flex justify-center gap-4 mt-8 flex-wrap">
              <span className="px-6 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white font-black text-sm border border-white/20">Build.</span>
              <span className="px-6 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white font-black text-sm border border-white/20">Comply.</span>
              <span className="px-6 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white font-black text-sm border border-white/20">Grow.</span>
            </div>
          </div>
        </motion.div>

      </section>

      {/* Premium CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-32">
        <div className="relative bg-slate-900 rounded-[3rem] overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-slate-900/90"></div>
          
          <div className="relative z-10 p-12 md:p-20 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="text-center md:text-left flex-1">
              <Building className="h-12 w-12 text-amber-400 mb-6 mx-auto md:mx-0" />
              <h3 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tighter">Ready to Work With Us?</h3>
              <p className="text-slate-300 text-lg font-medium max-w-xl leading-relaxed">
                Let our experienced team guide you through every legal challenge with clarity, confidence, and unparalleled expertise.
              </p>
            </div>
            
            <div className="shrink-0">
              <button
                onClick={() => navigate('/contact')}
                className="group flex items-center gap-4 px-8 py-5 bg-white text-slate-900 rounded-2xl font-black hover:bg-slate-50 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1"
              >
                BOOK CONSULTATION
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white group-hover:translate-x-1 transition-transform">
                  <ArrowRight className="h-4 w-4" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
