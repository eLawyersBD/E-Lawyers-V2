import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'motion/react';
import { Shield, Lock, Eye, Database, Mail, CheckCircle2 } from 'lucide-react';

const PrivacyPolicy: React.FC = () => {
  const sections = [
    {
      icon: Database,
      title: "Information We Collect",
      content: "We may collect personal information that you voluntarily provide, such as your name, email address, and phone number when you contact us or request a consultation. We also automatically collect certain technical information about your device and usage patterns through cookies and similar technologies to improve our services."
    },
    {
      icon: Eye,
      title: "Advertising & Third-Party Cookies",
      content: "We partner with Google AdSense to serve advertisements. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to our site or other websites. Google's use of advertising cookies enables it and its partners to serve ads based on your visits to our site and/or other sites on the Internet. You can opt out of personalized ads by visiting Google Ads Settings (https://www.google.com/settings/ads) or www.aboutads.info."
    },
    {
      icon: Eye,
      title: "How We Use Your Information",
      content: "We use your information to provide and improve our legal services, communicate with you, respond to your inquiries, and comply with legal obligations. We analyze usage patterns to enhance our website and service delivery. We do not sell or rent your personal information to third parties under any circumstances."
    },
    {
      icon: Lock,
      title: "Data Security",
      content: "We implement industry-standard technical and organizational security measures to protect your personal information from unauthorized access, disclosure, alteration, or destruction. This includes SSL encryption, secure servers, and strict access controls for our team members."
    },
    {
      icon: Shield,
      title: "Attorney-Client Privilege",
      content: "All communications and information shared with our legal team in the context of seeking legal advice are protected by attorney-client privilege. This is a fundamental cornerstone of our practice and your right as a client."
    },
    {
      icon: CheckCircle2,
      title: "Your Rights",
      content: "You have the right to access, correct, or delete your personal information held by us. You may also withdraw consent for data processing where applicable. To exercise these rights, please contact us using the information below."
    },
    {
      icon: Mail,
      title: "Contact Us",
      content: "If you have any questions or concerns about our Privacy Policy or your data, please contact us at info@elawyersbd.com or call +88 01335230170-81. Our Data Protection Officer will respond within 48 business hours."
    },
  ];

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-20">
      <Helmet>
        <title>Privacy Policy | E-Lawyers</title>
        <meta name="description" content="Read E-Lawyers' Privacy Policy to understand how we protect your personal and legal data in compliance with attorney-client privilege." />
        <meta name="keywords" content="E-Lawyers privacy policy, legal confidentiality, attorney-client privilege, data protection Bangladesh" />
        <link rel="canonical" href="https://elawyersbd.com/privacy" />
      </Helmet>
      {/* Hero */}
      <div className="bg-gradient-to-br from-slate-900 to-blue-950 py-20 px-4 text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto"
        >
          <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Shield className="h-8 w-8 text-blue-400" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Privacy Policy</h1>
          <p className="text-slate-400 text-lg">Last updated: May 3, 2026</p>
          <p className="text-slate-300 mt-4 text-lg">
            At E-Lawyers, protecting your privacy is fundamental to our practice. This policy explains how we handle your data with the same care we apply to your legal matters.
          </p>
        </motion.div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {sections.map((section, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-white dark:bg-slate-900 rounded-2xl p-8 shadow-sm border border-slate-100 dark:border-slate-800"
            >
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex items-center justify-center shrink-0">
                  <section.icon className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{section.title}</h2>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{section.content}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 p-6 bg-blue-50 dark:bg-blue-900/20 rounded-2xl border border-blue-100 dark:border-blue-900/30 text-center">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            By using E-Lawyers services, you acknowledge that you have read and understood this Privacy Policy.
            We reserve the right to update this policy periodically. Continued use of our services constitutes acceptance of any changes.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
