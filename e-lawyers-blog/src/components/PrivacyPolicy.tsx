import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <Helmet>
        <title>Privacy Policy | E-Lawyers Blog</title>
        <meta name="description" content="Read our privacy policy to understand how we collect, use, and protect your information." />
      </Helmet>

      {/* Compact Hero Section */}
      <section className="relative py-16 md:py-20 overflow-hidden w-full bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
        <div className="absolute inset-0 z-0 opacity-40">
          <img 
            src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=1200" 
            alt="Privacy Policy" 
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
            Privacy Policy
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
            At E-Lawyers, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy outlines how we collect, use, and safeguard your data when you visit our website or use our services.
          </p>
          
          <div>
            <h2 className="text-xl md:text-2xl font-bold mt-8 mb-4 text-slate-900 dark:text-white border-l-4 border-blue-500 pl-3">Information We Collect</h2>
            <p>
              We may collect personal information that you voluntarily provide to us, such as your name, email address, and phone number when you contact us or request a consultation. We also automatically collect certain technical information about your device and usage patterns through cookies and similar technologies.
            </p>
          </div>

          <div>
            <h2 className="text-xl md:text-2xl font-bold mt-8 mb-4 text-slate-900 dark:text-white border-l-4 border-blue-500 pl-3">How We Use Your Information</h2>
            <p>
              We use your information to provide and improve our legal services, communicate with you, respond to your inquiries, and comply with legal obligations. We do not sell or rent your personal information to third parties.
            </p>
          </div>

          <div>
            <h2 className="text-xl md:text-2xl font-bold mt-8 mb-4 text-slate-900 dark:text-white border-l-4 border-blue-500 pl-3">Third-Party Advertisements and Cookies</h2>
            <p className="mb-4">
              We partner with Google AdSense to serve advertisements on our website. Third-party vendors, including Google, use cookies to serve ads based on a user's prior visits to our website or other websites on the Internet.
            </p>
            <p className="mb-4">
              Google's use of advertising cookies enables it and its partners to serve ads to our users based on their visits to our site and/or other sites on the Internet.
            </p>
            <p>
              You may opt out of personalized advertising by visiting Google's <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline font-semibold">Ads Settings</a>. Alternatively, you can opt out of a third-party vendor's use of cookies for personalized advertising by visiting <a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline font-semibold">www.aboutads.info</a>.
            </p>
          </div>

          <div>
            <h2 className="text-xl md:text-2xl font-bold mt-8 mb-4 text-slate-900 dark:text-white border-l-4 border-blue-500 pl-3">Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your personal information from unauthorized access, disclosure, alteration, or destruction.
            </p>
          </div>

          <div>
            <h2 className="text-xl md:text-2xl font-bold mt-8 mb-4 text-slate-900 dark:text-white border-l-4 border-blue-500 pl-3">Contact Us</h2>
            <p>
              If you have any questions or concerns about our Privacy Policy, please contact us at <a href="mailto:info@eLawyersBD.com" className="text-blue-600 dark:text-blue-400 hover:underline font-semibold">info@eLawyersBD.com</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
