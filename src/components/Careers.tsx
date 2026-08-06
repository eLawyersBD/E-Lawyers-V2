import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Helmet } from 'react-helmet-async';
import { Briefcase, MapPin, Clock, ChevronRight, Mail, ExternalLink, X, CheckCircle2, Upload, Send, User, Phone, FileText, Loader2, Users, Star, ArrowRight } from 'lucide-react';
import { jobOpenings, JobOpening } from '../data';
import TextInput from './TextInput';

const Careers: React.FC = () => {
  const [selectedJob, setSelectedJob] = useState<JobOpening | null>(null);
  const [showAppForm, setShowAppForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    jobTitle: '',
    location: '',
    experience: '',
    resume: null as File | null
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData(prev => ({ ...prev, resume: e.target.files![0] }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setSubmitSuccess(true);
      setTimeout(() => {
        setSubmitSuccess(false);
        setShowAppForm(false);
        setSelectedJob(null);
        setFormData({ name: '', email: '', phone: '', jobTitle: '', location: '', experience: '', resume: null });
      }, 3000);
    } catch (error) {
      console.error('Submission failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-950 min-h-screen">
      <Helmet>
        <title>Careers at E-Lawyers | Legal & Consultancy Jobs in Bangladesh</title>
        <meta name="description" content="Join E-Lawyers — Bangladesh's premier legal and business consultancy firm. Explore exciting career opportunities for lawyers, tax consultants, RJSC experts, and accountants in Dhaka." />
        <meta name="keywords" content="legal jobs Bangladesh, lawyer jobs Dhaka, tax consultant jobs Bangladesh, RJSC jobs, law firm careers Bangladesh, E-Lawyers careers" />
        <link rel="canonical" href="https://elawyersbd.com/careers" />
        <meta property="og:title" content="Careers at E-Lawyers | Legal & Consultancy Jobs in Bangladesh" />
        <meta property="og:description" content="Build your legal career with E-Lawyers. We're hiring talented lawyers, tax advisors, and consultants across Dhaka, Bangladesh." />
        <meta property="og:url" content="https://elawyersbd.com/careers" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://elawyersbd.com/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Careers at E-Lawyers Bangladesh" />
        <meta name="twitter:description" content="Join E-Lawyers — an exciting opportunity to grow your legal and consultancy career in Bangladesh's top law firm." />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BreadcrumbList",
              "@id": "https://elawyersbd.com/careers/#breadcrumb",
              "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://elawyersbd.com/" },
                { "@type": "ListItem", "position": 2, "name": "Careers", "item": "https://elawyersbd.com/careers" }
              ]
            },
            ...jobOpenings.map(job => ({
              "@type": "JobPosting",
              "@id": `https://elawyersbd.com/careers/#job-${job.id}`,
              "title": job.title,
              "description": job.description,
              "datePosted": "2026-05-30",
              "validThrough": "2026-12-31",
              "employmentType": job.type === 'Full-time' ? 'FULL_TIME' : 'PART_TIME',
              "hiringOrganization": {
                "@type": "Organization",
                "name": "E-Lawyers",
                "sameAs": "https://elawyersbd.com",
                "logo": "https://i.ibb.co/k6yL8s4X/Logo-E-Layers-03.png"
              },
              "jobLocation": {
                "@type": "Place",
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "G-5, BTI Centara Grand, 144-144/1 Green Road, Panthapath",
                  "addressLocality": "Dhaka",
                  "postalCode": "1205",
                  "addressCountry": "BD"
                }
              }
            }))
          ]
        })}</script>
      </Helmet>
      
      {/* Premium Hero Section */}
      <section className="relative h-[54vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.05 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2000" 
            alt="Team collaboration" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-white dark:to-slate-950"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 rounded-full bg-blue-500/10 backdrop-blur-md border border-blue-400/20 text-blue-400 text-xs font-black uppercase tracking-[0.2em]">
              Join E-Lawyers
            </span>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter leading-tight">
              Build Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Legacy</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto font-medium leading-relaxed opacity-90 mb-10">
              Help us redefine legal and financial consultancy in Bangladesh. We're looking for passionate, driven individuals to join our growing firm.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20 pb-32">
        
        {/* Job Listings */}
        <div className="space-y-6">
          {jobOpenings.map((job, index) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedJob(selectedJob?.id === job.id ? null : job)}
              className={`bg-white dark:bg-slate-900 rounded-[2rem] p-8 shadow-xl shadow-slate-200/40 dark:shadow-none border transition-all cursor-pointer group overflow-hidden relative ${selectedJob?.id === job.id ? 'border-blue-500' : 'border-slate-100 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-500/50'}`}
            >
              {selectedJob?.id === job.id && (
                <div className="absolute top-0 left-0 w-1.5 h-full bg-blue-600"></div>
              )}
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                <div className="flex-1">
                  <h3 className={`text-2xl font-black transition-colors mb-4 ${selectedJob?.id === job.id ? 'text-blue-600 dark:text-blue-400' : 'text-slate-900 dark:text-white group-hover:text-blue-600'}`}>
                    {job.title}
                  </h3>
                  <div className="flex flex-wrap gap-3 text-xs font-bold uppercase tracking-widest">
                    <span className="flex items-center gap-1.5 px-4 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-slate-600 dark:text-slate-400">
                      <MapPin size={14} className="text-blue-500" />
                      {job.location || 'Dhaka, BD'}
                    </span>
                    <span className="flex items-center gap-1.5 px-4 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-slate-600 dark:text-slate-400">
                      <Clock size={14} className="text-blue-500" />
                      {job.type}
                    </span>
                    <span className="flex items-center gap-1.5 px-4 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-slate-600 dark:text-slate-400">
                      <Briefcase size={14} className="text-blue-500" />
                      Legal Dept
                    </span>
                  </div>
                </div>
                
                <div className="shrink-0 flex items-center justify-center w-12 h-12 rounded-full bg-slate-50 dark:bg-slate-800 group-hover:bg-blue-600 group-hover:text-white text-slate-400 transition-colors">
                  <ChevronRight size={20} className={`transition-transform duration-300 ${selectedJob?.id === job.id ? 'rotate-90 text-blue-600 group-hover:text-white' : ''}`} />
                </div>
              </div>

              <AnimatePresence>
                {selectedJob?.id === job.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="pt-10 border-t border-slate-100 dark:border-slate-800 mt-8 space-y-10 cursor-default" onClick={(e) => e.stopPropagation()}>
                      <section>
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Role Overview</h4>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                          {job.description}
                        </p>
                      </section>

                      <section>
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Core Requirements</h4>
                        <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
                          {job.requirements.map((req, i) => (
                            <li key={i} className="flex items-start gap-3 text-slate-600 dark:text-slate-300 font-medium">
                              <CheckCircle2 size={18} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                              {req}
                            </li>
                          ))}
                        </ul>
                      </section>

                      <section className="bg-slate-50 dark:bg-slate-800/50 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800">
                        <h4 className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em] mb-4">Application Process</h4>
                        <p className="text-slate-700 dark:text-slate-300 font-medium leading-relaxed mb-8">
                          {job.instructions}
                        </p>
                        <div className="flex flex-wrap gap-4">
                          <button 
                            onClick={() => {
                              setShowAppForm(true);
                              setFormData(prev => ({ 
                                ...prev, 
                                jobTitle: job.title,
                                location: job.location || ''
                              }));
                            }}
                            className="flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-2xl font-black hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 hover:-translate-y-1"
                          >
                            <Send size={18} />
                            APPLY NOW
                          </button>
                          {job.email && (
                            <a 
                              href={`mailto:${job.email}?subject=Application for ${job.title}`}
                              className="flex items-center gap-2 bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-2 border-slate-200 dark:border-slate-700 px-8 py-4 rounded-2xl font-black hover:bg-slate-50 dark:hover:bg-slate-800 transition-all hover:-translate-y-1"
                            >
                              <Mail size={18} />
                              APPLY VIA EMAIL
                            </a>
                          )}
                        </div>
                      </section>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Benefits Section */}
        <div className="mt-32">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase tracking-[0.2em] mb-4">
              Perks & Benefits
            </span>
            <h3 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">Why Work With Us</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-slate-900 p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/40 dark:shadow-none border border-slate-100 dark:border-slate-800 text-center group hover:-translate-y-2 transition-transform">
              <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Star size={28} />
              </div>
              <h4 className="text-xl font-black text-slate-900 dark:text-white mb-4">Growth Opportunities</h4>
              <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                We invest in our people with continuous learning and clear career progression paths.
              </p>
            </div>
            <div className="bg-white dark:bg-slate-900 p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/40 dark:shadow-none border border-slate-100 dark:border-slate-800 text-center group hover:-translate-y-2 transition-transform">
              <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Users size={28} />
              </div>
              <h4 className="text-xl font-black text-slate-900 dark:text-white mb-4">Collaborative Culture</h4>
              <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                Work alongside industry experts in a highly supportive and dynamic environment.
              </p>
            </div>
            <div className="bg-white dark:bg-slate-900 p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/40 dark:shadow-none border border-slate-100 dark:border-slate-800 text-center group hover:-translate-y-2 transition-transform">
              <div className="w-16 h-16 bg-purple-50 dark:bg-purple-900/20 text-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Clock size={28} />
              </div>
              <h4 className="text-xl font-black text-slate-900 dark:text-white mb-4">Work-Life Balance</h4>
              <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                We deeply value well-being and offer flexible arrangements to help you thrive.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Application Form Modal */}
      <AnimatePresence>
        {showAppForm && selectedJob && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAppForm(false)}
              className="absolute inset-0 bg-slate-900/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white dark:bg-slate-900 w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh] border border-slate-100 dark:border-slate-800"
            >
              <div className="p-8 border-b border-slate-100 dark:border-slate-800 flex justify-between items-start bg-slate-50 dark:bg-slate-800/50">
                <div>
                  <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-3">
                    Apply for {selectedJob.title}
                  </h2>
                  <div className="flex flex-wrap gap-3 text-xs font-bold uppercase tracking-widest text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <MapPin size={14} className="text-blue-500" />
                      {selectedJob.location || 'Dhaka, BD'}
                    </span>
                  </div>
                </div>
                <button 
                  onClick={() => setShowAppForm(false)}
                  className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full transition-colors bg-white dark:bg-slate-800 shadow-sm"
                >
                  <X size={20} className="text-slate-400" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8">
                <form onSubmit={handleSubmit} className="space-y-8">
                  {submitSuccess ? (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-16"
                    >
                      <div className="w-24 h-24 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-8">
                        <CheckCircle2 size={48} />
                      </div>
                      <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-4">Application Sent!</h3>
                      <p className="text-slate-500 dark:text-slate-400 font-medium">Thank you for applying. We'll review your profile and get back to you soon.</p>
                    </motion.div>
                  ) : (
                    <>
                      <div className="grid sm:grid-cols-2 gap-8">
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Full Name</label>
                          <input 
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            type="text" 
                            className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold placeholder:text-slate-300 dark:placeholder:text-slate-600" 
                            placeholder="John Doe" 
                            required 
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Email Address</label>
                          <input 
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            type="email" 
                            className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold placeholder:text-slate-300 dark:placeholder:text-slate-600" 
                            placeholder="john@example.com" 
                            required 
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-8">
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Phone Number</label>
                          <input 
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            type="tel" 
                            className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold placeholder:text-slate-300 dark:placeholder:text-slate-600" 
                            placeholder="+880 1..." 
                            required 
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Resume / CV</label>
                          <div 
                            onClick={() => fileInputRef.current?.click()}
                            className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-dashed border-slate-200 dark:border-slate-700 hover:border-blue-500 rounded-2xl cursor-pointer transition-all flex items-center justify-between"
                          >
                            <span className="text-sm font-bold text-slate-500 truncate">
                              {formData.resume ? formData.resume.name : 'Upload PDF or Word Doc'}
                            </span>
                            <Upload size={18} className="text-blue-500 shrink-0" />
                          </div>
                          <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            className="hidden"
                            accept=".pdf,.doc,.docx"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Relevant Experience</label>
                        <textarea
                          required
                          name="experience"
                          value={formData.experience}
                          onChange={handleInputChange}
                          rows={4}
                          placeholder="Briefly describe your relevant experience..."
                          className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none font-bold placeholder:text-slate-300 dark:placeholder:text-slate-600"
                        />
                      </div>

                      <div className="pt-4 flex gap-4">
                        <button
                          type="button"
                          onClick={() => setShowAppForm(false)}
                          className="px-8 py-4 rounded-2xl font-black text-slate-600 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 transition-all"
                        >
                          CANCEL
                        </button>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-2xl font-black hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 disabled:opacity-70 disabled:hover:translate-y-0 hover:-translate-y-1"
                        >
                          {isSubmitting ? (
                            <Loader2 size={20} className="animate-spin" />
                          ) : (
                            <>
                              <Send size={18} />
                              SUBMIT APPLICATION
                            </>
                          )}
                        </button>
                      </div>
                    </>
                  )}
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Careers;
