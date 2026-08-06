import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence, useInView } from 'motion/react';
import {
  Scale, Calculator, Receipt, Building,
  PieChart, Users, GraduationCap, Globe2, ChevronRight,
  MessageSquare, ArrowRight, Star, Search, X, TrendingUp,
  ShieldCheck, Award, Clock, Phone, Mail,
  Gavel, FileCheck, ShieldAlert, Home, Key, FileWarning, Shield, FileText, Fingerprint, Building2,
  HeartCrack, Baby, FolderOpen, Edit, FileSearch, Calendar, GitMerge, Handshake, Lightbulb,
  ArrowUpCircle, BookOpen, User, Gift, BadgeCheck, Coins, Zap, Percent, Activity,
  MessagesSquare, ArrowLeftRight, HeartPulse, PlusCircle, GitBranch, Globe, Wrench, Ship, Trash2,
  Network, BarChart3, ExternalLink, UserPlus, PiggyBank, LogOut, Presentation, Scissors,
  Send, Database, Laptop, HelpCircle, Info, ArrowUpRight, CheckCircle2, ListChecks, Sparkles
} from 'lucide-react';
import ServiceCard, { colorTokens } from './ServiceCard';
import staticSheetData from '../servicesSheetData.json';
import { blogDataRaw } from '../data';
import { slugify, isTaxReturnFilingService, TAX_RETURN_FILING_URL, isRjscService, RJSC_URL } from '../data/servicesLandingData';

// --- DATA DEFINITION ---
type MultiLang = { en: string; bn: string };

type ServiceItem = {
  id: string;
  title: MultiLang;
  desc: MultiLang;
  filter: string;
  icon?: any;
};

type SubFilter = {
  id: string;
  label: MultiLang;
};

type MainCategory = {
  id: string;
  title: MultiLang;
  subtitle: MultiLang;
  icon: any;
  colorClass: string;
  filters: SubFilter[];
  items: ServiceItem[];
};
const SERVICES_WITH_BANNERS = ['tax-1', 'leg-1', 'leg-5', 'leg-6', 'leg-7', 'leg-16', 'leg-17', 'fin-2', 'fin-3'];

const BANNER_CALLOUTS: Record<string, { en: string; bn: string }> = {
  'tax-1': {
    en: 'Submit your individual tax return accurately and hassle-free with E-Lawyers expert assistance.',
    bn: 'সঠিক তথ্য ও সঠিক হিসাবের মাধ্যমে আপনার কর রিটার্ন নির্ভুল ও ঝামেলামুক্তভাবে জমা দিতে আমরা আছি আপনার পাশে।'
  },
  'leg-1': {
    en: 'Resolve your civil disputes, money recovery, and property issues with our expert litigation team.',
    bn: 'আমাদের দেওয়ানি বিরোধ, অর্থ উদ্ধার ও সম্পত্তি সংক্রান্ত সমস্যার আইনি সমাধান করুন।'
  },
  'leg-5': {
    en: 'Get professional legal representation and strong defense for your criminal cases.',
    bn: 'আপনার ফৌজদারি মামলায় পেশাদার আইনি প্রতিনিধিত্ব এবং শক্তিশালী ডিফেন্স সহায়তা নিশ্চিত করুন।'
  },
  'leg-6': {
    en: 'Secure bail and anticipatory bail quickly with our experienced defense advocates.',
    bn: 'আমাদের অভিজ্ঞ আইনজীবীদের মাধ্যমে দ্রুত জামিন ও অন্তর্বর্তীকালীন আগাম জামিন নিশ্চিত করুন।'
  },
  'leg-7': {
    en: 'File and manage your private criminal complaints effectively with our legal experts.',
    bn: 'আইনি বিশেষজ্ঞদের মাধ্যমে আপনার প্রাইভেট অভিযোগ বা নালিশি মামলা দক্ষতার সাথে পরিচালনা করুন।'
  },
  'leg-16': {
    en: 'Ensure flawless drafting, filing, and tracking of your court cases and documents.',
    bn: 'আপনার মামলা দাখিল ও যাবতীয় কোর্ট কাগজপত্রের নির্ভুল ড্রাফটিং ও ট্র্যাকিং নিশ্চিত করুন।'
  },
  'leg-17': {
    en: 'Get professional, legally sound drafting of court petitions, plaints, and written statements.',
    bn: 'কোর্ট পিটিশন, আরজি এবং জবাবের নোটারি অনুমোদিত ও শক্তিশালী ড্রাফটিং নিশ্চিত করুন।'
  },
  'fin-2': {
    en: 'Reconcile your bank statements with accounting records accurately to prevent discrepancies.',
    bn: 'যেকোনো অমিল এড়াতে আপনার ব্যাংক স্টেটমেন্টের সাথে অ্যাকাউন্টিং রেকর্ডের সঠিক সমন্বয় করুন।'
  },
  'fin-3': {
    en: 'Streamline your invoices, vendor payments, and collections with our accounts management.',
    bn: 'আমাদের অ্যাকাউন্টস ম্যানেজমেন্টের মাধ্যমে ইনভয়েস, ভেন্ডর পেমেন্ট ও পাওনা টাকা আদায় সহজ করুন।'
  }
};

const rawCategoriesData: MainCategory[] = [
  {
    id: "legal",
    title: { "en": "Legal Services", "bn": "আইনি সেবা" },
    subtitle: { "en": "Specialised legal services • 28 practice areas. End-to-end professional solutions tailored to your needs.", "bn": "বিশেষায়িত আইনি সেবা • ২৮টি অনুশীলন ক্ষেত্র। আপনার প্রয়োজন অনুযায়ী সম্পূর্ণ পেশাদার সমাধান।" },
    icon: Scale,
    colorClass: "blue",
    filters: [
      { id: "all", label: { "en": "All Services", "bn": "সকল সেবা" } },
      { id: "legal", label: { "en": "Legal Representation", "bn": "আইনি প্রতিনিধিত্ব" } },
      { id: "courtdoc", label: { "en": "Court Docs", "bn": "কোর্ট কাগজপত্র" } },
      { id: "adr", label: { "en": "ADR", "bn": "এডিআর" } },
      { id: "appeal", label: { "en": "Appeal & Higher Court", "bn": "আপিল ও উচ্চ আদালত" } }
    ],
    items: [
      { id: "leg-1", filter: "legal", title: { "en": "Civil Litigation", "bn": "সিভিল মামলা" }, desc: { "en": "Assistance in civil disputes including money recovery and contractual claims.", "bn": "সিভিল বিরোধ, অর্থ আদায় ও চুক্তি সংক্রান্ত দাবি সমাধানে আইনি সহায়তা।" } },
      { id: "leg-2", filter: "legal", title: { "en": "Specific Performance of Contract", "bn": "চুক্তি বাস্তবায়ন" }, desc: { "en": "Legal action to enforce contractual obligations.", "bn": "চুক্তিগত বাধ্যবাধকতা বাস্তবায়নের জন্য আইনি ব্যবস্থা।" } },
      { id: "leg-3", filter: "legal", title: { "en": "Injunction & Declaratory Suit", "bn": "নিষেধাজ্ঞা ও ঘোষণামূলক মামলা" }, desc: { "en": "Court orders to protect rights or clarify legal status.", "bn": "অধিকার সুরক্ষা বা আইনি অবস্থা স্পষ্ট করার জন্য আদালতের আদেশ।" } },
      { id: "leg-4", filter: "legal", title: { "en": "Land & Property Disputes", "bn": "ভূমি ও সম্পত্তি বিরোধ" }, desc: { "en": "Resolution of ownership, possession, and title conflicts.", "bn": "মালিকানা, দখল ও শিরোনামের বিরোধ সমাধান।" } },
      { id: "leg-5", filter: "legal", title: { "en": "Criminal Case Representation", "bn": "ফৌজদারি মামলা প্রতিনিধিত্ব" }, desc: { "en": "Defense and procedural support in criminal matters.", "bn": "ফৌজদারি বিষয়গুলিতে রক্ষণ ও প্রক্রিয়াগত সহায়তা।" } },
      { id: "leg-6", filter: "legal", title: { "en": "Bail & Anticipatory Bail", "bn": "জামিন ও পূর্বজামিন" }, desc: { "en": "Legal assistance for securing release before or after arrest.", "bn": "গ্রেপ্তার করার আগে বা পর মুক্তির জন্য আইনি সহায়তা।" } },
      { id: "leg-7", filter: "legal", title: { "en": "Complaint Case Handling", "bn": "অভিযোগ মামলা পরিচালনা" }, desc: { "en": "Representation in privately initiated criminal complaints.", "bn": "প্রাইভেটভাবে শুরু করা অভিযোগ মামলায় প্রতিনিধিত্ব।" } },
      { id: "leg-8", filter: "legal", title: { "en": "Police Case Representation", "bn": "পুলিশ মামলা প্রতিনিধিত্ব" }, desc: { "en": "Defense and legal strategy in police-initiated cases.", "bn": "পুলিশ-সঞ্চালিত মামলায় রক্ষণ ও কৌশল।" } },
      { id: "leg-9", filter: "legal", title: { "en": "Writ Petition & Constitutional Remedies", "bn": "রিট পিটিশন ও সাংবিধানিক প্রতিকার" }, desc: { "en": "Constitutional legal action before the Supreme Court for protection of rights.", "bn": "অধিকার সুরক্ষার জন্য সুপ্রিম কোর্টে সাংবিধানিক আইনি ব্যবস্থা।" } },
      { id: "leg-10", filter: "legal", title: { "en": "Fundamental Right Protection", "bn": "মৌলিক অধিকার সুরক্ষা" }, desc: { "en": "Legal measures to safeguard constitutional rights.", "bn": "সাংবিধানিক অধিকার রক্ষার জন্য আইনি ব্যবস্থা।" } },
      { id: "leg-11", filter: "legal", title: { "en": "Government & Administrative Disputes", "bn": "সরকারি ও প্রশাসনিক বিরোধ" }, desc: { "en": "Resolution of disputes with public authorities and administrative bodies.", "bn": "প্রশাসনিক সংস্থা ও সরকারি কর্তৃপক্ষের সঙ্গে বিরোধ সমাধান।" } },
      { id: "leg-12", filter: "legal", title: { "en": "Family & Personal Dispute Litigation", "bn": "পারিবারিক ও ব্যক্তিগত বিরোধ মামলা" }, desc: { "en": "Legal support in domestic and personal matters.", "bn": "পারিবারিক ও ব্যক্তিগত বিষয়গুলিতে আইনি সহায়তা।" } },
      { id: "leg-13", filter: "legal", title: { "en": "Divorce & Maintenance Cases", "bn": "তালাক ও ভরণপোষণ মামলা" }, desc: { "en": "Representation in marital dissolution and financial support claims.", "bn": "বিবাহ বিচ্ছেদ ও আর্থিক সমর্থন সংক্রান্ত মামলা পরিচালনা।" } },
      { id: "leg-14", filter: "legal", title: { "en": "Custody of Children", "bn": "শিশু হেফাজত" }, desc: { "en": "Legal advocacy for child custody arrangements.", "bn": "শিশু হেফাজত ও অভিভাবক অধিকার সম্পর্কে আইনি সেবা।" } },
      { id: "leg-15", filter: "legal", title: { "en": "Family Settlement Cases", "bn": "পারিবারিক আপস মামলা" }, desc: { "en": "Negotiation and legal documentation for amicable settlements.", "bn": "পারস্পরিক সম্মতিতে পারিবারিক আপস ও আইনি নথি প্রস্তুতি।" } },
      { id: "leg-16", filter: "courtdoc", title: { "en": "Case Filing & Documentation", "bn": "মামলা দাখিল ও কাগজপত্র" }, desc: { "en": "Proper preparation and submission of legal documents.", "bn": "আইনি নথি সঠিকভাবে প্রস্তুত ও দাখিল করা।" } },
      { id: "leg-17", filter: "courtdoc", title: { "en": "Court Petition Drafting", "bn": "কোর্ট পিটিশন খসড়া" }, desc: { "en": "Professional drafting of petitions and pleadings.", "bn": "পিটিশন ও প্লিডিং পেশাদারভাবে খসড়া করা।" } },
      { id: "leg-18", filter: "courtdoc", title: { "en": "Evidence & Document Management", "bn": "প্রমাণ ও নথি পরিচালনা" }, desc: { "en": "Organization and presentation of legal evidence.", "bn": "আইনি প্রমাণ সংগঠন ও উপস্থাপন।" } },
      { id: "leg-19", filter: "courtdoc", title: { "en": "Cause List & Case Tracking", "bn": "কজ লিস্ট ও কেস ট্র্যাকিং" }, desc: { "en": "Monitoring court schedules and case progress.", "bn": "আদালতের সময়সূচি ও মামলার অগ্রগতি নজরদারি।" } },
      { id: "leg-20", filter: "courtdoc", title: { "en": "Judgment & Decree Execution", "bn": "রায় ও ডিক্রি বাস্তবায়ন" }, desc: { "en": "Legal assistance in enforcing court decisions.", "bn": "আদালতের রায় বাস্তবায়নে আইনি সহায়তা।" } },
      { id: "leg-21", filter: "adr", title: { "en": "Arbitration Support", "bn": "আর্ভিট্রেশন সহায়তা" }, desc: { "en": "Resolution of disputes outside traditional court proceedings.", "bn": "আদালত ব্যতীত বিরোধের সালিশ ও নিষ্পত্তি।" } },
      { id: "leg-22", filter: "adr", title: { "en": "Mediation Services", "bn": "মধ্যস্থতা সেবা" }, desc: { "en": "Facilitating negotiated settlements between parties.", "bn": "পক্ষগুলোর মধ্যে সমঝোতা ও মধ্যস্থতা সহজ করা।" } },
      { id: "leg-23", filter: "adr", title: { "en": "Settlement Negotiation", "bn": "সমঝোতা ও আলোচনায় সমাধান" }, desc: { "en": "Professional negotiation for mutually acceptable solutions.", "bn": "উভয়পক্ষের জন্য গ্রহণযোগ্য সমাধান খোঁজার পেশাদারী আলোচনী।" } },
      { id: "leg-24", filter: "adr", title: { "en": "Dispute Resolution Advisory", "bn": "বিরোধ নিরসন পরামর্শ" }, desc: { "en": "Strategic guidance for resolving legal conflicts.", "bn": "আইনি বিরোধ নিরসনে কৌশলগত পরামর্শ।" } },
      { id: "leg-25", filter: "appeal", title: { "en": "Appeal Preparation", "bn": "আপিল প্রস্তুতি" }, desc: { "en": "Structuring and filing appeals against unfavorable judgments.", "bn": "অকাঙ্ক্ষিত রায়ের বিরুদ্ধে আপিল কিভাবে দাখিল করতে হবে তা প্রস্তুত করা।" } },
      { id: "leg-26", filter: "appeal", title: { "en": "Revision & Review Petition", "bn": "রিভিশন ও রিভিউ পিটিশন" }, desc: { "en": "Legal mechanisms for reconsideration of decisions.", "bn": "রায় পুনর্বিবেচনার আইনি পদ্ধতি।" } },
      { id: "leg-27", filter: "appeal", title: { "en": "High Court Litigation Support", "bn": "উচ্চ আদালতে মামলা সমর্থন" }, desc: { "en": "Representation in higher judiciary matters.", "bn": "উচ্চআদালতে মামলার প্রতিনিধিত্ব ও সহায়তা।" } },
      { id: "leg-28", filter: "appeal", title: { "en": "Legal Opinion & Strategy", "bn": "আইনি মতামত ও কৌশল" }, desc: { "en": "Professional guidance for case strategy and compliance.", "bn": "কেস কৌশল ও বিধি-নিয়ম মেনে চলার জন্য পেশাগত পরামর্শ।" } },
      { id: "leg-29", filter: "courtdoc", title: { "en": "Affidavit & Declaration Services", "bn": "হলফনামা ও ঘোষণাপত্র সেবা" }, desc: { "en": "Drafting and legal execution of affidavits, name change declarations, and formal statements for official use.", "bn": "আইনি হলফনামা, এফিডেভিট ও বিভিন্ন ঘোষণাপত্র প্রস্তুত।" } },
      { id: "leg-30", filter: "courtdoc", title: { "en": "Deed Preparation & Documentation", "bn": "দলিল প্রস্তুত ও ডকুমেন্টেশন" }, desc: { "en": "Professional drafting and legal compilation of property deeds, sales contracts, leases, and agreements.", "bn": "ভূমি বা সম্পত্তির সাফ-কবলা, বায়না ও চুক্তির দলিল পেশাদারী খসড়া।" } },
      { id: "leg-31", filter: "courtdoc", title: { "en": "Deed Summary Preparation", "bn": "দলিলের সারসংক্ষেপ প্রস্তুত" }, desc: { "en": "Extracting abstract titles, covenants, ownership records, and key provisions from large registry deeds.", "bn": "রেজিস্ট্রি দলিল থেকে মালিকানার সংক্ষিপ্ত রেকর্ড ও সারসংক্ষেপ তৈরি।" } },
      { id: "leg-32", filter: "courtdoc", title: { "en": "Legal Notice Drafting", "bn": "লিগ্যাল নোটিশ ড্রাফটিং" }, desc: { "en": "Drafting and sending formal legal notices/registry warnings to resolve disputes pre-litigation.", "bn": "আইনি বিরোধ প্রাক-মামলা মীমাংসার জন্য লিগ্যাল নোটিশ প্রস্তুত ও প্রেরণ।" } },
      { id: "leg-33", filter: "courtdoc", title: { "en": "Notary Services", "bn": "নোটারি পাবলিক সেবা" }, desc: { "en": "Notarization and legal attestation of documents, affidavits, passports, and transcripts by licensed notaries.", "bn": "পাসপোর্ট, সনদ বা দলিলের নোটারি পাবলিক দ্বারা সত্যায়ন ও প্রত্যয়ন।" } },
      { id: "leg-34", filter: "courtdoc", title: { "en": "Case Drafting", "bn": "মামলা ড্রাফটিং ও আরজি লিখন" }, desc: { "en": "Professional legal drafting of plaint (Arzi), written statements, applications, and court petitions.", "bn": "আদালতে দাখিলের জন্য আরজি, জবাব ও দরখাস্ত ড্রাফটিং।" } },
      { id: "leg-35", filter: "courtdoc", title: { "en": "NOC (No Objection Certificate)", "bn": "অনাপত্তি সনদপত্র (NOC)" }, desc: { "en": "Drafting and processing No Objection Certificates for property, partition, employment, or municipal approvals.", "bn": "সম্পত্তি বা বাটোয়ারার জন্য যৌথ অংশীদারদের অনাপত্তি সনদ প্রস্তুত।" } },
      { id: "leg-36", filter: "appeal", title: { "en": "High Court Permission", "bn": "হাইকোর্ট পারমিশন" }, desc: { "en": "Processing credentials and high court license permissions for lower-court advocates or constitutional representation.", "bn": "উচ্চ আদালতে ওকালতি বা শুনানির ফাইল প্রসেস ও পারমিশন।" } },
      { id: "leg-37", filter: "legal", title: { "en": "Court Hazira", "bn": "আদালত হাজিরা" }, desc: { "en": "Managing court appearance representation, schedule attendance tracking, and daily hazira submissions.", "bn": "আদালতে শুনানির দিন আইনজীবী হাজিরা ও মামলা ট্র্যাকিং।" } },
      { id: "leg-38", filter: "courtdoc", title: { "en": "Translation Services", "bn": "অনুবাদ সেবা" }, desc: { "en": "Official and certified translation of academic transcripts, certificates, and business documentation.", "bn": "আইনি নথি ও সনদের নোটারি অনুমোদিত বাংলা/ইংরেজি অনুবাদ।" } },
      { id: "leg-39", filter: "courtdoc", title: { "en": "Land Deed Translation", "bn": "ভূমির দলিল অনুবাদ" }, desc: { "en": "Accurate, legally compliant English/Bangla translation of registered land deeds, bayna contracts, and registry records.", "bn": "ভূমির রেজিস্ট্রি দলিল ও বায়া দলিলের সার্টিফাইড ইংরেজি অনুবাদ।" } },
      { id: "leg-40", filter: "courtdoc", title: { "en": "Nikahnama Translation", "bn": "নিকাহনামা অনুবাদ" }, desc: { "en": "Official English translation and legal attestation of Islamic marriage contracts (Nikahnama) for visa purposes.", "bn": "মুসলিম নিকাহনামা বা বিবাহ রেজিস্ট্রির অফিসিয়াল ইংরেজি অনুবাদ।" } },
      { id: "leg-41", filter: "courtdoc", title: { "en": "Name Declaration", "bn": "নাম সংশোধনের ঘোষণা" }, desc: { "en": "Preparing name corrections, dual-name declarations, and affidavits for passport or bank updates.", "bn": "পাসপোর্ট বা ব্যাংক রেকর্ডে নাম সংশোধনের এফিডেভিট ও বিজ্ঞপ্তি।" } },
      { id: "leg-42", filter: "courtdoc", title: { "en": "Sponsorship Declaration", "bn": "স্পন্সরশিপ ঘোষণাপত্র" }, desc: { "en": "Legal drafting and attestation of sponsorship declarations and financial support undertakings for travel/visas.", "bn": "ভিসা আবেদনের জন্য ফিন্যান্সিয়াল সাপোর্ট ও স্পন্সরশিপ হলফনামা।" } },
      { id: "leg-43", filter: "courtdoc", title: { "en": "Relationship Declaration", "bn": "পারিবারিক সম্পর্কের ঘোষণাপত্র" }, desc: { "en": "Drafting legal declarations of kinship, marital status, or dependency for visa and estate settlement purposes.", "bn": "পারিবারিক সম্পর্কের স্বীকৃতি ও ওয়ারিশ ঘোষণাপত্র ড্রাফটিং।" } },
      { id: "leg-44", filter: "legal", title: { "en": "Professional Fees", "bn": "পেশাদার পরামর্শ ফি" }, desc: { "en": "General advisory, contract review, or specialized consultation hourly and retainer fee packages.", "bn": "ব্যবসা ও কর্পোরেট বিষয়ে পেশাদার পরামর্শ ও লিগ্যাল ফি।" } },
      { id: "leg-45", filter: "legal", title: { "en": "Legal Fees", "bn": "আইনি ফি (মামলা সংক্রান্ত)" }, desc: { "en": "Hourly rates and case-specific retainer services for litigation, legal opinions, and court representations.", "bn": "দেওয়ানি ও ফৌজদারি মামলার কোট রিপ্রেজেন্টেশন ও ওকালতনামা ফি।" } }
    ]
  },
  {
    id: "tax",
    title: { "en": "Tax Services", "bn": "কর সেবা" },
    subtitle: { "en": "Comprehensive income tax services • 19 specialised solutions. compliance, planning, and representation.", "bn": "ব্যাপক আয়কর সেবা • ১৯টি বিশেষায়িত সমাধান। কমপ্লায়েন্স, পরিকল্পনা এবং প্রতিনিধিত্ব।" },
    icon: Calculator,
    colorClass: "emerald",
    filters: [
      { id: "all", label: { "en": "All Services", "bn": "সকল সেবা" } },
      { id: "return", label: { "en": "Return Filing", "bn": "রিটার্ন দাখিল" } },
      { id: "registration", label: { "en": "Compliance", "bn": "পরিপালন" } },
      { id: "withholding", label: { "en": "Withholding & Advance", "bn": "উৎস কর ও অগ্রিম" } },
      { id: "planning", label: { "en": "Tax Planning", "bn": "কর পরিকল্পনা" } },
      { id: "assessment", label: { "en": "Assessment", "bn": "অ্যাসেসমেন্ট" } }
    ],
    items: [
      { id: "tax-1", filter: "return", title: { "en": "Individual Income Tax Return Submission", "bn": "ব্যক্তিগত আয়কর রিটার্ন দাখিল" }, desc: { "en": "Accurate return preparation for individuals – salary, business & capital gains.", "bn": "ব্যক্তিদের জন্য নির্ভুল কর রিটার্ন প্রস্তুতি – বেতন, ব্যবসা ও মূলধনী লাভ।" } },
      { id: "tax-2", filter: "return", title: { "en": "Corporate Tax Return Submission", "bn": "কর্পোরেট আয়কর রিটার্ন দাখিল" }, desc: { "en": "Corporate income computation & director‑approved filing.", "bn": "কর্পোরেট আয় নির্ণয় ও পরিচালক অনুমোদিত দাখিল।" } },
      { id: "tax-3", filter: "return", title: { "en": "Partnership Firm Return", "bn": "অংশীদারি ফার্ম রিটার্ন" }, desc: { "en": "Profit‑sharing & capital reconciliation for firms.", "bn": "অংশীদারি ফার্মের জন্য মুনাফা বণ্টন ও মূলধন পুনর্মিলন।" } },
      { id: "tax-4", filter: "return", title: { "en": "NGO Tax Return Submission", "bn": "এনজিও কর রিটার্ন দাখিল" }, desc: { "en": "Non‑profit income reporting with exemption compliance.", "bn": "অলাভজনক আয় রিপোর্টিং ও ছাড় সংক্রান্ত নিয়মনীতি।" } },
      { id: "tax-5", filter: "registration", title: { "en": "E-TIN Registration", "bn": "ই-টিআইএন নিবন্ধন" }, desc: { "en": "New e‑TIN application with fast online processing.", "bn": "দ্রুত অনলাইন প্রক্রিয়ায় নতুন ই-টিআইএন আবেদন।" } },
      { id: "tax-6", filter: "registration", title: { "en": "TIN Correction / Update", "bn": "টিআইএন সংশোধন / হালনাগাদ" }, desc: { "en": "Name, address & data update with document handling.", "bn": "নাম, ঠিকানা ও তথ্য হালনাগাদ, দলিল ব্যবস্থাপনা।" } },
      { id: "tax-7", filter: "registration", title: { "en": "Tax Certificate Withdrawal", "bn": "কর পরিশোধ সনদ উত্তোলন" }, desc: { "en": "Preparation & authority coordination for clearance.", "bn": "ছাড়পত্রের জন্য প্রস্তুতি ও কর্তৃপক্ষের সাথে সমন্বয়।" } },
      { id: "tax-8", filter: "withholding", title: { "en": "Withholding Tax (TDS) Management", "bn": "উৎসে কর ব্যবস্থাপনা" }, desc: { "en": "End‑to‑end TDS calculation, challan & return.", "bn": "উৎসে কর গণনা, চালান ও রিটার্ন।" } },
      { id: "tax-9", filter: "withholding", title: { "en": "Advance Income Tax (AIT) Advisory", "bn": "অগ্রিম আয়কর পরামর্শ" }, desc: { "en": "Strategic advance tax planning & instalment guidance.", "bn": "কৌশলগত অগ্রিম কর পরিকল্পনা ও কিস্তি নির্দেশিকা।" } },
      { id: "tax-10", filter: "withholding", title: { "en": "Minimum Tax Calculation", "bn": "সর্বনিম্ন কর গণনা" }, desc: { "en": "Turnover‑based minimum tax assessment.", "bn": "টার্নওভার ভিত্তিক সর্বনিম্ন কর নির্ধারণ।" } },
      { id: "tax-11", filter: "planning", title: { "en": "Legal Tax Minimization Strategy", "bn": "আইনি কর হ্রাস কৌশল" }, desc: { "en": "Fully legal structure to optimise liabilities.", "bn": "সম্পূর্ণ আইনি কাঠামোয় দায় হ্রাস।" } },
      { id: "tax-12", filter: "planning", title: { "en": "Investment Tax Rebate Planning", "bn": "বিনিয়োগ কর ছাড় পরিকল্পনা" }, desc: { "en": "Maximise rebate through eligible investments.", "bn": "যোগ্য বিনিয়োগের মাধ্যমে সর্বোচ্চ কর ছাড়।" } },
      { id: "tax-13", filter: "withholding", title: { "en": "Statement of Assets & Liabilities", "bn": "সম্পদ ও দায়ের বিবরণী" }, desc: { "en": "Accurate wealth statement preparation as per IT-10B.", "bn": "আইটি-১০বি অনুযায়ী সঠিক সম্পদ বিবরণী প্রস্তুতি।" } },
      { id: "tax-14", filter: "assessment", title: { "en": "Tax Assessment & Hearing Support", "bn": "কর নির্ধারণ ও শুনানি সহায়তা" }, desc: { "en": "Representation before tax authorities & DCT.", "bn": "কর কর্তৃপক্ষ ও ডিসিটিতে প্রতিনিধিত্ব।" } },
      { id: "tax-15", filter: "assessment", title: { "en": "Transfer Pricing Advisory", "bn": "ট্রান্সফার প্রাইসিং পরামর্শ" }, desc: { "en": "Arm's length analysis & cross‑border compliance.", "bn": "স্বাধীন পক্ষের বিশ্লেষণ ও আন্তঃসীমান্ত সম্মতি।" } },
      { id: "tax-16", filter: "assessment", title: { "en": "Tax Audit Support", "bn": "কর নিরীক্ষা সহায়তা" }, desc: { "en": "Complete assistance during tax audit proceedings.", "bn": "কর নিরীক্ষা চলাকালীন সম্পূর্ণ সহায়তা।" } },
      { id: "tax-17", filter: "assessment", title: { "en": "Capital Gain Tax Advisory", "bn": "মূলধনী লাভ কর পরামর্শ" }, desc: { "en": "Gain computation & property transaction review.", "bn": "লাভ গণনা ও সম্পত্তি লেনদেন পর্যালোচনা।" } },
      { id: "tax-18", filter: "assessment", title: { "en": "Tax Refund Processing", "bn": "কর ফেরত প্রক্রিয়اکরণ" }, desc: { "en": "Hassle‑free refund claim & follow‑up.", "bn": "ঝামেলামুক্ত কর ফেরত দাবি ও অনুসরণ।" } },
      { id: "tax-19", filter: "assessment", title: { "en": "Tax Health Check", "bn": "কর স্বাস্থ্য পরীক্ষা" }, desc: { "en": "Comprehensive tax risk assessment.", "bn": "ব্যাপক কর ঝুঁকি মূল্যায়ন।" } },
      { id: "tax-20", filter: "return", title: { "en": "Foundation Tax Return Submission", "bn": "ফাউন্ডেশন কর রিটার্ন দাখিল" }, desc: { "en": "We file tax returns for foundations, complying with tax exemptions, audit requirements, and statutory filings.", "bn": "ফাউন্ডেশনের কর রিটার্ন প্রস্তুত ও দাখিল, কর অব্যাহতি ও নিরীক্ষা বিধি পরিপালন।" } },
      { id: "tax-21", filter: "return", title: { "en": "Withholding Tax Return Submission", "bn": "উৎস কর রিটার্ন দাখিল" }, desc: { "en": "Preparation and submission of periodic withholding tax (TDS) returns under NBR guidelines, ensuring compliance.", "bn": "এনবিআর বিধি অনুযায়ী নির্দিষ্ট সময়ের উৎসে কর (টিডিএস) রিটার্ন প্রস্তুত ও দাখিল।" } },
      { id: "tax-22", filter: "return", title: { "en": "Tax Payment with Return Filing", "bn": "রিটার্ন ফাইলিংয়ের সাথে কর পরিশোধ" }, desc: { "en": "Assistance in computing final tax liability, processing tax payments via e-payment/challan, and submitting return.", "bn": "ই-চালানের মাধ্যমে কর পরিশোধ প্রসেসিং ও চূড়ান্ত রিটার্ন দাখিল সম্পাদন।" } },
      { id: "tax-23", filter: "planning", title: { "en": "Tax Advisory Services", "bn": "ট্যাক্স অ্যাডভাইজরি সার্ভিস" }, desc: { "en": "Professional tax planning, compliance audits, structuring opinions, and strategic advisory to minimize legal tax risks.", "bn": "পেশাদার কর পরিকল্পনা, কর কাঠামো বিন্যাস ও আইনি কর ঝুঁকি হ্রাস পরামর্শ।" } },
      { id: "tax-24", filter: "assessment", title: { "en": "Previous Tax Due Processing", "bn": "পূর্ববর্তী বকেয়া কর নিষ্পত্তি" }, desc: { "en": "Resolving outstanding tax liabilities, processing delayed returns, and handling penalty computations with the tax office.", "bn": "পূর্ববর্তী বকেয়া করের দায় নিষ্পত্তি এবং বিলম্বিত রিটার্ন দাখিল প্রসেসিং।" } },
      { id: "tax-25", filter: "assessment", title: { "en": "Withdrawal of Individual Tax Return", "bn": "ব্যক্তিগত কর রিটার্ন প্রত্যাহার" }, desc: { "en": "Processing applications for correction, amendment, or official withdrawal of submitted individual tax returns.", "bn": "দাখিলকৃত কর রিটার্ন সংশোধন বা প্রত্যাহারের আবেদন নিষ্পত্তি।" } },
      { id: "tax-26", filter: "registration", title: { "en": "E-TIN Recovery", "bn": "ই-টিআইএন পুনরুদ্ধার" }, desc: { "en": "Retrieving lost or forgotten Tax Identification Numbers (e-TIN) and updating registered credentials on the NBR portal.", "bn": "অনলাইনে হারিয়ে যাওয়া বা ভুলে যাওয়া কর সনাক্তকরণ নম্বর (ই-টিআইএন) পুনরুদ্ধার।" } },
      { id: "tax-27", filter: "registration", title: { "en": "Partnership Firm TIN Registration", "bn": "অংশীদারি ফার্মের টিআইএন নিবন্ধন" }, desc: { "en": "Applying for and obtaining the 12-digit Tax Identification Number (e-TIN) for registered partnership firms.", "bn": "অংশীদারি ফার্মের জন্য নতুন ১২-ডিজিটের কর সনাক্তকরণ নম্বর (ই-টিআইএন) সংগ্রহ।" } },
      { id: "tax-28", filter: "registration", title: { "en": "Company TIN Registration", "bn": "কোম্পানির টিআইএন নিবন্ধন" }, desc: { "en": "Obtaining corporate e-TIN for newly incorporated private limited or public companies from NBR.", "bn": "নতুন নিবন্ধিত প্রাইভেট বা পাবলিক লিমিটেড কোম্পানির জন্য কর্পোরেট ই-টিআইএন সংগ্রহ।" } },
      { id: "tax-29", filter: "assessment", title: { "en": "Certified Copy of Tax File", "bn": "কর ফাইলের সার্টিফাইড কপি উত্তোলন" }, desc: { "en": "Applying for and obtaining certified copies of submitted tax returns and files.", "bn": "ট্যাক্স অফিস থেকে দাখিলকৃত আয়কর ফাইলের সার্টিফাইড কপি উত্তোলনের আবেদন।" } }
    ]
  },
  {
    id: "vat",
    title: { "en": "VAT Services", "bn": "ভ্যাট সেবা" },
    subtitle: { "en": "Comprehensive value‑added tax services • 22 specialised solutions. Registration, return filing, and audit support.", "bn": "ব্যাপক মূল্য সংযোজন কর সেবা • ২২টি বিশেষায়িত সমাধান। নিবন্ধন, রিটার্ন দাখিল এবং অডিট সহায়তা।" },
    icon: Receipt,
    colorClass: "purple",
    filters: [
      { id: "all", label: { "en": "All Services", "bn": "সকল সেবা" } },
      { id: "registration", label: { "en": "Registration", "bn": "নিবন্ধন" } },
      { id: "return", label: { "en": "Return & Mushak", "bn": "রিটার্ন ও মুশক" } },
      { id: "withholding", label: { "en": "Compliance", "bn": "পরিপালন" } },
      { id: "audit", label: { "en": "Audit & Refund", "bn": "অডিট ও রিফান্ড" } },
      { id: "advisory", label: { "en": "Advisory", "bn": "পরামর্শ" } }
    ],
    items: [
      { id: "vat-1", filter: "registration", title: { "en": "Company BIN Registration", "bn": "কোম্পানি ভ্যাট বিন নিবন্ধন" }, desc: { "en": "Complete BIN registration with VAT enlistment support.", "bn": "সম্পূর্ণ বিন নিবন্ধন ও ভ্যাট তালিকাভুক্তি সহায়তা।" } },
      { id: "vat-4", filter: "return", title: { "en": "Monthly VAT Return Submission", "bn": "মাসিক ভ্যাট রিটার্ন দাখিল" }, desc: { "en": "Accurate monthly VAT calculation and timely filing.", "bn": "সঠিক মাসিক ভ্যাট গণনা ও সময়মত দাখিল।" } },
      { id: "vat-8", filter: "return", title: { "en": "Mushak 9.1 Return", "bn": "মুশক ৯.১ রিটার্ন" }, desc: { "en": "Monthly return preparation and online submission.", "bn": "মাসিক রিটার্ন প্রস্তুতি ও অনলাইন জমা।" } },
      { id: "vat-9", filter: "withholding", title: { "en": "VAT Deduction at Source (VDS)", "bn": "উৎসে ভ্যাট কর্তন (ভিডিএস)" }, desc: { "en": "Professional management of VAT deduction obligations.", "bn": "উৎসে ভ্যাট কর্তন বাধ্যবাধকতার পেশাদার ব্যবস্থাপনা।" } },
      { id: "vat-11", filter: "withholding", title: { "en": "Input Tax Credit (ITC) Calculation", "bn": "ইনপুট ট্যাক্স ক্রেডিট (আইটিসি) গণনা" }, desc: { "en": "Eligibility review, credit calculation and documentation.", "bn": "যোগ্যতা পর্যালোচনা, ক্রেডিট গণনা ও ডকুমেন্টেশন।" } },
      { id: "vat-12", filter: "advisory", title: { "en": "Industry-wise VAT Planning", "bn": "শিল্প-ভিত্তিক ভ্যাট পরিকল্পনা" }, desc: { "en": "Sector-based strategic VAT structuring.", "bn": "খাত-ভিত্তিক কৌশলগত ভ্যাট কাঠামো।" } },
      { id: "vat-13", filter: "audit", title: { "en": "VAT Audit Support", "bn": "ভ্যাট নিরীক্ষা সহায়তা" }, desc: { "en": "Complete representation during VAT audit proceedings.", "bn": "ভ্যাট নিরীক্ষা চলাকালীন সম্পূর্ণ প্রতিনিধিত্ব।" } },
      { id: "vat-14", filter: "audit", title: { "en": "VAT Refund & Adjustment", "bn": "ভ্যাট ফেরত ও সমন্বয়" }, desc: { "en": "Smooth refund claim and adjustment processing.", "bn": "সুবিধাজনক ফেরত দাবি ও সমন্বয় প্রক্রিয়াকরণ।" } },
      { id: "vat-17", filter: "advisory", title: { "en": "Import VAT & Customs Advisory", "bn": "আমদানি শুল্ক ও ভ্যাট পরামর্শ" }, desc: { "en": "Expert guidance on import VAT and customs compliance.", "bn": "আমদানি ভ্যাট ও কাস্টমস সম্মতিতে বিশেষজ্ঞ নির্দেশনা।" } },
      { id: "vat-18", filter: "return", title: { "en": "Mushak 4.3 – Declaration of Input-Output Coefficient", "bn": "মুশক ৪.৩ – ইনপুট-আউটপুট সহগ ঘোষণা" }, desc: { "en": "Assisting in preparing and submitting statutory coefficient declarations.", "bn": "সংবিধিবদ্ধ ইনপুট-আউটপুট সহগ ঘোষণা প্রস্তুত ও জমা দিতে সহায়তা।" } },
      { id: "vat-19", filter: "return", title: { "en": "Mushak 4.4 – Application for Disposal of Unused or Unusable Input", "bn": "মুশক ৪.৪ – অব্যবহৃত বা অনুপযোগী উপকরণ নিষ্পত্তির আবেদন" }, desc: { "en": "Guidance on disposing obsolete or unused input materials legally.", "bn": "অব্যবহৃত বা অনুপযোগী উপকরণ আইনানুগভাবে নিষ্পত্তির আবেদন।" } },
      { id: "vat-20", filter: "return", title: { "en": "Mushak 4.5 – Application for Disposal of Goods Damaged or Destroyed by Accident", "bn": "মুশক ৪.৫ – দুর্ঘটনায় ক্ষতিগ্রস্ত পণ্যের নিষ্পত্তির আবেদন" }, desc: { "en": "Documenting and getting approvals for damaged or destroyed inventory.", "bn": "দুর্ঘটনায় ক্ষতিগ্রস্ত বা ধ্বংসপ্রাপ্ত পণ্যের নিষ্পত্তির আবেদন প্রস্তুত।" } },
      { id: "vat-21", filter: "return", title: { "en": "Mushak 6.1 – Purchase Account Register", "bn": "মুশক ৬.১ – ক্রয় হিসাব পুস্তক" }, desc: { "en": "Maintaining statutory accounts of all domestic and import purchases.", "bn": "সকল ক্রয় হিসাবের সংবিধিবদ্ধ রেজিস্টার তৈরি ও সংরক্ষণ।" } },
      { id: "vat-22", filter: "return", title: { "en": "Mushak 6.2 – Sales Account Register", "bn": "মুশক ৬.২ – বিক্রয় হিসাব পুস্তক" }, desc: { "en": "Statutory record-keeping of all sales value and output tax.", "bn": "বিক্রয় মূল্য ও আউটপুট ভ্যাটের সংবিধিবদ্ধ রেজিস্টার সংরক্ষণ।" } },
      { id: "vat-23", filter: "return", title: { "en": "Mushak 6.2.1 – Purchase-Sales Account Register", "bn": "মুশক ৬.২.১ – ক্রয়-বিক্রয় হিসাব পুস্তক" }, desc: { "en": "Consolidated transaction record for combined purchase and sales.", "bn": "ক্রয় ও বিক্রয়ের জন্য সমন্বিত হিসাব পুস্তক বা রেজিস্টার।" } },
      { id: "vat-24", filter: "return", title: { "en": "Mushak 6.3 – Tax Invoice", "bn": "মুশক ৬.৩ – কর চালানপত্র" }, desc: { "en": "Guidelines and format compliance for issuing standard tax invoices.", "bn": "মানসম্মত কর চালানপত্র জারির নির্দেশিকা ও কমপ্লায়েন্স।" } },
      { id: "vat-25", filter: "return", title: { "en": "Mushak 6.4 – Invoice for Contractual Manufacturing", "bn": "মুশক ৬.৪ – চুক্তিভিত্তিক উৎপাদন চালানপত্র" }, desc: { "en": "Documentation and invoices for contract-based manufacturing processes.", "bn": "চুক্তিভিত্তিক উৎপাদনের চালানপত্র প্রস্তুত ও আইনি পরামর্শ।" } },
      { id: "vat-26", filter: "return", title: { "en": "Mushak 6.5 – Invoice for Transfer of Goods for Entity with Central Registration", "bn": "মুশক ৬.৫ – কেন্দ্রীয় নিবন্ধিত প্রতিষ্ঠানের পণ্য স্থানান্তর চালানপত্র" }, desc: { "en": "Tracking and invoicing internal goods transfers between branches.", "bn": "শাখা বা ইউনিটের মধ্যে পণ্য স্থানান্তরের চালানপত্র ও রেকর্ড।" } },
      { id: "vat-27", filter: "return", title: { "en": "Mushak 6.6 – Withholding VAT Certificate (VDS Certificate)", "bn": "মুশক ৬.৬ – উৎসে কর কর্তন সনদপত্র" }, desc: { "en": "Obtaining and documenting VAT deduction at source certificates.", "bn": "উৎস কর্তন সনদপত্র (ভিডিএস) সংগ্রহ ও ডকুমেন্টেশন।" } },
      { id: "vat-28", filter: "return", title: { "en": "Mushak 6.7 – Credit Note", "bn": "মুশক ৬.৭ – ক্রেডিট নোট" }, desc: { "en": "Adjusting VAT liability for returned goods or sales revisions.", "bn": "পণ্য ফেরত বা বিক্রয় মূল্যের সমন্বয় সাধনে ক্রেডিট নোট জারিকরণ।" } },
      { id: "vat-29", filter: "return", title: { "en": "Mushak 6.8 – Debit Note", "bn": "মুশক ৬.৮ – ডেবিট নোট" }, desc: { "en": "Accounting adjustments for increased supply value or price revisions.", "bn": "সরবরাহ মূল্য বৃদ্ধির ক্ষেত্রে ডেবিট নোট জারিকরণ ও সমন্বয়।" } },
      { id: "vat-30", filter: "return", title: { "en": "Mushak 6.9 – Turnover Tax Invoice", "bn": "মুশক ৬.৯ – টার্নওভার কর চালানপত্র" }, desc: { "en": "Invoicing and compliance support for turnover tax registered entities.", "bn": "টার্নওভার কর তালিকাভুক্ত প্রতিষ্ঠানের চালানপত্র ও কর সেবা।" } },
      { id: "vat-31", filter: "registration", title: { "en": "Proprietorship BIN Registration", "bn": "প্রোপাইটরশিপ ভ্যাট বিন নিবন্ধন" }, desc: { "en": "Obtaining 13-digit Business Identification Number (VAT BIN) for sole proprietorships under the VAT Act 2012.", "bn": "ভ্যাট আইন অনুযায়ী একক মালিকানা প্রতিষ্ঠানের জন্য ভ্যাট বিন নিবন্ধন।" } },
      { id: "vat-32", filter: "registration", title: { "en": "Partnership BIN Registration", "bn": "অংশীদারি ফার্মের বিন নিবন্ধন" }, desc: { "en": "Obtaining corporate Business Identification Number (VAT BIN) for partnership firms from the NBR VAT system.", "bn": "অংশীদারি দলিলের ভিত্তিতে অংশীদারি প্রতিষ্ঠানের জন্য ভ্যাট বিন নিবন্ধন।" } },
      { id: "vat-33", filter: "registration", title: { "en": "BIN Correction", "bn": "ভ্যাট বিন সংশোধন" }, desc: { "en": "Correcting errors in business name, address, or details in the online 13-digit VAT BIN profile.", "bn": "অনলাইন ভ্যাট পোর্টালে প্রতিষ্ঠানের নাম, ঠিকানা বা অন্যান্য ভুল সংশোধন।" } },
      { id: "vat-34", filter: "registration", title: { "en": "Category Correction (BIN)", "bn": "ভ্যাট বিন ক্যাটাগরি সংশোধন" }, desc: { "en": "Modifying or correcting the registered service/manufacturing category in the NBR VAT registration profile.", "bn": "ভ্যাট বিন প্রোফাইলে নিবন্ধিত ব্যবসায়িক বা উৎপাদন ক্যাটাগরি সংশোধন।" } },
      { id: "vat-35", filter: "registration", title: { "en": "BIN Number Connect to C&F Agent", "bn": "সিঅ্যান্ডএফ এজেন্টের সাথে বিন লিঙ্ককরণ" }, desc: { "en": "Connecting the 13-digit VAT BIN with the ASYCUDA World system for customs clearance.", "bn": "আমদানি-রপ্তানি কাস্টমস ছাড়করণের জন্য অ্যাসাইকুডা ওয়ার্ল্ড সিস্টেমে বিন লিঙ্ক করা।" } },
      { id: "vat-36", filter: "withholding", title: { "en": "Business Transfer Compliance (VAT Laws)", "bn": "ব্যবসা হস্তান্তর ভ্যাট কমপ্লায়েন্স" }, desc: { "en": "Ensuring VAT liability declarations, transfer of VAT BIN, and compliance with NBR rules during business acquisition.", "bn": "ব্যবসা হস্তান্তরের সময় ভ্যাট দায় ঘোষণা ও এনবিআর বিধিমালা পরিপালন।" } }
    ]
  },
  {
    id: "corporate",
    title: { "en": "Corporate Support", "bn": "কর্পোরেট সহায়তা" },
    subtitle: { "en": "Company secretarial, RJSC compliance, and business setup. Our expert team ensures statutory adherence.", "bn": "কোম্পানি সেক্রেটারিয়াল, আরজেএসসি কমপ্লায়েন্স এবং ব্যবসা সেটআপ। আমাদের বিশেষজ্ঞ দল আইনি সম্মতি নিশ্চিত করে।" },
    icon: Building,
    colorClass: "indigo",
    filters: [
      { id: "all", label: { "en": "All Services", "bn": "সকল সেবা" } },
      { id: "secretarial", label: { "en": "Company Secretarial", "bn": "কোম্পানি সেক্রেটারিয়াল" } },
      { id: "rjsc", label: { "en": "RJSC Compliance", "bn": "আরজেএসসি পরিপালন" } },
      { id: "setup", label: { "en": "Business Setup", "bn": "ব্যবসা সেটআপ" } }
    ],
    items: [
      { id: "corp-1", filter: "secretarial", title: { "en": "Board Meeting & AGM Documentation", "bn": "বোর্ড সভা ও বার্ষিক সাধারণ সভা ডকুমেন্টেশন" }, desc: { "en": "Complete preparation of board and AGM agendas and statutory records.", "bn": "বোর্ড ও বার্ষিক সাধারণ সভার এজেন্ডা এবং সংবিধিবদ্ধ রেকর্ড সম্পূর্ণ প্রস্তুতি।" } },
      { id: "corp-2", filter: "secretarial", title: { "en": "Minutes Preparation & Resolution Drafting", "bn": "মিনিট প্রস্তুতি ও রেজুলেশন খসড়া" }, desc: { "en": "Professional drafting of board resolutions and meeting minutes.", "bn": "বোর্ড রেজুলেশন ও সভার কার্যবিবরণীর পেশাদার খসড়া।" } },
      { id: "corp-3", filter: "secretarial", title: { "en": "Share Register Maintenance", "bn": "শেয়ার রেজিস্টার রক্ষণাবেক্ষণ" }, desc: { "en": "Accurate and updated shareholder records and transfer tracking.", "bn": "সঠিক ও হালনাগাদ শেয়ারহোল্ডার রেকর্ড এবং হস্তান্তর ট্র্যাকিং।" } },
      { id: "corp-4", filter: "secretarial", title: { "en": "Statutory Register Maintenance", "bn": "সংবিধিবদ্ধ রেজিস্টার রক্ষণাবেক্ষণ" }, desc: { "en": "Timely updates of all mandatory registers as per company law.", "bn": "কোম্পানি আইন অনুযায়ী সমস্ত বাধ্যতামূলক রেজিস্টারের সময়োপযোগী হালনাগাদ।" } },
      { id: "corp-5", filter: "secretarial", title: { "en": "Corporate Record Keeping", "bn": "কর্পোরেট রেকর্ড সংরক্ষণ" }, desc: { "en": "Secure archiving and organized document system for long-term compliance.", "bn": "দীর্ঘমেয়াদী সম্মতির জন্য নিরাপদ সংরক্ষণ এবং সংগঠিত নথি ব্যবস্থা।" } },
      { id: "corp-6", filter: "rjsc", title: { "en": "RJSC Annual Return Filing", "bn": "আরজেএসসি বার্ষিক রিটার্ন দাখিল" }, desc: { "en": "Preparation and submission of annual return to RJSC within deadline.", "bn": "আরজেএসসি-তে বার্ষিক রিটার্ন প্রস্তুত ও সময়মত দাখিল।" } },
      { id: "corp-7", filter: "rjsc", title: { "en": "Appointment of Director (RJSC)", "bn": "পরিচালক নিয়োগ (আরজেএসসি)" }, desc: { "en": "Complete documentation and filing for director changes.", "bn": "পরিচালক পরিবর্তনের জন্য সম্পূর্ণ ডকুমেন্টেশন এবং দাখিল।" } },
      { id: "corp-8", filter: "rjsc", title: { "en": "Share Transfer & Allotment", "bn": "শেয়ার হস্তান্তর ও বরাদ্দ" }, desc: { "en": "Legal processing of share transfers and allotment returns.", "bn": "শেয়ার হস্তান্তর এবং বরাদ্দ রিটার্নের আইনি প্রক্রিয়াকরণ।" } },
      { id: "corp-9", filter: "rjsc", title: { "en": "Increase of Authorized Capital (RJSC)", "bn": "অনুমোদিত মূলধন বৃদ্ধি (আরজেএসসি)" }, desc: { "en": "Capital restructuring and RJSC approval support.", "bn": "মূলধন পুনর্গঠন এবং আরজেএসসি অনুমোদন সহায়তা।" } },
      { id: "corp-10", filter: "rjsc", title: { "en": "Company Name Change", "bn": "কোম্পানির নাম পরিবর্তন" }, desc: { "en": "Name clearance, resolution, and registry filing for name change.", "bn": "নাম পরিবর্তনের জন্য নাম ছাড়পত্র, রেজুলেশন এবং রেজিস্ট্রি দাখিল।" } },
      { id: "corp-11", filter: "rjsc", title: { "en": "Memorandum & Articles Amendment", "bn": "মেমোরেন্ডাম ও আর্টিকেলস সংশোধন" }, desc: { "en": "Revision of MOA & AOA with special resolution and filing.", "bn": "বিশেষ রেজুলেশনসহ এমওএ ও এওএ সংশোধন এবং দাখিল।" } },
      { id: "corp-12", filter: "rjsc", title: { "en": "Winding Up of Company (RJSC)", "bn": "কোম্পানি অবসান / বন্ধ (আরজেএসসি)" }, desc: { "en": "Guidance and documentation for company closure.", "bn": "কোম্পানি বন্ধের জন্য নির্দেশনা ও ডকুমেন্টেশন।" } },
      { id: "corp-13", filter: "setup", title: { "en": "Business Structure Advisory", "bn": "ব্যবাসায়িক কাঠামো পরামর্শ" }, desc: { "en": "Expert advice on choosing the optimal business legal structure.", "bn": "সর্বোত্তম ব্যবসায়িক আইনি কাঠামো বেছে নেওয়ার বিষয়ে বিশেষজ্ঞ পরামর্শ।" } },
      { id: "corp-14", filter: "setup", title: { "en": "RJSC Company Registration (Private Limited)", "bn": "আরজেএসসি কোম্পানি নিবন্ধন (প্রাইভেট লিমিটেড)" }, desc: { "en": "End‑to‑end support for registering a new private or public company.", "bn": "নতুন প্রাইভেট বা পাবলিক কোম্পানি নিবন্ধনের জন্য সম্পূর্ণ সহায়তা।" } },
      { id: "corp-15", filter: "setup", title: { "en": "Partnership Firm Registration (RJSC)", "bn": "অংশীদারি ফার্ম নিবন্ধন (আরজেএসসি)" }, desc: { "en": "Registration of partnership deeds and RJSC enlistment.", "bn": "অংশীদারি দলিল নিবন্ধন এবং আরজেএসসি তালিকাভুক্তি।" } },
      { id: "corp-16", filter: "setup", title: { "en": "Joint Venture (JV) Formation", "bn": "যৌথ উদ্যোগ (জেভি) গঠন" }, desc: { "en": "Legal and structural support for joint venture agreements.", "bn": "যৌথ উদ্যোগ চুক্তির জন্য আইনি ও কাঠামোগত সহায়তা।" } },
      { id: "corp-17", filter: "setup", title: { "en": "Foreign Company Branch Office", "bn": "বিদেশি কোম্পানি শাখা অফিস" }, desc: { "en": "Registration of branch or liaison offices for foreign entities.", "bn": "বিদেশি প্রতিষ্ঠানের জন্য শাখা বা লিয়াজোঁ অফিস নিবন্ধন।" } },
      { id: "corp-18", filter: "setup", title: { "en": "Foundation Incorporation By RJSC", "bn": "ফাউন্ডেশন নিবন্ধন (আরজেএসসি)" }, desc: { "en": "End-to-end registration of foundations, including MoA/AoA preparation, name clearance, and RJSC registration.", "bn": "আরজেএসসি থেকে মেমোরেন্ডাম ও আর্টিকেলস প্রস্তুতসহ ফাউন্ডেশন নিবন্ধন।" } },
      { id: "corp-19", filter: "setup", title: { "en": "NGO Registration by RJSC", "bn": "এনজিও নিবন্ধন (আরজেএসসি)" }, desc: { "en": "Registration of Non-Governmental Organizations under the societies/companies framework of RJSC, ensuring compliance.", "bn": "আরজেএসসি-এর অধীনে বেসরকারি সংস্থা (এনজিও) নিবন্ধন ও অনুমোদন।" } },
      { id: "corp-20", filter: "setup", title: { "en": "Digital Business Identification (DBID) Registration", "bn": "ডিজিটাল বিজনেস আইডি (DBID) নিবন্ধন" }, desc: { "en": "Obtaining DBID registration from the Ministry of Commerce for e-commerce, f-commerce, and digital business entities.", "bn": "অনলাইন ও ই-কমার্স ব্যবসার জন্য বাণিজ্য মন্ত্রণালয় থেকে ডিবিআইডি নিবন্ধন।" } },
      { id: "corp-21", filter: "setup", title: { "en": "RJSC Company Registration (OPC)", "bn": "আরজেএসসি কোম্পানি নিবন্ধন (ওপিসি)" }, desc: { "en": "Full registration of One Person Companies (OPC) at RJSC, including MOA/AOA drafting and certificate collection.", "bn": "আরজেএসসি-তে এক ব্যক্তি কোম্পানি (ওপিসি) নিবন্ধন ও ইনকর্পোরেশন।" } },
      { id: "corp-22", filter: "setup", title: { "en": "RJSC Company Registration (Foreign Shareholder)", "bn": "আরজেএসসি কোম্পানি নিবন্ধন (বিদেশি অংশীদার)" }, desc: { "en": "Incorporating private limited companies with foreign equity ownership, branch capital controls, and BIDA liaison support.", "bn": "বিদেশি শেয়ারহোল্ডার বা অংশীদারিত্বের ভিত্তিতে লিমিটেড কোম্পানি নিবন্ধন।" } },
      { id: "corp-23", filter: "setup", title: { "en": "Society Registration By RJSC", "bn": "সমিতি নিবন্ধন (আরজেএসসি)" }, desc: { "en": "Registration of non-profit associations, societies, and clubs at RJSC under the Societies Registration Act.", "bn": "আরজেএসসি থেকে সোসাইটি রেজিস্ট্রেশন অ্যাক্টের অধীনে সমিতি বা ক্লাব নিবন্ধন।" } },
      { id: "corp-24", filter: "setup", title: { "en": "Category Correction (Trade License)", "bn": "ট্রেড লাইসেন্স ক্যাটাগরি সংশোধন" }, desc: { "en": "Correcting or updating the business category listed in city corporation or municipality trade licenses.", "bn": "ট্রেড লাইসেন্সে ব্যবসায়িক ক্যাটাগরি সংশোধন ও নবায়ন মূল্য সমন্বয়।" } },
      { id: "corp-25", filter: "setup", title: { "en": "Trade License Registration", "bn": "ট্রেড লাইসেন্স নিবন্ধন" }, desc: { "en": "Applying for new trade licenses from city corporations, municipalities, or union parishads for business setups.", "bn": "সিটি কর্পোরেশন বা স্থানীয় সরকার থেকে নতুন ট্রেড লাইসেন্স সংগ্রহ।" } },
      { id: "corp-26", filter: "setup", title: { "en": "Trade License Renewal", "bn": "ট্রেড লাইসেন্স নবায়ন" }, desc: { "en": "Filing annual renewals for business trade licenses with city corporations, municipalities, and local governments.", "bn": "প্রতি বছর ট্রেড লাইসেন্স নবায়নের জন্য সিটি কর্পোরেশনে আবেদন।" } },
      { id: "corp-27", filter: "setup", title: { "en": "Trade License Category Update", "bn": "ট্রেড লাইসেন্স ক্যাটাগরি পরিবর্তন" }, desc: { "en": "Updating or expanding the scope of business operations listed under the trade license category.", "bn": "ট্রেড লাইসেন্সে নতুন ব্যবসায়িক কার্যক্রম যুক্ত করা বা আপডেট করা।" } },
      { id: "corp-28", filter: "setup", title: { "en": "Trade License Name Update / Renaming", "bn": "ট্রেড লাইসেন্স নাম পরিবর্তন" }, desc: { "en": "Processing official business name changes or renaming on the local government trade license.", "bn": "ট্রেড লাইসেন্সে প্রতিষ্ঠানের নতুন নাম আপডেট বা সংশোধন।" } },
      { id: "corp-29", filter: "setup", title: { "en": "Trade License Cancellation", "bn": "ট্রেড লাইসেন্স বাতিল" }, desc: { "en": "Filing applications for official cancellation or surrender of trade licenses for closed business entities.", "bn": "কারবার বন্ধের ক্ষেত্রে ট্রেড লাইসেন্স আনুষ্ঠানিকভাবে সমর্পণ বা বাতিল।" } },
      { id: "corp-30", filter: "setup", title: { "en": "Trade License for Proprietorship", "bn": "প্রোপাইটরশিপ ট্রেড লাইসেন্স" }, desc: { "en": "Obtaining trade license specifically tailored for sole proprietorship businesses with quick processing.", "bn": "একক মালিকানাধীন ব্যবসার জন্য নতুন ট্রেড লাইসেন্স প্রস্তুত।" } },
      { id: "corp-31", filter: "setup", title: { "en": "Trade License for Partnership", "bn": "অংশীদারি প্রতিষ্ঠানের ট্রেড লাইসেন্স" }, desc: { "en": "Obtaining trade license for partnership firms, utilizing partnership deed copies and local office setups.", "bn": "অংশীদারি দলিলের অনুলিপিসহ অংশীদারি প্রতিষ্ঠানের ট্রেড লাইসেন্স সংগ্রহ।" } },
      { id: "corp-32", filter: "setup", title: { "en": "Trade License for Private Limited Company", "bn": "লিমিটেড কোম্পানির ট্রেড লাইসেন্স" }, desc: { "en": "Applying for trade licenses for private limited companies, utilizing incorporation certificates and Form XII.", "bn": "আরজেএসসি ইনকর্পোরেশন দলিলের মাধ্যমে লিমিটেড কোম্পানির ট্রেড লাইসেন্স।" } },
      { id: "corp-33", filter: "setup", title: { "en": "Trade License Correction", "bn": "ট্রেড লাইসেন্স সংশোধন" }, desc: { "en": "Correcting clerical errors, names, addresses, or structural information on issued trade licenses.", "bn": "ইস্যুকৃত ট্রেড লাইসেন্সের ভুল বানান, ঠিকানা বা তথ্য সংশোধন।" } },
      { id: "corp-34", filter: "setup", title: { "en": "Fire License", "bn": "ফায়ার লাইসেন্স" }, desc: { "en": "Obtaining Fire Safety Clearance Certificate and Fire License from the Fire Service & Civil Defence department.", "bn": "ফায়ার সার্ভিস ও সিভিল ডিফেন্স অধিদপ্তর থেকে ফায়ার লাইসেন্স সংগ্রহ।" } },
      { id: "corp-35", filter: "setup", title: { "en": "Factory License", "bn": "ফ্যাক্টরি লাইসেন্স" }, desc: { "en": "Registration and licensing of factories under DIFE (Department of Inspection for Factories and Establishments).", "bn": "ডিআইএফই (DIFE) থেকে নতুন ফ্যাক্টরি বা কারখানা লাইসেন্স সংগ্রহ।" } },
      { id: "corp-36", filter: "setup", title: { "en": "Environmental License / Clearance Certificate", "bn": "পরিবেশগত ছাড়পত্র" }, desc: { "en": "Securing Environmental Clearance Certificate (ECC) from the Department of Environment (DoE).", "bn": "পরিবেশ অধিদপ্তর থেকে নতুন পরিবেশগত ছাড়পত্র (ECC) সংগ্রহ।" } },
      { id: "corp-37", filter: "setup", title: { "en": "BSTI Certification / Packaging Approval", "bn": "বিএসটিআই সনদ ও মোড়কজাতকরণ অনুমোদন" }, desc: { "en": "Obtaining product quality standard certification marks and packaging clearance from BSTI.", "bn": "বিএসটিআই থেকে পণ্যের মান নিয়ন্ত্রণ সনদ ও মোড়কজাতকরণ ছাড়পত্র।" } },
      { id: "corp-38", filter: "setup", title: { "en": "Drug License", "bn": "ড্রাগ লাইসেন্স" }, desc: { "en": "Registration and drug licensing from Directorate General of Drug Administration (DGDA) for retail/wholesale pharmacy.", "bn": "ঔষধ প্রশাসন অধিদপ্তর (DGDA) থেকে নতুন ড্রাগ লাইসেন্স সংগ্রহ।" } },
      { id: "corp-39", filter: "setup", title: { "en": "DOT License", "bn": "বস্ত্র অধিদপ্তর নিবন্ধন (DOT)" }, desc: { "en": "Registration and licensing under the Department of Textiles (DoT) for buying houses and textile mills.", "bn": "বস্ত্র অধিদপ্তর থেকে টেক্সটাইল বা বায়িং হাউজ নিবন্ধন সনদ।" } },
      { id: "corp-40", filter: "setup", title: { "en": "Explosive License", "bn": "বিস্ফোরক লাইসেন্স" }, desc: { "en": "Specialized licensing for storage, import, or handling of hazardous chemicals/explosives from the Dept of Explosives.", "bn": "বিস্ফোরক পরিদপ্তর থেকে রাসায়নিক বা বিপজ্জনক জ্বালানি লাইসেন্স।" } },
      { id: "corp-41", filter: "setup", title: { "en": "Import Registration Certificate (IRC)", "bn": "আমদানি নিবন্ধন সনদ (IRC)" }, desc: { "en": "Obtaining IRC from the Office of the Chief Controller of Imports & Exports (CCI&E) for commercial/industrial imports.", "bn": "সিসিআইঅ্যান্ডই (CCI&E) অফিস থেকে নতুন আমদানি নিবন্ধন সনদ সংগ্রহ।" } },
      { id: "corp-42", filter: "setup", title: { "en": "Export Registration Certificate (ERC)", "bn": "রপ্তানি নিবন্ধন সনদ (ERC)" }, desc: { "en": "Applying for and securing ERC from CCI&E to legally export products from Bangladesh.", "bn": "সিসিআইঅ্যান্ডই (CCI&E) থেকে নতুন রপ্তানি নিবন্ধন সনদ সংগ্রহ।" } },
      { id: "corp-43", filter: "setup", title: { "en": "IRC Renewal", "bn": "আইআরসি নবায়ন" }, desc: { "en": "Annual renewal of IRC and calculation of import slab-wise renewal fees at CCI&E.", "bn": "সিসিআইঅ্যান্ডই অফিসে বার্ষিক আইআরসি নবায়ন ফি দাখিল ও সম্পাদন।" } },
      { id: "corp-44", filter: "setup", title: { "en": "ERC Renewal", "bn": "ইআরসি নবায়ন" }, desc: { "en": "Annual renewal of ERC with statutory declarations and association membership compliance.", "bn": "চেম্বার মেম্বারশিপ পরিপালন সাপেক্ষে বার্ষিক ইআরসি নবায়ন।" } },
      { id: "corp-45", filter: "setup", title: { "en": "EPB Registration", "bn": "রপ্তানি উন্নয়ন ব্যুরো নিবন্ধন (EPB)" }, desc: { "en": "Registering businesses with the Export Promotion Bureau (EPB) for certificates of origin and export incentives.", "bn": "রপ্তানি প্রণোদনা ও সনদের জন্য রপ্তানি উন্নয়ন ব্যুরোতে নিবন্ধন।" } },
      { id: "corp-46", filter: "setup", title: { "en": "BIDA Registration", "bn": "বিডা নিবন্ধন (BIDA)" }, desc: { "en": "Registering industrial projects and foreign/local investment proposals with Bangladesh Investment Development Authority.", "bn": "বাংলাদেশ বিনিয়োগ উন্নয়ন কর্তৃপক্ষ (বিডা) থেকে লিয়াজোঁ বা প্রকল্প নিবন্ধন।" } },
      { id: "corp-47", filter: "setup", title: { "en": "Health & Sanitary License", "bn": "হেলথ অ্যান্ড স্যানিটারি লাইসেন্স" }, desc: { "en": "Obtaining sanitary and health clearance certificates from local authorities for food/hospitality businesses.", "bn": "খাদ্য ও রেস্টুরেন্ট ব্যবসার জন্য স্যানিটারি লাইসেন্স সংগ্রহ।" } },
      { id: "corp-48", filter: "rjsc", title: { "en": "Increase of Paid-up Capital (RJSC)", "bn": "পরিশোধিত মূলধন বৃদ্ধি (আরজেএসসি)" }, desc: { "en": "Completing the share allotment (Form XV) and capital declaration filings at RJSC to increase paid-up capital.", "bn": "কোম্পানির পরিশোধিত মূলধন বৃদ্ধি প্রসেস ও আরজেএসসি-তে ফর্ম দাখিল।" } },
      { id: "corp-49", filter: "rjsc", title: { "en": "Business Ownership Change", "bn": "ব্যবসার মালিকানা পরিবর্তন" }, desc: { "en": "Structuring corporate transfer of shares, director updates, and legal changes of ownership for businesses.", "bn": "কোম্পানির শেয়ার ট্রান্সফার ও আইনি অংশীদারিত্ব পরিবর্তন প্রসেসিং।" } },
      { id: "corp-50", filter: "rjsc", title: { "en": "Share Allotment (Foreign Director)", "bn": "শেয়ার বরাদ্দ (বিদেশি পরিচালক)" }, desc: { "en": "Allotting shares to foreign directors, processing BIDA inward remittance certificates, and RJSC compliance reporting.", "bn": "বিদেশি পরিচালকদের শেয়ার বরাদ্দ, রেমিট্যান্স সার্টিফিকেট ও আরজেএসসি ফাইলিং।" } },
      { id: "corp-51", filter: "rjsc", title: { "en": "Partnership Firm Ownership Change", "bn": "অংশীদারি প্রতিষ্ঠানের মালিকানা পরিবর্তন" }, desc: { "en": "Drafting partnership deed modifications, processing partner exit/entry, and updating registrations at RJSC.", "bn": "সংশোধিত অংশীদারি চুক্তিপত্র প্রস্তুত ও আরজেএসসি-তে মালিকানা আপডেট।" } },
      { id: "corp-52", filter: "rjsc", title: { "en": "Winding Up of Partnership Firm", "bn": "অংশীদারি ফার্ম অবসান" }, desc: { "en": "Drafting dissolution deed, settlement of accounts, and official cancellation of registration at RJSC.", "bn": "অংশীদারি কারবার বন্ধ বা অবসানের চুক্তিপত্র ও আরজেএসসি বাতিল আবেদন।" } },
      { id: "corp-53", filter: "rjsc", title: { "en": "RJSC Documentation & Compliance Support", "bn": "আরজেএসসি ডকুমেন্টেশন ও কমপ্লায়েন্স সহায়তা" }, desc: { "en": "Drafting company resolutions, updating registers, and providing compliance support for RJSC inspections.", "bn": "বোর্ড রেজুলেশন, সংবিধিবদ্ধ রেকর্ড ও আরজেএসসি কমপ্লায়েন্স সহায়তা।" } },
      { id: "corp-54", filter: "rjsc", title: { "en": "Removal of Director (RJSC)", "bn": "পরিচালক অপসারণ (আরজেএসসি)" }, desc: { "en": "Processing director removals, drafting board resolutions, calling extraordinary meetings, and filing Form III with RJSC.", "bn": "অংশীদারদের রেজুলেশন সাপেক্ষে পরিচালক অপসারণের ফর্ম ৩ আরজেএসসি-তে দাখিল।" } },
      { id: "corp-55", filter: "setup", title: { "en": "BGBA Membership", "bn": "বিজিবিএ মেম্বারশিপ" }, desc: { "en": "Assistance in preparing documents, applications, and follow-up for Bangladesh Garments Buying House Association membership.", "bn": "বাংলাদেশ গার্মেন্টস বায়িং হাউজ অ্যাসোসিয়েশন মেম্বারশিপ সংগ্রহ সহায়তা।" } },
      { id: "corp-56", filter: "setup", title: { "en": "BASIS Membership Update", "bn": "বেসিস মেম্বারশিপ হালনাগাদ" }, desc: { "en": "Updating company profile, representative changes, and annual renewals at BASIS.", "bn": "বেসিস (BASIS) অ্যাসোসিয়েশন প্রোফাইল হালনাগাদ ও নবায়ন ফলোআপ।" } },
      { id: "corp-57", filter: "setup", title: { "en": "IRC Membership", "bn": "চেম্বার বা অ্যাসোসিয়েশন মেম্বারশিপ (IRC)" }, desc: { "en": "Securing mandatory chamber of commerce or trade association memberships needed to obtain and renew the IRC.", "bn": "আইআরসি সংগ্রহ ও নবায়নের জন্য চেম্বার মেম্বারশিপ সার্টিফিকেট সংগ্রহ।" } },
      { id: "corp-58", filter: "setup", title: { "en": "Association Membership Services", "bn": "অ্যাসোসিয়েশন মেম্বারশিপ সেবা" }, desc: { "en": "End-to-end consulting for membership in BGMEA, BKMEA, FBCCI, or local chambers of commerce.", "bn": "বিজিএমইএ, বিকেএমইএ বা বিভিন্ন কমার্শিয়াল চেম্বারে মেম্বারশিপ প্রসেসিং।" } },
      { id: "corp-59", filter: "rjsc", title: { "en": "ESG/ESRM Compliance Services", "bn": "ইএসজি ও ইএসআরএম কমপ্লায়েন্স" }, desc: { "en": "Structuring Environmental, Social & Governance (ESG) guidelines and Environmental & Social Risk Management (ESRM) audits.", "bn": "কর্পোরেট ইএসজি (পরিবেশ ও সামাজিক গভর্ন্যান্স) অডিট ও ইএসআরএম কমপ্লায়েন্স।" } },
      { id: "corp-60", filter: "rjsc", title: { "en": "Trademark Registration", "bn": "ট্রেডমার্ক নিবন্ধন" }, desc: { "en": "Search, application, publication and final registration of trademarks at DPDT.", "bn": "ডিপিডিটি (DPDT) থেকে নতুন লোগো, ব্র্যান্ড বা ট্রেডমার্ক নিবন্ধন।" } },
      { id: "corp-61", filter: "rjsc", title: { "en": "Copyright Registration", "bn": "কপিরাইট নিবন্ধন" }, desc: { "en": "Filing copyright registration applications for software, artistic works, literature, and designs with the Copyright Office.", "bn": "সফটওয়্যার, সাহিত্য বা ডিজাইনের স্বত্বাধিকার রক্ষার জন্য কপিরাইট নিবন্ধন।" } }
    ]
  },
  {
    id: "finance",
    title: { "en": "Finance & Accounting", "bn": "ফিন্যান্স ও অ্যাকাউন্টিং" },
    subtitle: { "en": "Professional bookkeeping, auditing, and financial reporting. Strategy-driven financial management.", "bn": "পেশাদার হিসাবরক্ষণ, অডিটিং এবং আর্থিক প্রতিবেদন। কৌশলগত আর্থিক ব্যবস্থাপনা।" },
    icon: PieChart,
    colorClass: "amber",
    filters: [
      { id: "all", label: { "en": "All Services", "bn": "সকল সেবা" } },
      { id: "bookkeeping", label: { "en": "Bookkeeping", "bn": "হিসাবরক্ষণ" } },
      { id: "audit", label: { "en": "Internal Audit", "bn": "অভ্যন্তরীণ নিরীক্ষা" } },
      { id: "reporting", label: { "en": "Reporting", "bn": "প্রতিবেদন" } },
      { id: "bpo", label: { "en": "BPO Services", "bn": "বিপিও সার্ভিস" } }
    ],
    items: [
      { id: "fin-1", filter: "bookkeeping", title: { "en": "General Bookkeeping", "bn": "সাধারণ হিসাবরক্ষণ" }, desc: { "en": "Daily recording of financial transactions and ledger maintenance.", "bn": "দৈনিক আর্থিক লেনদেন রেকর্ড এবং লেজার রক্ষণাবেক্ষণ।" } },
      { id: "fin-2", filter: "bookkeeping", title: { "en": "Bank Reconciliation", "bn": "ব্যাংক সমন্বয়" }, desc: { "en": "Periodic verification of bank statements with internal records.", "bn": "অভ্যন্তরীণ রেকর্ডের সাথে ব্যাংক স্টেটমেন্টের নিয়মিত যাচাইকরণ।" } },
      { id: "fin-3", filter: "bpo", title: { "en": "Accounts Payable & Receivable", "bn": "প্রদেয় ও প্রাপ্য হিসাব" }, desc: { "en": "Efficient management of invoices, payments, and collections.", "bn": "ইনভয়েস, পেমেন্ট এবং সংগ্রহের দক্ষ ব্যবস্থাপনা।" } },
      { id: "fin-4", filter: "reporting", title: { "en": "Monthly Financial Reporting", "bn": "মাসিক আর্থিক প্রতিবেদন" }, desc: { "en": "Detailed profit & loss, balance sheet, and cash flow analysis.", "bn": "বিস্তারিত লাভ-ক্ষতি, ব্যালেন্স শীট এবং নগদ প্রবাহ বিশ্লেষণ।" } },
      { id: "fin-5", filter: "audit", title: { "en": "Internal Audit Services", "bn": "অভ্যন্তরীণ নিরীক্ষা সেবা" }, desc: { "en": "Strategic review of internal controls and risk management.", "bn": "অভ্যন্তরীণ নিয়ন্ত্রণ এবং ঝুঁকি ব্যবস্থাপনার কৌশলগত পর্যালোচনা।" } },
      { id: "fin-6", filter: "bookkeeping", title: { "en": "Accounting Software Setup", "bn": "হিসাবরক্ষণ সফটওয়্যার সেটআপ" }, desc: { "en": "Implementation and support for QuickBooks, Xero, and Tally.", "bn": "কুইক বুকস, জেরো এবং ট্যালি সফটওয়্যার সেটআপ ও সহায়তা।" } },
      { id: "fin-7", filter: "reporting", title: { "en": "Financial Statement Preparation", "bn": "আর্থিক বিবরণী প্রস্তুত" }, desc: { "en": "Statutory financial statements as per IFRS and local regulations.", "bn": "আইএফআরএস এবং স্থানীয় নিয়ম অনুযায়ী সংবিধিবদ্ধ আর্থিক বিবরণী।" } },
      { id: "fin-8", filter: "bpo", title: { "en": "Finance Outsourcing (BPO)", "bn": "ফিন্যান্স আউটসোর্সিং" }, desc: { "en": "Comprehensive backend support for all financial operations.", "bn": "সমস্ত আর্থিক কার্যক্রমের জন্য সম্পূর্ণ ব্যাকএন্ড সহায়তা।" } },
      { id: "fin-9", filter: "reporting", title: { "en": "Audit Report Signing (DVS System)", "bn": "অডিট রিপোর্ট সাইনিং (DVS সিস্টেম)" }, desc: { "en": "CA-signed audit reports generated and validated via the ICAB Document Verification System (DVS) for bank/NBR use.", "bn": "ডিভিএস (DVS) সিস্টেমে নিবন্ধিত চার্টার্ড অ্যাকাউন্ট্যান্ট স্বাক্ষরিত অডিট রিপোর্ট।" } },
      { id: "fin-10", filter: "reporting", title: { "en": "Audit Report Signing (Non-DVS)", "bn": "অডিট রিপোর্ট সাইনিং (নন-DVS)" }, desc: { "en": "Audit report signing and financial validation for institutions/internal audits not requiring NBR DVS codes.", "bn": "নন-ডিভিএস সিস্টেমে এনজিও বা ইন্টারনাল অডিটের জন্য ফাইন্যান্সিয়াল রিপোর্ট সাইনিং।" } },
      { id: "fin-11", filter: "reporting", title: { "en": "Financial Reporting & Audit Documentation Support", "bn": "আর্থিক প্রতিবেদন ও অডিট নথিপত্র প্রস্তুত সহায়তা" }, desc: { "en": "Helping businesses prepare trial balances, ledger reconciliations, and notes to accounts before official audit begins.", "bn": "বার্ষিক নিরীক্ষার পূর্বে লেজার রিকনসিলিয়েশন ও নথিপত্র প্রস্তুত সহায়তা।" } },
      { id: "fin-12", filter: "reporting", title: { "en": "Asset Valuation Report Preparation", "bn": "সম্পত্তি মূল্যায়ন প্রতিবেদন প্রস্তুত" }, desc: { "en": "Physical inspection, valuation computations, and drafting certified reports of physical/financial assets.", "bn": "ব্যবসায়িক বা ব্যক্তিগত স্থাবর-অস্থাবর সম্পত্তির পেশাদার মূল্যায়ন রিপোর্ট।" } }
    ]
  },
  {
    id: "hr",
    title: { "en": "HR & Payroll", "bn": "এইচআর ও পেরোল" },
    subtitle: { "en": "Comprehensive human resource management and seamless payroll solutions.", "bn": "ব্যাপক মানব সম্পদ ব্যবস্থাপনা এবং পেরোল সমাধান।" },
    icon: Users,
    colorClass: "rose",
    filters: [
      { id: "all", label: { "en": "All Services", "bn": "সকল সেবা" } },
      { id: "payroll", label: { "en": "Payroll", "bn": "পেরোল" } },
      { id: "lifecycle", label: { "en": "Employee Lifecycle", "bn": "জীবনচক্র" } },
      { id: "policy", label: { "en": "Policy & Training", "bn": "নীতি ও প্রশিক্ষণ" } },
      { id: "compliance", label: { "en": "Compliance", "bn": "পরিপালন" } }
    ],
    items: [
      { id: "hr-1", filter: "payroll", title: { "en": "Payroll Processing", "bn": "পেরোল প্রসেসিং" }, desc: { "en": "Timely and accurate salary calculation and disbursements.", "bn": "সময়মতো এবং নির্ভুল বেতন গণনা ও বিতরণ।" } },
      { id: "hr-2", filter: "lifecycle", title: { "en": "Employee Onboarding", "bn": "কর্মচারী অনবোর্ডিং" }, desc: { "en": "Complete documentation and orientation for new hires.", "bn": "নতুন নিয়োগকৃতদের জন্য সম্পূর্ণ ডকুমেন্টেশন এবং ওরিয়েন্টেশন।" } },
      { id: "hr-3", filter: "lifecycle", title: { "en": "Attendance & Leave Tracking", "bn": "হাজিরা ও ছুটি ট্র্যাকিং" }, desc: { "en": "Automated monitoring of employee attendance and leave records.", "bn": "কর্মচারীদের হাজিরা ও ছুটির রেকর্ডের স্বয়ংক্রিয় তদারকি।" } },
      { id: "hr-4", filter: "policy", title: { "en": "Performance Appraisal", "bn": "কর্মমূল্যায়ন" }, desc: { "en": "Customizable evaluation systems for employee performance tracking.", "bn": "কর্মচারীদের কর্মদক্ষতা ট্র্যাকিংয়ের জন্য কাস্টমাইজযোগ্য মূল্যায়ন ব্যবস্থা।" } },
      { id: "hr-5", filter: "policy", title: { "en": "HR Policy Development", "bn": "এইচআর পলিসি প্রণয়ন" }, desc: { "en": "Formulation of company policies aligned with global standards.", "bn": "বৈশ্বিক মান অনুযায়ী কোম্পানির পলিসি বা নীতিমালা প্রণয়ন।" } },
      { id: "hr-6", filter: "compliance", title: { "en": "Labor Law Compliance", "bn": "শ্রম আইন পরিপালন" }, desc: { "en": "Expert guidance to ensure adherence to local labor regulations.", "bn": "স্থানীয় শ্রম আইন মেনে চলার জন্য বিশেষজ্ঞ নির্দেশনা।" } },
      { id: "hr-7", filter: "payroll", title: { "en": "PF & Gratuity Management", "bn": "পিএফ ও গ্র্যাচুইটি ব্যবস্থাপনা" }, desc: { "en": "Administration of provident and gratuity funds for employees.", "bn": "কর্মচারীদের প্রভিডেন্ট ও গ্র্যাচুইটি ফান্ডের প্রশাসনিক ব্যবস্থাপনা।" } },
      { id: "hr-8", filter: "lifecycle", title: { "en": "Exit & Settlement", "bn": "অব্যাহতি ও নিষ্পত্তি" }, desc: { "en": "Smooth management of employee departures and final settlements.", "bn": "কর্মচারীদের বিদায় এবং চূড়ান্ত পাওনা নিষ্পত্তির মসৃণ ব্যবস্থাপনা।" } }
    ]
  },
  {
    id: "training",
    title: { "en": "Training & Academy", "bn": "প্রশিক্ষণ ও একাডেমি" },
    subtitle: { "en": "Professional development, certification, and exam preparation programs.", "bn": "পেশাগত উন্নয়ন, সার্টিফিকেশন এবং পরীক্ষার প্রস্তুতিমূলক প্রোগ্রাম।" },
    icon: GraduationCap,
    colorClass: "cyan",
    filters: [
      { id: "all", label: { "en": "All Courses", "bn": "সকল কোর্স" } },
      { id: "tax-vat", label: { "en": "Tax & VAT", "bn": "ট্যাক্স ও ভ্যাট" } },
      { id: "legal", label: { "en": "Legal Exams", "bn": "আইনি পরীক্ষা" } },
      { id: "academic", label: { "en": "Practical/Academic", "bn": "ব্যবহারিক/একাডেমিক" } },
      { id: "corporate", label: { "en": "Corporate Skill", "bn": "কর্পোরেট দক্ষতা" } }
    ],
    items: [
      { id: "tr-1", filter: "tax-vat", title: { "en": "Income Tax Training", "bn": "আয়কর প্রশিক্ষণ" }, desc: { "en": "Practical training on income tax return preparation and laws.", "bn": "আয়কর রিটার্ন প্রস্তুতি এবং আইন নিয়ে ব্যবহারিক প্রশিক্ষণ।" } },
      { id: "tr-2", filter: "tax-vat", title: { "en": "VAT & Customs Deep Dive", "bn": "ভ্যাট ও কাস্টমস ডিটেইলড কোর্স" }, desc: { "en": "Comprehensive course on VAT registration, Mushak and customs.", "bn": "ভ্যাট নিবন্ধন, মুশক এবং কাস্টমস নিয়ে বিস্তারিত কোর্স।" } },
      { id: "tr-3", filter: "legal", title: { "en": "Bar Council Exam Prep", "bn": "বার কাউন্সিল পরীক্ষা প্রস্তুতি" }, desc: { "en": "Structured course for Bar Council enrollment and MCQ/Written.", "bn": "বার কাউন্সিল এনরোলমেন্ট এবং এমসিকিউ/লিখিত পরীক্ষার জন্য কোর্স।" } },
      { id: "tr-4", filter: "legal", title: { "en": "High Court Enrollment Prep", "bn": "হাইকোর্ট এনরোলমেন্ট প্রস্তুতি" }, desc: { "en": "Specialized guidance for High Court Division enrollment.", "bn": "হাইকোর্ট বিভাগে এনরোলমেন্টের জন্য বিশেষ নির্দেশনা।" } },
      { id: "tr-5", filter: "academic", title: { "en": "Practical Accounting Workshop", "bn": "ব্যবহারিক অ্যাকাউন্টিং ওয়ার্কশপ" }, desc: { "en": "Hands-on training using real-world accounting scenarios.", "bn": "বাস্তব জীবনের অ্যাকাউন্টিং পরিস্থিতি নিয়ে ব্যবহারিক প্রশিক্ষণ।" } },
      { id: "tr-6", filter: "academic", title: { "en": "MS Office for Professionals", "bn": "প্রফেশনালদের জন্য এমএস অফিস" }, desc: { "en": "Advance Excel, Word, and PowerPoint for business logic.", "bn": "ব্যবসা সংক্রান্ত কাজে অ্যাডভান্স এক্সেল, ওয়ার্ড এবং পাওয়ার পয়েন্ট।" } },
      { id: "tr-7", filter: "corporate", title: { "en": "Leadership & Management", "bn": "লিডারশিপ ও ম্যানেজমেন্ট" }, desc: { "en": "Soft skills and managerial training for aspiring leaders.", "bn": "নেতৃত্বের গুনাগুন এবং ব্যবস্থাপকীয় দক্ষতা অর্জনের প্রশিক্ষণ।" } },
      { id: "tr-8", filter: "corporate", title: { "en": "Corporate Law Seminar", "bn": "কর্পোরেট আইন সেমিনার" }, desc: { "en": "Updates and insights on corporate regulations and ethics.", "bn": "কর্পোরেট বিধিবিধান এবং নৈতিকতা সম্পর্কে আপডেট ও ধারণা।" } }
    ]
  }
];

const serviceThemeMap: Record<string, { icon: React.ComponentType<any>; color: string }> = {
  "leg-1": { icon: Gavel, color: "rose" }, // Civil Litigation
  "leg-2": { icon: FileCheck, color: "emerald" }, // Specific Performance of Contract
  "leg-3": { icon: ShieldAlert, color: "amber" }, // Injunction & Declaratory Suit
  "leg-4": { icon: Home, color: "indigo" }, // Land & Property Disputes
  "leg-5": { icon: ShieldAlert, color: "red" }, // Criminal Case Representation
  "leg-6": { icon: Key, color: "teal" }, // Bail & Anticipatory Bail
  "leg-7": { icon: FileWarning, color: "orange" }, // Complaint Case Handling
  "leg-8": { icon: Shield, color: "blue" }, // Police Case Representation
  "leg-9": { icon: FileText, color: "purple" }, // Writ Petition & Constitutional Remedies
  "leg-10": { icon: Fingerprint, color: "pink" }, // Fundamental Right Protection
  "leg-11": { icon: Building2, color: "cyan" }, // Government & Administrative Disputes
  "leg-12": { icon: Users, color: "violet" }, // Family & Personal Dispute Litigation
  "leg-13": { icon: HeartCrack, color: "red" }, // Divorce & Maintenance Cases
  "leg-14": { icon: Baby, color: "pink" }, // Custody of Children
  "leg-15": { icon: Handshake, color: "emerald" }, // Family Settlement Cases
  "leg-16": { icon: FolderOpen, color: "blue" }, // Case Filing & Documentation
  "leg-17": { icon: Edit, color: "amber" }, // Court Petition Drafting
  "leg-18": { icon: FileSearch, color: "cyan" }, // Evidence & Document Management
  "leg-19": { icon: Calendar, color: "orange" }, // Cause List & Case Tracking
  "leg-20": { icon: FileCheck, color: "emerald" }, // Judgment & Decree Execution
  "leg-21": { icon: Gavel, color: "indigo" }, // Arbitration Support
  "leg-22": { icon: GitMerge, color: "purple" }, // Mediation Services
  "leg-23": { icon: Handshake, color: "teal" }, // Settlement Negotiation
  "leg-24": { icon: Lightbulb, color: "yellow" }, // Dispute Resolution Advisory
  "leg-25": { icon: ArrowUpCircle, color: "blue" }, // Appeal Preparation
  "leg-26": { icon: FileWarning, color: "rose" }, // Revision & Review Petition
  "leg-27": { icon: Building, color: "indigo" }, // High Court Litigation Support
  "leg-28": { icon: BookOpen, color: "violet" }, // Legal Opinion & Strategy
  "tax-1": { icon: User, color: "blue" }, // Individual Tax Return
  "tax-2": { icon: Building2, color: "indigo" }, // Company Tax Return
  "tax-3": { icon: Users, color: "teal" }, // Partnership Firm Return
  "tax-4": { icon: Gift, color: "rose" }, // NGO & Trust Return
  "tax-5": { icon: Fingerprint, color: "cyan" }, // e-TIN Registration
  "tax-6": { icon: Edit, color: "amber" }, // TIN Correction / Update
  "tax-7": { icon: BadgeCheck, color: "emerald" }, // Tax Clearance Certificate
  "tax-8": { icon: Coins, color: "orange" }, // Withholding Tax (TDS) Management
  "tax-9": { icon: Zap, color: "yellow" }, // Advance Income Tax (AIT) Advisory
  "tax-10": { icon: Percent, color: "purple" }, // Minimum Tax Calculation
  "tax-11": { icon: Lightbulb, color: "pink" }, // Legal Tax Minimization Strategy
  "tax-12": { icon: TrendingUp, color: "emerald" }, // Investment Tax Rebate Planning
  "tax-13": { icon: Activity, color: "violet" }, // Statement of Assets & Liabilities
  "tax-14": { icon: MessagesSquare, color: "blue" }, // Tax Assessment & Hearing Support
  "tax-15": { icon: ArrowLeftRight, color: "cyan" }, // Transfer Pricing Advisory
  "tax-16": { icon: FileSearch, color: "rose" }, // Tax Audit Support
  "tax-17": { icon: TrendingUp, color: "teal" }, // Capital Gain Tax Advisory
  "tax-18": { icon: Coins, color: "orange" }, // Tax Refund Processing
  "tax-19": { icon: HeartPulse, color: "red" }, // Tax Health Check
  "vat-1": { icon: PlusCircle, color: "emerald" }, // New BIN Registration
  "vat-4": { icon: FileText, color: "cyan" }, // VAT Return Preparation
  "vat-8": { icon: Send, color: "teal" }, // Mushak 9.1 Return
  "vat-9": { icon: Scissors, color: "rose" }, // VAT Deduction at Source (VDS)
  "vat-11": { icon: Coins, color: "pink" }, // Input Tax Credit (ITC) Calculation
  "vat-12": { icon: Lightbulb, color: "violet" }, // Industry-wise VAT Planning
  "vat-13": { icon: FileSearch, color: "blue" }, // VAT Audit Support
  "vat-14": { icon: ArrowLeftRight, color: "orange" }, // VAT Refund & Adjustment
  "vat-17": { icon: Ship, color: "indigo" }, // Import VAT & Customs Advisory
  "vat-18": { icon: Scale, color: "purple" }, // Mushak 4.3 – Declaration of Input-Output Coefficient
  "vat-19": { icon: Trash2, color: "orange" }, // Mushak 4.4 – Application for Disposal of Unused or Unusable Input
  "vat-20": { icon: FileWarning, color: "red" }, // Mushak 4.5 – Application for Disposal of Goods Damaged or Destroyed by Accident
  "vat-21": { icon: BookOpen, color: "teal" }, // Mushak 6.1 – Purchase Account Register
  "vat-22": { icon: BookOpen, color: "blue" }, // Mushak 6.2 – Sales Account Register
  "vat-23": { icon: ArrowLeftRight, color: "indigo" }, // Mushak 6.2.1 – Purchase-Sales Account Register
  "vat-24": { icon: Receipt, color: "emerald" }, // Mushak 6.3 – Tax Invoice
  "vat-25": { icon: Building, color: "pink" }, // Mushak 6.4 – Invoice for Contractual Manufacturing
  "vat-26": { icon: GitBranch, color: "violet" }, // Mushak 6.5 – Invoice for Transfer of Goods for Entity with Central Registration
  "vat-27": { icon: BadgeCheck, color: "cyan" }, // Mushak 6.6 – Withholding VAT Certificate (VDS Certificate)
  "vat-28": { icon: Coins, color: "amber" }, // Mushak 6.7 – Credit Note
  "vat-29": { icon: Coins, color: "orange" }, // Mushak 6.8 – Debit Note
  "vat-30": { icon: Percent, color: "rose" }, // Mushak 6.9 – Turnover Tax Invoice
  "corp-1": { icon: Users, color: "blue" }, // Board Meeting & AGM Documentation
  "corp-2": { icon: Edit, color: "amber" }, // Minutes Preparation & Resolution Drafting
  "corp-3": { icon: BookOpen, color: "indigo" }, // Share Register Maintenance
  "corp-4": { icon: Shield, color: "teal" }, // Statutory Register Maintenance
  "corp-5": { icon: Database, color: "violet" }, // Corporate Record Keeping
  "corp-6": { icon: Send, color: "cyan" }, // Annual Return Filing (RJSC)
  "corp-7": { icon: UserPlus, color: "emerald" }, // Director Appointment / Resignation
  "corp-8": { icon: ArrowLeftRight, color: "orange" }, // Share Transfer & Allotment
  "corp-9": { icon: TrendingUp, color: "pink" }, // Authorized Capital Increase
  "corp-10": { icon: Edit, color: "rose" }, // Company Name Change
  "corp-11": { icon: FileText, color: "purple" }, // Memorandum & Articles Amendment
  "corp-12": { icon: Trash2, color: "red" }, // Strike Off / Winding Up Support
  "corp-13": { icon: Network, color: "yellow" }, // Business Structure Advisory
  "corp-14": { icon: PlusCircle, color: "teal" }, // New Company Incorporation
  "corp-15": { icon: Handshake, color: "blue" }, // Partnership Firm Registration
  "corp-16": { icon: Handshake, color: "indigo" }, // Joint Venture (JV) Formation
  "corp-17": { icon: Building, color: "violet" }, // Foreign Company Branch Office
  "fin-1": { icon: BookOpen, color: "cyan" }, // General Bookkeeping
  "fin-2": { icon: FileCheck, color: "emerald" }, // Bank Reconciliation
  "fin-3": { icon: ArrowLeftRight, color: "orange" }, // Accounts Payable & Receivable
  "fin-4": { icon: BarChart3, color: "blue" }, // Monthly Financial Reporting
  "fin-5": { icon: ShieldCheck, color: "teal" }, // Internal Audit Support
  "fin-6": { icon: Laptop, color: "indigo" }, // Accounting Software Setup
  "fin-7": { icon: FileText, color: "purple" }, // Financial Statement Preparation
  "fin-8": { icon: ExternalLink, color: "rose" }, // Finance Outsourcing (BPO)
  "hr-1": { icon: Coins, color: "emerald" }, // Payroll Processing
  "hr-2": { icon: UserPlus, color: "blue" }, // Employee Onboarding
  "hr-3": { icon: Calendar, color: "orange" }, // Attendance & Leave Tracking
  "hr-4": { icon: Award, color: "yellow" }, // Performance Appraisal
  "hr-5": { icon: BookOpen, color: "indigo" }, // HR Policy Development
  "hr-6": { icon: Scale, color: "rose" }, // Labor Law Compliance
  "hr-7": { icon: PiggyBank, color: "pink" }, // PF & Gratuity Management
  "hr-8": { icon: LogOut, color: "red" }, // Exit & Settlement
  "tr-1": { icon: GraduationCap, color: "blue" }, // Income Tax Training
  "tr-2": { icon: GraduationCap, color: "indigo" }, // VAT & Customs Deep Dive
  "tr-3": { icon: Gavel, color: "rose" }, // Bar Council Exam Prep
  "tr-4": { icon: Building, color: "cyan" }, // High Court Enrollment Prep
  "tr-5": { icon: Laptop, color: "teal" }, // Practical Accounting Workshop
  "tr-6": { icon: Laptop, color: "emerald" }, // MS Office for Professionals
  "tr-7": { icon: Users, color: "violet" }, // Leadership & Management
  "leg-29": { icon: FileText, color: "blue" }, // Affidavit & Declaration Services
  "leg-30": { icon: FolderOpen, color: "teal" }, // Deed Preparation & Documentation
  "leg-31": { icon: FileText, color: "cyan" }, // Deed Summary Preparation
  "leg-32": { icon: Edit, color: "orange" }, // Legal Notice Drafting
  "leg-33": { icon: FileCheck, color: "emerald" }, // Notary Services
  "leg-34": { icon: Edit, color: "violet" }, // Case Drafting
  "leg-35": { icon: FileCheck, color: "amber" }, // NOC (No Objection Certificate)
  "leg-36": { icon: Scale, color: "purple" }, // High Court Permission
  "leg-37": { icon: Clock, color: "orange" }, // Court Hazira
  "leg-38": { icon: Globe, color: "blue" }, // Translation Services
  "leg-39": { icon: FileText, color: "teal" }, // Land Deed Translation
  "leg-40": { icon: HeartPulse, color: "rose" }, // Nikahnama Translation
  "leg-41": { icon: Edit, color: "cyan" }, // Name Declaration
  "leg-42": { icon: FileText, color: "indigo" }, // Sponsorship Declaration
  "leg-43": { icon: Users, color: "violet" }, // Relationship Declaration
  "leg-44": { icon: Coins, color: "emerald" }, // Professional Fees
  "leg-45": { icon: Scale, color: "indigo" }, // Legal Fees
  "tax-20": { icon: Gift, color: "rose" }, // Foundation Tax Return Submission
  "tax-21": { icon: Coins, color: "orange" }, // Withholding Tax Return Submission
  "tax-22": { icon: Coins, color: "amber" }, // Tax Payment with Return Filing
  "tax-23": { icon: Lightbulb, color: "pink" }, // Tax Advisory Services
  "tax-24": { icon: Clock, color: "rose" }, // Previous Tax Due Processing
  "tax-25": { icon: FileWarning, color: "red" }, // Withdrawal of Individual Tax Return
  "tax-26": { icon: Key, color: "cyan" }, // E-TIN Recovery
  "tax-27": { icon: Fingerprint, color: "teal" }, // Partnership Firm TIN Registration
  "tax-28": { icon: Fingerprint, color: "indigo" }, // Company TIN Registration
  "tax-29": { icon: FileCheck, color: "emerald" }, // Certified Copy of Tax File
  "vat-31": { icon: PlusCircle, color: "emerald" }, // Proprietorship BIN Registration
  "vat-32": { icon: PlusCircle, color: "blue" }, // Partnership BIN Registration
  "vat-33": { icon: Edit, color: "amber" }, // BIN Correction
  "vat-34": { icon: Wrench, color: "orange" }, // Category Correction (BIN)
  "vat-35": { icon: GitBranch, color: "violet" }, // BIN Number Connect to C&F Agent
  "vat-36": { icon: Scale, color: "purple" }, // Business Transfer Compliance (VAT Laws)
  "corp-18": { icon: Building, color: "violet" }, // Foundation Incorporation By RJSC
  "corp-19": { icon: Users, color: "blue" }, // NGO Registration by RJSC
  "corp-20": { icon: Laptop, color: "teal" }, // Digital Business Identification (DBID) Registration
  "corp-21": { icon: User, color: "indigo" }, // RJSC Company Registration (OPC)
  "corp-22": { icon: Globe, color: "blue" }, // RJSC Company Registration (Foreign Shareholder)
  "corp-23": { icon: Users, color: "purple" }, // Society Registration By RJSC
  "corp-24": { icon: Edit, color: "amber" }, // Category Correction (Trade License)
  "corp-25": { icon: FileText, color: "emerald" }, // Trade License Registration
  "corp-26": { icon: Clock, color: "blue" }, // Trade License Renewal
  "corp-27": { icon: Edit, color: "teal" }, // Trade License Category Update
  "corp-28": { icon: Edit, color: "rose" }, // Trade License Name Update / Renaming
  "corp-29": { icon: Trash2, color: "red" }, // Trade License Cancellation
  "corp-30": { icon: FileText, color: "emerald" }, // Trade License for Proprietorship
  "corp-31": { icon: FileText, color: "indigo" }, // Trade License for Partnership
  "corp-32": { icon: FileText, color: "violet" }, // Trade License for Private Limited Company
  "corp-33": { icon: Edit, color: "orange" }, // Trade License Correction
  "corp-34": { icon: ShieldAlert, color: "red" }, // Fire License
  "corp-35": { icon: Building, color: "indigo" }, // Factory License
  "corp-36": { icon: ShieldCheck, color: "green" }, // Environmental License / Clearance Certificate
  "corp-37": { icon: BadgeCheck, color: "emerald" }, // BSTI Certification / Packaging Approval
  "corp-38": { icon: HeartPulse, color: "red" }, // Drug License
  "corp-39": { icon: FolderOpen, color: "blue" }, // DOT License
  "corp-40": { icon: ShieldAlert, color: "orange" }, // Explosive License
  "corp-41": { icon: Ship, color: "blue" }, // Import Registration Certificate (IRC)
  "corp-42": { icon: Send, color: "teal" }, // Export Registration Certificate (ERC)
  "corp-43": { icon: Clock, color: "amber" }, // IRC Renewal
  "corp-44": { icon: Clock, color: "teal" }, // ERC Renewal
  "corp-45": { icon: TrendingUp, color: "indigo" }, // EPB Registration
  "corp-46": { icon: Award, color: "violet" }, // BIDA Registration
  "corp-47": { icon: ShieldCheck, color: "emerald" }, // Health & Sanitary License
  "corp-48": { icon: TrendingUp, color: "indigo" }, // Increase of Paid-up Capital (RJSC)
  "corp-49": { icon: ArrowLeftRight, color: "orange" }, // Business Ownership Change
  "corp-50": { icon: Globe, color: "blue" }, // Share Allotment (Foreign Director)
  "corp-51": { icon: Handshake, color: "emerald" }, // Partnership Firm Ownership Change
  "corp-52": { icon: Trash2, color: "rose" }, // Winding Up of Partnership Firm
  "corp-53": { icon: FolderOpen, color: "teal" }, // RJSC Documentation & Compliance Support
  "corp-54": { icon: Trash2, color: "red" }, // Removal of Director (RJSC)
  "corp-55": { icon: Award, color: "cyan" }, // BGBA Membership
  "corp-56": { icon: Edit, color: "amber" }, // BASIS Membership Update
  "corp-57": { icon: Award, color: "violet" }, // IRC Membership
  "corp-58": { icon: Users, color: "blue" }, // Association Membership Services
  "corp-59": { icon: ShieldCheck, color: "green" }, // ESG/ESRM Compliance Services
  "corp-60": { icon: Shield, color: "blue" }, // Trademark Registration
  "corp-61": { icon: BookOpen, color: "purple" }, // Copyright Registration
  "fin-9": { icon: FileCheck, color: "emerald" }, // Audit Report Signing (DVS System)
  "fin-10": { icon: FileText, color: "purple" }, // Audit Report Signing (Non-DVS)
  "fin-11": { icon: FolderOpen, color: "blue" }, // Financial Reporting & Audit Documentation Support
  "fin-12": { icon: BarChart3, color: "orange" } // Asset Valuation Report Preparation
};

const categoriesData: MainCategory[] = rawCategoriesData.map(cat => ({
  ...cat,
  items: cat.items.map(item => {
    const theme = serviceThemeMap[item.id];
    return {
      ...item,
      icon: theme ? theme.icon : undefined,
      iconColor: theme ? theme.color : undefined
    };
  })
}));

const colorMap: Record<string, { from: string; to: string; text: string; bg: string; border: string; lightBg: string }> = {
  blue: { from: 'from-blue-600', to: 'to-indigo-600', text: 'text-blue-600', bg: 'bg-blue-600', border: 'border-blue-200', lightBg: 'bg-blue-50 dark:bg-blue-950/30' },
  emerald: { from: 'from-emerald-600', to: 'to-teal-600', text: 'text-emerald-600', bg: 'bg-emerald-600', border: 'border-emerald-200', lightBg: 'bg-emerald-50 dark:bg-emerald-950/30' },
  purple: { from: 'from-purple-600', to: 'to-fuchsia-600', text: 'text-purple-600', bg: 'bg-purple-600', border: 'border-purple-200', lightBg: 'bg-purple-50 dark:bg-purple-950/30' },
  indigo: { from: 'from-indigo-600', to: 'to-violet-600', text: 'text-indigo-600', bg: 'bg-indigo-600', border: 'border-indigo-200', lightBg: 'bg-indigo-50 dark:bg-indigo-950/30' },
  amber: { from: 'from-amber-500', to: 'to-orange-500', text: 'text-amber-600', bg: 'bg-amber-500', border: 'border-amber-200', lightBg: 'bg-amber-50 dark:bg-amber-950/30' },
  rose: { from: 'from-rose-600', to: 'to-pink-600', text: 'text-rose-600', bg: 'bg-rose-600', border: 'border-rose-200', lightBg: 'bg-rose-50 dark:bg-rose-950/30' },
  cyan: { from: 'from-cyan-600', to: 'to-sky-600', text: 'text-cyan-600', bg: 'bg-cyan-600', border: 'border-cyan-200', lightBg: 'bg-cyan-50 dark:bg-cyan-950/30' },
};


// Subcomponent for each category section to manage its own filter state
const CategorySection: React.FC<{
  cat: MainCategory;
  lang: 'en' | 'bn';
  searchQuery: string;
  onCardClick: (item: ServiceItem, cat: MainCategory) => void;
}> = ({ cat, lang, searchQuery, onCardClick }) => {
  const [activeFilter, setActiveFilter] = useState("all");
  const CatIcon = cat.icon;
  const cm = colorMap[cat.colorClass];
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });

  const displayedItems = useMemo(() => {
    let items = cat.items;
    if (activeFilter !== "all") {
      items = items.filter(item => item.filter === activeFilter);
    }
    if (searchQuery) {
      items = items.filter(item =>
        item.title[lang].toLowerCase().includes(searchQuery) ||
        item.desc[lang].toLowerCase().includes(searchQuery)
      );
    }
    return items;
  }, [cat, activeFilter, searchQuery, lang]);

  const filterCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    cat.filters.forEach(f => {
      let filtered = cat.items;
      if (f.id !== 'all') {
        filtered = filtered.filter(item => item.filter === f.id);
      }
      if (searchQuery) {
        filtered = filtered.filter(item =>
          item.title[lang].toLowerCase().includes(searchQuery) ||
          item.desc[lang].toLowerCase().includes(searchQuery)
        );
      }
      counts[f.id] = filtered.length;
    });
    return counts;
  }, [cat, searchQuery, lang]);

  // Percentage of services visible
  const displayPct = Math.round((displayedItems.length / cat.items.length) * 100);

  return (
    <motion.section
      ref={sectionRef}
      id={`service-cat-${cat.id}`}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="scroll-mt-28 mb-8 rounded-[2rem] overflow-hidden border border-slate-200/70 dark:border-slate-800/70 shadow-sm hover:shadow-2xl transition-all duration-500 bg-white dark:bg-slate-900"
    >
      {/* Colored top stripe - thicker for premium feel */}
      <div className={`h-1.5 w-full bg-gradient-to-r ${cm.from} ${cm.to}`} />

      {/* Section Header */}
      <div className="p-6 md:p-8 border-b border-slate-100 dark:border-slate-800 relative overflow-hidden">
        {/* Multi-layer decorative orbs */}
        <div className={`absolute -top-16 -right-16 w-64 h-64 rounded-full opacity-[0.08] bg-gradient-to-br ${cm.from} ${cm.to} blur-3xl pointer-events-none`} />
        <div className={`absolute -bottom-12 -left-12 w-44 h-44 rounded-full opacity-[0.06] bg-gradient-to-br ${cm.from} ${cm.to} blur-2xl pointer-events-none`} />
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-20 rounded-full opacity-[0.03] bg-gradient-to-r ${cm.from} ${cm.to} blur-2xl pointer-events-none`} />
        {/* Subtle dot grid pattern */}
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.03) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

        <div className="flex items-start gap-5 relative">
          <div className={`p-4 rounded-2xl bg-gradient-to-br ${cm.from} ${cm.to} text-white shadow-xl flex-shrink-0 ring-4 ring-white dark:ring-slate-800 ring-offset-0 relative`}>
            {/* Icon glow */}
            <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${cm.from} ${cm.to} blur-md opacity-50 -z-10`} />
            <CatIcon className="h-8 w-8 drop-shadow-sm" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <h2 className={`text-2xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r ${cm.from} ${cm.to} tracking-tight`}>
                {cat.title[lang]}
              </h2>
              <div className="relative flex items-center">
                <span className={`absolute inset-0 rounded-full bg-gradient-to-r ${cm.from} ${cm.to} blur-md opacity-45`} />
                <span className={`relative text-[10px] font-black px-3 py-1 rounded-full bg-gradient-to-r ${cm.from} ${cm.to} text-white shadow-md flex items-center justify-center gap-1.5`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-white/90 animate-pulse" />
                  {cat.items.length} {lang === 'en' ? 'services' : 'সেবা'}
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-2xl">{cat.subtitle[lang]}</p>

            {/* Progress bar showing filtered results */}
            <div className="mt-4 flex items-center gap-3">
              <div className="flex-1 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden max-w-[200px]">
                <motion.div
                  className={`h-full bg-gradient-to-r ${cm.from} ${cm.to} rounded-full`}
                  initial={{ width: 0 }}
                  animate={{ width: `${displayPct}%` }}
                  transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
                />
              </div>
              <span className="text-[11px] text-slate-400 dark:text-slate-500 font-semibold">
                {displayedItems.length}/{cat.items.length} {lang === 'en' ? 'shown' : 'প্রদর্শিত'}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-5 md:p-8">
        {/* Filter Pills - in a contained tray */}
        <div className="flex flex-wrap gap-2 mb-8 p-3 bg-slate-50 dark:bg-slate-800/30 rounded-2xl border border-slate-100 dark:border-slate-800/60">
          {cat.filters.map(filter => {
            const isActive = activeFilter === filter.id;
            return (
              <motion.button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                whileTap={{ scale: 0.95 }}
                whileHover={{ y: -1 }}
                className={`relative px-4 py-2 rounded-xl text-xs font-black tracking-wide transition-all duration-250 flex items-center gap-1.5 overflow-hidden select-none border ${isActive
                    ? `bg-gradient-to-r ${cm.from} ${cm.to} text-white shadow-lg border-transparent`
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700/80 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 shadow-sm'
                  }`}
              >
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-white inline-block active-tag-pulse flex-shrink-0" />
                )}
                <span>{filter.label[lang]}</span>
                <span className={`text-[9px] font-black px-1.5 py-0.5 rounded-full transition-colors ${isActive ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-500'
                  }`}>
                  {filterCounts[filter.id] || 0}
                </span>
              </motion.button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 items-stretch auto-rows-fr">
          <AnimatePresence mode="popLayout">
            {displayedItems.map((item, idx) => (
              <ServiceCard key={item.id} item={item} cat={cat} lang={lang} index={idx} onClick={() => onCardClick(item, cat)} />
            ))}
          </AnimatePresence>
        </div>

        {displayedItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-16 text-center"
          >
            <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-4">
              <Search className="h-7 w-7 text-slate-300 dark:text-slate-600" />
            </div>
            <p className="text-slate-400 dark:text-slate-500 text-sm font-medium">
              {lang === 'en' ? 'No services match your search in this category.' : 'এই বিভাগে আপনার অনুসন্ধানের সাথে কোনো সেবা মেলেনি।'}
            </p>
          </motion.div>
        )}
      </div>
    </motion.section>
  );
};


const categoryUrlMap: Record<string, string> = {
  legal: "/services/LegalServices",
  tax: "/services/TaxServices",
  vat: "/services/VATServices",
  corporate: "/services/CorporateSupport",
  finance: "/services/FinanceAccounting",
  hr: "/services/HR_Payroll",
  training: "/services/TrainingAcademy"
};

const pageCategoryId = "";


const pageHeroConfig = {
  bgImage: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=1920",
  badge: {
    en: "Expert Legal & Business Consultancy",
    bn: "বিশেষজ্ঞ আইনি ও ব্যবসায়িক পরামর্শ"
  },
  titleLine1: "Comprehensive",
  titleLine2: "Legal & Business",
  titleLine3: "Services",
  subtitle: {
    en: "Specialized legal and business solutions tailored to your unique enterprise needs, backed by decades of expertise and proven results.",
    bn: "আপনার অনন্য উদ্যোগের প্রয়োজন অনুযায়ী বিশেষায়িত আইনি এবং ব্যবসায়িক সমাধান।"
  }
};

const Services: React.FC = () => {
  const navigate = useNavigate();
  const [lang, setLang] = useState<'en' | 'bn'>('en');
  const [activeSection, setActiveSection] = useState<string>("legal");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Popup detail modal states
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [selectedServiceCat, setSelectedServiceCat] = useState<MainCategory | null>(null);

  // Google Sheet service details state
  const [sheetDataMap, setSheetDataMap] = useState<Record<string, any>>(staticSheetData);
  const [isLoadingSheetData, setIsLoadingSheetData] = useState(false);
  const [activeTab, setActiveTab] = useState<'info' | 'guide'>('info');
  const [copied, setCopied] = useState(false);

  // Contact Form Overlay States
  const [isContactFormOpen, setIsContactFormOpen] = useState(false);
  const [contactRequestType, setContactRequestType] = useState<'advice' | 'quotation'>('advice');
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [isSubmittingForm, setIsSubmittingForm] = useState(false);
  const [showThankYouScreen, setShowThankYouScreen] = useState(false);

  const handleContactFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientEmail.trim() || !clientPhone.trim()) {
      alert(lang === 'en' ? "Please fill in all fields." : "দয়া করে সব ঘর পূরণ করুন।");
      return;
    }

    setIsSubmittingForm(true);
    try {
      const typeLabel = contactRequestType === 'advice' ? 'Expert Advice' : 'Quotation';
      const subjectLine = `${typeLabel} Request: ${selectedService?.title.en}`;
      const messageText = `Client requested a ${typeLabel.toLowerCase()} for the "${selectedService?.title.en}" service.
Client Details:
- Name: ${clientName}
- Email: ${clientEmail}
- Phone: ${clientPhone}`;

      const response = await fetch('/api/contact-submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: clientName,
          email: clientEmail,
          subject: subjectLine,
          phone: clientPhone,
          message: messageText
        })
      });

      const result = await response.json();
      if (response.ok && (result.success || result.id)) {
        setShowThankYouScreen(true);
        setIsContactFormOpen(false);
      } else {
        throw new Error(result.error || "Failed to submit request.");
      }
    } catch (err: any) {
      console.error("Error submitting contact form:", err);
      alert(lang === 'en'
        ? `Error: ${err.message || "Failed to connect to the server."}`
        : `ত্রুটি: ${err.message || "সার্ভারের সাথে সংযোগ স্থাপন করতে ব্যর্থ হয়েছে।"}`
      );
    } finally {
      setIsSubmittingForm(false);
    }
  };

  // Match selected service with a blog guide from data.ts
  const matchedBlog = useMemo(() => {
    if (!selectedService) return null;
    const clean = (s: string) => s.toLowerCase()
      .replace(/[^a-z0-9]/g, '')
      .replace(/assistance|management|services?|support|advisory/g, '');
    const t2 = clean(selectedService.title.en);

    return blogDataRaw.find(blog => {
      const t1 = clean(blog.title);
      return t1 === t2 || t1.includes(t2) || t2.includes(t1);
    });
  }, [selectedService]);

  // Reset tab to info whenever a new service is selected
  useEffect(() => {
    setActiveTab('info');
  }, [selectedService]);

  // Share service link functionality
  const handleShare = () => {
    if (!selectedService) return;
    const shareUrl = `${window.location.origin}/services?service=${encodeURIComponent(selectedService.title.en)}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  // Open service modal from URL search query on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const serviceName = params.get('service');
    if (serviceName && Object.keys(sheetDataMap).length > 0) {
      for (const cat of categoriesData) {
        const item = cat.items.find(i => i.title.en === serviceName);
        if (item) {
          if (isTaxReturnFilingService(item, cat.id)) {
            window.open(TAX_RETURN_FILING_URL, '_blank');
          } else {
            navigate(`/service/${slugify(item.title.en)}`);
          }
          break;
        }
      }
    }
  }, [sheetDataMap]);

  useEffect(() => {
    setIsLoadingSheetData(true);
    fetch("/api/service-info")
      .then(res => res.json())
      .then(res => {
        if (res.success && Array.isArray(res.data)) {
          const map: Record<string, any> = { ...staticSheetData };
          res.data.forEach((item: any) => {
            const name = item["Service Name"];
            if (name) {
              map[name] = { ...map[name], ...item };
            }
          });
          setSheetDataMap(map);
        }
      })
      .catch(err => console.error("Error loading services sheet data:", err))
      .finally(() => setIsLoadingSheetData(false));
  }, []);

  const isProgrammaticScroll = useRef(false);
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);

  const handleSidebarClick = (categoryId: string) => {
    isProgrammaticScroll.current = true;
    setActiveSection(categoryId);
    window.history.pushState(null, '', `#service-cat-${categoryId}`);

    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);

    const element = document.getElementById(`service-cat-${categoryId}`);
    if (element) {
      const offset = 120; // clearance for sticky header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }

    scrollTimeout.current = setTimeout(() => {
      isProgrammaticScroll.current = false;
    }, 800);
  };

  // Scroll Spy Observer
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (isProgrammaticScroll.current) return;
      // Find the first intersecting entry
      const visible = entries.find(entry => entry.isIntersecting);
      if (visible) {
        setActiveSection(visible.target.id.replace('service-cat-', ''));
      }
    }, { threshold: 0.25, rootMargin: "-120px 0px -40% 0px" });

    categoriesData.forEach(cat => {
      const el = document.getElementById(`service-cat-${cat.id}`);
      if (el) observer.observe(el);
    });

    // Detect if we scrolled to the very bottom of the page to highlight last category
    const handleScroll = () => {
      if (isProgrammaticScroll.current) return;
      const isBottom = (window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 60;
      if (isBottom) {
        const lastCat = categoriesData[categoriesData.length - 1];
        if (lastCat) {
          setActiveSection(lastCat.id);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Handle Hash/Initial Navigation
  useEffect(() => {
    const handleHash = () => {
      const rawHash = window.location.hash.replace('#', '');
      if (!rawHash) return;

      const cleanId = rawHash.startsWith('service-cat-')
        ? rawHash.replace('service-cat-', '')
        : rawHash;

      if (categoriesData.some(c => c.id === cleanId)) {
        isProgrammaticScroll.current = true;
        setActiveSection(cleanId);

        setTimeout(() => {
          const element = document.getElementById(`service-cat-${cleanId}`);
          if (element) {
            const offset = 120;
            const bodyRect = document.body.getBoundingClientRect().top;
            const elementRect = element.getBoundingClientRect().top;
            const elementPosition = elementRect - bodyRect;
            const offsetPosition = elementPosition - offset;

            window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth'
            });
          }
        }, 100);

        if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
        scrollTimeout.current = setTimeout(() => {
          isProgrammaticScroll.current = false;
        }, 1000);
      }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => {
      window.removeEventListener('hashchange', handleHash);
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    };
  }, []);


  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen">
      <Helmet>
        <title>{lang === 'en' ? 'Professional Legal & Business Consultancy Services | E-Lawyers' : 'পেশাদার আইনি ও ব্যবসায়িক পরামর্শ সেবা | ই-লইয়ার্স'}</title>
        <meta name="description" content={lang === 'en' ? 'Explore our range of corporate support, tax return filing, VAT compliance, RJSC company registration, litigation, and financial services in Bangladesh.' : 'বাংলাদেশে আমাদের কর্পোরেট সহায়তা, ট্যাক্স রিটার্ন ফাইলিং, ভ্যাট কমপ্লায়েন্স, আরজেএসসি কোম্পানি রেজিস্ট্রেশন, দেওয়ানি ও ফৌজদারি মামলা এবং আর্থিক পরামর্শ সেবাসমূহ দেখুন।'} />
        <meta name="keywords" content="Lawyer in Bangladesh, Legal Consultant Bangladesh, Tax Consultant Bangladesh, Income Tax Return Service Bangladesh, VAT Consultant Bangladesh, RJSC Registration Bangladesh, Company Registration Bangladesh, Corporate Lawyer Bangladesh, Accounting Service Bangladesh, Audit Firm Bangladesh" />
        <link rel="canonical" href="https://elawyersbd.com/services" />
        <meta property="og:title" content={lang === 'en' ? 'Professional Legal & Business Consultancy Services | E-Lawyers' : 'পেশাদার আইনি ও ব্যবসায়িক পরামর্শ সেবা | ই-লইয়ার্স'} />
        <meta property="og:description" content={lang === 'en' ? 'Explore our range of corporate support, tax return filing, VAT compliance, RJSC company registration, litigation, and financial services in Bangladesh.' : 'বাংলাদেশে আমাদের কর্পোরেট সহায়তা, ট্যাক্স রিটার্ন ফাইলিং, ভ্যাট কমপ্লায়েন্স, আরজেএসসি কোম্পানি রেজিস্ট্রেশন, দেওয়ানি ও ফৌজদারি মামলা এবং আর্থিক পরামর্শ সেবাসমূহ দেখুন।'} />
        <meta property="og:url" content="https://elawyersbd.com/services" />
        <meta property="og:image" content="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&amp;fit=crop&amp;q=80&amp;w=800" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                "@id": "https://elawyersbd.com/services/#webpage",
                "url": "https://elawyersbd.com/services",
                "name": lang === 'en' ? "Services" : "সেবা সমূহ",
                "isPartOf": {
                  "@id": "https://elawyersbd.com/#website"
                },
                "breadcrumb": {
                  "@id": "https://elawyersbd.com/services/#breadcrumb"
                }
              },
              {
                "@type": "BreadcrumbList",
                "@id": "https://elawyersbd.com/services/#breadcrumb",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": "https://elawyersbd.com"
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "Services",
                    "item": "https://elawyersbd.com/services"
                  }
                ]
              },
              {
                "@type": "Service",
                "serviceType": "Legal &amp; Business Consultancy",
                "provider": {
                  "@type": "LegalService",
                  "name": "E-Lawyers",
                  "url": "https://elawyersbd.com"
                },
                "areaServed": {
                  "@type": "Country",
                  "name": "Bangladesh"
                },
                "hasOfferCatalog": {
                  "@type": "OfferCatalog",
                  "name": "Legal &amp; Corporate Services Catalog",
                  "itemListElement": [
                    {
                      "@type": "Offer",
                      "itemOffered": {
                        "@type": "Service",
                        "name": "Legal Representation &amp; Litigation Support"
                      }
                    },
                    {
                      "@type": "Offer",
                      "itemOffered": {
                        "@type": "Service",
                        "name": "Income Tax Planning &amp; Return Filing"
                      }
                    },
                    {
                      "@type": "Offer",
                      "itemOffered": {
                        "@type": "Service",
                        "name": "VAT Compliance &amp; Registration"
                      }
                    },
                    {
                      "@type": "Offer",
                      "itemOffered": {
                        "@type": "Service",
                        "name": "RJSC Company Incorporation &amp; Corporate Secretarial"
                      }
                    },
                    {
                      "@type": "Offer",
                      "itemOffered": {
                        "@type": "Service",
                        "name": "BIDA &amp; Foreign Investment Advisory"
                      }
                    }
                  ]
                }
              }
            ]
          })}
        </script>
      </Helmet>

      {/* ═══ HERO SECTION ═══ */}
      <section className="relative py-24 md:py-36 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img
            src={pageHeroConfig.bgImage}
            alt="Professional Services"
            className="w-full h-full object-cover scale-110 transition-transform duration-[20s] hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-blue-950/80 to-slate-900/90" />
          {/* Animated mesh gradient orbs */}
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-[100px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-indigo-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-violet-600/8 rounded-full blur-[80px]" />
          {/* Grid overlay */}
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 mb-8 px-5 py-2.5 rounded-full bg-blue-500/15 border border-blue-400/25 text-blue-300 text-[11px] font-black tracking-[0.25em] uppercase backdrop-blur-sm"
          >
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
            {lang === 'en' ? pageHeroConfig.badge.en : pageHeroConfig.badge.bn}
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-[31px] sm:text-[51px] md:text-[61px] xl:text-[82px] font-black text-white mb-6 tracking-tighter leading-[0.9] drop-shadow-2xl"
          >
            {pageHeroConfig.titleLine1}
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-indigo-300 to-violet-300">
              {pageHeroConfig.titleLine2}
            </span>
            <br />
            {pageHeroConfig.titleLine3}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.6 }}
            className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto font-light leading-relaxed mb-10"
          >
            {lang === 'en' ? pageHeroConfig.subtitle.en : pageHeroConfig.subtitle.bn}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4 mb-14"
          >
            <button
              onClick={() => navigate('/contact?tab=consultation')}
              className="group inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-900 hover:bg-blue-50 font-black rounded-2xl transition-all shadow-2xl shadow-blue-900/40 hover:-translate-y-1 hover:shadow-blue-500/20"
            >
              {lang === 'en' ? 'Book Consultation' : 'পরামর্শ বুক করুন'}
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            <a
              href="#service-cat-legal"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/18 border border-white/20 hover:border-white/35 text-white font-bold rounded-2xl backdrop-blur-sm transition-all hover:-translate-y-0.5"
            >
              {lang === 'en' ? 'Explore All Services' : 'সকল সেবা দেখুন'}
              <ChevronRight className="h-4 w-4" />
            </a>
          </motion.div>

        </div>
      </section>

      {/* ═══ MAIN CONTENT ═══ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        {/* Search + Language bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-10">
          {/* Search — premium pill */}
          <div className="relative group flex-1">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors duration-200">
              <Search className="h-5 w-5" />
            </div>
            <input
              type="text"
              placeholder={lang === 'en' ? 'Search across all 100+ services...' : '১০০+ সেবার মধ্যে খুঁজুন...'}
              className="w-full pl-12 pr-12 py-4 rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-400 dark:focus:border-blue-500 hover:shadow-lg transition-all duration-300 text-sm font-medium placeholder:text-slate-400"
              onChange={(e) => setSearchQuery(e.target.value.toLowerCase())}
              value={searchQuery}
            />
            <AnimatePresence>
              {searchQuery && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:bg-red-50 dark:hover:bg-red-900/30 hover:text-red-500 transition-all"
                >
                  <X className="h-3.5 w-3.5" />
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          {/* Language Toggle — segmented pill */}
          <div className="relative flex items-center bg-white dark:bg-slate-900 px-1.5 py-1.5 rounded-2xl shadow-md border border-slate-200 dark:border-slate-800 flex-shrink-0 gap-1">
            <Globe2 className="h-4 w-4 text-slate-400 ml-2 mr-1 flex-shrink-0" />
            <button
              onClick={() => setLang('en')}
              className={`relative px-4 py-2 rounded-xl text-sm font-black transition-all duration-200 ${lang === 'en'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang('bn')}
              className={`relative px-4 py-2 rounded-xl text-sm font-black transition-all duration-200 ${lang === 'bn'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
            >
              বাংলা
            </button>
          </div>
        </div>

        {/* Search results summary */}
        <AnimatePresence>
          {searchQuery && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6 px-4 py-3 bg-blue-50 dark:bg-blue-950/30 border border-blue-200/60 dark:border-blue-800/40 rounded-2xl flex items-center gap-2"
            >
              <Search className="h-4 w-4 text-blue-500 flex-shrink-0" />
              <span className="text-sm text-blue-700 dark:text-blue-300 font-medium">
                {lang === 'en' ? `Showing results for "${searchQuery}"` : `"${searchQuery}" এর ফলাফল দেখানো হচ্ছে`}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Split Layout: Sidebar + Sections */}
        <div className="flex flex-col lg:flex-row gap-10 relative">

          {/* Sticky Sidebar */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-28">
              <p className="text-[11px] font-black text-slate-400 dark:text-slate-500 mb-5 uppercase tracking-[0.22em]">
                {lang === 'en' ? 'Our Expertise' : 'আমাদের দক্ষতা'}
              </p>
              <nav className="space-y-1.5">
                {categoriesData.map((cat) => {
                  const CatIcon = cat.icon;
                  const isActive = pageCategoryId ? (pageCategoryId === cat.id) : (activeSection === cat.id);
                  const cm = colorMap[cat.colorClass];
                  return (
                    <a
                      key={cat.id}
                      href={categoryUrlMap[cat.id]}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(categoryUrlMap[cat.id]);
                      }}
                      className={`relative flex items-center gap-3 px-3 py-2.5 rounded-2xl transition-all duration-300 group select-none ${isActive
                          ? 'text-white shadow-lg translate-x-1.5'
                          : 'hover:bg-slate-100 dark:hover:bg-slate-800/60 text-slate-600 dark:text-slate-400 hover:translate-x-1'
                        }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="active-sidebar-pill"
                          className={`absolute inset-0 bg-gradient-to-r ${cm.from} ${cm.to} rounded-2xl -z-10 shadow-lg`}
                          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                        />
                      )}
                      <div className={`p-1.5 rounded-lg transition-all z-10 flex-shrink-0 ${isActive ? 'bg-white/20 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 group-hover:text-blue-600'
                        }`}>
                        <CatIcon className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0 z-10">
                        <span className={`text-[13px] font-bold block leading-tight ${isActive ? 'text-white' : 'group-hover:text-slate-900 dark:group-hover:text-white'
                          }`}>
                          {cat.title[lang]}
                        </span>
                        <span className={`text-[10px] ${isActive ? 'text-white/70' : 'text-slate-400 dark:text-slate-500'
                          }`}>
                          {cat.items.length} {lang === 'en' ? 'services' : 'সেবা'}
                        </span>
                      </div>
                    </a>
                  );
                })}
              </nav>

              {/* Quick contact card in sidebar */}
              <div className="mt-8 p-5 rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700 text-white shadow-xl relative overflow-hidden">
                {/* Orbs inside card */}
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-white/10 rounded-full blur-2xl pointer-events-none" />
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-indigo-400/20 rounded-full blur-xl pointer-events-none" />
                <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
                <div className="relative">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <p className="text-[10px] font-black uppercase tracking-widest text-blue-100">Quick Consult</p>
                  </div>
                  <p className="text-sm font-bold mb-1 leading-snug">{lang === 'en' ? 'Need help choosing?' : 'বেছে নিতে সাহায্য দরকার?'}</p>
                  <p className="text-[11px] text-blue-200/80 mb-4 leading-relaxed">{lang === 'en' ? 'Our experts are ready to guide you.' : 'আমাদের বিশেষজ্ঞরা আপনাকে সাহায্য করতে প্রস্তুত।'}</p>
                  <button
                    onClick={() => navigate('/contact?tab=consultation')}
                    className="w-full py-2.5 bg-white hover:bg-blue-50 text-blue-700 font-black rounded-xl text-xs transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {lang === 'en' ? 'Talk to Expert' : 'বিশেষজ্ঞের সাথে কথা বলুন'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Service Sections Feed */}
          <div className="flex-1 min-w-0">
            {categoriesData
              .filter((cat) => !pageCategoryId || cat.id === pageCategoryId)
              .map((cat) => (
                <CategorySection
                  key={cat.id}
                  cat={cat}
                  lang={lang}
                  searchQuery={searchQuery}
                  onCardClick={(item) => {
                    const itemSlug = slugify(item.title.en);
                    if (isTaxReturnFilingService(item, cat.id)) {
                      window.open(TAX_RETURN_FILING_URL, '_blank');
                      return;
                    }
                    if (isRjscService(item, cat.id)) {
                      window.open(RJSC_URL, '_blank');
                      return;
                    }
                    const isTradeLicense = 
                      item.id.startsWith("corp-2") || 
                      item.id === "corp-30" ||
                      item.id === "corp-31" ||
                      item.id === "corp-32" ||
                      item.id === "corp-33" ||
                      item.title.en.toLowerCase().includes("trade license") ||
                      item.title.bn.includes("ট্রেড লাইসেন্স") ||
                      itemSlug.includes("trade-license");

                    if (isTradeLicense) {
                      window.open('https://tradelicense.elawyersbd.com/', '_blank');
                    } else {
                      navigate(`/service/${itemSlug}`);
                    }
                  }}
                />
              ))}
          </div>
        </div>
      </div>

      {/* ═══ CTA SECTION ═══ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-blue-950 via-slate-900 to-indigo-950 p-10 md:p-16 text-white shadow-2xl border border-white/5">
          {/* Mesh orbs */}
          <div className="absolute top-0 left-0 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 animate-pulse" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-indigo-600/20 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

          <div className="relative text-center max-w-3xl mx-auto">
            {/* Stars */}
            <div className="flex justify-center gap-1 mb-5">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />)}
            </div>
            <p className="text-blue-300 text-[11px] font-black uppercase tracking-[0.25em] mb-3">
              {lang === 'en' ? 'Trusted by 500+ clients across Bangladesh' : '৫০০+ ক্লায়েন্টের বিশ্বাস'}
            </p>
            <h2 className="text-3xl md:text-5xl font-black mb-4 leading-tight">
              {lang === 'en' ? 'Ready to Solve Your Legal Challenge?' : 'আপনার আইনি সমস্যা সমাধানে প্রস্তুত?'}
            </h2>
            <p className="text-slate-400 text-base md:text-lg mb-10 max-w-xl mx-auto leading-relaxed">
              {lang === 'en'
                ? 'Book a free consultation with our expert team and get clear, actionable guidance within 24 hours.'
                : 'আমাদের বিশেষজ্ঞ দলের সাথে বিনামূল্যে পরামর্শ বুক করুন এবং ২৪ ঘণ্টার মধ্যে স্পষ্ট দিকনির্দেশনা পান।'}
            </p>

            {/* Trust signals row */}
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 mb-10">
              {[
                { icon: ShieldCheck, text: lang === 'en' ? 'Confidential' : 'গোপনীয়' },
                { icon: Clock, text: lang === 'en' ? '24hr Response' : '২৪ ঘণ্টা সাড়া' },
                { icon: Award, text: lang === 'en' ? 'Expert Team' : 'বিশেষজ্ঞ দল' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-1.5 text-blue-200/80">
                  <Icon className="h-4 w-4" />
                  <span className="text-xs font-semibold">{text}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => navigate('/contact?tab=consultation')}
                className="group inline-flex items-center gap-2 px-10 py-4 bg-white text-blue-950 hover:bg-blue-50 font-black rounded-2xl text-base transition-all shadow-xl hover:-translate-y-1"
              >
                {lang === 'en' ? 'Book Free Consultation' : 'বিনামূল্যে পরামর্শ বুক করুন'}
                <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => navigate('/contact?tab=inquiry')}
                className="inline-flex items-center gap-2 px-10 py-4 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/35 text-white font-bold rounded-2xl text-base backdrop-blur-sm transition-all hover:-translate-y-0.5"
              >
                <Mail className="h-4 w-4" />
                {lang === 'en' ? 'Send Us a Message' : 'বার্তা পাঠান'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5, bounce: 0.15 }}
              className="relative bg-white dark:bg-slate-900 w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col border border-slate-200/50 dark:border-slate-800/80 my-8 max-h-[85vh] z-10"
            >
              {/* Orb Glow Effect */}
              <div className={`absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none opacity-40 dark:opacity-20 transition-all ${colorTokens[selectedService.iconColor || selectedServiceCat?.colorClass || 'blue'].orb
                }`} />

              {/* Top Gradient Accent Line */}
              <div className={`h-1.5 bg-gradient-to-r ${colorTokens[selectedService.iconColor || selectedServiceCat?.colorClass || 'blue'].topBar}`} />

              {/* Header */}
              <div className="p-6 sm:p-8 border-b border-slate-100 dark:border-slate-800/80 flex justify-between items-start bg-slate-50/50 dark:bg-slate-900/40 backdrop-blur-sm z-10">
                <div className="flex gap-4 items-center">
                  <div className={`p-3.5 rounded-2xl border border-slate-200/20 dark:border-slate-800/20 ${colorTokens[selectedService.iconColor || selectedServiceCat?.colorClass || 'blue'].icon} shadow-sm shrink-0 hover:scale-105 transition-transform duration-300`}>
                    {React.createElement(selectedService.icon || selectedServiceCat?.icon || Scale, { className: "h-6 w-6" })}
                  </div>
                  <div>
                    <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full border ${colorTokens[selectedService.iconColor || selectedServiceCat?.colorClass || 'blue'].badge}`}>
                      {selectedServiceCat?.title[lang]}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1.5 tracking-tight leading-tight">
                      {selectedService.title[lang]}
                    </h2>
                  </div>
                </div>

                {/* Header Actions */}
                <div className="flex items-center gap-2">
                  {/* Share button */}
                  <button
                    onClick={handleShare}
                    className="p-2.5 hover:bg-slate-200/60 dark:hover:bg-slate-800/60 rounded-full transition-colors bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-805 shadow-sm shrink-0 flex items-center justify-center relative group cursor-pointer"
                    title={lang === 'en' ? 'Copy share link' : 'শেয়ার লিংক কপি করুন'}
                  >
                    {copied ? (
                      <CheckCircle2 size={18} className="text-emerald-500" />
                    ) : (
                      <ExternalLink size={18} className="text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-200" />
                    )}
                    <AnimatePresence>
                      {copied && (
                        <motion.span
                          initial={{ opacity: 0, y: 5, scale: 0.9 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 5, scale: 0.9 }}
                          className="absolute -top-9 left-1/2 -translate-x-1/2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[10px] font-black px-2.5 py-1 rounded-lg shadow-lg whitespace-nowrap z-20"
                        >
                          {lang === 'en' ? 'Link Copied!' : 'লিংক কপি হয়েছে!'}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>

                  {/* Close button */}
                  <button
                    onClick={() => setSelectedService(null)}
                    className="p-2.5 hover:bg-slate-200/60 dark:hover:bg-slate-800/60 rounded-full transition-colors bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm cursor-pointer"
                  >
                    <X size={18} className="text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-200" />
                  </button>
                </div>
              </div>

              {/* Segment Tab Selector (Only show if guide exists) */}
              {matchedBlog && (
                <div className="flex p-1 bg-slate-100/80 dark:bg-slate-950/80 backdrop-blur-sm rounded-2xl border border-slate-200/30 dark:border-slate-800/50 mx-6 sm:mx-8 mt-4 z-10 shrink-0">
                  <button
                    onClick={() => setActiveTab('info')}
                    className={`flex-1 py-2.5 text-[10px] font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer text-center ${activeTab === 'info'
                        ? 'bg-white dark:bg-slate-900 text-slate-950 dark:text-white shadow-sm border border-slate-200/20'
                        : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
                      }`}
                  >
                    {lang === 'en' ? 'Overview & Costing' : 'বিবরণ ও খরচ'}
                  </button>
                  <button
                    onClick={() => setActiveTab('guide')}
                    className={`flex-1 py-2.5 text-[10px] font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer text-center ${activeTab === 'guide'
                        ? 'bg-white dark:bg-slate-900 text-slate-950 dark:text-white shadow-sm border border-slate-200/20'
                        : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
                      }`}
                  >
                    {lang === 'en' ? 'Guidelines & Requirements' : 'নির্দেশিকা ও কাগজপত্র'}
                  </button>
                </div>
              )}

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
                
                {SERVICES_WITH_BANNERS.includes(selectedService.id) && (
                  <div className="space-y-3">
                    <div className="rounded-[2rem] overflow-hidden border border-slate-200/50 dark:border-slate-800/80 shadow-md bg-white dark:bg-slate-950">
                      <img 
                        src={`/services_banners/${selectedService.id}.png`} 
                        alt={selectedService.title[lang]} 
                        className="w-full h-auto object-cover"
                      />
                    </div>
                    {BANNER_CALLOUTS[selectedService.id] && (
                      <p className="text-xs text-blue-600 dark:text-blue-400 font-bold italic text-center px-4 leading-relaxed">
                        {BANNER_CALLOUTS[selectedService.id][lang]}
                      </p>
                    )}
                  </div>
                )}

                {activeTab === 'info' ? (
                  <>
                    {/* Short Description */}
                    <div>
                      <h4 className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-2 ml-1 flex items-center gap-1.5">
                        <Info className="h-3.5 w-3.5" />
                        {lang === 'en' ? 'Short Overview' : 'সংক্ষিপ্ত বিবরণ'}
                      </h4>
                      <p className="text-slate-700 dark:text-slate-350 font-semibold leading-relaxed bg-slate-50/50 dark:bg-slate-950/20 p-4.5 rounded-[2rem] border border-slate-100 dark:border-slate-850">
                        {selectedService.desc[lang]}
                      </p>
                    </div>

                    {/* Sheet Detailed Info */}
                    {sheetDataMap[selectedService.title.en] ? (
                      <>
                        {/* Detailed info from sheet */}
                        {sheetDataMap[selectedService.title.en]["Details (English)"] && (
                          <div>
                            <h4 className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-2 ml-1 flex items-center gap-1.5">
                              <FileText className="h-3.5 w-3.5" />
                              {lang === 'en' ? 'Detailed Scope' : 'বিস্তারিত বিবরণ (ইংরেজি)'}
                            </h4>
                            <div className="text-slate-755 dark:text-slate-300 leading-relaxed font-semibold bg-blue-50/10 dark:bg-blue-950/5 p-5 rounded-[2rem] border border-blue-100/30 dark:border-blue-900/20 shadow-inner">
                              {sheetDataMap[selectedService.title.en]["Details (English)"]}
                            </div>
                          </div>
                        )}

                        {/* Pricing section */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {/* Price Range */}
                          <div className="bg-gradient-to-br from-slate-50 to-slate-100/50 dark:from-slate-950/30 dark:to-slate-900/20 p-5 rounded-[2rem] border border-slate-200/50 dark:border-slate-850 flex flex-col justify-center shadow-sm hover:scale-[1.01] transition-transform duration-200">
                            <span className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-1 flex items-center gap-1">
                              <Coins className="h-3.5 w-3.5 text-amber-500" />
                              {lang === 'en' ? 'Price Range' : 'ফি বা খরচ'}
                            </span>
                            <div className="flex items-baseline gap-1 mt-1">
                              {sheetDataMap[selectedService.title.en]["Minimum Price (BDT)"] && sheetDataMap[selectedService.title.en]["Maximum Price (BDT)"] ? (
                                <>
                                  <span className="text-2xl font-black text-slate-950 dark:text-white tracking-tight">
                                    ৳{sheetDataMap[selectedService.title.en]["Minimum Price (BDT)"]}
                                  </span>
                                  <span className="text-slate-400 font-bold mx-1">-</span>
                                  <span className="text-2xl font-black text-slate-950 dark:text-white tracking-tight">
                                    ৳{sheetDataMap[selectedService.title.en]["Maximum Price (BDT)"]}
                                  </span>
                                </>
                              ) : (
                                <span className="text-lg font-black text-slate-900 dark:text-white">
                                  {lang === 'en' ? 'Custom / Contact us' : 'আলোচনা সাপেক্ষে'}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Segment */}
                          <div className="bg-gradient-to-br from-slate-50 to-slate-100/50 dark:from-slate-950/30 dark:to-slate-900/20 p-5 rounded-[2rem] border border-slate-200/50 dark:border-slate-850 flex flex-col justify-center shadow-sm hover:scale-[1.01] transition-transform duration-200">
                            <span className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-1 flex items-center gap-1">
                              <Zap className="h-3.5 w-3.5 text-yellow-500" />
                              {lang === 'en' ? 'Price Segment' : 'প্রাইস সেগমেন্ট'}
                            </span>
                            <div className="mt-1 flex items-center">
                              <span className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-wider border shadow-sm ${sheetDataMap[selectedService.title.en]["Market Price Segment"]?.toLowerCase().includes('premium')
                                  ? 'bg-purple-50 text-purple-750 border-purple-200/60 dark:bg-purple-950/40 dark:text-purple-300 dark:border-purple-800/40 shadow-purple-500/5'
                                  : sheetDataMap[selectedService.title.en]["Market Price Segment"]?.toLowerCase().includes('advanced')
                                    ? 'bg-orange-50 text-orange-750 border-orange-200/60 dark:bg-orange-950/40 dark:text-orange-300 dark:border-orange-800/40 shadow-orange-500/5'
                                    : sheetDataMap[selectedService.title.en]["Market Price Segment"]?.toLowerCase().includes('standard')
                                      ? 'bg-emerald-50 text-emerald-750 border-emerald-200/60 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/40 shadow-emerald-500/5'
                                      : 'bg-blue-50 text-blue-750 border-blue-200/60 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800/40 shadow-blue-500/5'
                                }`}>
                                <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${sheetDataMap[selectedService.title.en]["Market Price Segment"]?.toLowerCase().includes('premium') ? 'bg-purple-500' :
                                    sheetDataMap[selectedService.title.en]["Market Price Segment"]?.toLowerCase().includes('advanced') ? 'bg-orange-500' :
                                      sheetDataMap[selectedService.title.en]["Market Price Segment"]?.toLowerCase().includes('standard') ? 'bg-emerald-500' : 'bg-blue-500'
                                  }`} />
                                {sheetDataMap[selectedService.title.en]["Market Price Segment"] || 'Standard'}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Notes */}
                        {sheetDataMap[selectedService.title.en]["Notes"] && (
                          <div className="flex gap-3 bg-amber-50/10 dark:bg-amber-950/5 p-5 rounded-[2rem] border border-amber-500/20 dark:border-amber-500/10 shadow-sm">
                            <ShieldAlert className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                            <div>
                              <h5 className="text-[9px] font-black text-amber-600 dark:text-amber-500 uppercase tracking-widest mb-0.5">
                                {lang === 'en' ? 'Crucial Notes' : 'বিশেষ দ্রষ্টব্য'}
                              </h5>
                              <p className="text-xs text-slate-650 dark:text-slate-400 font-semibold leading-relaxed">
                                {sheetDataMap[selectedService.title.en]["Notes"]}
                              </p>
                            </div>
                          </div>
                        )}
                      </>
                    ) : isLoadingSheetData ? (
                      /* Loading skeleton */
                      <div className="space-y-6 animate-pulse">
                        <div className="space-y-2">
                          <div className="h-3.5 bg-slate-100 dark:bg-slate-800 rounded w-1/4"></div>
                          <div className="h-20 bg-slate-100 dark:bg-slate-800 rounded-2xl"></div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="h-16 bg-slate-100 dark:bg-slate-800 rounded-2xl"></div>
                          <div className="h-16 bg-slate-100 dark:bg-slate-800 rounded-2xl"></div>
                        </div>
                      </div>
                    ) : (
                      /* Fallback when sheet entry isn't found */
                      <div className="flex items-center gap-2.5 p-5 rounded-[2rem] bg-slate-50 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-850 text-slate-500 dark:text-slate-400 shadow-inner">
                        <HelpCircle className="h-5 w-5 shrink-0 text-slate-400" />
                        <p className="text-xs font-semibold leading-relaxed">
                          {lang === 'en'
                            ? 'Pricing and specific details for this service are dynamically calculated. Please contact us for a quote.'
                            : 'এই সেবার ফি এবং বিস্তারিত বিবরণ বর্তমানে আলোচনার সাপেক্ষে নির্ধারিত হবে। বিস্তারিত জানতে আমাদের সাথে যোগাযোগ করুন।'}
                        </p>
                      </div>
                    )}
                  </>
                ) : (
                  /* TAB 2: GUIDELINES AND DETAILED WORKFLOWS */
                  matchedBlog && (
                    <div className="space-y-6">
                      {/* Guidelines Intro */}
                      <div>
                        <h4 className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-2 ml-1">
                          {lang === 'en' ? 'Introduction & Legal Context' : 'ভূমিকা ও আইনি প্রেক্ষাপট'}
                        </h4>
                        <p className="text-slate-700 dark:text-slate-355 text-sm font-semibold leading-relaxed bg-slate-50/50 dark:bg-slate-950/20 p-5 rounded-[2rem] border border-slate-100 dark:border-slate-850">
                          {lang === 'en' ? matchedBlog.intro : matchedBlog.bengali?.intro || matchedBlog.intro}
                        </p>
                      </div>

                      {/* Required Documents */}
                      {matchedBlog.documents && (
                        <div>
                          <h4 className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-2.5 ml-1 flex items-center gap-1.5">
                            <FileCheck className="h-4 w-4 text-emerald-500" />
                            {lang === 'en' ? 'Required Documents & Preparation' : 'প্রয়োজনীয় কাগজপত্র ও প্রস্তুতি'}
                          </h4>
                          <div className="text-slate-705 dark:text-slate-355 text-xs font-semibold leading-relaxed bg-emerald-50/10 dark:bg-emerald-950/5 p-5 rounded-[2rem] border border-emerald-100/30 dark:border-emerald-900/20 shadow-sm flex gap-3 items-start">
                            <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                            <div>
                              {lang === 'en' ? matchedBlog.documents : matchedBlog.bengali?.documents || matchedBlog.documents}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Process Timeline */}
                      {matchedBlog.process && (
                        <div>
                          <h4 className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-4 ml-1 flex items-center gap-1.5">
                            <ListChecks className="h-4 w-4 text-blue-500" />
                            {lang === 'en' ? 'Procedural Steps & Timeline' : 'ধাপসমূহ ও কর্মপরিকল্পনা'}
                          </h4>
                          <div className="relative border-l border-slate-200 dark:border-slate-800 ml-4.5 pl-6 space-y-5">
                            {((lang === 'en' ? matchedBlog.process : matchedBlog.bengali?.process) || matchedBlog.process || []).map((step, idx) => {
                              const parts = step.split(/:\s*(.+)/);
                              const stepTitle = parts[0] || step;
                              const stepDesc = parts[1] || '';
                              return (
                                <div key={idx} className="relative group">
                                  {/* Stepper Dot circle */}
                                  <span className="absolute -left-10 top-0.5 flex items-center justify-center w-8 h-8 rounded-full bg-white dark:bg-slate-900 border-2 border-blue-500 shadow-md group-hover:scale-105 transition-transform duration-300">
                                    <span className="text-[10px] font-black text-blue-600 dark:text-blue-400">{idx + 1}</span>
                                  </span>
                                  <div>
                                    <h5 className="text-xs font-black text-slate-900 dark:text-white leading-tight">
                                      {stepTitle}
                                    </h5>
                                    {stepDesc && (
                                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-semibold leading-relaxed">
                                        {stepDesc}
                                      </p>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Penalties / Fines */}
                      {matchedBlog.penalties && (
                        <div className="flex gap-3 bg-red-50/10 dark:bg-red-950/5 p-5 rounded-[2rem] border border-red-500/20 dark:border-red-500/10 shadow-sm">
                          <ShieldAlert className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                          <div>
                            <h5 className="text-[9px] font-black text-red-600 dark:text-red-500 uppercase tracking-widest mb-0.5">
                              {lang === 'en' ? 'Warnings & Penalties' : 'সতর্কতা ও জরিমানা'}
                            </h5>
                            <p className="text-xs text-slate-655 dark:text-slate-400 font-semibold leading-relaxed">
                              {lang === 'en' ? matchedBlog.penalties : matchedBlog.bengali?.penalties || matchedBlog.penalties}
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Case Study */}
                      {matchedBlog.caseStudy && (
                        <div className="bg-gradient-to-br from-blue-50/50 to-indigo-50/30 dark:from-slate-900/40 dark:to-slate-800/20 p-5 rounded-[2rem] border border-blue-100/20 dark:border-slate-800 shadow-sm">
                          <div className="flex items-center gap-1.5 mb-2 ml-1">
                            <Sparkles className="h-4 w-4 text-indigo-500 animate-pulse" />
                            <h5 className="text-[9px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
                              {lang === 'en' ? 'Success Story / Case Study' : 'সফলতার গল্প / কেস স্টাডি'}
                            </h5>
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-350 italic font-semibold leading-relaxed pl-1">
                            "\{lang === 'en' ? matchedBlog.caseStudy : matchedBlog.bengali?.caseStudy || matchedBlog.caseStudy}\"
                          </p>
                        </div>
                      )}

                    </div>
                  )
                )}

              </div>

              {/* Footer */}
              <div className="p-6 sm:p-8 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/40 backdrop-blur-sm flex flex-col sm:flex-row gap-3 items-center justify-end">
                <button
                  onClick={() => setSelectedService(null)}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-2xl font-black text-[10px] uppercase tracking-widest text-slate-600 bg-slate-100 hover:bg-slate-200 dark:bg-slate-850 dark:text-slate-300 dark:hover:bg-slate-800 transition-all text-center border border-transparent hover:border-slate-300/30 dark:hover:border-slate-700/50 shadow-sm cursor-pointer"
                >
                  {lang === 'en' ? 'Close' : 'বন্ধ করুন'}
                </button>
                <button
                  onClick={() => {
                    setContactRequestType('advice');
                    setClientName("");
                    setClientEmail("");
                    setClientPhone("");
                    setIsContactFormOpen(true);
                  }}
                  className="w-full sm:w-auto flex items-center justify-center gap-1.5 bg-white hover:bg-slate-50 dark:bg-slate-850 dark:hover:bg-slate-800 text-blue-600 dark:text-blue-400 border border-slate-200 dark:border-slate-700 px-6 py-3.5 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all shadow-sm hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>{lang === 'en' ? 'Get Expert Advice' : 'পরামর্শ নিন'}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  onClick={() => {
                    setContactRequestType('quotation');
                    setClientName("");
                    setClientEmail("");
                    setClientPhone("");
                    setIsContactFormOpen(true);
                  }}
                  className={`w-full sm:w-auto flex items-center justify-center gap-1.5 bg-gradient-to-r ${colorTokens[selectedService.iconColor || selectedServiceCat?.colorClass || 'blue'].topBar
                    } text-white px-7 py-3.5 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:opacity-95 transition-all shadow-lg hover:-translate-y-0.5 cursor-pointer`}
                >
                  <span>{lang === 'en' ? 'Get Quotation' : 'কোটেশন নিন'}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Client Contact Form Modal */}
      <AnimatePresence>
        {isContactFormOpen && selectedService && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsContactFormOpen(false)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white dark:bg-slate-900 w-full max-w-md rounded-[2rem] shadow-2xl overflow-hidden border border-slate-200/50 dark:border-slate-800/80 p-6 sm:p-8 z-10"
            >
              <button 
                onClick={() => setIsContactFormOpen(false)}
                className="absolute top-4 right-4 p-2 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm rounded-full transition-colors cursor-pointer z-20 border border-slate-200/10 dark:border-slate-800/20 shadow-sm"
              >
                <X size={18} className="text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white" />
              </button>

              {SERVICES_WITH_BANNERS.includes(selectedService.id) && (
                <div className="-mx-6 -mt-6 sm:-mx-8 sm:-mt-8 mb-6 overflow-hidden relative">
                  <img 
                    src={`/services_banners/${selectedService.id}.png`} 
                    alt={selectedService.title[lang]} 
                    className="w-full h-36 object-cover object-top border-b border-slate-200/40 dark:border-slate-800/60"
                  />
                </div>
              )}

              <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2 tracking-tight">
                {lang === 'en' ? 'Provide Your Contact Details' : 'আপনার যোগাযোগের তথ্য দিন'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
                {lang === 'en'
                  ? 'Fill out the form below. Our consultants will prepare options and connect with you shortly.'
                  : 'নিচের ফর্মটি পূরণ করুন। আমাদের পরামর্শদাতারা খুব শীঘ্রই আপনার সাথে যোগাযোগ করবেন।'}
              </p>

              <form onSubmit={handleContactFormSubmit} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5 ml-1">
                    {lang === 'en' ? 'Subject' : 'বিষয়'}
                  </label>
                  <input
                    type="text"
                    readOnly
                    className="w-full bg-slate-50 dark:bg-slate-955 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs font-bold focus:outline-none"
                    value={
                      lang === 'en'
                        ? `${contactRequestType === 'advice' ? 'Get Expert Advice' : 'Get Quotation'} - ${selectedService.title.en}`
                        : `${contactRequestType === 'advice' ? 'পরামর্শ' : 'কোটেশন'} - ${selectedService.title.bn}`
                    }
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5 ml-1">
                    {lang === 'en' ? 'Your Full Name' : 'আপনার পুরো নাম'}
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full bg-white dark:bg-slate-850 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                    placeholder={lang === 'en' ? 'e.g. John Doe' : 'যেমন: মো: করিম'}
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5 ml-1">
                    {lang === 'en' ? 'Email Address' : 'ইমেল ঠিকানা'}
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full bg-white dark:bg-slate-850 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                    placeholder={lang === 'en' ? 'john@example.com' : 'karim@example.com'}
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5 ml-1">
                    {lang === 'en' ? 'Phone / Mobile Number' : 'ফোন / মোবাইল নম্বর'}
                  </label>
                  <input
                    type="tel"
                    required
                    className="w-full bg-white dark:bg-slate-850 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                    placeholder={lang === 'en' ? 'e.g. +88017XXXXXXXX' : 'যেমন: ০১৭XXXXXXXX'}
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                  />
                </div>

                <div className="pt-2 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setIsContactFormOpen(false)}
                    className="flex-1 py-3.5 rounded-xl font-black text-[10px] uppercase tracking-widest text-slate-500 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-center transition-all cursor-pointer"
                  >
                    {lang === 'en' ? 'Cancel' : 'বাতিল'}
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmittingForm}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:opacity-55 text-white py-3.5 rounded-xl font-black text-[10px] uppercase tracking-widest text-center transition-all shadow-md shadow-blue-500/20 cursor-pointer"
                  >
                    {isSubmittingForm ? (
                      lang === 'en' ? 'Submitting...' : 'জমা হচ্ছে...'
                    ) : (
                      lang === 'en' ? 'Send Request' : 'অনুরোধ পাঠান'
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Thank You Modal */}
      <AnimatePresence>
        {showThankYouScreen && selectedService && (
          <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowThankYouScreen(false)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white dark:bg-slate-900 w-full max-w-md rounded-[2rem] shadow-2xl overflow-hidden border border-slate-200/50 dark:border-slate-800/80 p-8 z-10 text-center"
            >
              {SERVICES_WITH_BANNERS.includes(selectedService.id) && (
                <div className="-mx-8 -mt-8 mb-6 overflow-hidden relative">
                  <img 
                    src={`/services_banners/${selectedService.id}.png`} 
                    alt={selectedService.title[lang]} 
                    className="w-full h-36 object-cover object-top border-b border-slate-200/40 dark:border-slate-800/60"
                  />
                </div>
              )}

              <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={36} />
              </div>

              <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-3 tracking-tight">
                {lang === 'en' ? 'Thank You!' : 'ধন্যবাদ!'}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-350 mb-6 leading-relaxed font-semibold">
                {lang === 'en'
                  ? 'Your request has been successfully submitted. Our team will contact you very soon.'
                  : 'আপনার অনুরোধটি সফলভাবে জমা দেওয়া হয়েছে। আমাদের টিম খুব শীঘ্রই আপনার সাথে যোগাযোগ করবে।'}
              </p>

              <div className="space-y-3">
                <a
                  href={`https://wa.me/8801313583838?text=${encodeURIComponent(
                    `Hi, I just submitted a ${contactRequestType === 'advice' ? 'expert advice' : 'quotation'} request for the "${selectedService.title.en}" service. My name is ${clientName}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-black rounded-xl text-xs uppercase tracking-widest transition-all shadow-md shadow-emerald-500/20 flex items-center justify-center gap-2 hover:-translate-y-0.5 cursor-pointer"
                >
                  <MessageSquare className="h-4.5 w-4.5 fill-white text-emerald-500" />
                  {lang === 'en' ? 'Connect via WhatsApp' : 'হোয়াটসঅ্যাপে যোগাযোগ করুন'}
                </a>
                <button
                  type="button"
                  onClick={() => setShowThankYouScreen(false)}
                  className="w-full py-3.5 rounded-xl font-black text-[10px] uppercase tracking-widest text-slate-500 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 text-center transition-all cursor-pointer border border-transparent hover:border-slate-300/30"
                >
                  {lang === 'en' ? 'Close Window' : 'উইন্ডো বন্ধ করুন'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Services;