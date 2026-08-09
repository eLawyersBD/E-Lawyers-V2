import staticSheetData from '../servicesSheetData.json';
import { manualOverrides as externalOverrides } from './servicesLandingOverrides';
import { serviceCategories } from '../servicesData';

// Types Definitions
export interface LandingPageData {
  slug: string;
  sheetKey: string;
  category: { en: string; bn: string };
  image?: string;
  overviewCoverImage?: string;
  meta: {
    title: { en: string; bn: string };
    description: { en: string; bn: string };
    keywords: { en: string; bn: string };
    ogTitle: { en: string; bn: string };
    ogDesc: { en: string; bn: string };
    altText: { en: string; bn: string };
  };
  hero: {
    h1: { en: string; bn: string };
    subheading: { en: string; bn: string };
    shortDesc: { en: string; bn: string };
    price: string;
    sla: { en: string; bn: string };
    authority: { en: string; bn: string };
  };
  trust: {
    en: string[];
    bn: string[];
  };
  overview: { en: string; bn: string };
  whoNeeds: {
    en: { name: string; reason: string }[];
    bn: { name: string; reason: string }[];
  };
  benefits: {
    en: { title: string; desc: string }[];
    bn: { title: string; desc: string }[];
    image?: string;
  };
  scope: {
    en: { includes: string[]; excludes: string[] };
    bn: { includes: string[]; excludes: string[] };
  };
  documents: {
    en: { required: { name: string; desc: string }[]; optional: { name: string; desc: string }[] };
    bn: { required: { name: string; desc: string }[]; optional: { name: string; desc: string }[] };
    image?: string;
  };
  process: {
    en: { step: string; title: string; desc: string; duration: string }[];
    bn: { step: string; title: string; desc: string; duration: string }[];
    image?: string;
  };
  pricing: {
    startingPrice: string;
    govFees: { en: string; bn: string };
    vat: { en: string; bn: string };
    paymentTerms: { en: string; bn: string };
    disclaimer: { en: string; bn: string };
  };
  authorityInfo: { en: string; bn: string };
  whyChooseUs: {
    en: { title: string; desc: string }[];
    bn: { title: string; desc: string }[];
  };
  faqs: { q: { en: string; bn: string }; a: { en: string; bn: string } }[];
  testimonials: { name: { en: string; bn: string }; company: { en: string; bn: string }; text: { en: string; bn: string }; rating: number }[];
  longSeoContent: { en: string; bn: string };
}

// Slugify Helper
export const slugify = (text: string): string => {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
};

export const TAX_RETURN_FILING_URL = 'https://tax.elawyersbd.com/';
export const TRADE_LICENSE_URL = 'https://tradelicense.elawyersbd.com/';
export const RJSC_URL = 'https://rjsc.elawyersbd.com/';

export const isTaxReturnFilingService = (item: { id: string; filter?: string }, catId?: string): boolean => {
  if (!item) return false;
  const isTax = catId === 'tax' || item.id.startsWith('tax-');
  return isTax && item.filter === 'return';
};

const RJSC_ITEM_IDS = new Set([
  'corp-6', 'corp-7', 'corp-8', 'corp-9', 'corp-10', 'corp-11', 'corp-12',
  'corp-14', 'corp-15', 'corp-18', 'corp-19', 'corp-21', 'corp-22', 'corp-23',
  'corp-48', 'corp-49', 'corp-50', 'corp-51', 'corp-52', 'corp-53', 'corp-54',
  'corp-59', 'corp-60', 'corp-61'
]);

export const isRjscService = (item: { id?: string; filter?: string; title?: { en: string; bn?: string } }, catId?: string): boolean => {
  if (!item) return false;
  if (item.id && RJSC_ITEM_IDS.has(item.id)) return true;
  if (item.filter === 'rjsc') return true;

  const titleEn = item.title?.en || '';
  if (titleEn) {
    const slug = slugify(titleEn);
    if (isRjscSlug(slug)) return true;
    const titleLower = titleEn.toLowerCase();
    if (
      titleLower.includes('rjsc') ||
      titleLower.includes('director') ||
      titleLower.includes('share transfer') ||
      titleLower.includes('authorized capital') ||
      titleLower.includes('paid-up capital') ||
      titleLower.includes('company name change') ||
      titleLower.includes('memorandum') ||
      titleLower.includes('articles amendment') ||
      titleLower.includes('business ownership change') ||
      titleLower.includes('partnership firm ownership') ||
      titleLower.includes('winding up') ||
      titleLower.includes('esg/esrm') ||
      titleLower.includes('trademark registration') ||
      titleLower.includes('copyright registration')
    ) {
      return true;
    }
  }
  return false;
};

export const isTaxReturnFilingSlug = (slug: string): boolean => {
  if (!slug) return false;
  const lower = slug.toLowerCase();
  const returnSlugs = [
    'individual-income-tax-return-submission',
    'corporate-tax-return-submission',
    'partnership-firm-return',
    'ngo-tax-return-submission',
    'foundation-tax-return-submission',
    'withholding-tax-return-submission',
    'tax-payment-with-return-filing'
  ];
  return returnSlugs.includes(lower);
};

export const isRjscSlug = (slug: string): boolean => {
  if (!slug) return false;
  const lower = slug.toLowerCase();
  const rjscSlugs = [
    'rjsc-annual-return-filing',
    'appointment-of-director-rjsc',
    'appointment-of-director',
    'director-appointment-change',
    'share-transfer-allotment',
    'share-transfer-and-allotment',
    'share-transfer-share-allotment',
    'increase-of-authorized-capital-rjsc',
    'increase-of-authorized-capital',
    'authorized-capital-increase',
    'company-name-change',
    'memorandum-articles-amendment',
    'memorandum-and-articles-amendment',
    'winding-up-of-company-rjsc',
    'winding-up-of-company',
    'company-winding-up-closure',
    'increase-of-paid-up-capital-rjsc',
    'increase-of-paid-up-capital',
    'paid-up-capital-increase',
    'business-ownership-change',
    'share-allotment-foreign-director',
    'foreign-director-investor-compliance',
    'partnership-firm-ownership-change',
    'winding-up-of-partnership-firm',
    'partnership-firm-dissolution',
    'rjsc-documentation-compliance-support',
    'rjsc-documentation-and-compliance-support',
    'corporate-documentation-support',
    'removal-of-director-rjsc',
    'removal-of-director',
    'director-removal',
    'esg-esrm-compliance-services',
    'esg-esrm-compliance',
    'trademark-registration',
    'copyright-registration',
    'rjsc-company-registration-private-limited',
    'partnership-firm-registration-rjsc',
    'foundation-incorporation-by-rjsc',
    'ngo-registration-by-rjsc',
    'rjsc-company-registration-opc',
    'rjsc-company-registration-foreign-shareholder',
    'society-registration-by-rjsc'
  ];
  return rjscSlugs.includes(lower);
};

// Find Sheet Key by Slug
export const getSheetKeyFromSlug = (slug: string): string | undefined => {
  const keys = Object.keys(staticSheetData);
  return keys.find(key => slugify(key) === slug);
};

// Locate Service Category Group
const getCategoryInfo = (serviceName: string): { en: string; bn: string } => {
  for (const cat of serviceCategories) {
    if (cat.subheads.includes(serviceName)) {
      if (cat.head.toLowerCase().includes('legal')) return { en: 'Legal Services', bn: 'আইনি সেবা' };
      if (cat.head.toLowerCase().includes('tax')) return { en: 'Tax & VAT Services', bn: 'ট্যাক্স ও ভ্যাট সেবা' };
      if (cat.head.toLowerCase().includes('corporate')) return { en: 'Corporate Support', bn: 'কর্পোরেট সাপোর্ট' };
      if (cat.head.toLowerCase().includes('setup')) return { en: 'Business Setup Options', bn: 'ব্যবসা সেটআপ অপশন' };
      if (cat.head.toLowerCase().includes('finance')) return { en: 'Finance & Accounting', bn: 'অর্থ ও হিসাব' };
      if (cat.head.toLowerCase().includes('hr')) return { en: 'HR & Payroll', bn: 'এইচআর ও পে-রোল' };
      if (cat.head.toLowerCase().includes('training') || cat.head.toLowerCase().includes('academy')) return { en: 'Training & Academy', bn: 'একাডেমি' };
    }
  }
  return { en: 'Consultancy Services', bn: 'কনসালটেন্সি সেবা' };
};

// Resolve Authority Details
const getAuthorityDetails = (categoryEn: string): { name: { en: string; bn: string }; desc: { en: string; bn: string } } => {
  if (categoryEn.includes('Tax') || categoryEn.includes('VAT')) {
    return {
      name: { en: 'National Board of Revenue (NBR)', bn: 'জাতীয় রাজস্ব বোর্ড (এনবিআর)' },
      desc: { en: 'The National Board of Revenue is the central authority for tax administration and policy implementation in Bangladesh.', bn: 'জাতীয় রাজস্ব বোর্ড বাংলাদেশে কর প্রশাসন এবং নীতি বাস্তবায়নের কেন্দ্রীয় কর্তৃপক্ষ।' }
    };
  }
  if (categoryEn.includes('Corporate') || categoryEn.includes('Setup')) {
    return {
      name: { en: 'Registrar of Joint Stock Companies and Firms (RJSC)', bn: 'রেজিস্ট্রার অব জয়েন্ট স্টক কোম্পানিজ অ্যান্ড ফার্মস (আরজেএসসি)' },
      desc: { en: 'RJSC is the government office responsible for company registration, compliance audits, and statutory corporate filings.', bn: 'আরজেএসসি বাংলাদেশে কোম্পানি নিবন্ধন, কমপ্লায়েন্স অডিট এবং সংবিধিবদ্ধ কর্পোরেট ফাইলিংয়ের দায়িত্বপ্রাপ্ত সরকারি অফিস।' }
    };
  }
  return {
    name: { en: 'District Courts & High Court Division', bn: 'জেলা আদালত ও হাইকোর্ট বিভাগ' },
    desc: { en: 'The Supreme Court of Bangladesh and sub-ordinate judicial courts manage statutory disputes, writs, and civil litigation remedies.', bn: 'বাংলাদেশের সুপ্রিম কোর্ট এবং অধীনস্থ বিচারিক আদালত দেওয়ানি বিরোধ ও সাংবিধানিক প্রতিকার নিষ্পত্তি করে।' }
  };
};

// Fallback Page Generator
export const generateFallbackLandingData = (slug: string, sheetKey: string): LandingPageData => {
  const sheetEntry = (staticSheetData as any)[sheetKey] || {};
  const category = getCategoryInfo(sheetKey);
  const auth = getAuthorityDetails(category.en);
  
  const minPrice = sheetEntry["Minimum Price (BDT)"] || '5,000';
  const priceDisplay = minPrice === 'Premium / Custom' ? 'Contact us for Quotation' : `৳${minPrice}`;

  const detailTextEn = sheetEntry["Details (English)"] || `Get professional consultancy for ${sheetKey} in Bangladesh.`;

  return {
    slug,
    sheetKey,
    category,
    meta: {
      title: { 
        en: `${sheetKey} Services in Bangladesh | E-Lawyers`, 
        bn: `${sheetKey} সার্ভিস বাংলাদেশ | ই-লয়ার্স` 
      },
      description: { 
        en: `Get professional, legal, and hassle-free assistance for ${sheetKey} in Bangladesh. Starting from ${priceDisplay}. Expert legal advisors, lawyers, and CAs ready.`, 
        bn: `বাংলাদেশে ${sheetKey} সংক্রান্ত আইনি ও পেশাদার পরামর্শ ও সম্পাদন সেবা। সঠিক সমাধান, স্বচ্ছ ফি এবং দ্রুত ডেলিভারি পেতে যোগাযোগ করুন।` 
      },
      keywords: { 
        en: `${sheetKey}, ${sheetKey} Bangladesh, legal consultants Bangladesh, tax lawyers dhaka, business advisory dhaka`, 
        bn: `${sheetKey}, ${sheetKey} বাংলাদেশ, আইনি পরামর্শদাতা বাংলাদেশ, কর আইনজীবী ঢাকা` 
      },
      ogTitle: { en: `${sheetKey} | E-Lawyers Bangladesh`, bn: `${sheetKey} | ই-লয়ার্স বাংলাদেশ` },
      ogDesc: { en: detailTextEn, bn: detailTextEn },
      altText: { en: `${sheetKey} consultancy banner`, bn: `${sheetKey} কনসালটেন্সি ব্যানার` }
    },
    hero: {
      h1: { en: `Professional ${sheetKey} Services`, bn: `পেশাদার ${sheetKey} সেবা` },
      subheading: { en: `End-to-End Compliance, Legal Drafting, & Strategic Advice`, bn: `সম্পূর্ণ কমপ্লায়েন্স, আইনি ড্রাফটিং এবং কৌশলগত সমাধান` },
      shortDesc: { en: detailTextEn, bn: detailTextEn },
      price: minPrice,
      sla: { en: '5-7 Business Days', bn: '৫-৭ কর্মদিবস' },
      authority: auth.name
    },
    trust: {
      en: ['100% Confidential Service', 'Experienced Legal Partners', 'Transparent Flat Pricing', 'Strict Legal Compliance'],
      bn: ['১০০% গোপনীয়তা রক্ষা', 'অভিজ্ঞ লিগ্যাল পার্টনার্স', 'স্বচ্ছ ফ্ল্যাট রেট ফি', 'কঠোর আইনি পরিপালন']
    },
    overview: {
      en: `The ${sheetKey} service in Bangladesh is designed to ensure fully compliant solutions for businesses and individuals seeking to resolve administrative, judicial, or statutory obligations. Navigating government departments, drafting legal declarations, and verifying documentation requirements can be highly complex. Our specialized team handles everything from consultation to final authority clearance, mitigating risks and ensuring positive outcomes.`,
      bn: `${sheetKey} সেবাটি বাংলাদেশে বিভিন্ন প্রশাসনিক, বিচারিক বা সংবিধিবদ্ধ বাধ্যবাধকতা পূরণের জন্য ডিজাইন করা হয়েছে। সরকারি দপ্তরের জটিল নিয়ম-কানুন, আইনি ড্রাফটিং এবং সঠিক ডকুমেন্টেশনের প্রয়োজনীয়তা পূরণ করা প্রায়শই কঠিন। আমাদের বিশেষজ্ঞ দল পরামর্শ থেকে শুরু করে চূড়ান্ত নিষ্পত্তি পর্যন্ত প্রতিটি ধাপ অত্যন্ত দক্ষতার সাথে সম্পন্ন করে থাকে।`
    },
    whoNeeds: {
      en: [
        { name: 'Individuals', reason: `Required to establish legal ownership, file tax returns, or represent personal grievances in court.` },
        { name: 'Startups & SMEs', reason: `Crucial for acquiring initial business permits, operating licenses, and ensuring corporate structural compliance.` },
        { name: 'Corporates & Private Limited Companies', reason: `Required to maintain board records, annual filings with RJSC, and NBR tax compliance.` }
      ],
      bn: [
        { name: 'ব্যক্তিবর্গ', reason: `মালিকানা প্রতিষ্ঠা, কর রিটার্ন দাখিল বা আদালতে ব্যক্তিগত দাবি আদায়ে সহায়ক।` },
        { name: 'স্টার্টআপ ও ক্ষুদ্র উদ্যোক্তা', reason: `প্রাথমিক ব্যবসার অনুমতি, লাইসেন্স সংগ্রহ ও কমপ্লায়েন্স বজায় রাখতে প্রয়োজনীয়।` },
        { name: 'কর্পোরেট ও লিমিটেড কোম্পানি', reason: `আরজেএসসি ফাইলিং, বোর্ড রেকর্ড রক্ষা এবং এনবিআর কর পরিপালন তদারকির জন্য প্রয়োজন।` }
      ]
    },
    benefits: {
      en: [
        { title: 'Legal Protection', desc: 'Secure legal immunity and enforce contractual parameters securely.' },
        { title: 'Avoid Penalties', desc: 'Ensure accurate submissions to prevent regulatory audits or monetary fines.' },
        { title: 'Time-saving Workflow', desc: 'Skip the queues and government liaison office hassles entirely.' },
        { title: 'Expert Drafting', desc: 'Ensure error-free application processing through experienced advocates.' }
      ],
      bn: [
        { title: 'আইনি সুরক্ষা', desc: 'আইনি ঝুঁকি হ্রাস করুন এবং আপনার অধিকার ও স্বার্থ সুরক্ষিত রাখুন।' },
        { title: 'জরিমানা এড়ানো', desc: 'সকরারি নিয়ম মেনে সঠিক সময়ে কাজ সম্পন্ন করে অতিরিক্ত জরিমানা এড়ান।' },
        { title: 'সময় ও শ্রমের সাশ্রয়', desc: 'সরকারি অফিসে বারবার যাতায়াতের ঝামেলা সম্পূর্ণ দূর করুন।' },
        { title: 'নির্ভুল ড্রাফটিং', desc: 'অভিজ্ঞ আইনজীবীদের মাধ্যমে ড্রাফটিং করে আবেদনের ভুলত্রুটি দূর করুন।' }
      ]
    },
    scope: {
      en: {
        includes: ['Initial legal consultation', 'Document assessment & verification', 'Application drafting & form filling', 'Government liaison & tracking', 'Official copy retrieval & delivery'],
        excludes: ['Government application fees (billed at actuals)', 'Third-party courier charges', 'VAT and supplementary taxes', 'Litigation costs for disputes arising post-submission']
      },
      bn: {
        includes: ['প্রাথমিক আইনি পরামর্শ', 'নথিপত্র যাচাই ও মূল্যায়ন', 'আবেদন খসড়া প্রস্তুত ও ফর্ম পূরণ', 'সরকারি অফিসে লিয়াজোঁ ও ট্র্যাকিং', 'অনুমোদিত সনদ সংগ্রহ ও বিতরণ'],
        excludes: ['সরকারি আবেদন ফি (আসল খরচ অনুযায়ী বিল করা হবে)', 'তৃতীয় পক্ষের কুরিয়ার চার্জ', 'ভ্যাট ও সম্পূরক শুল্ক', 'পরবর্তী সময়ে উদ্ভূত মামলার খরচ']
      }
    },
    documents: {
      en: {
        required: [
          { name: 'National ID (NID) / Passport', desc: 'Required to verify the identity of the applicant/directors.' },
          { name: 'TIN / Trade License (if applicable)', desc: 'Necessary for tax-related filings or entity-specific submissions.' }
        ],
        optional: [
          { name: 'Bank Statement', desc: 'May be required to prove financial capacity or transactions.' },
          { name: 'Board Resolution', desc: 'Required for corporate actions authorized by directors.' }
        ]
      },
      bn: {
        required: [
          { name: 'জাতীয় পরিচয়পত্র (NID) / পাসপোর্ট', desc: 'আবেদনকারী বা পরিচালকদের পরিচয় যাচাই করার জন্য প্রয়োজন।' },
          { name: 'টিআইএন / ট্রেড লাইসেন্স (প্রযোজ্য ক্ষেত্রে)', desc: 'কর সংক্রান্ত ফাইলিং বা প্রতিষ্ঠান-নির্দিষ্ট আবেদনের ক্ষেত্রে প্রয়োজন।' }
        ],
        optional: [
          { name: 'ব্যাংক স্টেটমেন্ট', desc: 'আর্থিক স্বচ্ছলতা বা লেনদেনের প্রমাণ হিসেবে প্রয়োজন হতে পারে।' },
          { name: 'বোর্ড রেজোলিউশন', desc: 'পরিচালকদের দ্বারা অনুমোদিত কর্পোরেট কাজের প্রমাণের জন্য প্রয়োজন।' }
        ]
      }
    },
    process: {
      en: [
        { step: '01', title: 'Consultation & Review', desc: 'We examine your needs, analyze constraints, and draft the initial document checklist.', duration: 'Day 1' },
        { step: '02', title: 'Drafting & Verification', desc: 'Our experts prepare application forms, plaints, or declarations and obtain client review.', duration: 'Day 2-3' },
        { step: '03', title: 'Submission', desc: 'We submit the final package to the concern authority and obtain an acknowledgement receipt.', duration: 'Day 4' },
        { step: '04', title: 'Clearance & Delivery', desc: 'We follow up, secure approval, collect final documents, and deliver them to your doorstep.', duration: 'Day 5-7' }
      ],
      bn: [
        { step: '01', title: 'পরামর্শ ও পর্যালোচনা', desc: 'আমরা আপনার লক্ষ্য ও জটিলতা মূল্যায়ন করি এবং প্রয়োজনীয় দলিলের তালিকা প্রস্তুত করি।', duration: '১ম দিন' },
        { step: '02', title: 'ড্রাফটিং ও যাচাইকরণ', desc: 'আমাদের টিম আবেদনপত্র বা খসড়া দলিল প্রস্তুত করে এবং আপনার মতামত গ্রহণ করে।', duration: '২য়-৩য় দিন' },
        { step: '03', title: 'আবেদন দাখিল', desc: 'আমরা নির্দিষ্ট কর্তৃপক্ষের নিকট আবেদন জমা দিয়ে সরকারি প্রাপ্তি রসিদ সংগ্রহ করি।', duration: '৪র্থ দিন' },
        { step: '04', title: 'নিষ্পত্তি ও ডেলিভারি', desc: 'আমরা সংশ্লিষ্ট দপ্তরে যোগাযোগ রেখে কাজ সম্পন্ন করি এবং চূড়ান্ত লাইসেন্স/দলিল আপনার কাছে পৌঁছে দিই।', duration: '৫ম-৭ম দিন' }
      ]
    },
    pricing: {
      startingPrice: minPrice,
      govFees: { en: 'Billed at actual receipts', bn: 'সরকারি রসিদ অনুযায়ী প্রকৃত খরচ' },
      vat: { en: 'Excluded (as applicable)', bn: 'ভ্যাট আলাদা প্রযোজ্য' },
      paymentTerms: { en: '50% advance, 50% upon successful delivery.', bn: '৫০% অগ্রিম পেমেন্ট, বাকি ৫০% কাজ সম্পন্ন হওয়ার পর।' },
      disclaimer: { 
        en: 'Professional fees listed are starting estimates. Final quotes vary based on case complexity, speed of execution, and NBR/RJSC administrative nuances.', 
        bn: 'Mentioned legal fees are baseline calculation. Final quotations may vary depending on office response and complexity.' 
      }
    },
    authorityInfo: auth.desc,
    whyChooseUs: {
      en: [
        { title: 'Experienced Legal Minds', desc: 'Team of CAs, seasoned advocates, and tax consultants with decades of combined experience.' },
        { title: 'Dedicated Support', desc: 'Get regular case progress updates directly from your assigned Relationship Manager.' },
        { title: 'Transparent Flat Pricing', desc: 'No hidden bills. You pay exactly what is quoted in the initial agreement.' }
      ],
      bn: [
        { title: 'অভিজ্ঞ কনসালটেন্টস', desc: 'আমাদের প্যানেলে রয়েছেন চার্টার্ড অ্যাকাউন্ট্যান্টস, হাইকোর্টের আইনজীবী ও দক্ষ উপদেষ্টা।' },
        { title: 'উৎসর্গীকৃত ম্যানেজার', desc: 'আপনার ফাইল ট্র্যাকিং এবং নিয়মিত আপডেটের জন্য একজন ডেডিকেটেড ম্যানেজার নিয়োজিত থাকেন।' },
        { title: 'কোনো গোপন চার্জ নেই', desc: 'আমরা শতভাগ স্বচ্ছতায় বিশ্বাসী। চুক্তির বাইরে অতিরিক্ত কোনো লুকায়িত ফি নেওয়া হয় না।' }
      ]
    },
    faqs: [
      {
        q: { en: `How do I start the ${sheetKey} process?`, bn: `কীভাবে আমি ${sheetKey} প্রক্রিয়াটি শুরু করব?` },
        a: { en: `Simply contact our team via WhatsApp or call us. We will schedule a free initial assessment to understand your documents.`, bn: `সহজেই আমাদের হোয়াটসঅ্যাপ করুন বা সরাসরি ফোনে কথা বলুন। আপনার নথিপত্র মূল্যায়নের জন্য আমরা একটি প্রাথমিক অ্যাপয়েন্টমেন্ট নির্ধারণ করব।` }
      },
      {
        q: { en: `What are the government fees for ${sheetKey}?`, bn: `${sheetKey} এর জন্য সরকারি ফি কত?` },
        a: { en: `Government charges depend on registration values or asset values. We provide a breakdown with direct treasury challan receipts.`, bn: `আবেদনের পরিমাণ বা সম্পদের মূল্যের ওপর সরকারি ফি নির্ধারিত হয়। আমরা চালানের কপি সহ প্রকৃত খরচের হিসাব প্রদান করি।` }
      },
      {
        q: { en: `Is my personal document safe with E-Lawyers?`, bn: `আমার ব্যক্তিগত নথিপত্র কি ই-লয়ার্সে নিরাপদ থাকবে?` },
        a: { en: `Yes. We maintain strict non-disclosure compliance. Your identity and documents are stored on highly secure servers.`, bn: `হ্যাঁ। আমরা কঠোরভাবে গ্রাহকের তথ্যের গোপনীয়তা রক্ষা করি। আপনার সব নথি অত্যন্ত নিরাপদ সার্ভারে সংরক্ষিত থাকে।` }
      }
    ],
    testimonials: [
      { name: { en: 'Kamrul Hassan', bn: 'কামরুল হাসান' }, company: { en: 'Apex Trade Bangladesh', bn: 'এপেক্স ট্রেড বাংলাদেশ' }, text: { en: `E-Lawyers team handled our compliance paperwork efficiently. Transparent pricing and professional delivery. Highly recommended.`, bn: `ই-লয়ার্স আমাদের কমপ্লায়েন্স সংক্রান্ত কাগজপত্র অত্যন্ত দক্ষতার সাথে সমাধান করে দিয়েছে। তাদের স্বচ্ছ ফি ও পেশাদারিত্ব প্রশংসনীয়।` }, rating: 5 },
      { name: { en: 'Sultana Razia', bn: 'সুলতানা রাজিয়া' }, company: { en: 'TechVibe Solutions', bn: 'টেকভাইব সলিউশনস' }, text: { en: `Excellent service. Our registration was completed 2 days ahead of the standard SLA. The relationship manager kept us updated.`, bn: `চমৎকার সেবা! আমাদের লাইসেন্স রেজিস্ট্রেশন নির্ধারিত সময়ের ২ দিন আগেই সম্পন্ন হয়েছে। প্রতি সপ্তাহের আপডেট পেয়ে খুব ভালো লেগেছে।` }, rating: 5 }
    ],
    longSeoContent: {
      en: `<h2>Understanding ${sheetKey} in Bangladesh</h2>
      <p>Dealing with legal compliance, business registration, or administrative issues in Bangladesh requires a solid understanding of the regulations set forth by the governing bodies. Without adequate expertise, filing errors, delays, or applications rejection can occur, causing financial and operational losses.</p>
      
      <h3>Key Legal Compliance Regulations</h3>
      <p>Whether filing returns, drafting deeds, or registering partnerships, regulatory protocols are governed by specific acts. Navigating registration portals (like RJSC for companies or NBR for tax files) requires complete compliance documents, correct formatting, and verification of declarations.</p>
      
      <h3>Why Professional Guidance Matters</h3>
      <p>Engaging professionals like qualified chartered accountants and advocates ensures that your application complies with legal parameters, minimizing the risk of audit flags, query hearings, or rejection. A professional firm takes care of drafting plaints, petitions, and submitting documents, saving you hours of administrative work.</p>`,
      
      bn: `<h2>বাংলাদেশে ${sheetKey} সেবার গুরুত্ব</h2>
      <p>বাংলাদেশে ব্যবসায়িক সম্মতি বা আইনি কার্যক্রম পরিচালনা করার ক্ষেত্রে নির্দিষ্ট সরকারি নিয়ম ও প্রক্রিয়া মেনে চলতে হয়। প্রয়োজনীয় অভিজ্ঞতার অভাবে আবেদনের ত্রুটি, সময়ক্ষেপণ বা সরাসরি আবেদন নাকচ হয়ে যাওয়ার ঝুঁকি থাকে, যা বড় ধরনের আর্থিক ও ব্যবসায়িক ক্ষতির কারণ হতে পারে।</p>
      
      <h3>আইনি ও নিয়মতান্ত্রিক বাধ্যবাককতা</h3>
      <p>কর রিটার্ন দাখিল, অংশীদারি চুক্তি তৈরি বা নতুন কোম্পানি নিবন্ধনের মতো কাজগুলো নির্দিষ্ট আইন দ্বারা পরিচালিত হয়। সংশ্লিষ্ট নিবন্ধন পোর্টালগুলোতে (যেমন আরজেএসসি বা এনবিআর) প্রয়োজনীয় নথিপত্র আপলোড করার সময় সতর্ক থাকা আবশ্যক, যাতে করে তথ্যের কোনো গরমিল না ঘটে।</p>
      
      <h3>পেশাদার আইনি সেবার প্রয়োজনীয়তা</h3>
      <p>অভিজ্ঞ ট্যাক্স উপদেষ্টা এবং আইনজীবীদের যুক্ত করার মাধ্যমে আবেদনের সঠিকতা নিশ্চিত করা যায়। এটি অডিট আপত্তি বা জরিমানা এড়াতে সাহায্য করে এবং আপনার মূল্যবান সময় ও অর্থ সাশ্রয় করে প্রথমবারেই সরকারি কাজ অনুমোদন করাতে সাহায্য করে।</p>`
    }
  };
};

// Priority Manual Overrides (Individual Tax, Civil Litigation, etc.)
export const manualLandingDataOverrides: Record<string, Partial<LandingPageData>> = {
  "civil-litigation": {
    image: "https://pub-1d8caf41922f46e1952565fc23269fb3.r2.dev/Service/Civil%20Litigation.png"
  },
  "rjsc-annual-return-filing": {
    image: "https://i.ibb.co.com/20fVQZyV/f31f97f7-362a-462f-8929-c0339019afae.png"
  },
  "appointment-of-director-rjsc": {
    image: "https://i.ibb.co.com/4gRL4YDy/28f631ac-9284-4394-aff6-e13193aaf75c.png"
  },
  "director-appointment-change": {
    image: "https://i.ibb.co.com/4gRL4YDy/28f631ac-9284-4394-aff6-e13193aaf75c.png"
  },
  "share-transfer-allotment": {
    image: "https://i.ibb.co.com/tw8LpJRy/2f0083d0-ce85-40b4-8507-91a849b8467f.png"
  },
  "share-transfer-share-allotment": {
    image: "https://i.ibb.co.com/tw8LpJRy/2f0083d0-ce85-40b4-8507-91a849b8467f.png"
  },
  "increase-of-authorized-capital-rjsc": {
    image: "https://i.ibb.co.com/CKddJRxN/55941a29-3331-437b-ab5e-28cf083e22ea.png"
  },
  "authorized-capital-increase": {
    image: "https://i.ibb.co.com/CKddJRxN/55941a29-3331-437b-ab5e-28cf083e22ea.png"
  },
  "company-name-change": {
    image: "https://i.ibb.co.com/bjLgvRgJ/06968e5f-30b7-4187-8613-f2806636d533.png"
  },
  "memorandum-articles-amendment": {
    image: "https://i.ibb.co.com/d0PnGsP4/9915dbaf-a9a6-42b9-bfda-fcef511cdef6.png"
  },
  "increase-of-paid-up-capital-rjsc": {
    image: "https://i.ibb.co.com/bjxvcLvY/146d1f53-b266-4a6e-b1e7-8f5288b56744.png"
  },
  "paid-up-capital-increase": {
    image: "https://i.ibb.co.com/bjxvcLvY/146d1f53-b266-4a6e-b1e7-8f5288b56744.png"
  },
  "winding-up-of-company-rjsc": {
    image: "https://i.ibb.co.com/hxykwnPd/d3ad3b76-3456-4e78-8e55-2e87ff96ddcf.png"
  },
  "company-winding-up-closure": {
    image: "https://i.ibb.co.com/hxykwnPd/d3ad3b76-3456-4e78-8e55-2e87ff96ddcf.png"
  },
  "business-ownership-change": {
    image: "https://i.ibb.co.com/4RZ47NV0/ef8d99b8-c7b4-49b5-86c8-079c28538318.png"
  },
  "rjsc-company-registration-foreign-shareholder": {
    image: "https://i.ibb.co.com/cqxFVRm/2300bf6b-c9a2-47dd-bb42-71eec5cff399.png"
  },
  "share-allotment-foreign-director": {
    image: "https://i.ibb.co.com/cqxFVRm/2300bf6b-c9a2-47dd-bb42-71eec5cff399.png"
  },
  "foreign-director-investor-compliance": {
    image: "https://i.ibb.co.com/cqxFVRm/2300bf6b-c9a2-47dd-bb42-71eec5cff399.png"
  },
  "partnership-firm-registration-rjsc": {
    image: "https://i.ibb.co.com/1fChnVpg/0e0d0ffb-250f-4004-9830-875c25216878.png"
  },
  "partnership-firm-return": {
    image: "https://i.ibb.co.com/1fChnVpg/0e0d0ffb-250f-4004-9830-875c25216878.png"
  },
  "partnership-firm-compliance": {
    image: "https://i.ibb.co.com/1fChnVpg/0e0d0ffb-250f-4004-9830-875c25216878.png"
  },
  "winding-up-of-partnership-firm": {
    image: "https://i.ibb.co.com/ZRfRtPjC/d6cc8324-562e-4653-9326-a3c59539578f.png"
  },
  "partnership-firm-dissolution": {
    image: "https://i.ibb.co.com/ZRfRtPjC/d6cc8324-562e-4653-9326-a3c59539578f.png"
  },
  "rjsc-documentation-compliance-support": {
    image: "https://i.ibb.co.com/whxWGkgL/350c37a1-405c-4eae-a783-647c697b9e5d.png"
  },
  "corporate-documentation-support": {
    image: "https://i.ibb.co.com/whxWGkgL/350c37a1-405c-4eae-a783-647c697b9e5d.png"
  },
  "removal-of-director-rjsc": {
    image: "https://i.ibb.co.com/HfL5JGGS/2aff04a2-2ab7-453e-84c0-1e58b45b9e12.png"
  },
  "director-removal": {
    image: "https://i.ibb.co.com/HfL5JGGS/2aff04a2-2ab7-453e-84c0-1e58b45b9e12.png"
  }
};

export const GENERAL_QUERIES = [
  {
    q: {
      en: "Can I get consultation online via Zoom or Google Meet?",
      bn: "আমি কি জুম বা গুগল মিটের মাধ্যমে অনলাইনে কনসালটেন্সি পেতে পারি?"
    },
    a: {
      en: "Yes, we offer fully online consultation. You can schedule a video meeting at your convenient time. Relevant document checklists can be reviewed online, and we will follow up with you on WhatsApp.",
      bn: "হ্যাঁ, আমরা সম্পূর্ণ অনলাইন কনসালটেন্সি দিয়ে থাকি। আপনি আপনার সুবিধাজনক সময়ে জুম বা গুগল মিটে ভিডিও কনসালটেশনের শিডিউল বুক করতে পারেন। প্রয়োজনীয় সকল ডকুমেন্ট ও ফাইল আমরা অনলাইনেই রিসিভ করে থাকি।"
    }
  },
  {
    q: {
      en: "How transparent are E-Lawyers payment milestones and pricing?",
      bn: "ই-লয়ার্সের পেমেন্ট মাইলস্টোন এবং ফি কতটা স্বচ্ছ?"
    },
    a: {
      en: "We believe in 100% transparency. Our professional fee is discussed and agreed upon beforehand. There are no hidden fees. Government fees are billed strictly as per official challans, bank deposits, and receipts.",
      bn: "আমরা শতভাগ স্বচ্ছতায় বিশ্বাস করি। কাজ শুরুর পূর্বেই ওকালতনামা বা পেশাদার পরামর্শ ফি ও সরকারি খরচের হিসাব নির্ধারণ করা হয়। সরকারি ফি চালানের কপি বা রসিদ অনুযায়ী প্রকৃত খরচে এবং ফিক্সড রেটে পেশাদার ফি হিসেবে বিল করা হয়, কোনো লুকায়িত চার্জ নেই।"
    }
  },
  {
    q: {
      en: "Are my documents secure and confidential?",
      bn: "আমার নথিপত্র এবং তথ্য কতটা নিরাপদ ও গোপন রাখা হবে?"
    },
    a: {
      en: "Your data privacy is our highest priority. All documents, company details, and personal records shared with E-Lawyers are stored in secure cloud systems. We execute standard Non-Disclosure terms to protect client interests.",
      bn: "গ্রাহকের তথ্যের গোপনীয়তা আমাদের প্রধান দায়িত্ব। আমাদের সাথে শেয়ার করা আপনার যেকোনো কোম্পানির দলিল, ব্যক্তিগত ফাইল বা আর্থিক বিবৃতি অত্যন্ত নিরাপদ সিস্টেমে রাখা হয়। কোনো তথ্যই তৃতীয় পক্ষের নিকট প্রকাশ করা হয় না।"
    }
  },
  {
    q: {
      en: "How do I receive final approvals, licenses, or court decrees?",
      bn: "আমি কীভাবে চূড়ান্ত অনুমোদনপত্র, লাইসেন্স বা কোর্টের রায় হাতে পাব?"
    },
    a: {
      en: "Once the government department issues the certificate, license, or court order, we collect it physically. We will send you the scanned copy immediately via email/WhatsApp, and deliver the physical copies directly to your office or address via a trusted courier service.",
      bn: "সংশ্লিষ্ট দপ্তর থেকে অনুমোদন পত্র, লাইসেন্স বা দলিল সংগ্রহের পর আমরা সাথে সাথে আপনাকে ইমেইল/হোয়াটসঅ্যাপে এর স্ক্যান কপি সেন্ড করি। পরবর্তীতে মূল নথিসমূহ আমাদের কুরিয়ার সার্ভিস বা লিয়াজোঁ টিম সরাসরি আপনার ঠিকানায় বা অফিসে পৌঁছে দেয়।"
    }
  }
];

// Main Export Fetcher — performs deep merge of all nested LandingPageData sections
// Uses manualLandingDataOverrides which includes the 10-service external overrides.
export const getLandingPageData = (slug: string): LandingPageData | null => {
  const sheetKey = getSheetKeyFromSlug(slug);
  if (!sheetKey) return null;

  const fallback = generateFallbackLandingData(slug, sheetKey);
  
  const externalOv = externalOverrides[slug] || {};
  const manualOv = manualLandingDataOverrides[slug] || {};
  
  const ov: any = {
    ...externalOv,
    ...manualOv,
    meta:         { ...(externalOv.meta         ?? {}), ...(manualOv.meta         ?? {}) },
    hero:         { ...(externalOv.hero         ?? {}), ...(manualOv.hero         ?? {}) },
    trust:        { ...(externalOv.trust        ?? {}), ...(manualOv.trust        ?? {}) },
    pricing:      { ...(externalOv.pricing      ?? {}), ...(manualOv.pricing      ?? {}) },
    whoNeeds:     (manualOv.whoNeeds  ?? externalOv.whoNeeds),
    benefits:     (manualOv.benefits  ?? externalOv.benefits),
    scope:        { ...(externalOv.scope        ?? {}), ...(manualOv.scope        ?? {}) },
    documents:    { ...(externalOv.documents    ?? {}), ...(manualOv.documents    ?? {}) },
    process:      (manualOv.process   ?? externalOv.process),
    whyChooseUs:  (manualOv.whyChooseUs ?? externalOv.whyChooseUs),
  };

  const merged: LandingPageData = {
    ...fallback,
    ...ov,
    // Deep-merge every top-level object section
    meta:         { ...fallback.meta,         ...(ov.meta         ?? {}) },
    hero:         { ...fallback.hero,         ...(ov.hero         ?? {}) },
    trust:        { ...fallback.trust,        ...(ov.trust        ?? {}) },
    pricing:      { ...fallback.pricing,      ...(ov.pricing      ?? {}) },
    whoNeeds:     { ...fallback.whoNeeds,     ...(ov.whoNeeds     ?? {}) },
    benefits:     { ...fallback.benefits,     ...(ov.benefits     ?? {}) },
    scope:        { ...fallback.scope,        ...(ov.scope        ?? {}) },
    documents:    { ...fallback.documents,    ...(ov.documents    ?? {}) },
    process:      { ...fallback.process,      ...(ov.process      ?? {}) },
    whyChooseUs:  { ...fallback.whyChooseUs,  ...(ov.whyChooseUs  ?? {}) },
    // Scalar bilingual fields — take override if provided, else fallback
    overview:        ov.overview        ?? fallback.overview,
    authorityInfo:   ov.authorityInfo   ?? fallback.authorityInfo,
    longSeoContent:  ov.longSeoContent  ?? fallback.longSeoContent,
    // Arrays: prefer override if non-empty, otherwise fallback
    faqs:         (ov.faqs        && ov.faqs.length        > 0) ? ov.faqs        : fallback.faqs,
    testimonials: (ov.testimonials && ov.testimonials.length > 0) ? ov.testimonials : fallback.testimonials,
  };

  // Always append General Queries to the end of FAQ list
  merged.faqs = [...merged.faqs, ...GENERAL_QUERIES];

  return merged;
};
