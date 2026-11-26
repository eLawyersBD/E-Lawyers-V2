import { 
  Service, 
  Consultant, 
  Appointment, 
  AppointmentType, 
  AppointmentStatus, 
  MeetingType, 
  DocumentCategory, 
  Invoice, 
  SystemSettings,
  AuditLog
} from './types';

export const INITIAL_SERVICES: Service[] = [
  // Tax & VAT Services
  {
    id: 'srv-1',
    name: 'Individual Income Tax Return Submission',
    category: 'Tax & VAT Services',
    description: 'We provide end-to-end assistance for accurate preparation and submission of individual income tax returns in compliance with NBR regulations, ensuring maximum compliance and risk-free filing.',
    duration: '45 mins',
    price: 3000,
    consultantIds: ['con-1', 'con-5']
  },
  {
    id: 'srv-2',
    name: 'Corporate Tax Return Submission',
    category: 'Tax & VAT Services',
    description: 'Comprehensive corporate tax return preparation and submission service ensuring full compliance with Bangladesh tax laws, optimized reporting and timely filing with NBR.',
    duration: '60 mins',
    price: 15000,
    consultantIds: ['con-1', 'con-5']
  },
  {
    id: 'srv-3',
    name: 'Foundation Tax Return Submission',
    category: 'Tax & VAT Services',
    description: 'E-Lawyers offers comprehensive support to Foundations in Bangladesh for the accurate and timely submission of their annual tax returns to the National Board of Revenue (NBR). Our service ensures full compliance with the Income Tax Ordinance, 1984, and related regulations, protecting your Foundation from potential penalties and upholding its legal integrity and financial transparency.',
    duration: '60 mins',
    price: 12000,
    consultantIds: ['con-1', 'con-5']
  },
  {
    id: 'srv-4',
    name: 'NGO Tax Return Submission',
    category: 'Tax & VAT Services',
    description: 'Specialized NGO tax return filing service ensuring regulatory compliance, accurate reporting and timely submission to the National Board of Revenue.',
    duration: '60 mins',
    price: 12000,
    consultantIds: ['con-1', 'con-5']
  },
  {
    id: 'srv-5',
    name: 'Withholding Tax Return Submission',
    category: 'Tax & VAT Services',
    description: 'Expert assistance in withholding tax return preparation, calculation, and submission ensuring compliance with all applicable tax deduction rules.',
    duration: '45 mins',
    price: 6000,
    consultantIds: ['con-1', 'con-5']
  },
  {
    id: 'srv-6',
    name: 'Monthly VAT Return Submission',
    category: 'Tax & VAT Services',
    description: "E-Lawyers provides expert assistance for timely and accurate monthly Value Added Tax (VAT) return submission, ensuring your business full compliance with Bangladesh's National Board of Revenue (NBR) regulations. Our service mitigates the risk of penalties, interest, and potential audits, allowing your business to operate smoothly and efficiently.",
    duration: '45 mins',
    price: 5000,
    consultantIds: ['con-1', 'con-5']
  },
  {
    id: 'srv-7',
    name: 'Tax Payment with Return Filing',
    category: 'Tax & VAT Services',
    description: 'This crucial service ensures individuals, companies, and organizations meticulously fulfill their annual tax obligations in Bangladesh. E-Lawyers provides comprehensive support, from accurate income tax return (ITR) preparation to facilitating timely payment with the National Board of Revenue (NBR). Our expertise guarantees compliance with current tax laws, minimizing legal exposure and optimizing your financial position.',
    duration: '45 mins',
    price: 8000,
    consultantIds: ['con-1', 'con-5']
  },
  {
    id: 'srv-8',
    name: 'Tax Advisory Services',
    category: 'Tax & VAT Services',
    description: 'Professional tax advisory service providing strategic guidance on tax planning, compliance, and optimization under Bangladesh tax regulations.',
    duration: '45 mins',
    price: 4000,
    consultantIds: ['con-1', 'con-5']
  },
  {
    id: 'srv-9',
    name: 'Previous Tax Due Processing',
    category: 'Tax & VAT Services',
    description: 'Support for resolving previous tax liabilities, assessments, and outstanding dues with proper compliance and documentation.',
    duration: '60 mins',
    price: 10000,
    consultantIds: ['con-1', 'con-5']
  },
  {
    id: 'srv-10',
    name: 'Tax Certificate Withdrawal',
    category: 'Tax & VAT Services',
    description: 'Assistance in obtaining and processing tax-related certificates ensuring proper documentation and regulatory approval.',
    duration: '30 mins',
    price: 3500,
    consultantIds: ['con-1', 'con-5']
  },
  {
    id: 'srv-11',
    name: 'Withdrawal of Individual Tax Return',
    category: 'Tax & VAT Services',
    description: 'Legal and administrative support for withdrawal or correction of tax returns in compliance with NBR procedures.',
    duration: '45 mins',
    price: 5000,
    consultantIds: ['con-1', 'con-5']
  },

  // Registration & Incorporation (RJSC / Business Setup)
  {
    id: 'srv-12',
    name: 'RJSC Company Registration (Private Limited)',
    category: 'Registration & Incorporation (RJSC / Business Setup)',
    description: 'Complete RJSC private limited company registration service including name clearance, incorporation documents, and regulatory compliance support.',
    duration: '60 mins',
    price: 22000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },
  {
    id: 'srv-13',
    name: 'Foundation Incorporation By RJSC',
    category: 'Registration & Incorporation (RJSC / Business Setup)',
    description: 'Assistance in foundation incorporation through RJSC ensuring legal structuring and compliance with registration requirements.',
    duration: '60 mins',
    price: 25000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },
  {
    id: 'srv-14',
    name: 'Partnership Firm Registration (RJSC)',
    category: 'Registration & Incorporation (RJSC / Business Setup)',
    description: 'Professional partnership firm registration service ensuring proper legal structure and RJSC compliance.',
    duration: '60 mins',
    price: 15000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },
  {
    id: 'srv-15',
    name: 'NGO Registration by RJSC',
    category: 'Registration & Incorporation (RJSC / Business Setup)',
    description: 'NGO registration support through RJSC including documentation, submission, and approval assistance.',
    duration: '60 mins',
    price: 25000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },
  {
    id: 'srv-16',
    name: 'Digital Business Identification (DBID) Registration',
    category: 'Registration & Incorporation (RJSC / Business Setup)',
    description: 'Assistance in obtaining a Digital Business Identification (DBID) from the relevant authority, including application preparation, document review, submission, follow-up, and compliance support to ensure successful registration and issuance of the DBID certificate.',
    duration: '45 mins',
    price: 8000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },
  {
    id: 'srv-17',
    name: 'RJSC Company Registration (OPC)',
    category: 'Registration & Incorporation (RJSC / Business Setup)',
    description: 'Company registration and incorporation support ensuring full compliance with RJSC requirements in Bangladesh.',
    duration: '60 mins',
    price: 18000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },
  {
    id: 'srv-18',
    name: 'RJSC Company Registration (Foreign Shareholder)',
    category: 'Registration & Incorporation (RJSC / Business Setup)',
    description: 'Company registration and incorporation support ensuring full compliance with RJSC requirements in Bangladesh.',
    duration: '60 mins',
    price: 35000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },
  {
    id: 'srv-19',
    name: 'Society Registration By RJSC',
    category: 'Registration & Incorporation (RJSC / Business Setup)',
    description: 'Company registration and incorporation support ensuring full compliance with RJSC requirements in Bangladesh.',
    duration: '60 mins',
    price: 20000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },

  // Tax ID / BIN / TIN Services
  {
    id: 'srv-20',
    name: 'E-TIN Registration',
    category: 'Tax ID / BIN / TIN Services',
    description: 'Comprehensive tax-related service ensuring compliance with Bangladesh National Board of Revenue regulations.',
    duration: '30 mins',
    price: 1500,
    consultantIds: ['con-1', 'con-5']
  },
  {
    id: 'srv-21',
    name: 'E-TIN Recovery',
    category: 'Tax ID / BIN / TIN Services',
    description: 'This service is designed for individuals and businesses in Bangladesh who have lost access to their Electronic Taxpayer Identification Number (E-TIN) account due to forgotten passwords, lost associated email/phone numbers, or other access issues. We facilitate the swift and secure recovery of your E-TIN credentials, ensuring uninterrupted tax compliance and preventing penalties.',
    duration: '30 mins',
    price: 2000,
    consultantIds: ['con-1', 'con-5']
  },
  {
    id: 'srv-22',
    name: 'Partnership Firm TIN Registration',
    category: 'Tax ID / BIN / TIN Services',
    description: 'Comprehensive tax-related service ensuring compliance with Bangladesh National Board of Revenue regulations.',
    duration: '30 mins',
    price: 2500,
    consultantIds: ['con-1', 'con-5']
  },
  {
    id: 'srv-23',
    name: 'Company TIN Registration',
    category: 'Tax ID / BIN / TIN Services',
    description: 'Comprehensive tax-related service ensuring compliance with Bangladesh National Board of Revenue regulations.',
    duration: '30 mins',
    price: 3000,
    consultantIds: ['con-1', 'con-5']
  },
  {
    id: 'srv-24',
    name: 'Company BIN Registration',
    category: 'Tax ID / BIN / TIN Services',
    description: 'E-Lawyers offers expert assistance for Company Business Identification Number (BIN) registration in Bangladesh. This mandatory registration is crucial for VAT compliance, legal business operations, and facilitating both domestic and international trade. Our service streamlines the entire process, ensuring your company obtains its official BIN from the National Board of Revenue (NBR) efficiently and without hassle, enabling proper tax management.',
    duration: '30 mins',
    price: 4500,
    consultantIds: ['con-1', 'con-5']
  },
  {
    id: 'srv-25',
    name: 'Proprietorship BIN Registration',
    category: 'Tax ID / BIN / TIN Services',
    description: 'Comprehensive tax-related service ensuring compliance with Bangladesh National Board of Revenue regulations.',
    duration: '30 mins',
    price: 3500,
    consultantIds: ['con-1', 'con-5']
  },
  {
    id: 'srv-26',
    name: 'Partnership BIN Registration',
    category: 'Tax ID / BIN / TIN Services',
    description: 'Comprehensive tax-related service ensuring compliance with Bangladesh National Board of Revenue regulations.',
    duration: '30 mins',
    price: 4000,
    consultantIds: ['con-1', 'con-5']
  },
  {
    id: 'srv-27',
    name: 'BIN Correction',
    category: 'Tax ID / BIN / TIN Services',
    description: 'Comprehensive tax-related service ensuring compliance with Bangladesh National Board of Revenue regulations.',
    duration: '35 mins',
    price: 3000,
    consultantIds: ['con-1', 'con-5']
  },
  {
    id: 'srv-28',
    name: 'Category Correction (BIN)',
    category: 'Tax ID / BIN / TIN Services',
    description: 'Comprehensive tax-related service ensuring compliance with Bangladesh National Board of Revenue regulations.',
    duration: '35 mins',
    price: 3000,
    consultantIds: ['con-1', 'con-5']
  },
  {
    id: 'srv-29',
    name: 'BIN Number Connect to C&F Agent',
    category: 'Tax ID / BIN / TIN Services',
    description: 'This essential service legally establishes the necessary linkage between your Business Identification Number (BIN) and your designated Clearing & Forwarding (C&F) Agent in Bangladesh. This vital linkage legally empowers the C&F Agent to execute customs clearance procedures on your behalf, guaranteeing efficient and compliant import/export cargo movement and preventing costly delays.',
    duration: '45 mins',
    price: 5000,
    consultantIds: ['con-1', 'con-5']
  },
  {
    id: 'srv-30',
    name: 'Category Correction (Trade License)',
    category: 'Tax ID / BIN / TIN Services',
    description: 'Comprehensive tax-related service ensuring compliance with Bangladesh National Board of Revenue regulations.',
    duration: '45 mins',
    price: 4000,
    consultantIds: ['con-1', 'con-5']
  },

  // Trade License Services
  {
    id: 'srv-31',
    name: 'Trade License Registration',
    category: 'Trade License Services',
    description: 'Complete trade license registration support including documentation, application, and approval assistance.',
    duration: '45 mins',
    price: 6000,
    consultantIds: ['con-1', 'con-3', 'con-5']
  },
  {
    id: 'srv-32',
    name: 'Trade License Renewal',
    category: 'Trade License Services',
    description: 'Trade license renewal service ensuring uninterrupted business operations and full legal compliance.',
    duration: '30 mins',
    price: 4000,
    consultantIds: ['con-1', 'con-3', 'con-5']
  },
  {
    id: 'srv-33',
    name: 'Trade License Category Update',
    category: 'Trade License Services',
    description: 'Professional trade license support service ensuring compliance with local authority requirements.',
    duration: '45 mins',
    price: 5000,
    consultantIds: ['con-1', 'con-3', 'con-5']
  },
  {
    id: 'srv-34',
    name: 'Trade License Name Update / Renaming',
    category: 'Trade License Services',
    description: 'Professional trade license support service ensuring compliance with local authority requirements.',
    duration: '45 mins',
    price: 5000,
    consultantIds: ['con-1', 'con-3', 'con-5']
  },
  {
    id: 'srv-35',
    name: 'Trade License Cancellation',
    category: 'Trade License Services',
    description: "E-Lawyers offers expert legal and business consultancy for the professional and compliant cancellation of Trade Licenses in Bangladesh. This critical service is essential for businesses ceasing operations, relocating their primary trade activity outside the current jurisdiction, or undergoing significant business structure changes. Proper cancellation prevents future liabilities, penalties, and ensures a clean legal closure or transition.",
    duration: '45 mins',
    price: 8000,
    consultantIds: ['con-1', 'con-3', 'con-5']
  },
  {
    id: 'srv-36',
    name: 'Trade License for Proprietorship',
    category: 'Trade License Services',
    description: 'Professional trade license support service ensuring compliance with local authority requirements.',
    duration: '45 mins',
    price: 5000,
    consultantIds: ['con-1', 'con-3', 'con-5']
  },
  {
    id: 'srv-37',
    name: 'Trade License for Partnership',
    category: 'Trade License Services',
    description: 'Professional trade license support service ensuring compliance with local authority requirements.',
    duration: '45 mins',
    price: 6000,
    consultantIds: ['con-1', 'con-3', 'con-5']
  },
  {
    id: 'srv-38',
    name: 'Trade License for Private Limited Company',
    category: 'Trade License Services',
    description: 'Professional trade license support service ensuring compliance with local authority requirements.',
    duration: '45 mins',
    price: 8000,
    consultantIds: ['con-1', 'con-3', 'con-5']
  },
  {
    id: 'srv-39',
    name: 'Trade License Correction',
    category: 'Trade License Services',
    description: 'Assistance in correcting trade license information ensuring accurate legal documentation.',
    duration: '30 mins',
    price: 4500,
    consultantIds: ['con-1', 'con-3', 'con-5']
  },

  // Licenses & Government Approvals
  {
    id: 'srv-40',
    name: 'Fire License',
    category: 'Licenses & Government Approvals',
    description: 'Assistance in obtaining required government licenses and approvals ensuring full regulatory compliance and smooth approval process.',
    duration: '60 mins',
    price: 15000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },
  {
    id: 'srv-41',
    name: 'Factory License',
    category: 'Licenses & Government Approvals',
    description: 'Assistance in obtaining required government licenses and approvals ensuring full regulatory compliance and smooth approval process.',
    duration: '60 mins',
    price: 25000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },
  {
    id: 'srv-42',
    name: 'Environmental License / Clearance Certificate',
    category: 'Licenses & Government Approvals',
    description: 'Assistance in obtaining required government licenses and approvals ensuring full regulatory compliance and smooth approval process.',
    duration: '60 mins',
    price: 20000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },
  {
    id: 'srv-43',
    name: 'BSTI Certification / Packaging Approval',
    category: 'Licenses & Government Approvals',
    description: 'Assistance in obtaining required government licenses and approvals ensuring full regulatory compliance and smooth approval process.',
    duration: '60 mins',
    price: 18000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },
  {
    id: 'srv-44',
    name: 'Drug License',
    category: 'Licenses & Government Approvals',
    description: 'Assistance in obtaining required government licenses and approvals ensuring full regulatory compliance and smooth approval process.',
    duration: '60 mins',
    price: 22000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },
  {
    id: 'srv-45',
    name: 'DOT License',
    category: 'Licenses & Government Approvals',
    description: 'Assistance in obtaining required government licenses and approvals ensuring full regulatory compliance and smooth approval process.',
    duration: '60 mins',
    price: 15000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },
  {
    id: 'srv-46',
    name: 'Explosive License',
    category: 'Licenses & Government Approvals',
    description: 'E-Lawyers offers expert legal assistance for securing Explosive Licenses in Bangladesh. This critical service is indispensable for businesses and organizations involved in the import, export, manufacture, possession, sale, or use of explosives, such as those in construction, mining, and pyrotechnics. We ensure full compliance with the Explosives Act, 1884, and all relevant regulatory frameworks, mitigating risks and upholding public safety standards.',
    duration: '60 mins',
    price: 35000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },
  {
    id: 'srv-47',
    name: 'Import Registration Certificate (IRC)',
    category: 'Licenses & Government Approvals',
    description: 'Assistance in obtaining required government licenses and approvals ensuring full regulatory compliance and smooth approval process.',
    duration: '60 mins',
    price: 20000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },
  {
    id: 'srv-48',
    name: 'Export Registration Certificate (ERC)',
    category: 'Licenses & Government Approvals',
    description: 'E-Lawyers offers expert legal and business consultancy for obtaining the mandatory Export Registration Certificate (ERC) in Bangladesh. Issued by the Office of the Chief Controller of Imports & Exports (CCI&E), the ERC is a prerequisite for all entities aiming to legally export goods or services from Bangladesh, ensuring compliance with the Import Policy Order and enabling access to various government incentives and trade benefits.',
    duration: '60 mins',
    price: 20000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },
  {
    id: 'srv-49',
    name: 'IRC Renewal',
    category: 'Licenses & Government Approvals',
    description: 'Assistance in obtaining required government licenses and approvals ensuring full regulatory compliance and smooth approval process.',
    duration: '45 mins',
    price: 10000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },
  {
    id: 'srv-50',
    name: 'ERC Renewal',
    category: 'Licenses & Government Approvals',
    description: 'Assistance in obtaining required government licenses and approvals ensuring full regulatory compliance and smooth approval process.',
    duration: '45 mins',
    price: 10000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },
  {
    id: 'srv-51',
    name: 'EPB Registration',
    category: 'Licenses & Government Approvals',
    description: 'Assistance in obtaining required government licenses and approvals ensuring full regulatory compliance and smooth approval process.',
    duration: '60 mins',
    price: 12000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },
  {
    id: 'srv-52',
    name: 'BIDA Registration',
    category: 'Licenses & Government Approvals',
    description: 'Assistance in obtaining required government licenses and approvals ensuring full regulatory compliance and smooth approval process.',
    duration: '60 mins',
    price: 25000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },
  {
    id: 'srv-53',
    name: 'Health & Sanitary License',
    category: 'Licenses & Government Approvals',
    description: 'Assistance in obtaining required government licenses and approvals ensuring full regulatory compliance and smooth approval process.',
    duration: '45 mins',
    price: 12000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },

  // Legal & Documentation Services
  {
    id: 'srv-54',
    name: 'Affidavit & Declaration Services',
    category: 'Legal & Documentation Services',
    description: 'Professional legal and documentation service including drafting, verification, translation and compliance support.',
    duration: '45 mins',
    price: 5000,
    consultantIds: ['con-2', 'con-4']
  },
  {
    id: 'srv-55',
    name: 'Deed Preparation & Documentation',
    category: 'Legal & Documentation Services',
    description: 'Professional legal and documentation service including drafting, verification, translation and compliance support.',
    duration: '60 mins',
    price: 12000,
    consultantIds: ['con-2', 'con-4']
  },
  {
    id: 'srv-56',
    name: 'Deed Summary Preparation',
    category: 'Legal & Documentation Services',
    description: 'E-Lawyers provides expert Deed Summary Preparation, condensing lengthy legal instruments (e.g., Sale, Gift, Mortgage Deeds) into precise, actionable summaries. This service is essential for rapid comprehension, due diligence, and informed decision-making in property matters, litigation, or corporate transactions. Our summaries streamline legal review, saving valuable time and mitigating risks for businesses and individuals across Bangladesh.',
    duration: '45 mins',
    price: 6000,
    consultantIds: ['con-2', 'con-4']
  },
  {
    id: 'srv-57',
    name: 'Legal Notice Drafting',
    category: 'Legal & Documentation Services',
    description: 'Our Legal Notice Drafting service provides expert preparation of formal communications that legally notify an individual or entity of an intention to undertake legal proceedings, demand compliance, or formally raise a dispute. This critical first step in dispute resolution, often a prerequisite to litigation, strategically articulates your position and seeks a structured resolution before court intervention.',
    duration: '60 mins',
    price: 8000,
    consultantIds: ['con-2', 'con-4']
  },
  {
    id: 'srv-58',
    name: 'Notary Services',
    category: 'Legal & Documentation Services',
    description: 'Professional legal and documentation service including drafting, verification, translation and compliance support.',
    duration: '30 mins',
    price: 2500,
    consultantIds: ['con-2', 'con-4']
  },
  {
    id: 'srv-59',
    name: 'Case Drafting',
    category: 'Legal & Documentation Services',
    description: 'Professional legal and documentation service including drafting, verification, translation and compliance support.',
    duration: '90 mins',
    price: 20000,
    consultantIds: ['con-2', 'con-4']
  },
  {
    id: 'srv-60',
    name: 'NOC (No Objection Certificate)',
    category: 'Legal & Documentation Services',
    description: 'Professional legal and documentation service including drafting, verification, translation and compliance support.',
    duration: '45 mins',
    price: 4000,
    consultantIds: ['con-2', 'con-4']
  },
  {
    id: 'srv-61',
    name: 'High Court Permission',
    category: 'Legal & Documentation Services',
    description: 'Professional legal and documentation service including drafting, verification, translation and compliance support.',
    duration: '60 mins',
    price: 15000,
    consultantIds: ['con-2', 'con-4']
  },
  {
    id: 'srv-62',
    name: 'Court Hazira',
    category: 'Legal & Documentation Services',
    description: 'E-Lawyers provides dedicated "Court Hazira" services, meticulously ensuring our clients\' timely and formally recorded presence at court hearings. This critical procedural step is indispensable for safeguarding your legal interests, preventing adverse ex-parte orders or case dismissals due to non-appearance, and maintaining the uninterrupted progress of your litigation. We manage all necessary attendance formalities, alleviating the burden of frequent physical court presence.',
    duration: '45 mins',
    price: 8000,
    consultantIds: ['con-2', 'con-4']
  },
  {
    id: 'srv-63',
    name: 'Translation Services',
    category: 'Legal & Documentation Services',
    description: 'Professional legal and documentation service including drafting, verification, translation and compliance support.',
    duration: '45 mins',
    price: 3000,
    consultantIds: ['con-2', 'con-4']
  },
  {
    id: 'srv-64',
    name: 'Land Deed Translation',
    category: 'Legal & Documentation Services',
    description: 'Professional legal and documentation service including drafting, verification, translation and compliance support.',
    duration: '45 mins',
    price: 5000,
    consultantIds: ['con-2', 'con-4']
  },
  {
    id: 'srv-65',
    name: 'Nikahnama Translation',
    category: 'Legal & Documentation Services',
    description: 'E-Lawyers provides professional and certified Nikahnama Translation services, accurately converting official Muslim marriage contracts from Bengali/Arabic into English and other desired languages. This essential service facilitates crucial international legal processes, including visa and immigration applications, foreign divorce proceedings, property disputes abroad, and academic credential verification, where legal recognition of your marriage is paramount. Our service ensures accuracy, confidentiality, and strict legal compliance.',
    duration: '45 mins',
    price: 4500,
    consultantIds: ['con-2', 'con-4']
  },
  {
    id: 'srv-66',
    name: 'Name Declaration',
    category: 'Legal & Documentation Services',
    description: 'Professional legal and documentation service including drafting, verification, translation and compliance support.',
    duration: '30 mins',
    price: 3500,
    consultantIds: ['con-2', 'con-4']
  },

  // Audit & Accounting Services
  {
    id: 'srv-67',
    name: 'Audit Report Signing (DVS System)',
    category: 'Audit & Accounting Services',
    description: 'Audit and accounting support service ensuring accurate financial reporting, compliance and professional audit documentation.',
    duration: '60 mins',
    price: 35000,
    consultantIds: ['con-1', 'con-5']
  },
  {
    id: 'srv-68',
    name: 'Audit Report Signing (Non-DVS)',
    category: 'Audit & Accounting Services',
    description: 'Our "Audit Report Signing (Non-DVS)" service is tailored for entities requiring legally compliant audit reports for purposes not involving Bangladesh\'s Document Verification System (DVS). This includes reports for sole proprietorships, partnerships, NGOs, specific project financing, or internal compliance needs. We ensure that your financial statements are accurately reviewed by qualified auditors and legally attested, maintaining full integrity and adherence to relevant non-DVS regulatory frameworks. E-Lawyers acts as your trusted facilitator, streamlining the entire process.',
    duration: '60 mins',
    price: 20000,
    consultantIds: ['con-1', 'con-5']
  },
  {
    id: 'srv-69',
    name: 'Internal Audit Services',
    category: 'Audit & Accounting Services',
    description: 'Audit and accounting support service ensuring accurate financial reporting, compliance and professional audit documentation.',
    duration: '90 mins',
    price: 40000,
    consultantIds: ['con-1', 'con-5']
  },
  {
    id: 'srv-70',
    name: 'Financial Statement Preparation',
    category: 'Audit & Accounting Services',
    description: 'Audit and accounting support service ensuring accurate financial reporting, compliance and professional audit documentation.',
    duration: '90 mins',
    price: 15000,
    consultantIds: ['con-1', 'con-5']
  },
  {
    id: 'srv-71',
    name: 'Financial Reporting & Audit Documentation Support',
    category: 'Audit & Accounting Services',
    description: 'Audit and accounting support service ensuring accurate financial reporting, compliance and professional audit documentation.',
    duration: '90 mins',
    price: 25000,
    consultantIds: ['con-1', 'con-5']
  },

  // Corporate Changes & RJSC Compliance
  {
    id: 'srv-72',
    name: 'Increase of Authorized Capital (RJSC)',
    category: 'Corporate Changes & RJSC Compliance',
    description: 'Corporate restructuring and compliance service ensuring proper legal updates and RJSC regulatory adherence.',
    duration: '60 mins',
    price: 12000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },
  {
    id: 'srv-73',
    name: 'Increase of Paid-up Capital (RJSC)',
    category: 'Corporate Changes & RJSC Compliance',
    description: 'E-Lawyers provides expert legal and corporate secretarial assistance for companies in Bangladesh seeking to increase their Paid-up Capital. This crucial process is often driven by the need for business expansion, project financing, strengthening financial position, or meeting specific regulatory and tender requirements. We ensure full compliance with the Companies Act, 1994, and all relevant Registrar of Joint Stock Companies and Firms (RJSC) regulations during the share issuance or capitalization of reserves.',
    duration: '60 mins',
    price: 15000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },
  {
    id: 'srv-74',
    name: 'Business Ownership Change',
    category: 'Corporate Changes & RJSC Compliance',
    description: 'Corporate restructuring and compliance service ensuring proper legal updates and RJSC regulatory adherence.',
    duration: '60 mins',
    price: 20000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },
  {
    id: 'srv-75',
    name: 'Business Transfer Compliance (VAT Laws)',
    category: 'Corporate Changes & RJSC Compliance',
    description: 'Corporate restructuring and compliance service ensuring proper legal updates and RJSC regulatory adherence.',
    duration: '60 mins',
    price: 18000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },
  {
    id: 'srv-76',
    name: 'Appointment of Director (RJSC)',
    category: 'Corporate Changes & RJSC Compliance',
    description: 'Corporate restructuring and compliance service ensuring proper legal updates and RJSC regulatory adherence.',
    duration: '60 mins',
    price: 10000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },
  {
    id: 'srv-77',
    name: 'Share Allotment (Foreign Director)',
    category: 'Corporate Changes & RJSC Compliance',
    description: 'Corporate restructuring and compliance service ensuring proper legal updates and RJSC regulatory adherence.',
    duration: '90 mins',
    price: 25000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },
  {
    id: 'srv-78',
    name: 'Partnership Firm Ownership Change',
    category: 'Corporate Changes & RJSC Compliance',
    description: 'Corporate restructuring and compliance service ensuring proper legal updates and RJSC regulatory adherence.',
    duration: '60 mins',
    price: 15000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },
  {
    id: 'srv-79',
    name: 'Winding Up of Company (RJSC)',
    category: 'Corporate Changes & RJSC Compliance',
    description: 'Corporate restructuring and compliance service ensuring proper legal updates and RJSC regulatory adherence.',
    duration: '120 mins',
    price: 45000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },
  {
    id: 'srv-80',
    name: 'Winding Up of Partnership Firm',
    category: 'Corporate Changes & RJSC Compliance',
    description: 'Our expert service facilitates the formal, compliant, and efficient dissolution of partnership firms in Bangladesh. We manage the entire process, ensuring a structured cessation of business operations, meticulous settlement of liabilities, and proper distribution of assets. This safeguards partners from future legal and financial complications, adhering strictly to the Partnership Act, 1932, and other relevant regulatory requirements.',
    duration: '90 mins',
    price: 25000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },
  {
    id: 'srv-81',
    name: 'RJSC Annual Return Filing',
    category: 'Corporate Changes & RJSC Compliance',
    description: 'Ensuring mandatory annual compliance, E-Lawyers provides expert assistance for "RJSC Annual Return Filing" for all companies registered in Bangladesh. This vital service ensures your company submits its statutory and financial information to the Registrar of Joint Stock Companies and Firms (RJSC) within stipulated deadlines, preventing penalties, maintaining legal standing, and fostering transparency.',
    duration: '60 mins',
    price: 12000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },
  {
    id: 'srv-82',
    name: 'RJSC Documentation & Compliance Support',
    category: 'Corporate Changes & RJSC Compliance',
    description: 'Corporate restructuring and compliance service ensuring proper legal updates and RJSC regulatory adherence.',
    duration: '60 mins',
    price: 10000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },
  {
    id: 'srv-83',
    name: 'Removal of Director (RJSC)',
    category: 'Corporate Changes & RJSC Compliance',
    description: 'Corporate restructuring and compliance service ensuring proper legal updates and RJSC regulatory adherence.',
    duration: '60 mins',
    price: 12000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },
  {
    id: 'srv-95',
    name: 'Trademark Registration',
    category: 'Corporate Changes & RJSC Compliance',
    description: 'Corporate restructuring and compliance service ensuring proper legal updates and RJSC regulatory adherence.',
    duration: '60 mins',
    price: 8000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },
  {
    id: 'srv-96',
    name: 'Copyright Registration',
    category: 'Corporate Changes & RJSC Compliance',
    description: 'Corporate restructuring and compliance service ensuring proper legal updates and RJSC regulatory adherence.',
    duration: '60 mins',
    price: 8000,
    consultantIds: ['con-1', 'con-2', 'con-3']
  },

  // Membership & Association Services
  {
    id: 'srv-84',
    name: 'BGBA Membership',
    category: 'Membership & Association Services',
    description: 'Professional business service ensuring compliance, documentation support and regulatory approval assistance.',
    duration: '45 mins',
    price: 10000,
    consultantIds: ['con-1', 'con-3']
  },
  {
    id: 'srv-85',
    name: 'BASIS Membership Update',
    category: 'Membership & Association Services',
    description: 'Professional business service ensuring compliance, documentation support and regulatory approval assistance.',
    duration: '45 mins',
    price: 8000,
    consultantIds: ['con-1', 'con-3']
  },
  {
    id: 'srv-86',
    name: 'IRC Membership',
    category: 'Membership & Association Services',
    description: 'Professional business service ensuring compliance, documentation support and regulatory approval assistance.',
    duration: '45 mins',
    price: 8000,
    consultantIds: ['con-1', 'con-3']
  },
  {
    id: 'srv-87',
    name: 'Association Membership Services',
    category: 'Membership & Association Services',
    description: 'Professional business service ensuring compliance, documentation support and regulatory approval assistance.',
    duration: '45 mins',
    price: 12000,
    consultantIds: ['con-1', 'con-3']
  },

  // Certification & Special Reports
  {
    id: 'srv-88',
    name: 'Professional Fees',
    category: 'Certification & Special Reports',
    description: 'Certification and special reporting service ensuring verified documentation and compliance-based reporting.',
    duration: '45 mins',
    price: 5000,
    consultantIds: ['con-1', 'con-2', 'con-3', 'con-4', 'con-5']
  },
  {
    id: 'srv-89',
    name: 'Legal Fees',
    category: 'Certification & Special Reports',
    description: 'Certification and special reporting service ensuring verified documentation and compliance-based reporting.',
    duration: '45 mins',
    price: 8000,
    consultantIds: ['con-1', 'con-2', 'con-3', 'con-4', 'con-5']
  },
  {
    id: 'srv-90',
    name: 'Asset Valuation Report Preparation',
    category: 'Certification & Special Reports',
    description: 'Certification and special reporting service ensuring verified documentation and compliance-based reporting.',
    duration: '60 mins',
    price: 25000,
    consultantIds: ['con-1', 'con-2', 'con-3', 'con-4', 'con-5']
  },
  {
    id: 'srv-91',
    name: 'Certified Copy of Tax File',
    category: 'Certification & Special Reports',
    description: 'Certification and special reporting service ensuring verified documentation and compliance-based reporting.',
    duration: '45 mins',
    price: 5000,
    consultantIds: ['con-1', 'con-2', 'con-3', 'con-4', 'con-5']
  },
  {
    id: 'srv-92',
    name: 'ESG/ESRM Compliance Services',
    category: 'Certification & Special Reports',
    description: 'Certification and special reporting service ensuring verified documentation and compliance-based reporting.',
    duration: '60 mins',
    price: 30000,
    consultantIds: ['con-1', 'con-2', 'con-3', 'con-4', 'con-5']
  },
  {
    id: 'srv-93',
    name: 'Sponsorship Declaration',
    category: 'Certification & Special Reports',
    description: 'Certification and special reporting service ensuring verified documentation and compliance-based reporting.',
    duration: '45 mins',
    price: 10000,
    consultantIds: ['con-1', 'con-2', 'con-3', 'con-4', 'con-5']
  },
  {
    id: 'srv-94',
    name: 'Relationship Declaration',
    category: 'Certification & Special Reports',
    description: 'Certification and special reporting service ensuring verified documentation and compliance-based reporting.',
    duration: '45 mins',
    price: 8000,
    consultantIds: ['con-1', 'con-2', 'con-3', 'con-4', 'con-5']
  }
];

export const INITIAL_CONSULTANTS: Consultant[] = [
  {
    id: 'con-1',
    name: 'Ekramul Islam Khandaker',
    position: 'Founding Member & Senior Advisor',
    experience: '12+ Years',
    expertise: ['Corporate Advisory', 'Tax Planning', 'VAT Compliance', 'Financial Restructuring'],
    languages: ['English', 'Bangla'],
    availableDays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
    availableTimeSlots: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
    rating: 4.9,
    image: 'https://i.ibb.co/tTskLmG0/17-removebg-preview.png'
  },
  {
    id: 'con-2',
    name: 'Advocate Anamul Haque',
    position: 'Founding Member & Corporate Advocate',
    experience: '10+ Years',
    expertise: ['Corporate Law', 'Legal Vetting', 'Joint Ventures & FDI', 'Alternative Dispute Resolution (ADR)'],
    languages: ['English', 'Bangla'],
    availableDays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
    availableTimeSlots: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
    rating: 5.0,
    image: 'https://i.ibb.co.com/GQvnZKpX/13.png'
  },
  {
    id: 'con-3',
    name: 'Md. Abu Hanif',
    position: 'CEO & Business Strategy Partner',
    experience: '15+ Years',
    expertise: ['Corporate Management', 'Business Strategy', 'FDI Policy Advisory', 'Process Operations'],
    languages: ['English', 'Bangla'],
    availableDays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
    availableTimeSlots: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
    rating: 4.9,
    image: 'https://i.ibb.co.com/qYyDz9Ms/11.png'
  },
  {
    id: 'con-4',
    name: 'Advocate Muzammel Haque',
    position: 'Senior Litigation Advisor',
    experience: '18+ Years',
    expertise: ['Civil & Criminal Litigation', 'Writ Petitions', 'Property & Land Disputes', 'Contract Vetting'],
    languages: ['English', 'Bangla'],
    availableDays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
    availableTimeSlots: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
    rating: 4.8,
    image: 'https://i.ibb.co.com/Jjtrrpb4/15.png'
  },
  {
    id: 'con-5',
    name: 'Zohir Uddin',
    position: 'Partner & Tax Bar Advocate',
    experience: '10+ Years',
    expertise: ['Tax Consultancy', 'VAT Registration', 'NBR Representation', 'Customs & Duty'],
    languages: ['English', 'Bangla'],
    availableDays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
    availableTimeSlots: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
    rating: 4.7,
    image: 'https://i.ibb.co.com/FLDh8Wcx/3.png'
  }
];

export const INITIAL_SYSTEM_SETTINGS: SystemSettings = {
  freeAppointmentEnabled: true,
  freeSessionDuration: '30 mins',
  maxFreeAppointmentsPerDay: 5,
  maxFreeAppointmentsPerWeek: 20,
  maxFreeAppointmentsPerMonth: 1, // Max 1 free session per client per month
  requireFreeApproval: true,
  
  paidAppointmentEnabled: true,
  defaultConsultationFee: 5000,
  vatRate: 15,
  currency: 'BDT',
  timezone: 'Asia/Dhaka',
  
  officeHours: {
    start: '09:00',
    end: '18:00'
  },
  holidays: ['2026-12-16', '2026-12-25', '2026-02-21', '2026-03-26'],
  
  smtpHost: 'smtp.consultfirm.com',
  smsApiUrl: 'https://api.bulksms-bd.com/v1/send'
};

export const INITIAL_INVOICES: Invoice[] = [
  {
    id: 'inv-101',
    invoiceNumber: 'INV-2026-001',
    clientName: 'Mahmudul Hasan',
    clientEmail: 'mahmudul@techbd.com',
    consultantName: 'Advocate Anamul Haque',
    serviceName: 'Company Registration',
    date: '2026-07-10',
    subtotal: 15000,
    tax: 2250,
    discount: 1000,
    total: 16250,
    status: 'paid'
  },
  {
    id: 'inv-102',
    invoiceNumber: 'INV-2026-002',
    clientName: 'Niaz Morshed',
    clientEmail: 'niaz@morshedretail.com',
    consultantName: 'Ekramul Islam Khandaker',
    serviceName: 'VAT Advisory & Registration',
    date: '2026-07-12',
    subtotal: 4500,
    tax: 675,
    discount: 0,
    total: 5175,
    status: 'paid'
  },
  {
    id: 'inv-103',
    invoiceNumber: 'INV-2026-003',
    clientName: 'Sarah Karim',
    clientEmail: 'sarah@karimfashions.com',
    consultantName: 'Ekramul Islam Khandaker',
    serviceName: 'Tax Consultancy & Return Filing',
    date: '2026-07-14',
    subtotal: 5000,
    tax: 750,
    discount: 500,
    total: 5250,
    status: 'due'
  }
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt-001',
    type: AppointmentType.PAID,
    serviceId: 'srv-1',
    consultantId: 'con-1',
    meetingType: MeetingType.PHYSICAL,
    date: '2026-07-16',
    timeSlot: '10:00',
    clientInfo: {
      name: 'Mahmudul Hasan',
      phone: '01712345678',
      email: 'mahmudul@techbd.com',
      companyName: 'TechBD Ltd.',
      address: 'House 45, Road 11, Banani, Dhaka',
      subject: 'New Software Agency Registration',
      description: 'We are starting a new joint venture with UK partners and want to incorporate a Private Limited Company with 3 directors.',
      clientBio: 'TechBD Ltd. is an IT solutions provider specializing in cloud computing, security compliance, and custom software development in Bangladesh. We seek consultation regarding joint venture expansion and regulatory setup.'
    },
    documents: [
      {
        id: 'doc-1',
        name: 'Directors_NIDs.pdf',
        category: DocumentCategory.NID,
        fileSize: '1.2 MB',
        uploadDate: '2026-07-14',
        fileType: 'pdf'
      },
      {
        id: 'doc-2',
        name: 'Company_Draft_Proposal.docx',
        category: DocumentCategory.COMPANY_DOCUMENT,
        fileSize: '450 KB',
        uploadDate: '2026-07-14',
        fileType: 'docx'
      }
    ],
    status: AppointmentStatus.CONFIRMED,
    paymentDetails: {
      gateway: 'bKash',
      amount: 16250,
      transactionId: 'BKX20260714A99',
      paymentDate: '2026-07-14',
      status: 'success'
    },
    invoiceId: 'inv-101'
  },
  {
    id: 'apt-002',
    type: AppointmentType.FREE,
    serviceId: 'srv-3',
    consultantId: 'con-2',
    meetingType: MeetingType.VIDEO,
    date: '2026-07-16',
    timeSlot: '11:00',
    clientInfo: {
      name: 'Tariqul Islam',
      phone: '01887654321',
      email: 'tariq@gmail.com',
      companyName: '',
      address: 'Dhanmondi, Dhaka',
      subject: 'Personal Income Tax Return Help',
      description: 'I need basic advice on whether my source of freelancing income is taxable this year under the new budget.'
    },
    documents: [],
    status: AppointmentStatus.PENDING
  },
  {
    id: 'apt-003',
    type: AppointmentType.PAID,
    serviceId: 'srv-4',
    consultantId: 'con-2',
    meetingType: MeetingType.VIDEO,
    date: '2026-07-17',
    timeSlot: '14:30',
    clientInfo: {
      name: 'Niaz Morshed',
      phone: '01911223344',
      email: 'niaz@morshedretail.com',
      companyName: 'Morshed Retail Trading',
      address: 'Uttara Sector 4, Dhaka',
      subject: 'VAT Exemption and Calculation Support',
      description: 'We import clothing accessories. Need VAT guidance on domestic distribution sales tax exemptions.'
    },
    documents: [
      {
        id: 'doc-3',
        name: 'BIN_Certificate.jpg',
        category: DocumentCategory.COMPANY_DOCUMENT,
        fileSize: '800 KB',
        uploadDate: '2026-07-12',
        fileType: 'jpg'
      }
    ],
    status: AppointmentStatus.CONFIRMED,
    paymentDetails: {
      gateway: 'SSLCommerz',
      amount: 5175,
      transactionId: 'SSLCOM99238327',
      paymentDate: '2026-07-12',
      status: 'success'
    },
    invoiceId: 'inv-102'
  },
  {
    id: 'apt-004',
    type: AppointmentType.FREE,
    serviceId: 'srv-2',
    consultantId: 'con-3',
    meetingType: MeetingType.PHONE,
    date: '2026-07-15',
    timeSlot: '14:00', // Completed today
    clientInfo: {
      name: 'Rashedul Bari',
      phone: '01511122233',
      email: 'rashed@sweetshub.com',
      companyName: 'Sweets Hub Bangladesh',
      address: 'Mirpur, Dhaka',
      subject: 'Logo Trademark Feasibility',
      description: 'We have a brand name Sweets Hub and want to check if a trademark can be obtained for this logo.'
    },
    documents: [],
    status: AppointmentStatus.COMPLETED,
    consultationNotes: 'Reviewed their Sweet Hub brand. Recommended adding a unique graphical element since Sweets Hub is slightly descriptive. Scheduled follow-up paid registration meeting.',
    convertedToPaid: false
  },
  {
    id: 'apt-005',
    type: AppointmentType.PAID,
    serviceId: 'srv-3',
    consultantId: 'con-2',
    meetingType: MeetingType.PHYSICAL,
    date: '2026-07-20',
    timeSlot: '12:00',
    clientInfo: {
      name: 'Sarah Karim',
      phone: '01681234567',
      email: 'sarah@karimfashions.com',
      companyName: 'Karim Fashions Ltd.',
      address: 'Tejgaon I/A, Dhaka',
      subject: 'Corporate Audit 2025 Filing Guidance',
      description: 'Preparing the audit file for NBR. Need professional FCA review to avoid tax penalties.'
    },
    documents: [
      {
        id: 'doc-4',
        name: 'Trial_Balance_Draft.xlsx',
        category: DocumentCategory.TAX_FILE,
        fileSize: '4.5 MB',
        uploadDate: '2026-07-14',
        fileType: 'xlsx'
      }
    ],
    status: AppointmentStatus.WAITING_PAYMENT,
    invoiceId: 'inv-103'
  },
  {
    id: 'apt-006',
    type: AppointmentType.FREE,
    serviceId: 'srv-6',
    consultantId: 'con-4',
    meetingType: MeetingType.VIDEO,
    date: '2026-07-15',
    timeSlot: '10:30', // Completed today
    clientInfo: {
      name: 'Ziaul Hoque',
      phone: '01799887766',
      email: 'ziaul@foodies.com',
      companyName: 'Foodies BD',
      address: 'Gulshan 2, Dhaka',
      subject: 'Trade License & Fire Clearance Help',
      description: 'Setting up a commercial kitchen. Need to know standard BDT licensing costs.'
    },
    documents: [],
    status: AppointmentStatus.COMPLETED,
    consultationNotes: 'Provided general BDT and licensing guidelines. Ziaul was interested in the full turnkey corporate licensing service. Converted this discussion into a Paid Appointment request.',
    convertedToPaid: true
  }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'log-1',
    timestamp: '2026-07-15T09:00:15',
    user: 'System',
    role: 'system',
    action: 'Daily Backup Completed',
    details: 'Incremental snapshot of client records, invoices, and documents database successfully backed up to secure off-site server.'
  },
  {
    id: 'log-2',
    timestamp: '2026-07-15T10:35:00',
    user: 'Zohir Uddin',
    role: 'consultant',
    action: 'Appointment Status Changed',
    details: 'Appointment apt-006 marked as COMPLETED. Added consultation notes.'
  },
  {
    id: 'log-3',
    timestamp: '2026-07-15T11:45:12',
    user: 'Admin',
    role: 'admin',
    action: 'System Settings Updated',
    details: 'Free session duration set to 30 mins. Max free slots per day adjusted to 5.'
  },
  {
    id: 'log-4',
    timestamp: '2026-07-15T13:02:18',
    user: 'Advocate Anamul Haque',
    role: 'consultant',
    action: 'Schedule Modified',
    details: 'Added custom vacation dates from August 10 to August 15, 2026.'
  }
];
