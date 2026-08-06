import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';

const TermsOfService: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <Helmet>
        <title>Terms of Service | E-Lawyers Blog</title>
        <meta name="description" content="Read our terms of service to understand rules and regulations for using our services." />
      </Helmet>

      {/* Compact Hero Section */}
      <section className="relative py-16 md:py-20 overflow-hidden w-full bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
        <div className="absolute inset-0 z-0 opacity-40">
          <img 
            src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=1200" 
            alt="Terms of Service" 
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
            Terms of Service
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-300 text-sm md:text-base max-w-2xl mx-auto font-medium"
          >
            Last updated: April 5, 2026
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white dark:bg-slate-900 p-6 md:p-12 shadow-sm rounded-2xl border border-slate-100 dark:border-slate-800 transition-all duration-300 text-slate-700 dark:text-slate-300 leading-relaxed text-sm md:text-base space-y-6">
          <p>
            Welcome to E-Lawyers. By accessing our website or using our services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
          </p>

          <div>
            <h2 className="text-xl md:text-2xl font-bold mt-8 mb-4 text-slate-900 dark:text-white border-l-4 border-blue-500 pl-3">Use of Services</h2>
            <p>
              You agree to use our services only for lawful purposes and in accordance with these Terms. You are responsible for maintaining the confidentiality of any account information and for all activities that occur under your account.
            </p>
          </div>

          <div>
            <h2 className="text-xl md:text-2xl font-bold mt-8 mb-4 text-slate-900 dark:text-white border-l-4 border-blue-500 pl-3">Intellectual Property</h2>
            <p>
              All content on this website, including text, graphics, logos, and images, is the property of E-Lawyers and is protected by intellectual property laws. You may not reproduce, distribute, or create derivative works without our express written permission.
            </p>
          </div>

          <div>
            <h2 className="text-xl md:text-2xl font-bold mt-8 mb-4 text-slate-900 dark:text-white border-l-4 border-blue-500 pl-3">Limitation of Liability</h2>
            <p>
              E-Lawyers shall not be liable for any indirect, incidental, special, or consequential damages arising out of or in connection with your use of our services.
            </p>
          </div>

          <div>
            <h2 className="text-xl md:text-2xl font-bold mt-8 mb-4 text-slate-900 dark:text-white border-l-4 border-blue-500 pl-3">Changes to Terms</h2>
            <p>
              We reserve the right to modify these Terms of Service at any time. Your continued use of our services after any such changes constitutes your acceptance of the new Terms.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
