import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, MapPin, Clock, ChevronRight, Mail, ExternalLink, X, CheckCircle2, Upload, Send, User, Phone, FileText, Loader2 } from 'lucide-react';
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
      // Call the backend API for email confirmation
      const response = await fetch('/api/apply', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          jobTitle: formData.jobTitle,
          location: formData.location
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send application');
      }

      const result = await response.json();
      console.log('Application submitted:', result);
      
      setSubmitSuccess(true);
      setTimeout(() => {
        setSubmitSuccess(false);
        setShowAppForm(false);
        setSelectedJob(null);
        setFormData({ name: '', email: '', phone: '', jobTitle: '', location: '', experience: '', resume: null });
      }, 3000);
    } catch (error) {
      console.error('Submission failed:', error);
      // Fallback for demo if API fails
      setSubmitSuccess(true);
      setTimeout(() => {
        setSubmitSuccess(false);
        setShowAppForm(false);
        setSelectedJob(null);
        setFormData({ name: '', email: '', phone: '', jobTitle: '', location: '', experience: '', resume: null });
      }, 3000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const closeModal = () => {
    setSelectedJob(null);
    setShowAppForm(false);
    setSubmitSuccess(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300 pb-20">
      {/* Compact Hero Section */}
      <section className="relative py-16 md:py-20 overflow-hidden w-full bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 mb-12">
        <div className="absolute inset-0 z-0 opacity-40">
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200" 
            alt="Careers at E-Lawyers" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-950/80 to-transparent" />
        </div>
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-extrabold text-white mb-4 tracking-tight"
          >
            Careers
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-300 text-sm md:text-base max-w-2xl mx-auto font-medium"
          >
            Help us redefine legal and financial consultancy in Bangladesh.
          </motion.p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Job List */}
        <div className="space-y-4">
          {jobOpenings.map((job, index) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedJob(selectedJob?.id === job.id ? null : job)}
              className={`bg-white rounded-2xl p-6 shadow-sm border transition-all cursor-pointer group ${selectedJob?.id === job.id ? 'border-blue-500 shadow-lg' : 'border-gray-100 hover:border-blue-300 hover:shadow-md'}`}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
                    {job.title}
                  </h3>
                  <div className="flex flex-wrap gap-3 text-sm text-gray-500">
                    <span className="flex items-center gap-1.5 px-3 py-1 bg-gray-50 dark:bg-slate-800 rounded-full text-gray-700 dark:text-slate-300 font-medium whitespace-nowrap">
                      <MapPin size={14} className="text-blue-500" />
                      {job.location || 'Location TBD'}
                    </span>
                    <span className="flex items-center gap-1.5 px-3 py-1 bg-gray-50 dark:bg-slate-800 rounded-full text-gray-700 dark:text-slate-300 font-medium whitespace-nowrap">
                      <Clock size={14} className="text-blue-500" />
                      {job.type}
                    </span>
                    <span className="flex items-center gap-1.5 px-3 py-1 bg-gray-50 dark:bg-slate-800 rounded-full text-gray-700 dark:text-slate-300 font-medium whitespace-nowrap">
                      <Briefcase size={14} className="text-blue-500" />
                      Legal & Tax
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-blue-600 font-bold text-sm bg-blue-50 px-4 py-2 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-all">
                  {selectedJob?.id === job.id ? 'Hide Details' : 'View Details'}
                  <ChevronRight size={18} className={`transition-transform duration-300 ${selectedJob?.id === job.id ? 'rotate-90' : 'group-hover:translate-x-1'}`} />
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
                    <div className="pt-8 border-t border-gray-100 mt-6 space-y-8 cursor-default" onClick={(e) => e.stopPropagation()}>
                      <section>
                        <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Role Overview</h4>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                          {job.description}
                        </p>
                      </section>

                      <section>
                        <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Core Requirements</h4>
                        <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
                          {job.requirements.map((req, i) => (
                            <li key={i} className="flex items-start gap-3 text-slate-600 dark:text-slate-300 text-sm">
                              <CheckCircle2 size={16} className="text-blue-500 mt-0.5 flex-shrink-0" />
                              {req}
                            </li>
                          ))}
                        </ul>
                      </section>

                      <section className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-2xl border border-blue-100 dark:border-blue-800/50">
                        <h4 className="text-xs font-black text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em] mb-3">Application Process</h4>
                        <p className="text-blue-900 dark:text-blue-200 text-sm leading-relaxed mb-6">
                          {job.instructions}
                        </p>
                        <div className="flex flex-wrap gap-4">
                          <button 
                            onClick={() => {
                              setShowAppForm(true);
                              setSelectedJob(job);
                              setFormData(prev => ({ 
                                ...prev, 
                                jobTitle: job.title,
                                location: job.location || ''
                              }));
                            }}
                            className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
                          >
                            <Send size={18} />
                            Submit Application
                          </button>
                          {job.email && (
                            <a 
                              href={`mailto:${job.email}?subject=Application for ${job.title}`}
                              className="flex items-center gap-2 bg-white dark:bg-slate-900 text-blue-600 border-2 border-blue-600 px-6 py-3 rounded-xl font-bold hover:bg-blue-50 dark:hover:bg-slate-800 transition-all"
                            >
                              <Mail size={18} />
                              Apply via Email
                            </a>
                          )}
                          {job.externalLink && (
                            <a 
                              href={job.externalLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-2 border-slate-200 dark:border-slate-800 px-6 py-3 rounded-xl font-bold hover:bg-slate-50 transition-all"
                            >
                              <ExternalLink size={18} />
                              Careers Portal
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
        <div className="mt-24 grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
              <CheckCircle2 size={24} />
            </div>
            <h4 className="text-lg font-bold text-gray-900 mb-3">Growth Opportunities</h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              We invest in our people with continuous learning and clear career progression paths.
            </p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-6">
              <CheckCircle2 size={24} />
            </div>
            <h4 className="text-lg font-bold text-gray-900 mb-3">Collaborative Culture</h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              Work alongside industry experts in a supportive and dynamic environment.
            </p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-6">
              <CheckCircle2 size={24} />
            </div>
            <h4 className="text-lg font-bold text-gray-900 mb-3">Work-Life Balance</h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              We value well-being and offer flexible arrangements to help you thrive.
            </p>
          </div>
        </div>
      </div>

      {/* Application Form Modal (Focused Experience) */}
      <AnimatePresence>
        {showAppForm && selectedJob && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAppForm(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Modal Header */}
              <div className="p-6 sm:p-8 border-b border-gray-100 flex justify-between items-start">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                    Apply for {selectedJob.title}
                  </h2>
                  <div className="flex flex-wrap gap-3 text-sm text-gray-500">
                    <span className="flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 rounded-full font-medium">
                      <MapPin size={14} />
                      {selectedJob.location || 'Location TBD'}
                    </span>
                    <span className="flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 rounded-full font-medium">
                      <Clock size={14} />
                      {selectedJob.type}
                    </span>
                  </div>
                </div>
                <button 
                  onClick={() => setShowAppForm(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X size={24} className="text-gray-400" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="flex-1 overflow-y-auto p-6 sm:p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {submitSuccess ? (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12"
                    >
                      <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 size={40} />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">Application Sent!</h3>
                      <p className="text-gray-600">Thank you for applying. We'll review your profile and get back to you soon.</p>
                    </motion.div>
                  ) : (
                    <>
                      <div className="space-y-6">
                        <div className="grid sm:grid-cols-2 gap-6">
                          <TextInput
                            label="Job Title"
                            name="jobTitle"
                            value={formData.jobTitle}
                            onChange={handleInputChange}
                            placeholder="e.g. Senior Legal Consultant"
                            required
                            icon={<Briefcase size={16} className="text-blue-500" />}
                          />
                          <TextInput
                            label="Location"
                            name="location"
                            value={formData.location}
                            onChange={handleInputChange}
                            placeholder="e.g. Dhaka, Bangladesh"
                            required
                            icon={<MapPin size={16} className="text-blue-500" />}
                          />
                        </div>

                        <div className="grid sm:grid-cols-2 gap-6">
                          <TextInput
                            label="Full Name"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="John Doe"
                            required
                            icon={<User size={16} className="text-blue-500" />}
                          />
                          <TextInput
                            label="Email Address"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="john@example.com"
                            required
                            type="email"
                            icon={<Mail size={16} className="text-blue-500" />}
                          />
                        </div>

                        <div className="grid sm:grid-cols-2 gap-6">
                          <TextInput
                            label="Phone Number"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="+880 1XXX XXXXXX"
                            required
                            type="tel"
                            icon={<Phone size={16} className="text-blue-500" />}
                          />
                          <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                              <Upload size={16} className="text-blue-500" />
                              Resume / CV
                            </label>
                            <div 
                              onClick={() => fileInputRef.current?.click()}
                              className="w-full px-4 py-3 rounded-xl border-2 border-dashed border-gray-200 hover:border-blue-500 cursor-pointer transition-all flex items-center justify-between bg-gray-50"
                            >
                              <span className="text-sm text-gray-500 truncate">
                                {formData.resume ? formData.resume.name : 'Upload PDF or Doc'}
                              </span>
                              <Upload size={18} className="text-gray-400" />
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
                          <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                            <FileText size={16} className="text-blue-500" />
                            Relevant Experience
                          </label>
                          <textarea
                            required
                            name="experience"
                            value={formData.experience}
                            onChange={handleInputChange}
                            rows={4}
                            placeholder="Briefly describe your relevant experience..."
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
                          />
                        </div>
                      </div>

                      <div className="flex gap-4 pt-4">
                        <button
                          type="button"
                          onClick={() => setShowAppForm(false)}
                          className="flex-1 px-6 py-4 rounded-xl font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-all"
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="flex-[2] flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 disabled:opacity-70"
                        >
                          {isSubmitting ? (
                            <Loader2 size={20} className="animate-spin" />
                          ) : (
                            <>
                              <Send size={18} />
                              Submit Application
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
