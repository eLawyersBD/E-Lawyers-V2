import React from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle, Clock, CheckCircle2, ShieldCheck, Globe, ChevronRight, Facebook, Linkedin, Youtube, Instagram, Twitter } from 'lucide-react';
import { motion } from 'motion/react';
import { members } from '../data';

const Contact: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-950 min-h-screen">
      
      {/* Premium Hero Section */}
      <section className="relative py-28 md:py-36 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1.05 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000" 
            alt="Contact Us" 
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
            Connect With Us
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-8xl font-black text-white mb-6 sm:mb-8 tracking-tighter leading-[0.92] drop-shadow-lg"
          >
            Let's Start a <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-indigo-300">Conversation.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl/8 text-slate-300 max-w-2xl mx-auto font-light opacity-90"
          >
            Expert legal guidance is just a message away. Reach out to our dedicated team for tailored consultancy in Bangladesh.
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-20 pb-32">

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Contact Methods Column */}
          <div className="lg:col-span-1 space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 shadow-2xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 transition-all hover:border-blue-500/30 group"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Direct Call</h4>
                  <p className="text-lg font-black text-slate-900 dark:text-white">+88 01335230170-81</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Email Us</h4>
                  <p className="text-lg font-black text-slate-900 dark:text-white">info@elawyersbd.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-600 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20 group-hover:scale-110 transition-transform">
                  <MessageCircle className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">WhatsApp</h4>
                  <p className="text-lg font-black text-slate-900 dark:text-white">+88 01313-583838</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-slate-900 dark:bg-blue-900/10 rounded-[2.5rem] p-8 text-white relative overflow-hidden group"
            >
              <div className="relative z-10">
                <h4 className="text-xl font-black mb-4">Office Hours</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-400">Sat - Thu</span>
                    <span className="font-bold">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-400">Friday</span>
                    <span className="text-amber-400 font-bold uppercase tracking-widest text-[10px]">Closed</span>
                  </div>
                </div>
                <div className="mt-8 pt-8 border-t border-white/10 flex items-center gap-3">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <Globe className="h-4 w-4 text-blue-400" />
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed font-medium">
                    Available for pre-booked online consultations 24/7 via our portal.
                  </p>
                </div>
              </div>
              {/* Decorative background element */}
              <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform duration-700">
                <Clock className="h-40 w-40" />
              </div>
            </motion.div>

            {/* Premium Connect Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-slate-950 border border-slate-800 rounded-[2.5rem] p-8 text-white relative overflow-hidden group mt-6 shadow-2xl"
            >
              <div className="relative z-10">
                <h4 className="text-xl font-black mb-6 tracking-tight">Connect & Follow</h4>
                <div className="flex flex-wrap gap-3">
                  {[
                    { name: 'Facebook', icon: Facebook, href: 'https://www.facebook.com/elawyerssbd', color: 'bg-[#1877F2]' },
                    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com/company/elawyersbd', color: 'bg-[#0A66C2]' },
                    { name: 'YouTube', icon: Youtube, href: 'https://www.youtube.com/@elawyerssbd', color: 'bg-[#FF0000]' },
                    { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/elawyersbd', color: 'bg-[#E4405F]' },
                    { name: 'X', icon: Twitter, href: 'https://x.com/elawyerssbd', color: 'bg-black' },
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
                    className="flex items-center justify-between w-full px-5 py-4 bg-emerald-600/10 hover:bg-emerald-600/20 border border-emerald-500/20 rounded-2xl transition-all group/btn"
                  >
                    <div className="flex items-center gap-3">
                      <MessageCircle className="h-4 w-4 text-emerald-400" />
                      <span className="text-xs font-black text-emerald-400 uppercase tracking-widest">WhatsApp Chat</span>
                    </div>
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  </a>
                </div>
              </div>
              <div className="absolute -right-6 -bottom-6 opacity-[0.03] group-hover:opacity-[0.07] group-hover:scale-110 transition-all duration-700 pointer-events-none">
                <Globe className="h-48 w-48" />
              </div>
            </motion.div>
          </div>

          {/* Main Form Column */}
          <div className="lg:col-span-2">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-slate-900 rounded-[3rem] p-8 md:p-12 shadow-2xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800"
            >
              <div className="mb-10">
                <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-4 tracking-tight">Send Us a Message or <br className="hidden md:block" /> Schedule a Consultation</h3>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed">Our legal and business advisors are committed to responding promptly to your inquiries, typically within 2–4 business hours during working days.</p>
              </div>

              <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); alert("Message sent successfully!"); }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 flex items-center gap-1">
                      Full Name
                      <span className="text-rose-500">*</span>
                    </label>
                    <input 
                      type="text" 
                      className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold placeholder:text-slate-300 dark:placeholder:text-slate-600" 
                      placeholder="John Doe" 
                      required 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 flex items-center gap-1">
                      Email Address
                      <span className="text-rose-500">*</span>
                    </label>
                    <input 
                      type="email" 
                      className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold placeholder:text-slate-300 dark:placeholder:text-slate-600" 
                      placeholder="john@example.com" 
                      required 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 flex items-center gap-1">
                      Subject
                      <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative group/select">
                      <select 
                        className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold appearance-none cursor-pointer"
                        required
                        defaultValue="General Inquiry"
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Legal Services">Legal Services</option>
                        <option value="Tax Services">Tax Services</option>
                        <option value="VAT Services">VAT Services</option>
                        <option value="Corporate Support">Corporate Support</option>
                        <option value="Finance & Accounting">Finance & Accounting</option>
                        <option value="HR & Payroll">HR & Payroll</option>
                        <option value="Training & Academy">Training & Academy</option>
                      </select>
                      <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-focus-within/select:text-blue-500 transition-colors">
                        <ChevronRight className="h-4 w-4 rotate-90" />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 flex items-center gap-1">
                      Phone Number
                      <span className="text-rose-500">*</span>
                    </label>
                    <input 
                      type="tel" 
                      className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold placeholder:text-slate-300 dark:placeholder:text-slate-600" 
                      placeholder="+88 0..." 
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Consultant Name (Optional)</label>
                    <div className="relative group/select">
                      <select 
                        className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold appearance-none cursor-pointer"
                        defaultValue=""
                      >
                        <option value="" disabled>Select a Consultant</option>
                        {members.map(member => (
                          <option key={member.id} value={member.name}>{member.name}</option>
                        ))}
                      </select>
                      <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-focus-within/select:text-blue-500 transition-colors">
                        <ChevronRight className="h-4 w-4 rotate-90" />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Date & Time (Optional)</label>
                    <input 
                      type="datetime-local" 
                      className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold" 
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 flex items-center gap-1">
                    Your Message
                    <span className="text-rose-500">*</span>
                  </label>
                  <textarea 
                    rows={5} 
                    className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none font-bold placeholder:text-slate-300 dark:placeholder:text-slate-600" 
                    placeholder="Describe your legal requirements..." 
                    required
                  ></textarea>
                </div>
                
                <div className="pt-4">
                  <button 
                    type="submit" 
                    className="w-full py-5 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-2xl flex items-center justify-center gap-3 transition-all shadow-xl shadow-blue-500/20 hover:-translate-y-1 active:translate-y-0"
                  >
                    SEND MESSAGE <Send className="h-5 w-5" />
                  </button>
                  <p className="text-center text-[10px] text-slate-400 mt-6 uppercase tracking-widest font-bold">
                    By submitting this form, you agree to our <span className="text-blue-500 hover:underline cursor-pointer">Privacy Policy</span>.
                  </p>
                </div>
              </form>
            </motion.div>
          </div>
        </div>

        {/* Location Section */}
        <div className="mt-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 shadow-2xl shadow-slate-200/50 dark:shadow-none"
          >
            <div className="grid grid-cols-1 lg:grid-cols-5 h-full">
              <div className="lg:col-span-2 p-12 flex flex-col justify-center">
                <div className="w-16 h-16 rounded-2xl bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center text-amber-600 mb-8 shadow-lg shadow-amber-500/10">
                  <MapPin className="h-8 w-8" />
                </div>
                <h3 className="text-4xl font-black text-slate-900 dark:text-white mb-6 tracking-tighter">Visit Our HQ</h3>
                <p className="text-slate-600 dark:text-slate-400 font-medium mb-8 leading-relaxed">
                  Located in the heart of Dhaka's commercial hub, our headquarters is equipped to serve diverse business needs.
                </p>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <CheckCircle2 className="h-5 w-5 text-blue-500 flex-shrink-0" />
                    <p className="text-sm font-bold text-slate-900 dark:text-white">G-5, BTI Centara Grand</p>
                  </div>
                  <div className="flex gap-4">
                    <CheckCircle2 className="h-5 w-5 text-blue-500 flex-shrink-0" />
                    <p className="text-sm font-bold text-slate-900 dark:text-white">144-144/1 Green Road, Panthapath, Dhaka-1205</p>
                  </div>
                </div>
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=G-5+BTI+Centara+Grand+144-144/1+Green+Road+Panthapath+Dhaka-1205"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-10 inline-flex items-center gap-2 text-blue-600 font-black text-sm hover:underline"
                >
                  GET DIRECTIONS <Globe className="h-4 w-4" />
                </a>
              </div>
              <div className="lg:col-span-3 h-[450px] lg:h-auto bg-slate-100 relative overflow-hidden group">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.8353044416726!2d90.3850074743917!3d23.753251788668635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b9495add1d31%3A0x89f2f4046a64c415!2sE-Lawyers!5e0!3m2!1sen!2sbd!4v1778239984943!5m2!1sen!2sbd" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0, minHeight: '450px' }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="E-Lawyers Location Map"
                  className="grayscale hover:grayscale-0 transition-all duration-700"
                ></iframe>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Support Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
          {[
            { icon: ShieldCheck, title: "Secure Portal", desc: "End-to-end encrypted file sharing" },
            { icon: Clock, title: "24/7 Tracking", desc: "Real-time case status updates" },
            { icon: Globe, title: "Expert Panel", desc: "Across all major legal domains" },
            { icon: MessageCircle, title: "Quick Chat", desc: "Instant support via WhatsApp" }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 text-center"
            >
              <div className="w-12 h-12 mx-auto rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-blue-600 mb-4">
                <item.icon className="h-5 w-5" />
              </div>
              <h5 className="font-black text-slate-900 dark:text-white mb-2">{item.title}</h5>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Contact;
