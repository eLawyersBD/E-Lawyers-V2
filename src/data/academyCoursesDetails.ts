import { 
  Receipt, 
  Wallet, 
  Building, 
  ShieldCheck, 
  Calculator, 
  ClipboardList, 
  GraduationCap, 
  Video,
  BookOpen
} from 'lucide-react';

export interface CourseModule {
  number: string;
  title: { en: string; bn: string };
  topics: { en: string[]; bn: string[] };
}

export interface CourseDetail {
  title: { en: string; bn: string };
  tagline: { en: string; bn: string };
  description: { en: string; bn: string };
  image: string;
  badge: { en: string; bn: string };
  price: { en: string; bn: string };
  originalPrice: { en: string; bn: string };
  priceNumber: number; // for checkout
  originalPriceNumber: number;
  category: string;
  gradient: string;
  accentText: string;
  whatsappMessage: string;
  youtubeId: string;
  highlights: {
    duration: { en: string; bn: string };
    modules: { en: string; bn: string };
    notes: { en: string; bn: string };
    quizzes: { en: string; bn: string };
  };
  features: { en: string; bn: string }[];
  outcomes: { en: string; bn: string }[];
  modules: CourseModule[];
  faqs: {
    q: { en: string; bn: string };
    a: { en: string; bn: string };
  }[];
}

export const academyCoursesDetails: Record<string, CourseDetail> = {
  'vat-training': {
    title: { en: 'Professional VAT Training', bn: 'প্রফেশনাল ভ্যাট ট্রেনিং' },
    tagline: { en: 'Master VAT Law, BIN Registration and NBR Returns', bn: 'ভ্যাট আইন, বিন রেজিস্ট্রেশন এবং এনবিআর রিটার্ন সাবমিশনে দক্ষ হয়ে উঠুন' },
    description: {
      en: 'This professional course is designed to guide business managers, accountants, and practitioners through the intricacies of the Bangladesh VAT Act. Learn the complete practical compliance procedure from BIN registration to monthly return submissions.',
      bn: 'এই পেশাদার কোর্সটি ব্যবসায়ী, হিসাবরক্ষক এবং অনুশীলনকারীদের বাংলাদেশ ভ্যাট আইনের জটিলতাগুলো শেখানোর জন্য তৈরি করা হয়েছে। বিন রেজিস্ট্রেশন থেকে শুরু করে মাসিক রিটার্ন জমা পর্যন্ত সম্পূর্ণ ব্যবহারিক প্রক্রিয়া শিখুন।'
    },
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=800&auto=format&fit=crop',
    badge: { en: 'Most Popular', bn: 'সর্বাধিক জনপ্রিয়' },
    price: { en: '৳3,500', bn: '৳৩,৫০০' },
    originalPrice: { en: '৳6,000', bn: '৳৬,০০০' },
    priceNumber: 3500,
    originalPriceNumber: 6000,
    category: 'tax',
    gradient: 'from-purple-600 to-violet-700',
    accentText: 'text-purple-600 dark:text-purple-400',
    whatsappMessage: 'Hi! I am interested in the Professional VAT Training Course.',
    youtubeId: 'M9_c-aMeVkc', // Mock preview
    highlights: {
      duration: { en: '12+ Hours', bn: '১২+ ঘণ্টা' },
      modules: { en: '06 Modules', bn: '০৬টি মডিউল' },
      notes: { en: 'Class Notes (PDF)', bn: 'ক্লাস নোট (পিডিএফ)' },
      quizzes: { en: 'Quizzes included', bn: 'কুইজ অন্তর্ভুক্ত' }
    },
    features: [
      { en: 'VAT Act Overview', bn: 'ভ্যাট আইন ওভারভিউ' },
      { en: 'BIN Registration', bn: 'বিন রেজিস্ট্রেশন' },
      { en: 'Mushak Forms', bn: 'মুশক ফরমসমূহ' },
      { en: 'Monthly Return Filing', bn: 'মাসিক রিটার্ন দাখিল' },
      { en: 'Audit Preparation', bn: 'অডিট প্রস্তুতি' }
    ],
    outcomes: [
      { en: 'Understand the Bangladesh VAT Act & Regulations', bn: 'বাংলাদেশ ভ্যাট আইন এবং বিধিমালা বিস্তারিত বুঝতে পারবেন' },
      { en: 'Apply for BIN registration and updates online', bn: 'অনলাইনে বিন রেজিস্ট্রেশন এবং সংশোধনের আবেদন করতে পারবেন' },
      { en: 'Fill out and maintain all Mushak forms correctly', bn: 'সব ধরনের মুশক ফরম নির্ভুলভাবে পূরণ ও সংরক্ষণ করতে পারবেন' },
      { en: 'Prepare and submit monthly Mushak 9.1 returns', bn: 'মাসিক মুশক ৯.১ রিটার্ন প্রস্তুত এবং দাখিল করতে পারবেন' },
      { en: 'Handle VAT audits and draft audit replies', bn: 'ভ্যাট অডিট মোকাবেলা এবং অডিট জবাব ড্রাফট করতে পারবেন' }
    ],
    modules: [
      {
        number: 'Module 01',
        title: { en: 'Introduction to VAT in Bangladesh', bn: 'বাংলাদেশে ভ্যাটের পরিচিতি ও আইন' },
        topics: {
          en: ['Overview of VAT Act 2012', 'Concept of Value Added Tax', 'Standard vs. Reduced Rates', 'Taxable Goods and Services'],
          bn: ['মূল্য সংযোজন কর আইন ২০১২-এর ওভারভিউ', 'মূল্য সংযোজন করের ধারণা', 'আদর্শ বনাম হ্রাসকৃত ভ্যাট হার', 'করযোগ্য পণ্য ও সেবাসমূহ']
        }
      },
      {
        number: 'Module 02',
        title: { en: 'BIN Registration & Amendments', bn: 'বিন রেজিস্ট্রেশন ও সংশোধন' },
        topics: {
          en: ['BIN Eligibility criteria', 'Online registration process step-by-step', 'Required documents list', 'Modifying BIN information online'],
          bn: ['বিন পাওয়ার যোগ্যতা ও শর্তাবলী', 'অনলাইন বিন আবেদনের ধাপে ধাপে প্রক্রিয়া', 'প্রয়োজনীয় কাগজপত্রের তালিকা', 'অনলাইনে বিন তথ্য সংশোধন']
        }
      },
      {
        number: 'Module 03',
        title: { en: 'Mushak Forms & Documentation', bn: 'মুশক ফরমসমূহ এবং ডকুমেন্টেশন' },
        topics: {
          en: ['Understanding Mushak 6.3 (Tax Invoice)', 'Mushak 6.1 (Purchase Register) & 6.2 (Sales Register)', 'Mushak 6.10 (High Value Purchases)', 'Maintaining Credit Notes & Debit Notes'],
          bn: ['মুশক ৬.৩ (কর চালানপত্র) বুঝতে পারা', 'মুশক ৬.১ (ক্রয় হিসাবপুস্তক) ও ৬.২ (বিক্রয় হিসাবপুস্তক)', 'মুশক ৬.১০ (উচ্চ মূল্যের ক্রয়-বিক্রয়)', 'ক্রেডিট নোট ও ডেবিট নোটের সঠিক হিসাব']
        }
      },
      {
        number: 'Module 04',
        title: { en: 'Monthly Return Filing (Mushak 9.1)', bn: 'মাসিক রিটার্ন দাখিল (মুশক ৯.১)' },
        topics: {
          en: ['Structure of Mushak 9.1', 'Input Tax Credit eligibility & process', 'Withholding VAT (VDS) compliance', 'Submitting monthly return online'],
          bn: ['মুশক ৯.১ এর কাঠামো', 'উপকরণ কর রেয়াত পাওয়ার শর্ত ও পদ্ধতি', 'উৎস কর্তনকারী ভ্যাট (VDS) কমপ্লায়েন্স', 'অনলাইনে মাসিক রিটার্ন দাখিল করার লাইভ ডেমো']
        }
      },
      {
        number: 'Module 05',
        title: { en: 'VAT Audit & Investigation', bn: 'ভ্যাট অডিট ও তদন্ত' },
        topics: {
          en: ['NBR Audit guidelines', 'Documentation check for audits', 'Addressing audit discrepancies', 'Filing audit replies'],
          bn: ['এনবিআর অডিট নির্দেশিকা', 'অডিটের জন্য প্রয়োজনীয় নথি ও ফাইল চেক', 'অডিটের অসামঞ্জস্যতা সংশোধন', 'অডিট রিপোর্টের জবাব প্রস্তুতকরণ']
        }
      },
      {
        number: 'Module 06',
        title: { en: 'Penalties & Dispute Resolution', bn: 'জরিমানা এবং আপিল নিষ্পত্তি' },
        topics: {
          en: ['Non-compliance penalties', 'Late submission fines', 'Filing appeal with Commissioner/Tribunal', 'VAT dispute resolution'],
          bn: ['অ-কমপ্লায়েন্সের জন্য জরিমানা', 'বিলম্বিত রিটার্ন দাখিলের জরিমানা', 'কমিশনার/ট্রাইব্যুনালে আপিল দায়ের', 'ভ্যাট বিরোধ নিষ্পত্তি প্রক্রিয়া']
        }
      }
    ],
    faqs: [
      {
        q: { en: 'Is this course suitable for beginners?', bn: 'এই কোর্সটি কি নতুনদের জন্য উপযোগী?' },
        a: { en: 'Yes, this course starts with basic concepts and proceeds step-by-step to return filing.', bn: 'হ্যাঁ, এই কোর্সটি একদম বেসিক ধারণা থেকে শুরু করে ধাপে ধাপে রিটার্ন সাবমিশন পর্যন্ত শেখাবে।' }
      },
      {
        q: { en: 'Will I get lifetime access to materials?', bn: 'আমি কি আজীবন কোর্সের রিসোর্স ব্যবহার করতে পারব?' },
        a: { en: 'Yes, you will get lifetime access to the recorded videos, sheets, and NBR forms.', bn: 'হ্যাঁ, রেকর্ড করা ভিডিও, শিট এবং এনবিআর ফরমগুলোতে আপনি আজীবন অ্যাক্সেস পাবেন।' }
      }
    ]
  },

  'rjsc-program': {
    title: { en: 'RJSC Training Program', bn: 'আরজেএসসি ট্রেনিং প্রোগ্রাম' },
    tagline: { en: 'Master Company Law, Name Clearance and Incorporation', bn: 'কোম্পানি আইন, নাম ছাড়পত্র ও রেজিস্ট্রেশন প্রক্রিয়ায় দক্ষ হয়ে উঠুন' },
    description: {
      en: 'Learn how to handle company incorporation, name clearance applications, director share transfers, capital increases, and annual compliance filings on the RJSC portal.',
      bn: 'আরজেএসসি পোর্টালে কোম্পানি রেজিস্ট্রেশন, নাম ছাড়পত্র আবেদন, পরিচালক শেয়ার স্থানান্তর, মূলধন বৃদ্ধি এবং বার্ষিক কমপ্লায়েন্স রিটার্ন দাখিলের ব্যবহারিক কাজ শিখুন।'
    },
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop',
    badge: { en: 'Corporate', bn: 'কর্পোরেট' },
    price: { en: '৳3,000', bn: '৳৩,০০০' },
    originalPrice: { en: '৳5,000', bn: '৳৫,০০০' },
    priceNumber: 3000,
    originalPriceNumber: 5000,
    category: 'corporate',
    gradient: 'from-indigo-600 to-blue-700',
    accentText: 'text-indigo-600 dark:text-indigo-400',
    whatsappMessage: 'Hi! I am interested in the RJSC Training Program.',
    youtubeId: 'M9_c-aMeVkc',
    highlights: {
      duration: { en: '10+ Hours', bn: '১০+ ঘণ্টা' },
      modules: { en: '05 Modules', bn: '০৫টি মডিউল' },
      notes: { en: 'RJSC Checklists', bn: 'আরজেএসসি চেকলিস্ট' },
      quizzes: { en: 'Interactive Quizzes', bn: 'ইন্টারেক্টিভ কুইজ' }
    },
    features: [
      { en: 'Company Registration', bn: 'কোম্পানি রেজিস্ট্রেশন' },
      { en: 'Annual Returns', bn: 'বার্ষিক রিটার্ন' },
      { en: 'Director Changes', bn: 'পরিচালক পরিবর্তন' },
      { en: 'Documentation', bn: 'ডকুমেন্টেশন' },
      { en: 'Penalty Avoidance', bn: 'জরিমানা এড়ানো' }
    ],
    outcomes: [
      { en: 'Draft Memorandum & Articles of Association (MoA & AoA)', bn: 'কোম্পানির মেমোরেন্ডাম ও আর্টিকেলস অব অ্যাসোসিয়েশন প্রস্তুত করতে পারবেন' },
      { en: 'Apply for Name Clearance and Company Incorporation online', bn: 'অনলাইনে কোম্পানির নাম ছাড়পত্র ও রেজিস্ট্রেশনের আবেদন করতে পারবেন' },
      { en: 'Manage share transfers and directorship changes', bn: 'পরিচালক পরিবর্তন ও শেয়ার স্থানান্তরের প্রক্রিয়া সম্পন্ন করতে পারবেন' },
      { en: 'Submit Annual Returns (Form IX, XII, XV) to RJSC', bn: 'আরজেএসসিতে বার্ষিক রিটার্ন (ফরম ৯, ১২, ১৫) দাখিল করতে পারবেন' },
      { en: 'Resolve RJSC status blocks and query resolution', bn: 'আরজেএসসির কোয়েরি ও পেন্ডিং স্ট্যাটাস ব্লক সমাধান করতে পারবেন' }
    ],
    modules: [
      {
        number: 'Module 01',
        title: { en: 'Company Law Basics & Incorporation', bn: 'কোম্পানি আইনের ধারণা ও রেজিস্ট্রেশন' },
        topics: {
          en: ['Types of business structures in BD', 'Name clearance rules & application', 'Drafting MoA and AoA templates', 'Step-by-step registration on RJSC'],
          bn: ['বাংলাদেশে ব্যবসায়ের কাঠামোর প্রকারভেদ', 'নাম ছাড়পত্রের নিয়ম ও আবেদন', 'MoA এবং AoA ড্রাফট করার কৌশল', 'আরজেএসসি পোর্টালে কোম্পানি রেজিস্ট্রেশনের লাইভ প্রক্রিয়া']
        }
      },
      {
        number: 'Module 02',
        title: { en: 'OPC & Partnership Registration', bn: 'ওয়ান পারসন কোম্পানি ও অংশীদারি নিবন্ধন' },
        topics: {
          en: ['One Person Company (OPC) rules', 'Nominee requirements & declarations', 'Partnership deed drafting', 'Registration of Partnership Firm'],
          bn: ['ওয়ান পারসন কোম্পানি (OPC) এর বিশেষ নিয়ম', 'নমিনি মনোনয়ন ও ঘোষণা ফরম', 'অংশীদারি চুক্তিপত্র (Deed) ড্রাফটিং', 'অংশীদারি ফার্ম নিবন্ধনের নিয়ম']
        }
      },
      {
        number: 'Module 03',
        title: { en: 'Annual Returns Filing', bn: 'বার্ষিক রিটার্ন দাখিল' },
        topics: {
          en: ['Understanding Form IX, XII, XV', 'Annual General Meeting (AGM) requirements', 'RJSC filing deadlines & fee structures', 'Audit report submission rules'],
          bn: ['ফরম ৯, ১২, এবং ১৫ পরিচিতি ও পূরণ', 'বার্ষিক সাধারণ সভা (AGM) এর নিয়মাবলী', 'আরজেএসসি ফি কাঠামো ও ডেডলাইন', 'অডিট রিপোর্ট আরজেএসসিতে সাবমিশন নিয়ম']
        }
      },
      {
        number: 'Module 04',
        title: { en: 'Director Changes & Share Transfers', bn: 'পরিচালক পরিবর্তন ও শেয়ার হস্তান্তর' },
        topics: {
          en: ['Adding/removing directors online', 'Executing share transfer deeds', 'Capital increase process (Form II)', 'RJSC filings for post-incorporation changes'],
          bn: ['অনলাইনে পরিচালক যোগ/বাদ দেওয়া', 'শেয়ার হস্তান্তর চুক্তি সম্পাদন ও দাখিল', 'অনুমোদিত ও পরিশোধিত মূলধন বৃদ্ধি (ফরম ২)', 'নিবন্ধনের পরের পরিবর্তনের জন্য আরজেএসসি আবেদন']
        }
      },
      {
        number: 'Module 05',
        title: { en: 'Corporate Governance & Winding-up', bn: 'কর্পোরেট সুশাসন ও কোম্পানি বিলুপ্তি' },
        topics: {
          en: ['Board meetings and minutes drafting', 'Corporate compliance checklist', 'Voluntary winding-up process', 'Striking off defunct companies'],
          bn: ['বোর্ড মিটিং ও মিনিটস ড্রাফটিং', 'কর্পোরেট কমপ্লায়েন্স চেকলিস্ট', 'স্বেচ্ছায় কোম্পানি বিলুপ্তিকরণ প্রক্রিয়া', 'নিষ্ক্রিয় কোম্পানি বন্ধ ও নাম বাতিলের আবেদন']
        }
      }
    ],
    faqs: [
      {
        q: { en: 'Do you provide templates for MoA and AoA?', bn: 'আপনারা কি MoA এবং AoA এর ড্রাফট ফরম্যাট দেবেন?' },
        a: { en: 'Yes, fully downloadable Word templates for MoA and AoA are included in this course.', bn: 'হ্যাঁ, মেমোরেন্ডাম ও আর্টিকেলস এর ওয়ার্ড ফাইল ফরমেট কোর্সের সাথেই ডাউনলোড করার জন্য দেওয়া হবে।' }
      }
    ]
  },

  'bar-council-prep': {
    title: { en: 'Bar Council Preparation', bn: 'বার কাউন্সিল প্রস্তুতি' },
    tagline: { en: 'Complete Study Guide for MCQ, Written & Viva Exams', bn: 'এমসিকিউ, লিখিত এবং ভাইভা পরীক্ষার সম্পূর্ণ প্রস্তুতি নির্দেশিকা' },
    description: {
      en: 'A high-yield preparation course for the Bangladesh Bar Council enrollment exam. Master CPC, CrPC, Penal Code, Evidence Act, and Limitation Act under expert mentors.',
      bn: 'বাংলাদেশ বার কাউন্সিল এনরোলমেন্ট পরীক্ষার জন্য অত্যন্ত কার্যকরী একটি কোর্স। আইন বিশেষজ্ঞদের সাথে সিপিসি, সিআরপিসি, পেনাল কোড, সাক্ষ্য আইন এবং তামাদি আইনের প্রস্তুতি সম্পন্ন করুন।'
    },
    image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=800&auto=format&fit=crop',
    badge: { en: 'Law Exam Prep', bn: 'আইন পরীক্ষা' },
    price: { en: '৳5,000', bn: '৳৫,০০০' },
    originalPrice: { en: '৳10,000', bn: '৳১০,০০০' },
    priceNumber: 5000,
    originalPriceNumber: 10000,
    category: 'legal',
    gradient: 'from-amber-600 to-orange-700',
    accentText: 'text-amber-600 dark:text-amber-400',
    whatsappMessage: 'Hi! I am interested in the Bar Council Preparation Course.',
    youtubeId: 'M9_c-aMeVkc',
    highlights: {
      duration: { en: '40+ Hours', bn: '৪০+ ঘণ্টা' },
      modules: { en: '07 Modules', bn: '০৭টি মডিউল' },
      notes: { en: 'PDF Handouts & Skeletons', bn: 'পিডিএফ হ্যান্ডআউট ও স্কেলেটন' },
      quizzes: { en: '10 Mock Tests', bn: '১০টি মক টেস্ট' }
    },
    features: [
      { en: 'Syllabus Coverage', bn: 'সিলেবাস কভার' },
      { en: 'Legal Reasoning', bn: 'লিগ্যাল রিজনিং' },
      { en: 'MCQ Practice', bn: 'এমসিকিউ প্র্যাকটিস' },
      { en: 'Written Guidance', bn: 'লিখিত নির্দেশনা' },
      { en: 'Exam Strategy', bn: 'পরীক্ষার কৌশল' }
    ],
    outcomes: [
      { en: 'Master the 7 core subjects of the Bar Council syllabus', bn: 'বার কাউন্সিল সিলেবাসের ৭টি মূল বিষয় আয়ত্ত করতে পারবেন' },
      { en: 'Answer high-yield MCQ questions quickly with short tricks', bn: 'শর্টকাট ট্রিক্সের মাধ্যমে খুব দ্রুত এমসিকিউ উত্তর দিতে পারবেন' },
      { en: 'Draft legal petitions and applications for the written exam', bn: 'লিখিত পরীক্ষার জন্য আইনি দরখাস্ত ও আরজি ড্রাফটিং শিখতে পারবেন' },
      { en: 'Analyze landmark judicial precedents and judgements', bn: 'উচ্চ আদালতের গুরুত্বপূর্ণ ও ল্যান্ডমার্ক নজিরসমূহ বিশ্লেষণ করতে পারবেন' },
      { en: 'Perform confidently in the Viva-Voce interview round', bn: 'বার কাউন্সিল ভাইভা বোর্ডে আত্মবিশ্বাসের সাথে প্রশ্নের উত্তর দিতে পারবেন' }
    ],
    modules: [
      {
        number: 'Module 01',
        title: { en: 'Code of Civil Procedure (CPC) & Specific Relief Act', bn: 'দেওয়ানি কার্যবিধি ও সুনির্দিষ্ট প্রতিকার আইন' },
        topics: {
          en: ['Jurisdiction of Civil Courts', 'Plaint & Written Statement rules', 'Appeals, Reference, Review and Revision', 'Recovery of possession & Injunctions'],
          bn: ['দেওয়ানি আদালতের এখতিয়ার ও মামলা দায়ের', 'আরজি ও লিখিত জবাব (W/S) সংক্রান্ত বিধি', 'আপিল, রেফারেন্স, রিভিউ ও রিভিশন', 'দখল পুনরুদ্ধার ও স্থায়ী/অস্থায়ী নিষেধাজ্ঞা']
        }
      },
      {
        number: 'Module 02',
        title: { en: 'Code of Criminal Procedure (CrPC) & Penal Code', bn: 'ফৌজদারি কার্যবিধি ও দণ্ডবিধি' },
        topics: {
          en: ['FIR & Complaint registration', 'Bail provisions & anticipatory bail', 'Trial procedures in Magistrate & Sessions Courts', 'Offences against property & body'],
          bn: ['এজাহার (FIR) ও নালিশি মামলা দায়ের', 'জামিন সংক্রান্ত বিধান ও আগাম জামিন', 'ম্যাজিস্ট্রেট ও দায়রা আদালতের বিচারিক প্রক্রিয়া', 'শরীর ও সম্পত্তি সংক্রান্ত অপরাধসমূহ']
        }
      },
      {
        number: 'Module 03',
        title: { en: 'Evidence Act & Limitation Act', bn: 'সাক্ষ্য আইন ও তামাদি আইন' },
        topics: {
          en: ['Relevancy of facts & admissions', 'Burden of proof & estoppel', 'Limitation periods for filing civil suits', 'Condonation of delay (Section 5)'],
          bn: ['ঘটনার প্রাসঙ্গিকতা ও স্বীকারোক্তি', 'প্রমাণের দায় ও এস্টোপেল বা বাধা', 'দেওয়ানি মামলা দায়েরের তামাদি মেয়াদ', 'বিলম্ব মওকুফ আবেদন (ধারা ৫)']
        }
      },
      {
        number: 'Module 04',
        title: { en: 'Bar Council Rules & Legal Ethics', bn: 'বার কাউন্সিল রুলস ও পেশাগত আচরণ' },
        topics: {
          en: ['History of Bar Council', 'Canons of Professional Conduct', 'Advocate-Client relations', 'Disciplinary committee procedures'],
          bn: ['বার কাউন্সিলের ইতিহাস ও গঠন', 'পেশাগত আচরণ বিধি (Canons of Ethics)', 'আইনজীবী ও মক্কেলের সম্পর্কের নিয়মনীতি', 'ট্রাইব্যুনাল ও শৃঙ্খলা কমিটির কার্যাবলী']
        }
      },
      {
        number: 'Module 05',
        title: { en: 'MCQ Solving Techniques & Mock Exams', bn: 'এমসিকিউ সমাধান কৌশল ও মক টেস্ট' },
        topics: {
          en: ['Time management during the exam', 'How to eliminate wrong answers', '10 complete model MCQ mock tests', 'Detailed answer explanations'],
          bn: ['পরীক্ষায় সময় ব্যবস্থাপনা', 'ভুল উত্তর বর্জনের বৈজ্ঞানিক পদ্ধতি', '১০টি পূর্ণাঙ্গ মডেল মক টেস্ট', 'প্রতিটি প্রশ্নের বিস্তারিত সমাধান ও ব্যাখ্যা']
        }
      },
      {
        number: 'Module 06',
        title: { en: 'Written Exam Drafting & Viva Guidelines', bn: 'লিখিত দরখাস্ত ড্রাফটিং ও ভাইভার প্রস্তুতি' },
        topics: {
          en: ['Drafting civil plaints & applications', 'Drafting criminal petitions & bail bonds', 'Viva preparation checklist', 'Common viva questions for advocates'],
          bn: ['দেওয়ানি মামলার আরজি ও আবেদন ড্রাফট করা', 'ফৌজদারি দরখাস্ত ও জামিননামা ড্রাফট করা', 'ভাইভা বোর্ড মোকাবেলা চেকলিস্ট', 'ভাইভা বোর্ডে সচরাচর জিজ্ঞাসিত প্রশ্নসমূহ']
        }
      }
    ],
    faqs: [
      {
        q: { en: 'Is there any negative marking in Bar Council MCQ?', bn: 'বার কাউন্সিল এমসিকিউ পরীক্ষায় কি নেগেটিভ মার্কিং আছে?' },
        a: { en: 'Yes, 0.25 marks are deducted for every wrong answer.', bn: 'হ্যাঁ, প্রতিটি ভুল উত্তরের জন্য ০.২৫ নম্বর কাটা যাবে।' }
      }
    ]
  },

  'practical-accounting': {
    title: { en: 'Practical Accounting', bn: 'প্র্যাকটিক্যাল অ্যাকাউন্টিং' },
    tagline: { en: 'Hands-on Bookkeeping and Financial Reporting', bn: 'হাতে-কলমে হিসাবরক্ষণ এবং আর্থিক বিবরণী প্রস্তুতকরণ' },
    description: {
      en: 'Master core accounting principles, journal postings, trial balance calculations, bank reconciliations, and balance sheet preparation through practical real-world company ledgers.',
      bn: 'বাস্তব কোম্পানির হিসাব বই ব্যবহার করে অ্যাকাউন্টিং নীতিমালা, জার্নাল পোস্টিং, ট্রায়াল ব্যালেন্স, ব্যাংক রিকনসিলিয়েশন এবং ব্যালেন্স শিট তৈরির হাতে-কলমে কাজ শিখুন।'
    },
    image: 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?q=80&w=800&auto=format&fit=crop',
    badge: { en: 'Hands-on', bn: 'হাতে-কলমে' },
    price: { en: '৳4,000', bn: '৳৪,০০০' },
    originalPrice: { en: '৳7,000', bn: '৳৭,০০০' },
    priceNumber: 4000,
    originalPriceNumber: 7000,
    category: 'accounting',
    gradient: 'from-blue-600 to-cyan-700',
    accentText: 'text-blue-600 dark:text-blue-400',
    whatsappMessage: 'Hi! I am interested in the Practical Accounting Course.',
    youtubeId: 'M9_c-aMeVkc',
    highlights: {
      duration: { en: '15+ Hours', bn: '১৫+ ঘণ্টা' },
      modules: { en: '06 Modules', bn: '০৬টি মডিউল' },
      notes: { en: 'Excel Ledger Templates', bn: 'এক্সেল লেজার টেমপ্লেট' },
      quizzes: { en: 'Quizzes & Worksheets', bn: 'কুইজ এবং ওয়ার্কশিট' }
    },
    features: [
      { en: 'Journal Entries', bn: 'জার্নাল এন্ট্রি' },
      { en: 'Ledger Posting', bn: 'লেজার পোস্টিং' },
      { en: 'Trial Balance', bn: 'ট্রায়াল ব্যালেন্স' },
      { en: 'Financial Statements', bn: 'আর্থিক বিবরণী' },
      { en: 'Software Basics', bn: 'সফটওয়্যার বেসিক' }
    ],
    outcomes: [
      { en: 'Post double-entry journal logs for daily transactions', bn: 'দৈনিক লেনদেনের জন্য দু-তরফা দাখিলা পদ্ধতি অনুযায়ী জার্নাল লিখতে পারবেন' },
      { en: 'Maintain general ledgers and cash books for businesses', bn: 'ব্যবসা প্রতিষ্ঠানের জন্য খতিয়ান ও ক্যাশ বুক রক্ষণাবেক্ষণ করতে পারবেন' },
      { en: 'Prepare Trial Balance statements and adjust ledger offsets', bn: 'রেওয়ামিল (Trial Balance) প্রস্তুত এবং সমন্বয় সাধন করতে পারবেন' },
      { en: 'Draft final Income Statements & Balance Sheets', bn: 'চূড়ান্ত আয় বিবরণী (Income Statement) ও উদ্বৃত্তপত্র (Balance Sheet) তৈরি করতে পারবেন' },
      { en: 'Perform monthly Bank Reconciliation adjustments', bn: 'মাসিক ব্যাংক সমন্বয় বিবরণী (Bank Reconciliation) সম্পাদন করতে পারবেন' }
    ],
    modules: [
      {
        number: 'Module 01',
        title: { en: 'Double Entry System & Chart of Accounts', bn: 'দু-তরফা দাখিলা ও চার্ট অব অ্যাকাউন্টস' },
        topics: {
          en: ['Asset, Liability, Income and Expense rules', 'Designing a Chart of Accounts for businesses', 'Understanding source documents (invoices, receipts)', 'Principles of accounting equations'],
          bn: ['সম্পদ, দায়, আয় ও ব্যয়ের সূত্রাবলী', 'ব্যবসা প্রতিষ্ঠানের জন্য চার্ট অব অ্যাকাউন্টস ডিজাইন', 'উৎস দলিল (ইনভয়েস, রশিদ) যাচাই', 'হিসাব সমীকরণের নীতিসমূহ']
        }
      },
      {
        number: 'Module 02',
        title: { en: 'Journalizing & Ledger Posting', bn: 'জার্নাল লিখন ও খতিয়ান ভুক্তি' },
        topics: {
          en: ['Recording sales and purchase journals', 'Cash book maintenance', 'Posting transactions to General Ledgers', 'Accounts Receivable & Payable registers'],
          bn: ['ক্রয় ও বিক্রয় জাবেদা রেকর্ড করা', 'নগদান খতিয়ান (Cash Book) সংরক্ষণ', 'সাধারণ খতিয়ানে লেনদেন স্থানান্তর', 'দেনাদার ও পাওনাদারদের খতিয়ান রক্ষণাবেক্ষণ']
        }
      },
      {
        number: 'Module 03',
        title: { en: 'Trial Balance & Adjusting Entries', bn: 'রেওয়ামিল ও সমন্বয় জাবেদা' },
        topics: {
          en: ['Preparing Trial Balance ledger listings', 'Identifying accounting errors', 'Adjusting entries (prepayments, accruals)', 'Depreciation entries & methods'],
          bn: ['রেওয়ামিল প্রস্তুতকরণ প্রক্রিয়া', 'হিসাবের ভুলসমূহ চিহ্নিতকরণ', 'সমন্বয় দাখিলা (বকেয়া, অগ্রিম লেনদেন)', 'অবচয় (Depreciation) জাবেদা ও পদ্ধতি']
        }
      },
      {
        number: 'Module 04',
        title: { en: 'Bank Reconciliation Statements', bn: 'ব্যাংক সমন্বয় বিবরণী' },
        topics: {
          en: ['Comparing bank passbook with cash book', 'Identifying differences (unpresented checks, deposits in transit)', 'Adjusting cash balances', 'Drafting monthly Reconciliation sheets'],
          bn: ['ব্যাংক পাসবুকের সাথে ক্যাশ বইয়ের তুলনা', 'গরমিলের কারণসমূহ চিহ্নিতকরণ', 'ক্যাশ বইয়ের ব্যালেন্স সংশোধন', 'মাসিক ব্যাংক সমন্বয় বিবরণী ড্রাফটিং']
        }
      },
      {
        number: 'Module 05',
        title: { en: 'Drafting Financial Statements', bn: 'আর্থিক বিবরণী প্রস্তুতকরণ' },
        topics: {
          en: ['Preparing Statement of Profit or Loss', 'Preparing Statement of Financial Position (Balance Sheet)', 'Understanding Net Profit vs. Cash Flow', 'Basic financial ratio analysis'],
          bn: ['লাভ-ক্ষতি বা আয় বিবরণী প্রস্তুতকরণ', 'আর্থিক অবস্থার বিবরণী (ব্যালেন্স শিট) প্রস্তুতকরণ', 'নিট লাভ বনাম ক্যাশ ফ্লো বুঝতে পারা', 'প্রাথমিক আর্থিক অনুপাত বিশ্লেষণ (Ratio Analysis)']
        }
      },
      {
        number: 'Module 06',
        title: { en: 'Introduction to Accounting Software', bn: 'অ্যাকাউন্টিং সফটওয়্যার পরিচিতি' },
        topics: {
          en: ['Introduction to QuickBooks Online', 'Setting up company profiles and items', 'Recording transactions in QuickBooks', 'Generating financial reports automatically'],
          bn: ['কুইকবুকস অনলাইন (QuickBooks Online) পরিচিতি', 'কোম্পানি প্রোফাইল ও চার্ট অব অ্যাকাউন্টস সেটআপ', 'সফটওয়্যারে লেনদেন পোস্টিং', 'অটোমেটিক আর্থিক রিপোর্ট জেনারেট করা']
        }
      }
    ],
    faqs: [
      {
        q: { en: 'Do I need a commerce background for this course?', bn: 'এই কোর্সের জন্য কি কমার্স ব্যাকগ্রাউন্ড থাকা বাধ্যতামূলক?' },
        a: { en: 'No, this course is designed from scratch, making it suitable for any background.', bn: 'না, কোর্সটি একদম জিরো থেকে শুরু করা হয়েছে, তাই যেকোনো ব্যাকগ্রাউন্ডের শিক্ষার্থী এটি শিখতে পারবে।' }
      }
    ]
  },

  'ms-office': {
    title: { en: 'MS Office Training', bn: 'এমএস অফিস ট্রেনিং' },
    tagline: { en: 'Master Excel, Word, and PowerPoint for Workplace Productivity', bn: 'কর্মক্ষেত্রে কার্যক্ষমতা বৃদ্ধিতে এক্সেল, ওয়ার্ড এবং পাওয়ারপয়েন্টে দক্ষ হয়ে উঠুন' },
    description: {
      en: 'Develop high-demand workplace office skills. Learn how to draft corporate letters, build automated budget sheets in Excel, use formulas (VLOOKUP, Pivot tables), and design executive slide decks.',
      bn: 'অফিসিয়াল কাজের জন্য অত্যন্ত প্রয়োজনীয় সফটওয়্যারগুলোর ব্যবহার শিখুন। করপোরেট চিঠি ড্রাফট করা, এক্সেলে বাজেট শিট তৈরি, ফর্মুলা (VLOOKUP, Pivot tables) এবং প্রেজেন্টেশন স্লাইড ডিজাইন করা শিখুন।'
    },
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800&auto=format&fit=crop',
    badge: { en: 'Office Skills', bn: 'অফিস দক্ষতা' },
    price: { en: '৳2,500', bn: '৳২,৫০০' },
    originalPrice: { en: '৳4,000', bn: '৳৪,০০০' },
    priceNumber: 2500,
    originalPriceNumber: 4000,
    category: 'accounting',
    gradient: 'from-rose-600 to-pink-700',
    accentText: 'text-rose-600 dark:text-rose-400',
    whatsappMessage: 'Hi! I am interested in the MS Office Training Course.',
    youtubeId: 'M9_c-aMeVkc',
    highlights: {
      duration: { en: '12+ Hours', bn: '১২+ ঘণ্টা' },
      modules: { en: '05 Modules', bn: '০৫টি মডিউল' },
      notes: { en: 'Shortcut Keys Sheets', bn: 'শর্টকাট কি শিট' },
      quizzes: { en: 'Practical Exercises', bn: 'ব্যবহারিক অনুশীলন' }
    },
    features: [
      { en: 'Word Essentials', bn: 'ওয়ার্ড এসেনশিয়াল' },
      { en: 'Excel Formulas', bn: 'এক্সেল ফর্মুলা' },
      { en: 'Pivot Tables', bn: 'পিভট টেবিল' },
      { en: 'PowerPoint Design', bn: 'পাওয়ারপয়েন্ট ডিজাইন' },
      { en: 'Practical Tasks', bn: 'ব্যবহারিক কাজ' }
    ],
    outcomes: [
      { en: 'Draft professional business letters and formatted contracts in Word', bn: 'ওয়ার্ডে পেশাদার করপোরেট চিঠি ও ফরম্যাটেড চুক্তিপত্র টাইপ করতে পারবেন' },
      { en: 'Create complex budget, sales & inventory tables in Excel', bn: 'এক্সেলে জটিল বাজেট, বিক্রয় ও ইনভেন্টরি শিট তৈরি করতে পারবেন' },
      { en: 'Apply formulas like IF, VLOOKUP, XLOOKUP, and SUMIFS', bn: 'IF, VLOOKUP, XLOOKUP এবং SUMIFS এর মতো প্রয়োজনীয় ফর্মুলা প্রয়োগ করতে পারবেন' },
      { en: 'Summarize large datasets instantly using Pivot Tables', bn: 'পিভট টেবিল ব্যবহার করে বিশাল ডাটাবেজ এক সেকেন্ডে সামারি করতে পারবেন' },
      { en: 'Build professional executive slides in PowerPoint', bn: 'পাওয়ারপয়েন্টে আকর্ষণীয় বিজনেস স্লাইড ও প্রেজেন্টেশন তৈরি করতে পারবেন' }
    ],
    modules: [
      {
        number: 'Module 01',
        title: { en: 'Microsoft Word Corporate Essentials', bn: 'মাইক্রোসফট ওয়ার্ড করপোরেট এসেনশিয়ালস' },
        topics: {
          en: ['Document formatting & page layout', 'Using styles, headers & footers', 'Creating tables and indexes', 'Vetting & review features (Track Changes)'],
          bn: ['ডকুমেন্ট ফরম্যাটিং ও পেজ লেআউট', 'স্টাইলস, হেডার ও ফুটার ব্যবহার', 'টেবিল ও ইনডেক্স তৈরি করা', 'নথি রিভিউ করার ফিচার (Track Changes)']
        }
      },
      {
        number: 'Module 02',
        title: { en: 'Microsoft Excel Basics & Formatting', bn: 'মাইক্রোসফট এক্সেল বেসিক ও ডেটা এন্ট্রি' },
        topics: {
          en: ['Workbook structure & sheet navigation', 'Data formatting rules', 'Basic calculations (Sum, Average, Min, Max)', 'Sorting and filtering datasets'],
          bn: ['ওয়ার্কবুকের গঠন ও নেভিগেশন', 'ডেটা ফরম্যাটিং এর নিয়মাবলী', 'প্রাথমিক গাণিতিক হিসেব (Sum, Average, Min, Max)', 'ডেটা ফিল্টারিং ও সর্টিং করার নিয়ম']
        }
      },
      {
        number: 'Module 03',
        title: { en: 'Advanced Excel Formulas & Pivot Tables', bn: 'অ্যাডভান্সড এক্সেল ফর্মুলা ও পিভট টেবিল' },
        topics: {
          en: ['Logical formulas (IF, AND, OR)', 'Lookup formulas (VLOOKUP, HLOOKUP, XLOOKUP)', 'Creating dynamic summaries with Pivot Tables', 'Data validation & drop-down menus'],
          bn: ['লজিক্যাল ফর্মুলা (IF, AND, OR) এর ব্যবহার', 'লুকআপ ফর্মুলা (VLOOKUP, XLOOKUP) এর প্রয়োগ', 'পিভট টেবিল দিয়ে ডাইনামিক সামারি তৈরি', 'ডেটা ভ্যালিডেশন ও ড্রপ-ডাউন মেনু তৈরি']
        }
      },
      {
        number: 'Module 04',
        title: { en: 'Microsoft PowerPoint Presentation Design', bn: 'মাইক্রোসফট পাওয়ারপয়েন্ট স্লাইড ডিজাইন' },
        topics: {
          en: ['Choosing slide layouts & themes', 'Inserting infographics, icons & charts', 'Adding animation & slide transitions smoothly', 'Prinicples of effective presentations'],
          bn: ['স্লাইড লেআউট ও কালার থিম নির্বাচন', 'ইনফোগ্রাফিকস, আইকন ও চার্ট বসানো', 'অ্যানিমেশন ও স্লাইড ট্রানজিশন ব্যবহার', 'কার্যকর প্রেজেন্টেশন স্লাইড তৈরির মূলনীতি']
        }
      },
      {
        number: 'Module 05',
        title: { en: 'Google Docs, Sheets & Workplace Collaboration', bn: 'গুগল ডকস, শিটস ও অনলাইন কোলাবোরেশন' },
        topics: {
          en: ['Working on Google Docs online', 'Sharing Google Sheets for teamwork', 'Importing/exporting Excel files online', 'Cloud storage and folder management'],
          bn: ['অনলাইনে গুগল ডকস-এ কাজ করা', 'সহকর্মীদের সাথে গুগল শিটস শেয়ার করার নিয়ম', 'অনলাইনে এক্সেল ফাইল ইম্পোর্ট ও এক্সপোর্ট', 'ক্লাউড স্টোরেজ ও ফাইল ফোল্ডার ম্যানেজমেন্ট']
        }
      }
    ],
    faqs: [
      {
        q: { en: 'Will I get practical datasets to practice Excel formulas?', bn: 'আমি কি এক্সেল প্র্যাকটিসের জন্য ডেটাসেট পাব?' },
        a: { en: 'Yes, this course includes sample datasets to practice formulas step-by-step.', bn: 'হ্যাঁ, কোর্সের প্রতিটি মডিউলে প্র্যাকটিস করার জন্য স্যাম্পল এক্সেল ফাইল দেওয়া হবে।' }
      }
    ]
  },

  'high-court-prep': {
    title: { en: 'High Court Preparation', bn: 'হাই কোর্ট প্রস্তুতি' },
    tagline: { en: 'Master High Court Rules, Writ Petitions and Advocacy Skills', bn: 'হাই কোর্ট রুলস, রিট পিটিশন এবং ওকালতির কলাকৌশল রপ্ত করুন' },
    description: {
      en: 'A premium guidelines course for Advocates preparing for the Supreme Court High Court Division enrollment exam. Master writ drafting, appeals, revisions, and court advocacy manners.',
      bn: 'সুপ্রিম কোর্ট হাই কোর্ট পারমিশন পরীক্ষার জন্য আইনজীবীদের একটি বিশেষ কোর্স। রিট ড্রাফটিং, দেওয়ানি ও ফৌজদারি আপিল, রিভিশন এবং কোর্ট ওকালতি ম্যানারস শিখুন।'
    },
    image: 'https://images.unsplash.com/photo-1505664173691-a28156db1b24?q=80&w=800&auto=format&fit=crop',
    badge: { en: 'Premium', bn: 'প্রিমিয়াম' },
    price: { en: '৳6,000', bn: '৳৬,০০০' },
    originalPrice: { en: '৳12,000', bn: '৳১২,০০০' },
    priceNumber: 6000,
    originalPriceNumber: 12000,
    category: 'legal',
    gradient: 'from-slate-700 to-slate-900',
    accentText: 'text-slate-600 dark:text-slate-300',
    whatsappMessage: 'Hi! I am interested in the High Court Preparation Course.',
    youtubeId: 'M9_c-aMeVkc',
    highlights: {
      duration: { en: '25+ Hours', bn: '২৫+ ঘণ্টা' },
      modules: { en: '06 Modules', bn: '০৬টি মডিউল' },
      notes: { en: 'Drafting Skeletons (Word)', bn: 'ড্রাফটিং স্কেলেটন (ওয়ার্ড)' },
      quizzes: { en: 'Previous Q&A Guides', bn: 'বিগত বছরের সমাধান গাইড' }
    },
    features: [
      { en: 'Procedure Basics', bn: 'পদ্ধতিগত বেসিক' },
      { en: 'Case Study', bn: 'কেস স্টাডি' },
      { en: 'Drafting Skills', bn: 'ড্রাফটিং দক্ষতা' },
      { en: 'Advocacy Practice', bn: 'অ্যাডভোকেসি প্র্যাকটিস' },
      { en: 'Exam Preparation', bn: 'পরীক্ষার প্রস্তুতি' }
    ],
    outcomes: [
      { en: 'Understand the High Court Division Rules and jurisdiction limits', bn: 'হাই কোর্ট বিভাগের রুলস ও বিশেষ এক্তিয়ারের সীমা বুঝতে পারবেন' },
      { en: 'Draft legal grounds for Constitutional Writ Petitions', bn: 'সংবিধানের অধীনে রিট আবেদনের জন্য আইনি গ্রাউন্ডস ড্রাফট করতে পারবেন' },
      { en: 'Prepare Civil Appeals & Revisions for High Court Division', bn: 'হাই কোর্টের জন্য দেওয়ানি আপিল ও রিভিশন পিটিশন প্রস্তুত করতে পারবেন' },
      { en: 'Draft Criminal Appeals, Revisions & High Court Bail Petitions', bn: 'ফৌজদারি আপিল, রিভিশন ও হাই কোর্টে জামিনের দরখাস্ত প্রস্তুত করতে পারবেন' },
      { en: 'Acquire advocate court manners, citations and oral submission techniques', bn: 'কোর্টে আইনজীবীর শিষ্টাচার, নজির বা সাইটেশন ব্যবহার ও মৌখিক সাবমিশন শিখবেন' }
    ],
    modules: [
      {
        number: 'Module 01',
        title: { en: 'High Court Jurisdiction & Rules', bn: 'হাই কোর্টের এক্তিয়ার ও রুলস' },
        topics: {
          en: ['Constitutional provisions regarding High Court', 'Original vs. Appellate Jurisdictions', 'Writ jurisdictions (Article 102)', 'Structure of Supreme Court Registry'],
          bn: ['সংবিধানে হাই কোর্ট বিভাগ সংক্রান্ত অনুচ্ছেদসমূহ', 'মূল এক্তিয়ার বনাম আপিল এক্তিয়ার', 'রিট এক্তিয়ারের পরিধি (অনুচ্ছেদ ১০২)', 'সুপ্রিম কোর্ট রেজিস্ট্রির সাধারণ গঠন ও কাজ']
        }
      },
      {
        number: 'Module 02',
        title: { en: 'Drafting Writ Petitions', bn: 'রিট পিটিশন ড্রাফটিং' },
        topics: {
          en: ['Writ of Habeas Corpus & Mandamus', 'Writ of Certiorari, Prohibition & Quo Warranto', 'Formulating Statement of Facts', 'Drafting Grounds & Prayer blocks'],
          bn: ['হেবিয়াস কর্পাস ও ম্যানডামাস রিট ড্রাফটিং', 'সার্টিওরিয়ারি, প্রোহিবিশন ও কু-ওয়ারেন্টো রিট', 'Statement of Facts প্রস্তুত করার কৌশল', 'আইনি গ্রাউন্ডস ও প্রতিকারের প্রার্থনা (Prayer) ড্রাফট']
        }
      },
      {
        number: 'Module 03',
        title: { en: 'Civil Appellate Jurisdiction & Revisions', bn: 'দেওয়ানি আপিল ও রিভিশন এখতিয়ার' },
        topics: {
          en: ['Drafting First Appeal petitions', 'Drafting Civil Revision applications', 'Understanding Stay Orders & status quo', 'Filing applications on interlocutory matters'],
          bn: ['প্রথম আপিল (First Appeal) মেমোরেন্ডাম ড্রাফটিং', 'দেওয়ানি রিভিশন আবেদন ড্রাফটিং', 'স্থগিতাদেশ (Stay Order) ও স্থিতাবস্থা (status quo)', 'দেওয়ানি অন্তর্বর্তীকালীন আবেদনের ড্রাফট']
        }
      },
      {
        number: 'Module 04',
        title: { en: 'Criminal Appellate Jurisdiction & Bails', bn: 'ফৌজদারি আপিল ও জামিনের এখতিয়ার' },
        topics: {
          en: ['Filing Criminal Appeals against conviction', 'Filing Criminal Revisions under Sec 439/435', 'Applying for High Court Bails (Sec 498)', 'Quashment of proceedings (Sec 561A)'],
          bn: ['দণ্ডাদেশের বিরুদ্ধে ফৌজদারি আপিল দায়ের', 'ধারা ৪৩৯/৪৩৫ ফৌজদারি রিভিশন ড্রাফটিং', 'হাই কোর্টে আগাম ও নিয়মিত জামিনের আবেদন (ধারা ৪৯৮)', 'ফৌজদারি মামলা বাতিল বা কুয়াশমেন্ট (ধারা ৫৬১এ)']
        }
      },
      {
        number: 'Module 05',
        title: { en: 'Advocacy Skills & Citations', bn: 'ওকালতির কলাকৌশল ও নজিরের ব্যবহার' },
        topics: {
          en: ['Court manners & dressing codes', 'How to reference DLR, BLC, ALR citations', 'Structuring oral arguments in court', 'Addressing judges & bench interactions'],
          bn: ['আদালতের শিষ্টাচার ও পোশাক বিধি', 'ডিএলআর, বিএলসি, এএলআর নজির ব্যবহারের নিয়ম', 'মৌখিক সাবমিশন ও যুক্তিতর্ক উপস্থাপনের কৌশল', 'বিচারকদের সম্বোধন ও আদালতের প্রশ্নের উত্তর দান']
        }
      },
      {
        number: 'Module 06',
        title: { en: 'High Court Written & Viva Exam Syllabus', bn: 'হাই কোর্ট পারমিশন লিখিত ও ভাইভা গাইডলাইন' },
        topics: {
          en: ['Analysis of past 5 years question papers', 'Time-management in written exam hall', 'Viva-Voce mock interview guidelines', 'Important case laws for the exam'],
          bn: ['বিগত ৫ বছরের প্রশ্নপত্র সমাধান ও বিশ্লেষণ', 'লিখিত পরীক্ষায় সময় বন্টনের কৌশল', 'ভাইভা মক ইন্টারভিউ প্রস্তুতি নির্দেশিকা', 'পরীক্ষার জন্য প্রয়োজনীয় ল্যান্ডমার্ক কেস সমূহ']
        }
      }
    ],
    faqs: [
      {
        q: { en: 'What is the qualification to sit for HC permission exam?', bn: 'হাই কোর্ট পারমিশন পরীক্ষায় বসার যোগ্যতা কী?' },
        a: { en: 'You must have completed 2 years of practice as an Advocate in a lower court.', bn: 'নিম্ন আদালতে আইনজীবী হিসেবে ন্যূনতম ২ বছর ওকালতি সম্পন্ন করতে হবে।' }
      }
    ]
  },

  'tax-live': {
    title: { en: 'Online Income Tax (Live)', bn: 'অনলাইন ইনকাম ট্যাক্স (লাইভ)' },
    tagline: { en: 'Interactive Live Class on Income Tax return preparation and filing', bn: 'আয়কর রিটার্ন প্রস্তুতি এবং সাবমিশনের ওপর ইন্টারেক্টিভ লাইভ ক্লাস' },
    description: {
      en: 'Join our comprehensive interactive live program on personal taxation. Learn directly from top advisors in weekly Zoom classes, with live simulation audits and Q&A support.',
      bn: 'ব্যক্তিগত কর ব্যবস্থার ওপর আমাদের লাইভ ক্লাসে অংশ নিন। প্রতি সপ্তাহে জুম ক্লাসে সরাসরি বিশেষজ্ঞদের কাছ থেকে শিখুন, সাথে লাইভ সিমুলেশন ও প্রশ্নোত্তর সহায়তা।'
    },
    image: 'https://images.unsplash.com/photo-1588196749597-9ff04639428b?q=80&w=800&auto=format&fit=crop',
    badge: { en: '🔴 Live', bn: '🔴 লাইভ' },
    price: { en: '৳5,000', bn: '৳৫,০০০' },
    originalPrice: { en: '৳9,000', bn: '৳৯,০০০' },
    priceNumber: 5000,
    originalPriceNumber: 9000,
    category: 'online',
    gradient: 'from-cyan-600 to-sky-700',
    accentText: 'text-cyan-600 dark:text-cyan-400',
    whatsappMessage: 'Hi! I am interested in the Online Income Tax (Live) Course.',
    youtubeId: 'M9_c-aMeVkc',
    highlights: {
      duration: { en: '20+ Hours', bn: '২০+ ঘণ্টা' },
      modules: { en: '08 Modules', bn: '০৮টি মডিউল' },
      notes: { en: 'Live Class Recordings', bn: 'লাইভ ক্লাসের ভিডিও রেকর্ড' },
      quizzes: { en: 'Weekly Q&A support', bn: 'সাপ্তাহিক লাইভ সাপোর্ট' }
    },
    features: [
      { en: 'Live Sessions', bn: 'লাইভ সেশন' },
      { en: 'Real Examples', bn: 'বাস্তব উদাহরণ' },
      { en: 'Q&A Support', bn: 'প্রশ্নোত্তর সহায়তা' },
      { en: 'Practical Filing', bn: 'ব্যবহারিক ফাইলিং' },
      { en: 'Certificate', bn: 'সার্টিফিকেট' }
    ],
    outcomes: [
      { en: 'Determine taxable income across all 7 heads under new 2023 law', bn: '২০২৩ সালের নতুন আইনানুযায়ী ৭টি খাতেই করযোগ্য আয় নির্ধারণ করতে পারবেন' },
      { en: 'File individual income tax e-Returns live on the NBR portal', bn: 'এনবিআর পোর্টালে লাইভভাবে ব্যক্তিগত আয়কর ই-রিটার্ন দাখিল করতে পারবেন' },
      { en: 'Design legal tax planning pathways for high-net-worth clients', bn: 'উচ্চ আয়ের মক্কেলদের জন্য বৈধ কর পরিকল্পনার পথ তৈরি করতে পারবেন' },
      { en: 'Draft withholding tax (TDS) monthly Statements', bn: 'মাসিক উৎসে কর কর্তন (TDS) স্টেটমেন্ট প্রস্তুত করতে পারবেন' },
      { en: 'Participate confidently in live tax advisory workshops', bn: 'ট্যাক্স কনসালটেন্সি বিষয়ক লাইভ ওয়ার্কশপগুলোতে সক্রিয়ভাবে অংশ নিতে পারবেন' }
    ],
    modules: [
      {
        number: 'Module 01',
        title: { en: 'Bangladesh Tax Structure (2023 Act) Overview', bn: 'নতুন আয়কর আইন ২০২৩-এর পরিচিতি' },
        topics: {
          en: ['Highlights of the Income Tax Act 2023', 'Old vs. New tax slabs', 'Key definitions & compliance changes', 'Overview of return filing requirements'],
          bn: ['আয়কর আইন ২০২৩-এর মূল পরিবর্তনসমূহ', 'আগের তুলনায় নতুন কর ধাপ ও হার', 'প্রয়োজনীয় সংজ্ঞা ও কমপ্লায়েন্স বিধিমালা', 'রিটার্ন দাখিলের সাধারণ বাধ্যবাধকতাসমূহ']
        }
      },
      {
        number: 'Module 02',
        title: { en: 'Salary & Employment Income Calculation', bn: 'চাকরি বা বেতন খাতের আয় নির্ধারণ' },
        topics: {
          en: ['Salary breakdown & taxable segments', 'Perquisites & exemptions online rules', 'Live calculation worksheets', 'Case studies of private sector executives'],
          bn: ['বেতন কাঠামোর করযোগ্য অংশের বিভাজন', 'অনুমোদিত ভাতা ও করমুক্ত আয়সীমা', 'লাইভ ক্যালকুলেশন ওয়ার্কশিটের ব্যবহার', 'বেসরকারি চাকরিজীবীদের কর নির্ধারণ কেস স্টাডি']
        }
      },
      {
        number: 'Module 03',
        title: { en: 'Rent & House Property Income Assessment', bn: 'গৃহ-সম্পত্তি ও ভাড়া খাতের কর নির্ধারণ' },
        topics: {
          en: ['Calculating Gross Annual Value', 'Allowable maintenance deductions', 'Handling co-ownership rent tax splits', 'Live tax computations'],
          bn: ['বার্ষিক মূল্য বা মোট গৃহ সম্পত্তি আয় নির্ধারণ', 'অনুমোদিত মেরামত ও রক্ষণাবেক্ষণ খরচ বাদ দেওয়া', 'যৌথ মালিকানাধীন ভাড়া বাড়ির কর বিভাজন', 'বাস্তব কেস স্টাডি সমাধান']
        }
      },
      {
        number: 'Module 04',
        title: { en: 'Business & Professional Income returns', bn: 'ব্যবসা ও পেশা খাতের আয় নির্ধারণ' },
        topics: {
          en: ['Determining net business profits for tax', 'Depreciation schedule entries', 'Vetting sole proprietor accounts', 'Practical return preparation'],
          bn: ['করের উদ্দেশ্যে নিট ব্যবসায়িক মুনাফা নির্ধারণ', 'অবচয় তফসিল (Depreciation schedule) ভুক্তি', 'একক মালিকানা ব্যবসায়ের হিসাব বিবরণী পরীক্ষা', 'বাস্তব রিটার্ন ফরম পূরণ']
        }
      },
      {
        number: 'Module 05',
        title: { en: 'Tax Rebates & Investment Allocations', bn: 'কর রেয়াত ও বিনিয়োগ পরিকল্পনা' },
        topics: {
          en: ['Eligible investment limits online rules', 'Calculating 15% rebate under Schedule 6', 'DPS, Savings Certificates and Insurance tax rebate adjustments', 'Planning investments legally to minimize taxes'],
          bn: ['অনুমোদিত বিনিয়োগ খাতের তালিকা ও সীমা', 'তফসিল ৬ অনুযায়ী ১৫% কর রেয়াত গণনা', 'ডিপিএস, সঞ্চয়পত্র ও জীবন বীমার রেয়াত সমন্বয়', 'বৈধভাবে কর বাঁচানোর বিনিয়োগ পরিকল্পনা']
        }
      },
      {
        number: 'Module 06',
        title: { en: 'e-Return Submission Live Simulation', bn: 'অনলাইনে e-Return দাখিল করার লাইভ প্রদর্শন' },
        topics: {
          en: ['Registering accounts on NBR portal', 'Filling out assets & liability statements (IT-10B)', 'e-Payment of taxes (bKash/Cards)', 'Generating e-Return receipt & certificate'],
          bn: ['এনবিআর পোর্টালে অ্যাকাউন্ট খোলার নিয়ম', 'সম্পদ ও দায়ের বিবরণী (IT-10B) পূরণ', 'অনলাইনে কর পরিশোধ (বিকাশ/কার্ড)', 'দাখিল শেষে কর সার্টিফিকেট ও প্রাপ্তিস্বীকার পত্র জেনারেট']
        }
      },
      {
        number: 'Module 07',
        title: { en: 'TDS (Tax Deducted at Source) Compliance', bn: 'উৎস কর কর্তন (TDS) কমপ্লায়েন্স' },
        topics: {
          en: ['Understanding TDS limits & withholding agents', 'Rules for monthly TDS deposits', 'Challan generation & verification', 'Filing e-TDS withholding returns'],
          bn: ['টিডিএস কর্তনের হার ও উইথহোল্ডিং এজেন্ট', 'মাসিক উৎসে কর জমা দেওয়ার নিয়ম', 'চালান জেনারেশন ও এ-চালান যাচাই পদ্ধতি', 'ই-টিডিএস রিটার্ন দাখিলের ব্যবহারিক রূপরেখা']
        }
      },
      {
        number: 'Module 08',
        title: { en: 'Live Tax Advisory Workshop & Q&A', bn: 'লাইভ প্রশ্নোত্তর ও পরামর্শ ওয়ার্কশপ' },
        topics: {
          en: ['Tax consultancyl skills development', 'Resolving complex user case studies', 'Addressing audit notifications', 'Open Q&A session with leading tax experts'],
          bn: ['ট্যাক্স অ্যাডভাইজরি ক্যারিয়ার গাইডলাইন', 'জটিল কর ফাইলের জট সমাধান', 'অডিট নোটিফিকেশন পেলে করণীয়', 'কর বিশেষজ্ঞদের সাথে উন্মুক্ত প্রশ্নোত্তর সেশন']
        }
      }
    ],
    faqs: [
      {
        q: { en: 'Will I get the recordings if I miss a live class?', bn: 'আমি যদি লাইভ ক্লাস মিস করি তবে কি রেকর্ড পাব?' },
        a: { en: 'Yes, class recordings are uploaded to the learning portal within 24 hours of each live session.', bn: 'হ্যাঁ, প্রতিটি লাইভ সেশনের ২৪ ঘণ্টার মধ্যে ক্লাস রেকর্ডিং লার্নিং পোর্টালে আপলোড করে দেওয়া হবে।' }
      }
    ]
  }
};
