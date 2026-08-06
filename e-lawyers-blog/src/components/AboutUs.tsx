import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Target, Scale, Users, Shield, Briefcase, Award, CheckCircle2 } from 'lucide-react';

const AboutUs: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <Helmet>
        <title>About Us | E-Lawyers Blog</title>
        <meta name="description" content="Learn about E-Lawyers, Bangladesh's premier legal and business consultancy firm." />
      </Helmet>

      {/* Compact Hero Section */}
      <section className="relative py-16 md:py-20 overflow-hidden w-full bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
        <div className="absolute inset-0 z-0 opacity-40">
          <img 
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=1200" 
            alt="About E-Lawyers" 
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
            About E-Lawyers
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-300 text-sm md:text-base max-w-2xl mx-auto font-medium"
          >
            Your Trusted Partner for Legal, Corporate &amp; Business Excellence
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white dark:bg-slate-900 p-6 md:p-12 shadow-sm rounded-2xl border border-slate-100 dark:border-slate-800 transition-all duration-300">
          <div className="space-y-6 text-slate-750 dark:text-slate-300 leading-relaxed text-base mb-12">
            <p className="font-semibold text-lg text-slate-900 dark:text-white">
              E-Lawyers is a modern legal and business consultancy firm dedicated to helping individuals, entrepreneurs, startups, SMEs, corporate organizations, and international investors navigate legal, financial, and regulatory challenges with confidence.
            </p>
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center shrink-0">
                <Target className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Our Mission</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  To empower individuals and businesses with dependable legal, financial, and corporate advisory services while maintaining the highest standards of professionalism, integrity, and client satisfaction.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center shrink-0">
                <Scale className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Our Vision</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  To become one of the most trusted legal and business consultancy firms by delivering professional, innovative, and reliable solutions that create lasting value for our clients.
                </p>
              </div>
            </div>

            <div className="flex gap-4 md:col-span-2">
              <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center shrink-0">
                <Users className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Why Choose Us?</h3>
                <ul className="list-disc pl-5 text-slate-600 dark:text-slate-400 text-sm space-y-1.5">
                  <li>Integrated team of legal, finance, tax, and corporate professionals</li>
                  <li>Client-focused and solution-driven approach</li>
                  <li>Practical advice tailored to business and legal needs</li>
                  <li>Strong commitment to compliance, ethics, and confidentiality</li>
                  <li>Timely, transparent, and professional service delivery</li>
                  <li>Trusted partner for individuals, businesses, and investors</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
