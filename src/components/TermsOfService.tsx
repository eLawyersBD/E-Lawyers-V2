import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'motion/react';
import { FileText, Scale, ShieldCheck, AlertTriangle, RefreshCw, Mail } from 'lucide-react';

const TermsOfService: React.FC = () => {
  const sections = [
    {
      icon: Scale,
      title: "Acceptance of Terms",
      content: "By accessing our website or engaging our legal services, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any part of these terms, you may not access or use our services."
    },
    {
      icon: FileText,
      title: "Use of Services",
      content: "Our services are intended solely for lawful purposes. You agree not to use our platform to engage in, facilitate, or promote any illegal activity. You are responsible for maintaining the confidentiality of your account credentials and for all activities conducted under your account."
    },
    {
      icon: ShieldCheck,
      title: "Intellectual Property",
      content: "All content on this website — including legal guides, articles, graphics, logos, and software — is the exclusive property of E-Lawyers and is protected by Bangladesh and international intellectual property laws. Reproduction, distribution, or modification of our content without prior written consent is strictly prohibited."
    },
    {
      icon: AlertTriangle,
      title: "Limitation of Liability",
      content: "E-Lawyers provides informational content for general guidance only. Nothing on this website constitutes formal legal advice unless explicitly delivered through a direct attorney-client relationship. E-Lawyers shall not be liable for any indirect, incidental, or consequential damages arising from your use of our services or website content."
    },
    {
      icon: Scale,
      title: "Governing Law",
      content: "These Terms of Service shall be governed by and construed in accordance with the laws of the People's Republic of Bangladesh. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts located in Dhaka, Bangladesh."
    },
    {
      icon: RefreshCw,
      title: "Changes to Terms",
      content: "We reserve the right to modify these Terms of Service at any time without prior notice. Changes become effective immediately upon posting. Your continued use of our services after any such changes constitutes your unconditional acceptance of the updated terms."
    },
    {
      icon: Mail,
      title: "Contact & Complaints",
      content: "For questions, concerns, or complaints regarding these Terms, please contact our legal team at info@elawyersbd.com or in writing at our registered office: G-5, BTI Centara Grand, 144-144/1 Green Road, Panthapath, Dhaka-1205, Bangladesh."
    },
  ];

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-20">
      <Helmet>
        <title>Terms of Service | E-Lawyers</title>
        <meta name="description" content="Review E-Lawyers' Terms of Service governing the use of our website, legal resources, and professional advisory agreements." />
        <meta name="keywords" content="E-Lawyers terms of service, legal disclaimer, attorney agreement, governing law Bangladesh" />
        <link rel="canonical" href="https://elawyersbd.com/terms" />
      </Helmet>
      {/* Hero */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 py-20 px-4 text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto"
        >
          <div className="w-16 h-16 bg-slate-700 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <FileText className="h-8 w-8 text-slate-300" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Terms of Service</h1>
          <p className="text-slate-400 text-lg">Last updated: May 3, 2026</p>
          <p className="text-slate-300 mt-4 text-lg">
            Please read these Terms carefully before using our services. They form a binding legal agreement between you and E-Lawyers.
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
                <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center shrink-0 border border-slate-200 dark:border-slate-700">
                  <section.icon className="h-6 w-6 text-slate-600 dark:text-slate-400" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{section.title}</h2>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{section.content}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 p-6 bg-amber-50 dark:bg-amber-900/10 rounded-2xl border border-amber-100 dark:border-amber-900/30 flex items-start gap-4">
          <AlertTriangle className="h-6 w-6 text-amber-500 shrink-0 mt-0.5" />
          <p className="text-sm text-amber-800 dark:text-amber-300">
            <strong>Disclaimer:</strong> The legal guides and articles on this website are for general informational purposes only and do not constitute legal advice. Always consult a qualified attorney for advice specific to your situation.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
