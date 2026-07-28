export interface BlogPost {
  id: number;
  title: string;
  category: string;
  customImages?: string[];
  images: string[]; // Processed images
  intro: string;
  guidelines: string;
  deadlines: string;
  rates: string;
  documents: string;
  process: string[];
  caseStudy?: string;
  penalties: string;
  date: string;
  author: string;
  readTime: string;
  tags: string[];
  bengali?: {
    title: string;
    intro: string;
    guidelines: string;
    deadlines: string;
    rates: string;
    documents: string;
    process: string[];
    caseStudy?: string;
    penalties: string;
  };
  // Optional extra fields found in some posts
  taxRatesComparison?: any[];
  calculationStepByStep?: any[];
  infographic?: string;
  penaltiesTable?: any[];
  imageCaption?: string;
  secondaryImageCaption?: string;
}

export interface Author {
  name: string;
  position: string;
  bio: string;
  img: string;
  linkedin?: string;
  facebook?: string;
  email?: string;
}
