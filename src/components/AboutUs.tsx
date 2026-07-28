import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Scale, Shield, Users, Award, CheckCircle2, Target, Eye, Briefcase, Building, Star, ChevronRight, ArrowRight } from 'lucide-react';

const AboutUs: React.FC = () => {
  const navigate = useNavigate();
  const stats = [
    { label: "Years of Excellence", value: "15+", icon: Award },
    { label: "Satisfied Clients", value: "1,200+", icon: Users },
    { label: "Cases Won", value: "98%", icon: CheckCircle2 },
    { label: "Legal Experts", value: "30+", icon: Briefcase },
  ];

  const values = [
    { icon: Scale, title: "Integrity", desc: "We uphold the highest ethical standards in every client engagement and legal proceeding." },
    { icon: Shield, title: "Confidentiality", desc: "Your sensitive information is protected by strict attorney-client privilege protocols." },
    { icon: Target, title: "Excellence", desc: "We pursue the best possible outcomes with precision, rigor, and strategic thinking." },
    { icon: Users, title: "Client-Centricity", desc: "Your goals are our mission. We tailor every strategy around your unique situation." },
  ];

  const milestones = [
    { year: "2009", title: "Founded in Dhaka", desc: "Established with a vision to modernize legal consultancy in Bangladesh." },
    { year: "2013", title: "Corporate Division Launched", desc: "Expanded into full-scale corporate law, M&A, and foreign investment advisory." },
    { year: "2018", title: "1,000+ Clients Served", desc: "Reached a major milestone serving over 1,000 businesses nationwide." },
    { year: "2022", title: "Digital Legal Platform", desc: "Launched E-Lawyers ERP — our proprietary client management and legal portal." },
    { year: "2026", title: "Today", desc: "A full-service legal and business consultancy firm trusted by leading enterprises." },
  ];

  return (
    <div className="bg-white dark:bg-slate-950 min-h-screen">
      
      {/* Premium Hero Section */}
      <section className="relative py-28 md:py-36 overflow-hidden">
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
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-indigo-300">Legal & Business Consultancy Firm</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl/8 text-slate-300 max-w-3xl mx-auto font-light opacity-90 mb-10"
          >
            E-Lawyers provides comprehensive legal, corporate, and tax solutions crafted for modern business needs.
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
                To provide accessible, reliable, and outcome-driven legal services that help our clients navigate Bangladesh's complex legal landscape — with confidence, clarity, and competitive advantage.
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
                To be the most trusted and innovative legal consultancy in South Asia — setting the standard for transparent, technology-driven, and client-first legal practice.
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
            <h3 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-8 tracking-tighter">What Sets Us Apart</h3>
            <p className="text-lg text-slate-500 dark:text-slate-400 font-medium mb-10 leading-relaxed">
              We don't just interpret the law; we use it as a strategic tool to protect your interests and propel your business forward.
            </p>
            
            <div className="space-y-6">
              {[
                { title: "Deep Local Expertise", desc: "Unmatched knowledge of Bangladesh's regulatory frameworks." },
                { title: "Multidisciplinary Team", desc: "Lawyers, tax advisors, and business consultants under one roof." },
                { title: "Technology-Driven", desc: "Proprietary ERP platform for seamless client communication." },
                { title: "Transparent Fees", desc: "Clear, upfront pricing with no hidden charges — ever." },
              ].map((item, i) => (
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
