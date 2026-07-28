import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { members } from '../data';
import { QRCodeSVG } from 'qrcode.react';
import { 
  Linkedin, 
  Facebook, 
  Mail, 
  Phone, 
  Calendar, 
  ArrowLeft, 
  Download,
  Share2,
  ExternalLink,
  Briefcase,
  GraduationCap,
  ShieldCheck
} from 'lucide-react';
import { motion } from 'motion/react';

export default function TeamMemberPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const member = members.find((m) => m.id === id);

  if (!member) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-950">
        <div className="text-center p-12 bg-slate-50 dark:bg-slate-900 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-2xl">
          <div className="w-20 h-20 bg-red-50 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShieldCheck className="h-10 w-10 text-red-600" />
          </div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-4">Member not found</h1>
          <button 
            onClick={() => navigate('/our-team')} 
            className="px-8 py-3 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
          >
            Back to Team
          </button>
        </div>
      </div>
    );
  }

  const generateVCard = () => {
    const vcard = `BEGIN:VCARD
VERSION:3.0
FN:${member.name}
TITLE:${member.position}
ORG:E-Lawyers Bangladesh
TEL;TYPE=WORK,VOICE:${member.phone}
EMAIL:${member.email}
URL:https://elawyersbd.com/contact
END:VCARD`;
    const blob = new Blob([vcard], { type: 'text/vcard' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${member.name.replace(/\s+/g, '_')}.vcf`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 pt-32 pb-20 selection:bg-blue-100 selection:text-blue-900 dark:selection:bg-blue-900/30 dark:selection:text-blue-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Button */}
        <motion.button 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate('/our-team')} 
          className="flex items-center gap-2 text-slate-500 dark:text-slate-400 mb-12 hover:text-blue-600 dark:hover:text-blue-400 transition-all font-black uppercase tracking-widest text-xs group"
        >
          <div className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center group-hover:border-blue-600 transition-colors">
            <ArrowLeft className="h-4 w-4" />
          </div>
          Back to Team
        </motion.button>

        <div className="relative">
          {/* Background Decorative Blob */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600/5 blur-[120px] rounded-full pointer-events-none"></div>
          
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            
            {/* Sidebar: Photo & QR */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full lg:w-1/3 sticky top-32"
            >
              <div className="bg-white dark:bg-slate-900 rounded-[3rem] p-6 border border-slate-100 dark:border-slate-800 shadow-2xl relative overflow-hidden group">
                <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden mb-8 relative">
                  <img 
                    src={member.img} 
                    alt={member.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
                    referrerPolicy="no-referrer" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent"></div>
                </div>
                
                <div className="p-8 bg-slate-50 dark:bg-slate-950/50 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 text-center relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4">
                    <Share2 className="h-4 w-4 text-slate-300" />
                  </div>
                  <div className="bg-white p-4 rounded-3xl inline-block shadow-sm mb-4">
                    <QRCodeSVG value={window.location.href} size={140} />
                  </div>
                  <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">Scan to share profile</p>
                </div>
              </div>
            </motion.div>

            {/* Main Content */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="w-full lg:w-2/3"
            >
              <div className="bg-white dark:bg-slate-900 rounded-[3.5rem] p-8 md:p-16 border border-slate-100 dark:border-slate-800 shadow-2xl relative overflow-hidden">
                
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-12 border-b border-slate-100 dark:border-slate-800 pb-12">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-4">
                      <Briefcase className="h-4 w-4 text-blue-600" />
                      <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em]">{member.position}</span>
                    </div>
                    <h1 className="text-5xl md:text-6xl font-black text-slate-900 dark:text-white mb-4 tracking-tighter leading-tight">{member.name}</h1>
                    <div className="flex flex-wrap gap-3">
                      {member.expertise.split(' • ').map((tag, i) => (
                        <span key={i} className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg text-[10px] font-black uppercase tracking-widest border border-blue-100/50 dark:border-blue-800/50">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button 
                    onClick={generateVCard} 
                    className="flex items-center gap-3 px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-xl active:scale-95"
                  >
                    <Download className="h-4 w-4" /> Save Contact
                  </button>
                </div>

                {/* Body Content */}
                <div className="space-y-12">
                  <section>
                    <div className="flex items-center gap-3 mb-6">
                      <GraduationCap className="h-5 w-5 text-slate-400" />
                      <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Professional Background</h3>
                    </div>
                    <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed font-medium italic">
                      "{member.bio}"
                    </p>
                  </section>

                  {/* Contact Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="p-8 bg-slate-50 dark:bg-slate-950/50 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 group hover:border-blue-500/30 transition-all">
                      <div className="w-10 h-10 bg-white dark:bg-slate-900 rounded-xl flex items-center justify-center mb-4 shadow-sm">
                        <Mail className="h-5 w-5 text-blue-600" />
                      </div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Email Address</p>
                      <button onClick={() => navigate('/contact')} className="text-lg font-black text-slate-900 dark:text-white hover:text-blue-600 transition-colors break-all text-left">
                        {member.email}
                      </button>
                    </div>
                    <div className="p-8 bg-slate-50 dark:bg-slate-950/50 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 group hover:border-blue-500/30 transition-all">
                      <div className="w-10 h-10 bg-white dark:bg-slate-900 rounded-xl flex items-center justify-center mb-4 shadow-sm">
                        <Phone className="h-5 w-5 text-emerald-600" />
                      </div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Phone Number</p>
                      <button onClick={() => navigate('/contact')} className="text-lg font-black text-slate-900 dark:text-white hover:text-emerald-600 transition-colors text-left">
                        {member.phone}
                      </button>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row gap-4 pt-8 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex gap-4">
                      {member.linkedin && (
                        <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="w-16 h-16 bg-slate-50 dark:bg-slate-950/50 rounded-2xl flex items-center justify-center text-slate-400 hover:text-blue-600 hover:bg-white dark:hover:bg-slate-800 transition-all border border-slate-100 dark:border-slate-800">
                          <Linkedin className="h-6 w-6" />
                        </a>
                      )}
                      {member.facebook && (
                        <a href={member.facebook} target="_blank" rel="noopener noreferrer" className="w-16 h-16 bg-slate-50 dark:bg-slate-950/50 rounded-2xl flex items-center justify-center text-slate-400 hover:text-blue-600 hover:bg-white dark:hover:bg-slate-800 transition-all border border-slate-100 dark:border-slate-800">
                          <Facebook className="h-6 w-6" />
                        </a>
                      )}
                    </div>
                    <button
                      onClick={() => navigate('/contact')}
                      className="flex-1 flex items-center justify-center gap-3 py-5 bg-blue-600 text-white rounded-[1.5rem] font-black text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <Calendar className="h-6 w-6" /> Book Appointment
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
