export interface CompanyEntity {
  name: string;
  maps: string;
  logo?: string;
  pic?: string;
  address: string;
  area: string;
  category: string;
  info: string;
}

export interface CategoryTheme {
  hue: number;
  gradient: string;
  badgeBg: string;
  badgeBorder: string;
  cover: string;
  svgIcon: string;
}

export const CATEGORY_THEMES: Record<string, CategoryTheme> = {
  "Tech & AI": {
    hue: 215,
    gradient: "from-blue-600 to-indigo-700",
    badgeBg: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    badgeBorder: "border-blue-500/30",
    cover: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80",
    svgIcon: "M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6zm3 4a1 1 0 0 0 0 2h1v1a1 1 0 1 0 2 0v-1h2v1a1 1 0 1 0 2 0v-1h1a1 1 0 1 0 0-2h-1V8a1 1 0 1 0-2 0v1h-2V8a1 1 0 1 0-2 0v1H7zm3 1h2v2h-2v-2z"
  },
  "Aviation": {
    hue: 198,
    gradient: "from-sky-500 to-cyan-700",
    badgeBg: "bg-sky-500/10 text-sky-400 border-sky-500/20",
    badgeBorder: "border-sky-500/30",
    cover: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=600&q=80",
    svgIcon: "M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"
  },
  "Agro & Farming": {
    hue: 142,
    gradient: "from-emerald-600 to-teal-800",
    badgeBg: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    badgeBorder: "border-emerald-500/30",
    cover: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=600&q=80",
    svgIcon: "M12 3C6.5 3 2 6.5 2 12c0 3.58 2.5 7.55 7 8.7V17c-1.5 0-3-1-3-2.5 0-1.5 1.5-2.5 3-2.5v-2c-2.5 0-5 1.8-5 4.5 0 2.6 2 4.7 4.7 4.9.4.1.8.1 1.3.1 5.5 0 10-3.5 10-9 0-5.5-4.5-9-10-9zm1 8.5c0 1.5-1.5 2.5-3 2.5V12c1.5 0 3-1 3-2.5V7c3 1 5 3.5 5 5 0 1.5-1.5 2.5-3 2.5v-3z"
  },
  "Textiles & Fashion": {
    hue: 330,
    gradient: "from-pink-600 to-rose-700",
    badgeBg: "bg-pink-500/10 text-pink-400 border-pink-500/20",
    badgeBorder: "border-pink-500/30",
    cover: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=600&q=80",
    svgIcon: "M16 2l4 4-2 2-3-3v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7L2 10 0 8l4-4 4 4-1.5 1.5L8 11V4a2 2 0 0 1 2-2h6zm-2 9H8v7h6v-7z"
  },
  "Steel & Heavy Industry": {
    hue: 24,
    gradient: "from-amber-600 to-orange-700",
    badgeBg: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    badgeBorder: "border-amber-500/30",
    cover: "https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=600&q=80",
    svgIcon: "M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54A.48.48 0 0 0 13.9 2h-3.8c-.24 0-.45.17-.48.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.47a.48.48 0 0 0 .12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.8c.24 0 .45-.17.48-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32a.49.49 0 0 0-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"
  },
  "Shipping & Logistics": {
    hue: 200,
    gradient: "from-cyan-600 to-blue-800",
    badgeBg: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    badgeBorder: "border-cyan-500/30",
    cover: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=600&q=80",
    svgIcon: "M20 21c-1.39 0-2.78-.47-4-1.32-2.44 1.71-5.56 1.71-8 0C6.78 20.53 5.39 21 4 21H2v2h2c1.38 0 2.74-.35 4-.99 2.52 1.29 5.48 1.29 8 0 1.26.65 2.62.99 4 .99h2v-2h-2zM3.95 19H4c1.6 0 3.02-.88 4-2 .98 1.12 2.4 2 4 2s3.02-.88 4-2c.98 1.12 2.4 2 4 2h.05l1.89-6.68c.08-.26.06-.54-.06-.78s-.33-.42-.6-.47L20 11V5c0-1.1-.9-2-2-2h-3V1h-2v2h-2V1H9v2H6c-1.1 0-2 .9-2 2v6l-1.28.27c-.27.06-.49.23-.6.47-.12.24-.14.52-.06.78L3.95 19zM6 5h12v6.4l-6-1.2-6 1.2V5z"
  },
  "Energy & Power": {
    hue: 45,
    gradient: "from-yellow-500 to-amber-700",
    badgeBg: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    badgeBorder: "border-yellow-500/30",
    cover: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=600&q=80",
    svgIcon: "M11 21h-1l1-7H7.5c-.88 0-.33-.75-.31-.78C8.48 10.94 10.42 7.54 13.01 3h1l-1 7h3.5c.66 0 .8.55.6.86L11 21z"
  },
  "Healthcare & Biotech": {
    hue: 168,
    gradient: "from-teal-600 to-emerald-700",
    badgeBg: "bg-teal-500/10 text-teal-400 border-teal-500/20",
    badgeBorder: "border-teal-500/30",
    cover: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=600&q=80",
    svgIcon: "M19 10.5h-4.5V6a1.5 1.5 0 0 0-3 0v4.5H7a1.5 1.5 0 0 0 0 3h4.5V18a1.5 1.5 0 0 0 3 0v-4.5H19a1.5 1.5 0 0 0 0-3z"
  },
  "Real Estate & Construction": {
    hue: 260,
    gradient: "from-purple-600 to-indigo-800",
    badgeBg: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    badgeBorder: "border-purple-500/30",
    cover: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80",
    svgIcon: "M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3zm0 3.8l5 4.5V18h-2v-6H9v6H7v-6.7l5-4.5z"
  },
  "Food & Beverage": {
    hue: 15,
    gradient: "from-orange-600 to-red-700",
    badgeBg: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    badgeBorder: "border-orange-500/30",
    cover: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80",
    svgIcon: "M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z"
  },
  "Media & Creative": {
    hue: 285,
    gradient: "from-fuchsia-600 to-purple-800",
    badgeBg: "bg-fuchsia-500/10 text-fuchsia-400 border-fuchsia-500/20",
    badgeBorder: "border-fuchsia-500/30",
    cover: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=600&q=80",
    svgIcon: "M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z"
  },
  "Consulting & Services": {
    hue: 220,
    gradient: "from-blue-600 to-slate-800",
    badgeBg: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    badgeBorder: "border-blue-500/30",
    cover: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80",
    svgIcon: "M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z"
  },
  "Commerce": {
    hue: 210,
    gradient: "from-blue-600 to-slate-700",
    badgeBg: "bg-slate-500/10 text-slate-400 border-slate-500/20",
    badgeBorder: "border-slate-500/30",
    cover: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80",
    svgIcon: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"
  }
};

export const AREA_COVERS: Record<string, string> = {
  "Gulshan": "https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=600&q=80",
  "Banani": "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80",
  "Uttara": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80",
  "Motijheel": "https://images.unsplash.com/photo-1444723121867-7a241cacace9?auto=format&fit=crop&w=600&q=80",
  "Dhanmondi": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80",
  "Bashundhara": "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80"
};

export const companiesData: CompanyEntity[] = [
  {
    name: "AC DUCT STAINLESS STEEL TRADING COMPANY LTD",
    maps: "https://www.google.com/maps/search/?api=1&query=AC+DUCT+STAINLESS+STEEL+TRADING+COMPANY+LTD%2C+28%2F1%2FC%2C+Toyenbee+Circular+Road%2C+%283rd+Floor%29%2C+Motijheel+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "28/1/C, Toyenbee Circular Road, (3rd Floor), Motijheel , Dhaka",
    area: "Motijheel",
    category: "Steel & Heavy Industry",
    info: "Newly incorporated private limited company (Dec 2025) registered in Motijheel, Dhaka, focused on AC duct and stainless steel trading."
  },
  {
    name: "ACNOVA AGRO INDUSTRIES LTD",
    maps: "https://www.google.com/maps/search/?api=1&query=ACNOVA+AGRO+INDUSTRIES+LTD%2C+119%2C+Udyan+School+Road%2C+Mollartek%2C+Dakshinkhan%2C+Uttara%2C+Dhaka-1230%2C+Bangladesh.+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "119, Udyan School Road, Mollartek, Dakshinkhan, Uttara, Dhaka-1230, Bangladesh. , Dhaka",
    area: "Uttara",
    category: "Agro & Farming",
    info: "Agro-industrial company incorporated in Feb 2023 in Uttara, Dhaka, engaged in agricultural production, poultry/dairy farming, fish hatchery, and agro-product distribution (associated with Acnova Limited in Uttara)."
  },
  {
    name: "ACQUIRE INTERNATIONAL LIMITED",
    maps: "https://www.google.com/maps/search/?api=1&query=ACQUIRE+INTERNATIONAL+LIMITED%2C+H-1433%2C+Road-6%2FA%2C+Sec+-+05%2C+Uttara+West%2C+Dhaka%2C+PO+%3A+1230+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "H-1433, Road-6/A, Sec - 05, Uttara West, Dhaka, PO : 1230 , Dhaka",
    area: "Uttara",
    category: "Commerce",
    info: "Commercial import/export and trading company registered in Uttara/Turag, Dhaka (Dec 2024), appearing in international shipment and trade registries."
  },
  {
    name: "Aesthetic Clothings Ltd",
    maps: "https://www.google.com/maps/search/?api=1&query=Aesthetic+Clothings+Ltd%2C+Building+-25%2C+%28level-5%29%2C+Sonargoan+janapath%2C+sector-12%2C+Uttara%2C+Dhaka-1230+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "Building -25, (level-5), Sonargoan janapath, sector-12, Uttara, Dhaka-1230 , Dhaka",
    area: "Uttara",
    category: "Textiles & Fashion",
    info: "Apparel and clothing company incorporated in Nov 2024 at Sonargaon Janapath, Sector-12, Uttara, Dhaka with no independent website indexed yet."
  },
  {
    name: "Agronochain Ltd",
    maps: "https://www.google.com/maps/search/?api=1&query=Agronochain+Ltd%2C+310%2F1%2C+Road+-+6%2C+Block-E%2C+Bashundhara%2C+PO-+301%2F1+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "310/1, Road - 6, Block-E, Bashundhara, PO- 301/1 , Dhaka",
    area: "Bashundhara",
    category: "Agro & Farming",
    info: "Agri-tech and agricultural supply chain company based in Bashundhara R/A, Dhaka (incorporated May 2024)."
  },
  {
    name: "AJGAR MOLLA SERVICE COMPANY LTD",
    maps: "https://www.google.com/maps/search/?api=1&query=AJGAR+MOLLA+SERVICE+COMPANY+LTD%2C+55%2C+Purana+Palton%2C+Azad+Center%2C+Dhaka%2C+PO+%3A+1000+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "55, Purana Palton, Azad Center, Dhaka, PO : 1000 , Dhaka",
    area: "Purana Paltan",
    category: "Consulting & Services",
    info: "Service-oriented private limited company incorporated in Jan 2025 at Azad Center, Purana Paltan, Dhaka with no public web footprint."
  },
  {
    name: "Akib Universal Industries Ltd",
    maps: "https://www.google.com/maps/search/?api=1&query=Akib+Universal+Industries+Ltd%2C+55%2C+Green+Road%2C+Dhanmondi%2C+Dhaka+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "55, Green Road, Dhanmondi, Dhaka , Dhaka",
    area: "Dhanmondi",
    category: "Commerce",
    info: "Industrial enterprise incorporated in Nov 2024 on Green Road, Dhanmondi, Dhaka, associated with Director Adnan Akib in professional media profiles."
  },
  {
    name: "Al Zara Iron Company Ltd",
    maps: "https://www.google.com/maps/search/?api=1&query=Al+Zara+Iron+Company+Ltd%2C+42%2C+Gulshan+Avenue%2C+Gulshan-1%2C+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "42, Gulshan Avenue, Gulshan-1, , Dhaka",
    area: "Gulshan",
    category: "Steel & Heavy Industry",
    info: "Iron and metal trading/manufacturing company incorporated in Dec 2024 at Gulshan Avenue, Gulshan-1, Dhaka with no dedicated online presence."
  },
  {
    name: "Al-Burroj (pvt) Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=Al-Burroj+%28pvt%29+Limited%2C+2023%2C+Monshi+Bari%2C+Abdus+Sobahan+Dali+Road%2C+Soilaid%2C+vatara%2C+Dhaka-1229+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "2023, Monshi Bari, Abdus Sobahan Dali Road, Soilaid, vatara, Dhaka-1229 , Dhaka",
    area: "Dhaka",
    category: "Commerce",
    info: "Private limited company incorporated in Jan 2024 in Vatara, Dhaka; closely named Al-Burooj International operates in Dhaka as a recruiting and export-import agency."
  },
  {
    name: "American Pilot Academy Ltd",
    maps: "https://www.google.com/maps/search/?api=1&query=American+Pilot+Academy+Ltd%2C+44%2C+Progoti+Shoroni+%289th+Floor%29%2C+Baridhara%2C+J+Block%2C+Dhaka+%2C+Dhaka",
    logo: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=300&q=80",
    pic: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80",
    address: "44, Progoti Shoroni (9th Floor), Baridhara, J Block, Dhaka , Dhaka",
    area: "Baridhara",
    category: "Aviation",
    info: "Aviation training consultancy/academy entity incorporated in Nov 2024 at Progoti Shoroni, Baridhara, Dhaka, with no official website published online."
  },
  {
    name: "Anan Textile Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=Anan+Textile+Limited%2C+House%3A+33%2C+Road%3A+07%2C+Sector-13%2C+Uttara+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "House: 33, Road: 07, Sector-13, Uttara , Dhaka",
    area: "Uttara",
    category: "Textiles & Fashion",
    info: "Textile and fabric company incorporated in Nov 2024 in Sector-13, Uttara, Dhaka (with namesake Anan Textile / AnanTex listed in BTMA directories as a woven fabric manufacturer)."
  },
  {
    name: "ANTARCTICA SHIPPING LINES LTD",
    maps: "https://www.google.com/maps/search/?api=1&query=ANTARCTICA+SHIPPING+LINES+LTD%2C+5TH+FLOOR+%2CPLOT+660%2C+RUSTOM+MOLLA+PARA%2C+MIDDLE+BADDA%2C+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "5TH FLOOR ,PLOT 660, RUSTOM MOLLA PARA, MIDDLE BADDA, , Dhaka",
    area: "Badda",
    category: "Shipping & Logistics",
    info: "Newly incorporated shipping and maritime logistics company (Feb 2026) located in Middle Badda, Dhaka, with no public web footprint yet."
  },
  {
    name: "APICAL TEXTILE LIMITED",
    maps: "https://www.google.com/maps/search/?api=1&query=APICAL+TEXTILE+LIMITED%2C+House+No.+236%2F3%2C+Road-+Free+School+Street+Kathal+Bagan+North+P.O.-New+Market-1205%2C+Dhanmondi%2C+Dhaka+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "House No. 236/3, Road- Free School Street Kathal Bagan North P.O.-New Market-1205, Dhanmondi, Dhaka , Dhaka",
    area: "Dhanmondi",
    category: "Textiles & Fashion",
    info: "Textile company incorporated in Mar 2024 at Free School Street, Dhanmondi, Dhaka; related entity Apical Industries Ltd is listed in BGMEA directories."
  },
  {
    name: "Arab Eye Company Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=Arab+Eye+Company+Limited%2C+Holding%3A+437%2C+Road-17%2C+Block-D%2C+Boshundhara%2C-+1212+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "Holding: 437, Road-17, Block-D, Boshundhara,- 1212 , Dhaka",
    area: "Bashundhara",
    category: "Commerce",
    info: "Private limited company incorporated in Dec 2024 in Block-D, Bashundhara, Dhaka, with no active website or public directory listing."
  },
  {
    name: "ARAF MAHIRA SERVICE OPC",
    maps: "https://www.google.com/maps/search/?api=1&query=ARAF+MAHIRA+SERVICE+OPC%2C+144%2C+Green+Road%2C+Shere-Bangla-Nagor%2C+Dhaka-1215+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "144, Green Road, Shere-Bangla-Nagor, Dhaka-1215 , Dhaka",
    area: "Green Road",
    category: "Consulting & Services",
    info: "One Person Company (OPC) providing commercial services, incorporated in Nov 2024 at 144 Green Road, Dhaka, with no public online presence."
  },
  {
    name: "Ash Resources Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=Ash+Resources+Limited%2C+G-5%2C+bti+Centara+Grand%2C+144-144%2F1%2C+Green+Road%2C+1215+Dhaka+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "G-5, bti Centara Grand, 144-144/1, Green Road, 1215 Dhaka , Dhaka",
    area: "Green Road",
    category: "Commerce",
    info: "Private limited company incorporated in Jun 2025 at bti Centara Grand, Green Road, Dhaka, with no indexed website or public contact records."
  },
  {
    name: "August Zoe Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=August+Zoe+Limited%2C+House+19+%26+20%2C+Road+113%2C+4th+floor+%2C+Gulshan+-2+%2C+Dhaka+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "House 19 & 20, Road 113, 4th floor , Gulshan -2 , Dhaka , Dhaka",
    area: "Gulshan",
    category: "Commerce",
    info: "Multi-brand fashion, apparel, and lifestyle retailer ('The August Zoe' / 'The August') operating at Road 113, Gulshan-2, Dhaka (incorporated Dec 2022)."
  },
  {
    name: "AURA Vision Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=AURA+Vision+Limited%2C+House+No.+43%2C+1st+Floor%2C+Road+No.+11%2C+Block+E%2C+Niketan+Housing+Society%2C+Gulshan%2C+Dhaka+-+1212+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "House No. 43, 1st Floor, Road No. 11, Block E, Niketan Housing Society, Gulshan, Dhaka - 1212 , Dhaka",
    area: "Gulshan",
    category: "Media & Creative",
    info: "Advertising, event activation, and media agency incorporated in Sep 2025 in Niketan Housing Society, Gulshan, Dhaka."
  },
  {
    name: "Aurex Global Trading and Contracting OPC",
    maps: "https://www.google.com/maps/search/?api=1&query=Aurex+Global+Trading+and+Contracting+OPC%2C+178%2F+Green+Road%2C-1215+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "178/ Green Road,-1215 , Dhaka",
    area: "Green Road",
    category: "Real Estate & Construction",
    info: "Newly incorporated One Person Company (Dec 2025) registered at 178 Green Road, Dhaka-1215, engaged in general trading and contracting services."
  },
  {
    name: "Bangladesh Machine Learning Institute Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=Bangladesh+Machine+Learning+Institute+Limited%2C+310%2F1%2C+Road+-+6%2C+Block-E%2C+Bashundhara%2C+Dhaka+-+301%2F1+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "310/1, Road - 6, Block-E, Bashundhara, Dhaka - 301/1 , Dhaka",
    area: "Bashundhara",
    category: "Tech & AI",
    info: "AI and machine learning research and training initiative incorporated in April 2024 in Bashundhara R/A, Dhaka, associated with ML researchers Riashat Islam and KM Nafiul Akbar."
  },
  {
    name: "BIN JAMAL INTERNATIONAL TRADING OPC",
    maps: "https://www.google.com/maps/search/?api=1&query=BIN+JAMAL+INTERNATIONAL+TRADING+OPC%2C+143%2C+Green+Road%2C+Dhaka-1215+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "143, Green Road, Dhaka-1215 , Dhaka",
    area: "Green Road",
    category: "Consulting & Services",
    info: "One Person Company incorporated in January 2025 at 143 Green Road, Dhaka by director Riaz Uddin, who also has a matching UK Companies House registration under Bin Jamal International Trading Ltd."
  },
  {
    name: "Bin Molla Trading Company Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=Bin+Molla+Trading+Company+Limited%2C+Meherba+Plaza%2C+33%2C+Topkhana+Road%2C+Purana+Paltan%2C1000+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "Meherba Plaza, 33, Topkhana Road, Purana Paltan,1000 , Dhaka",
    area: "Purana Paltan",
    category: "Consulting & Services",
    info: "Private trading company incorporated in November 2024 and located at Meherba Plaza, 33 Topkhana Road, Purana Paltan, Dhaka-1000, with no public online footprint."
  },
  {
    name: "Bright Steel Structure & Construction Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=Bright+Steel+Structure+%26+Construction+Limited%2C+House-149%2F42%2C+Khanka+Sharif+Road%2C+North+Badda%2C+Badda%2C-1212+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "House-149/42, Khanka Sharif Road, North Badda, Badda,-1212 , Dhaka",
    area: "Badda",
    category: "Steel & Heavy Industry",
    info: "Construction and engineering firm in North Badda, Dhaka specializing in prefabricated steel buildings, industrial warehouses, aircraft hangars, structural steel detailing, and civil construction."
  },
  {
    name: "Century Sourcing Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=Century+Sourcing+Limited%2C+G-5%2C+bti+Centara+Grand%2C+144.+144%2F1%2C+Green+Road%2C+Dhaka-1215%2C+Bangladesh.+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "G-5, bti Centara Grand, 144. 144/1, Green Road, Dhaka-1215, Bangladesh. , Dhaka",
    area: "Green Road",
    category: "Consulting & Services",
    info: "Apparel manufacturing and garment sourcing company in Dhaka (registered at Green Road, operational office in DOHS Baridhara) offering end-to-end garment design, sampling, production management, and quality assurance for global fashion brands."
  },
  {
    name: "Citadel Heights Properties limited",
    maps: "https://www.google.com/maps/search/?api=1&query=Citadel+Heights+Properties+limited%2C+Rupayan+P%26+F+Square%2C+Flat+No%3A+D12%2C+62%2F5%2FE+North+Kalsi%2CPallabi%2C+-1216.+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "Rupayan P& F Square, Flat No: D12, 62/5/E North Kalsi,Pallabi, -1216. , Dhaka",
    area: "Mirpur",
    category: "Real Estate & Construction",
    info: "Real estate and property company incorporated in November 2025 at Rupayan P&F Square, North Kalsi, Pallabi, Dhaka-1216, with no active public web presence."
  },
  {
    name: "Code 19 Ltd",
    maps: "https://www.google.com/maps/search/?api=1&query=Code+19+Ltd%2C+G-5%2C+bti+Centara+Grand%2C+144.+144%2F1+Green+Road%2C+Dhaka-1215%2C+Bangladesh.+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "G-5, bti Centara Grand, 144. 144/1 Green Road, Dhaka-1215, Bangladesh. , Dhaka",
    area: "Green Road",
    category: "Tech & AI",
    info: "Technology and IoT solutions provider (operating in Dhaka at Mirpur DOHS and registered at Green Road) offering industrial automation software (Code RMG, Code Pharma), custom software development, and STEM/Arduino education."
  },
  {
    name: "Crown Energy Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=Crown+Energy+Limited%2C+Kaderia+Tower%2C+Plot+%23+J-28%2F8%2C+B%2C+Mohakhali+C%2FA%2C+Bir+Uttam+A+K+Khandakar+Rd%2C+Banani%2C+Dhaka%2C+PO%3A+1212+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "Kaderia Tower, Plot # J-28/8, B, Mohakhali C/A, Bir Uttam A K Khandakar Rd, Banani, Dhaka, PO: 1212 , Dhaka",
    area: "Banani",
    category: "Energy & Power",
    info: "Energy sector company incorporated in January 2025 and registered at Kaderia Tower, Mohakhali C/A, Banani, Dhaka-1212, with no dedicated public website or online listings."
  },
  {
    name: "DeepBio Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=DeepBio+Limited%2C+132%2F3%2C+Liberty+Shetu%2C+Sheikh+Shaheb+Bazar%2C+Azimpur%2C+Dhaka+1205+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "132/3, Liberty Shetu, Sheikh Shaheb Bazar, Azimpur, Dhaka 1205 , Dhaka",
    area: "Dhaka",
    category: "Healthcare & Biotech",
    info: "Applied computational biology, bioinformatics, and biomolecular intelligence research startup in Dhaka founded by Md. Jubayer Hossain, focusing on multi-omics data analysis, life sciences AI, and DeepBio Academy."
  },
  {
    name: "DEVNSYS LIMITED",
    maps: "https://www.google.com/maps/search/?api=1&query=DEVNSYS+LIMITED%2C+73%2C+Kakrail%2C+Room+No.+6%2F10%2C+Eastern+Commercial+Complex%2C+Ramna%2C+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "73, Kakrail, Room No. 6/10, Eastern Commercial Complex, Ramna, , Dhaka",
    area: "Kakrail",
    category: "Tech & AI",
    info: "IT services, consulting, and IoT solutions company incorporated in May 2024 at Eastern Commercial Complex, 73 Kakrail, Dhaka, appearing in B2B tech directories."
  },
  {
    name: "Exporic Trade International Ltd",
    maps: "https://www.google.com/maps/search/?api=1&query=Exporic+Trade+International+Ltd%2C+Office+Address-+M+Rahman+market%2C+bandar+steel+road%2C+Muradpur%2C+Madanpur%2C+bandar%2C+%2C+Narayanganj",
    logo: "",
    pic: "",
    address: "Office Address- M Rahman market, bandar steel road, Muradpur, Madanpur, bandar, , Narayanganj",
    area: "Narayanganj",
    category: "Commerce",
    info: "Trading and woodwork/furniture enterprise incorporated in December 2024 in Madanpur, Bandar, Narayanganj, operating online in connection with M.R Door & Furniture for wooden doors and custom furniture."
  },
  {
    name: "Facilitate Expat Overseas Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=Facilitate+Expat+Overseas+Limited%2C+G-5%2C+bti+Centara+Grand%2C+144.+144%2F1+Green+Road%2C+Dhaka-1215%2C+Bangladesh.+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "G-5, bti Centara Grand, 144. 144/1 Green Road, Dhaka-1215, Bangladesh. , Dhaka",
    area: "Green Road",
    category: "Commerce",
    info: "BAIRA-licensed (RL-2533) international manpower recruitment and visa consultancy agency in Dhaka led by MD Rafikul Islam, providing overseas job placement, work permits, and document processing."
  },
  {
    name: "Farmsource Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=Farmsource+Limited%2C+House-539%2C+Road-09%2C+Block-E%2C+Bashundhara+R%2FA%2C+Dhaka+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "House-539, Road-09, Block-E, Bashundhara R/A, Dhaka , Dhaka",
    area: "Bashundhara",
    category: "Agro & Farming",
    info: "Agri-supply and trading company incorporated in February 2024 in Block-E, Bashundhara R/A, Dhaka by Imtiaz Farhan Bin Habib (also associated with agri-tech startup Agronochain)."
  },
  {
    name: "Fomax Industries Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=Fomax+Industries+Limited%2C+3G%2C+3rd+Floor%2C+Sheltech+Renu-Kabir+Tower%2C+Shadhinata+Sharani%2C+North+Badda%2C+Badda-1212+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "3G, 3rd Floor, Sheltech Renu-Kabir Tower, Shadhinata Sharani, North Badda, Badda-1212 , Dhaka",
    area: "Badda",
    category: "Commerce",
    info: "Manufacturing and e-commerce company based in Badda, Dhaka specializing in bedding products, foam sets, mattresses, and comforters."
  },
  {
    name: "FR PET International Company Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=FR+PET+International+Company+Limited%2C+G-5%2C+bti+Centara+Grand%2C+144.+144%2F1+Green+Road%2C+Dhaka-1215%2C+Bangladesh.+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "G-5, bti Centara Grand, 144. 144/1 Green Road, Dhaka-1215, Bangladesh. , Dhaka",
    area: "Green Road",
    category: "Commerce",
    info: "Private company incorporated in June 2023 at bti Centara Grand, Green Road, Dhaka-1215, with contact links to animal welfare/pet care initiatives in Dhaka but no dedicated corporate website."
  },
  {
    name: "GNS Engineering & Services Ltd",
    maps: "https://www.google.com/maps/search/?api=1&query=GNS+Engineering+%26+Services+Ltd%2C+13%2C+Uttara+Housing%2C+Diabari+Main+Road%2C+Ward%3A+53%2C+Nayanagar%2C+Turag%2C+Uttara%2C+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "13, Uttara Housing, Diabari Main Road, Ward: 53, Nayanagar, Turag, Uttara, , Dhaka",
    area: "Uttara",
    category: "Real Estate & Construction",
    info: "Industrial engineering and supply company incorporated in September 2024 in Turag, Uttara, Dhaka, engaged in importing, supplying, and commissioning industrial machinery, VFDs, automation parts, and hardware components."
  },
  {
    name: "GOLDEN GENERAL CONTRACTING COMPANY LIMITED",
    maps: "https://www.google.com/maps/search/?api=1&query=GOLDEN+GENERAL+CONTRACTING+COMPANY+LIMITED%2C+380%2F18%2FB+East+Rampura.+Kunjoban%2C+Dhaka%2C+PO+%3A+1219+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "380/18/B East Rampura. Kunjoban, Dhaka, PO : 1219 , Dhaka",
    area: "Rampura",
    category: "Real Estate & Construction",
    info: "General contracting company incorporated in January 2025 at 380/18/B East Rampura, Kunjoban, Dhaka-1219, with no public online presence."
  },
  {
    name: "GREATER SCAUP LIMITED",
    maps: "https://www.google.com/maps/search/?api=1&query=GREATER+SCAUP+LIMITED%2C+Halim+Master+Market%2C+Plot-29%2C+Shah+Makhdum+Avenue%2C+Sector-14%2C+-1230+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "Halim Master Market, Plot-29, Shah Makhdum Avenue, Sector-14, -1230 , Dhaka",
    area: "Dhaka",
    category: "Commerce",
    info: "Multinational enterprise and service provider with operational ties to Bangladesh, the UAE, Saudi Arabia, and Qatar, specializing in labor supply, recruitment, air ticketing, import/export, e-commerce, and logistics. Registered in Uttara (Sector-14), Dhaka."
  },
  {
    name: "Hamdan Ahmed Modern Operation and Maintenance OPC",
    maps: "https://www.google.com/maps/search/?api=1&query=Hamdan+Ahmed+Modern+Operation+and+Maintenance+OPC%2C+444%2C+Apollo+Link+Road%2C+Dali+Bari%2C+Bashundhara%2C+Vatara%2C-1212+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "444, Apollo Link Road, Dali Bari, Bashundhara, Vatara,-1212 , Dhaka",
    area: "Bashundhara",
    category: "Commerce",
    info: "Newly registered One Person Company (incorporated Jan 2025) based at Apollo Link Road, Bashundhara, Vatara, Dhaka, focused on modern facility operation and maintenance services."
  },
  {
    name: "Heaven Treat Ltd",
    maps: "https://www.google.com/maps/search/?api=1&query=Heaven+Treat+Ltd%2C+House+68%2C+Ground+floor%2C+West+Agargaon%2C+Sher-E-Bangla+Nagar%2C+-1207+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "House 68, Ground floor, West Agargaon, Sher-E-Bangla Nagar, -1207 , Dhaka",
    area: "Dhaka",
    category: "Food & Beverage",
    info: "Private limited company incorporated in October 2024 and located in West Agargaon, Sher-E-Bangla Nagar, Dhaka, with no established public web presence."
  },
  {
    name: "Interior Knowledge Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=Interior+Knowledge+Limited%2C+G-5%2C+bti+Centara+Grand%2C+144.+144%2F1+Green+Road%2C+Dhaka-1215%2C+Bangladesh.+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "G-5, bti Centara Grand, 144. 144/1 Green Road, Dhaka-1215, Bangladesh. , Dhaka",
    area: "Green Road",
    category: "Real Estate & Construction",
    info: "Interior design, consultancy, and architectural firm operating in Dhaka (registered at Green Road with operational listings in Gulshan, Dhaka)."
  },
  {
    name: "Jabir Raisa International Company LTD",
    maps: "https://www.google.com/maps/search/?api=1&query=Jabir+Raisa+International+Company+LTD%2C+H-1433%2C+Road-6%2FA%2C+Sec+-+05%2C+Uttara+West%2C+PO+%3A+1230+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "H-1433, Road-6/A, Sec - 05, Uttara West, PO : 1230 , Dhaka",
    area: "Uttara",
    category: "Commerce",
    info: "Newly incorporated private limited trading and international business company (registered Jan 2025) located in Sector 5, Uttara West, Dhaka."
  },
  {
    name: "Jony San Star Industry Ltd",
    maps: "https://www.google.com/maps/search/?api=1&query=Jony+San+Star+Industry+Ltd%2C+33%2F1+Kalibari+Road%2C+Patgudam%2C+Mymensingh+%2C+Mymensingh",
    logo: "",
    pic: "",
    address: "33/1 Kalibari Road, Patgudam, Mymensingh , Mymensingh",
    area: "Mymensingh",
    category: "Commerce",
    info: "Manufacturing and industrial company based at Kalibari Road, Patgudam, Mymensingh, operating under Jony Group of Industry with a focus on easy bikes, batteries, electronics, and agro products."
  },
  {
    name: "Khalil Ibrahim General Contracting Company Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=Khalil+Ibrahim+General+Contracting+Company+Limited%2C+84%2F1+Mohammadi+Housing+Society%2C+1st+Floor%2C+Road+No.+4%2C+Mohammadpur%2C+Dhaka+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "84/1 Mohammadi Housing Society, 1st Floor, Road No. 4, Mohammadpur, Dhaka , Dhaka",
    area: "Mohammadpur",
    category: "Real Estate & Construction",
    info: "General contracting and construction company incorporated in November 2024 and registered at Mohammadi Housing Society, Mohammadpur, Dhaka."
  },
  {
    name: "Kidoz Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=Kidoz+Limited%2C+Flat+6B%2C+House+59%2C+Road+9A%2C+Dhanmondi+R%2FA%2C+Dhaka.+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "Flat 6B, House 59, Road 9A, Dhanmondi R/A, Dhaka. , Dhaka",
    area: "Dhanmondi",
    category: "Commerce",
    info: "E-commerce and retail company specializing in kids' products, toys, baby care accessories, and school bags in Dhaka (registered in Dhanmondi R/A with retail/e-commerce operations under Kidoz BD in Uttara)."
  },
  {
    name: "KOBA MEDICARE CO. LTD",
    maps: "https://www.google.com/maps/search/?api=1&query=KOBA+MEDICARE+CO.+LTD%2C+House-57%2C+Road-13%2C+Block-E%2C+Banani%2C+Dhaka-1212+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "House-57, Road-13, Block-E, Banani, Dhaka-1212 , Dhaka",
    area: "Banani",
    category: "Healthcare & Biotech",
    info: "Healthcare and medical services company incorporated in March 2024 and located in Block-E, Banani, Dhaka, with Korean-affiliated management (Seo Young Mee)."
  },
  {
    name: "Lantabur International Company Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=Lantabur+International+Company+Limited%2C+House+%23+7%282nd+Floor%29+Road+%23+13%2C+Dhanmondi+R%2FA%2C+1209+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "House # 7(2nd Floor) Road # 13, Dhanmondi R/A, 1209 , Dhaka",
    area: "Dhanmondi",
    category: "Commerce",
    info: "Corporate entity registered in November 2024 in Dhanmondi R/A, Dhaka; shares brand identity with Lantabur Group, a major Bangladeshi textile, spinning, and 100% export-oriented knit apparel conglomerate."
  },
  {
    name: "Laziz Green Foods Bangladesh Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=Laziz+Green+Foods+Bangladesh+Limited%2C+G-5%2C+bti+Centara+Grand%2C+144.+144%2F1+Green+Road%2C+Dhaka-1215%2C+Bangladesh.+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "G-5, bti Centara Grand, 144. 144/1 Green Road, Dhaka-1215, Bangladesh. , Dhaka",
    area: "Green Road",
    category: "Food & Beverage",
    info: "Agro-food and organic food product company in Dhaka (registered at Green Road with operational hub in Ati Bazar, Keraniganj) specializing in pure gawa ghee and traditional natural groceries."
  },
  {
    name: "LumenPro Studio Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=LumenPro+Studio+Limited%2C+H+1%2C+Rd+12%2C+Block-+I%2C+Basundhara+R%2FA+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "H 1, Rd 12, Block- I, Basundhara R/A , Dhaka",
    area: "Bashundhara",
    category: "Media & Creative",
    info: "Architectural and commercial LED lighting solutions provider in Dhaka, associated with global lighting brands such as Ledvance-Osram, with offices in Bashundhara R/A and Mirpur Road."
  },
  {
    name: "LUMINOUS HOMES LIMITED",
    maps: "https://www.google.com/maps/search/?api=1&query=LUMINOUS+HOMES+LIMITED%2C+A%2F14%2C+Bordito+Pallabi%2C+Mirpur%2C+-1216+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "A/14, Bordito Pallabi, Mirpur, -1216 , Dhaka",
    area: "Mirpur",
    category: "Real Estate & Construction",
    info: "Newly registered real estate and residential housing development company located at Bordito Pallabi, Mirpur, Dhaka."
  },
  {
    name: "M.A.R.S. Consultancy Ltd",
    maps: "https://www.google.com/maps/search/?api=1&query=M.A.R.S.+Consultancy+Ltd%2C+House%3A+337%2C+Road%3A+23%2C+DOHS+Mohakhali+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "House: 337, Road: 23, DOHS Mohakhali , Dhaka",
    area: "Mohakhali",
    category: "Consulting & Services",
    info: "Educational and overseas career consultancy firm (operating as MARS Consultancy Firm / MARS Study Abroad) located at House 337, Road 23, Mohakhali DOHS, Dhaka, providing student visa processing and abroad job placement services."
  },
  {
    name: "Millatian Alumni Club PLC",
    maps: "https://www.google.com/maps/search/?api=1&query=Millatian+Alumni+Club+PLC%2C+G-5%2C+bti+Centara+Grand%2C+144.+144%2F1+Green+Road%2C+Dhaka.+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "G-5, bti Centara Grand, 144. 144/1 Green Road, Dhaka. , Dhaka",
    area: "Green Road",
    category: "Consulting & Services",
    info: "Public Limited Company and alumni association network (associated with Ta'mirul Millat Kamil Madrasah Alumni) registered at bti Centara Grand, Green Road, Dhaka, connecting graduates for social and professional events."
  },
  {
    name: "Mina Middle East OPC",
    maps: "https://www.google.com/maps/search/?api=1&query=Mina+Middle+East+OPC%2C+146%2C+Green+Road%2C+1215+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "146, Green Road, 1215 , Dhaka",
    area: "Green Road",
    category: "Commerce",
    info: "Multi-sector EPC (Engineering, Procurement, and Construction), contracting, and industrial services company operating across Saudi Arabia and Bangladesh, with its Dhaka office on Green Road."
  },
  {
    name: "NexiflowAI Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=NexiflowAI+Limited%2C+2%2F2+Pallabi+Main+Road%2C+Mirpur+11-5%2C+Dhaka-1216+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "2/2 Pallabi Main Road, Mirpur 11-5, Dhaka-1216 , Dhaka",
    area: "Mirpur",
    category: "Tech & AI",
    info: "SaaS technology startup based in Dhaka (registered at Pallabi Main Road, Mirpur) specializing in AI-powered customer support, no-code intelligent agents, and automated AI phone call solutions."
  },
  {
    name: "Ocean weave sourcing Ltd",
    maps: "https://www.google.com/maps/search/?api=1&query=Ocean+weave+sourcing+Ltd%2C+Flat-3C%2C+House-303%2C+Maynarbagh%2C+Sadinata%2C+Saroni%2C+North+Badda%2C+Dhaka-1212+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "Flat-3C, House-303, Maynarbagh, Sadinata, Saroni, North Badda, Dhaka-1212 , Dhaka",
    area: "Badda",
    category: "Textiles & Fashion",
    info: "Apparel and garments buying house and manufacturer operating in Dhaka (registered in North Badda with office presence in Uttara)."
  },
  {
    name: "Pen Study Education OPC",
    maps: "https://www.google.com/maps/search/?api=1&query=Pen+Study+Education+OPC%2C+143%2C+Green+Road%2C+Dhaka+-1215+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "143, Green Road, Dhaka -1215 , Dhaka",
    area: "Green Road",
    category: "Consulting & Services",
    info: "Overseas student consultancy service registered as a One Person Company on Green Road, Dhaka, assisting Bangladeshi students with higher education in Lithuania."
  },
  {
    name: "PETROMIN INTERNATIONAL LTD",
    maps: "https://www.google.com/maps/search/?api=1&query=PETROMIN+INTERNATIONAL+LTD%2C+Police+Town+Fullbaria.+Savar+Dhaka%2C+PO%3A+1347+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "Police Town Fullbaria. Savar Dhaka, PO: 1347 , Dhaka",
    area: "Savar",
    category: "Energy & Power",
    info: "Private limited company incorporated in September 2025 based in Police Town Fullbaria, Savar, Dhaka."
  },
  {
    name: "Promise Fashion Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=Promise+Fashion+Limited%2C+Barybari%2C+Koltasuti%2C+BKSP+%281349%29%2C+Ashulia%2C+Savar%2C+Dhaka+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "Barybari, Koltasuti, BKSP (1349), Ashulia, Savar, Dhaka , Dhaka",
    area: "Savar",
    category: "Textiles & Fashion",
    info: "Fashion and apparel company incorporated in November 2024 located at Barybari, Koltasuti, BKSP, Ashulia, Savar, Dhaka."
  },
  {
    name: "RANISHA FASHION LIMITED",
    maps: "https://www.google.com/maps/search/?api=1&query=RANISHA+FASHION+LIMITED%2C+Bangladesh",
    logo: "",
    pic: "",
    address: "Bangladesh",
    area: "Dhaka",
    category: "Textiles & Fashion",
    info: "Manufacturer, supplier, exporter, and importer of readymade garments and garment accessories incorporated in July 2022."
  },
  {
    name: "Razment Bangladesh Ltd",
    maps: "https://www.google.com/maps/search/?api=1&query=Razment+Bangladesh+Ltd%2C+G-5%2C+bti+Centara+Grand%2C+144.+144%2F1+Green+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "G-5, bti Centara Grand, 144. 144/1 Green , Dhaka",
    area: "Dhaka",
    category: "Commerce",
    info: "E-commerce and trading entity incorporated in March 2023 and registered at bti Centara Grand, Green Road, Dhaka."
  },
  {
    name: "Real FBB Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=Real+FBB+Limited%2C+Polashbari%2C+Polashbari%2C+Ashulia%2C+Dhaka%2C+PO%3A+1344+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "Polashbari, Polashbari, Ashulia, Dhaka, PO: 1344 , Dhaka",
    area: "Savar",
    category: "Commerce",
    info: "Private limited company incorporated in June 2024 located in Polashbari, Ashulia, Dhaka."
  },
  {
    name: "RECYCLE GREEN CREATIVE PLUS COMPANY LIMITED",
    maps: "https://www.google.com/maps/search/?api=1&query=RECYCLE+GREEN+CREATIVE+PLUS+COMPANY+LIMITED%2C+380%2F18%2FB%2C+East+Rampura%2C+Kunjoban%2C+Dhaka%2C+PO%3A1219+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "380/18/B, East Rampura, Kunjoban, Dhaka, PO:1219 , Dhaka",
    area: "Rampura",
    category: "Media & Creative",
    info: "Private limited company incorporated in February 2025 based in East Rampura, Kunjoban, Dhaka."
  },
  {
    name: "Rely Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=Rely+Limited%2C+9%2F12%2C+Balashpur+Madhyapara%2C+Sadar%2C+Mymensingh+%2C+Mymensingh",
    logo: "",
    pic: "",
    address: "9/12, Balashpur Madhyapara, Sadar, Mymensingh , Mymensingh",
    area: "Mymensingh",
    category: "Commerce",
    info: "Private limited company incorporated in January 2025 located at Balashpur Madhyapara, Sadar, Mymensingh."
  },
  {
    name: "Research Engineering & Development Consultant Ltd",
    maps: "https://www.google.com/maps/search/?api=1&query=Research+Engineering+%26+Development+Consultant+Ltd%2C+1%2F13%2C+Block+%3A+F%2C+Madrasha+Road%2C+Aziz+Mohollah%2C+Mohammadpur%2C+Dhaka%2C+PO-1207+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "1/13, Block : F, Madrasha Road, Aziz Mohollah, Mohammadpur, Dhaka, PO-1207 , Dhaka",
    area: "Mohammadpur",
    category: "Real Estate & Construction",
    info: "Engineering, consulting, and development firm incorporated in April 2024 and located at Madrasha Road, Aziz Mohollah, Mohammadpur, Dhaka."
  },
  {
    name: "Royel Nirman LTD",
    maps: "https://www.google.com/maps/search/?api=1&query=Royel+Nirman+LTD%2C+147%2FH+%284th+Floor%29%2C+Green+Road%2C+Dhaka-1205+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "147/H (4th Floor), Green Road, Dhaka-1205 , Dhaka",
    area: "Green Road",
    category: "Real Estate & Construction",
    info: "Construction and real estate development company incorporated in January 2025 located at 147/H Green Road, Dhaka."
  },
  {
    name: "SAAD EXIM INTERNATIONAL LTD.",
    maps: "https://www.google.com/maps/search/?api=1&query=SAAD+EXIM+INTERNATIONAL+LTD.%2C+Bangladesh",
    logo: "",
    pic: "",
    address: "Bangladesh",
    area: "Dhaka",
    category: "Consulting & Services",
    info: "Export-import, garment, and real estate development business incorporated in February 2017 with operations in Gazipur, Bangladesh."
  },
  {
    name: "Safa Industrial OPC",
    maps: "https://www.google.com/maps/search/?api=1&query=Safa+Industrial+OPC%2C+House+2%2FC%2C+Road+13%2C+Nikunja+2%2C+Dhaka%2C+Bangladesh+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "House 2/C, Road 13, Nikunja 2, Dhaka, Bangladesh , Dhaka",
    area: "Nikunja",
    category: "Commerce",
    info: "One Person Company (OPC) incorporated in November 2024 located at Road 13, Nikunja 2, Dhaka."
  },
  {
    name: "SFTGO BD Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=SFTGO+BD+Limited%2C+40%2FC+Asad+Avenue%2C+Flat-A4%2C+Mohammadpur%2C+Dhaka-1207%2C+Bangladesh+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "40/C Asad Avenue, Flat-A4, Mohammadpur, Dhaka-1207, Bangladesh , Dhaka",
    area: "Mohammadpur",
    category: "Commerce",
    info: "Bangladesh subsidiary of SFTGO Group (operating apparel sourcing and trading concerns like Eze Source BD), located at Asad Avenue, Mohammadpur, Dhaka."
  },
  {
    name: "Shakib Agrotech Pvt Ltd",
    maps: "https://www.google.com/maps/search/?api=1&query=Shakib+Agrotech+Pvt+Ltd%2C+House-20%2CRoad-10%2CNikunja-2%2C+Khilkhet+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "House-20,Road-10,Nikunja-2, Khilkhet , Dhaka",
    area: "Nikunja",
    category: "Agro & Farming",
    info: "Agricultural technology and agro-farming company based in Nikunja-2, Khilkhet, Dhaka (also operating via shakibagro.com)."
  },
  {
    name: "Slashple Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=Slashple+Limited%2C+144%2C144%2F1+BTI+Centara+Grand%2C+Green+Road%2C+-1215+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "144,144/1 BTI Centara Grand, Green Road, -1215 , Dhaka",
    area: "Green Road",
    category: "Commerce",
    info: "Cybersecurity and technology firm co-founded by M. R. Farabee, registered at BTI Centara Grand, Green Road, Dhaka."
  },
  {
    name: "SOKAL TV COMPANY LTD",
    maps: "https://www.google.com/maps/search/?api=1&query=SOKAL+TV+COMPANY+LTD%2C+Sazeda+Villa%2C+345+Noyapara%2C+%283rd+Floor%29%2C+Kazla+Jatrabari%2C+Dhaka-1236+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "Sazeda Villa, 345 Noyapara, (3rd Floor), Kazla Jatrabari, Dhaka-1236 , Dhaka",
    area: "Jatrabari",
    category: "Media & Creative",
    info: "Local digital media and broadcasting company incorporated in December 2025 located at Noyapara, Kazla, Jatrabari, Dhaka (active on Facebook as Sokal TV)."
  },
  {
    name: "STARNATION POWER INDUSTRY LTD",
    maps: "https://www.google.com/maps/search/?api=1&query=STARNATION+POWER+INDUSTRY+LTD%2C+47%2F1+Bonogram+Lane+Wari%2C+Dhaka+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "47/1 Bonogram Lane Wari, Dhaka , Dhaka",
    area: "Wari",
    category: "Energy & Power",
    info: "Newly incorporated power/industrial company (Reg No. C-200973, March 2025) registered at 47/1 Bonogram Lane, Wari, Dhaka with no active public web presence."
  },
  {
    name: "Suffa Developers and Properties Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=Suffa+Developers+and+Properties+Limited%2C+193%2C+Steel+Building%2C+Fakirapool%2C+Motijeel%2C+-1000+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "193, Steel Building, Fakirapool, Motijeel, -1000 , Dhaka",
    area: "Motijheel",
    category: "Real Estate & Construction",
    info: "Real estate and property development company registered in Motijheel/Naya Paltan, Dhaka (Reg No. C-203292, July 2025), appearing in local business directory listings."
  },
  {
    name: "Sun Fibre Ind Ltd",
    maps: "https://www.google.com/maps/search/?api=1&query=Sun+Fibre+Ind+Ltd%2C+H+9%2F1%2C+Road+4%2FA+%2C+Dhanmondi+1209+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "H 9/1, Road 4/A , Dhanmondi 1209 , Dhaka",
    area: "Dhanmondi",
    category: "Textiles & Fashion",
    info: "Manufacturer of polyester staple fiber (PSF) from recyclable plastic materials, with corporate offices in Dhanmondi, Dhaka."
  },
  {
    name: "SurveyRadar Ltd",
    maps: "https://www.google.com/maps/search/?api=1&query=SurveyRadar+Ltd%2C+8%2FA%2C+Rose+View+Tower%2C+88%2F1%2C+E-2%2C+Barantek%2C+Balughat%2C+Dhaka+Cantonment%2C+Pallabi%2C+Dhaka-1216.+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "8/A, Rose View Tower, 88/1, E-2, Barantek, Balughat, Dhaka Cantonment, Pallabi, Dhaka-1216. , Dhaka",
    area: "Mirpur",
    category: "Commerce",
    info: "Dhaka-based research and survey solutions company operating from Green Road and Pallabi, Dhaka."
  },
  {
    name: "TechMinds LTD",
    maps: "https://www.google.com/maps/search/?api=1&query=TechMinds+LTD%2C+House+%23+267%2C+East+Mohammadbagh%2C+Kadomtoly%2C+Rayerbagh+Dhaka+-+1362+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "House # 267, East Mohammadbagh, Kadomtoly, Rayerbagh Dhaka - 1362 , Dhaka",
    area: "Dhaka",
    category: "Tech & AI",
    info: "IT services, BPO, and digital solutions company in Dhaka (with a retail/computer solutions presence also operating at techminds.com.bd in Multiplan Center, Elephant Road)."
  },
  {
    name: "TechXcellence Ltd",
    maps: "https://www.google.com/maps/search/?api=1&query=TechXcellence+Ltd%2C+20%2F2%2C+Kalicharan+Saha+Road%2C+Sutrapur%2C%2C+Gandaria%2C+Dhaka%2C+PO+%3A+1204+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "20/2, Kalicharan Saha Road, Sutrapur,, Gandaria, Dhaka, PO : 1204 , Dhaka",
    area: "Dhaka",
    category: "Tech & AI",
    info: "Private limited company incorporated in December 2024 (Reg No. C-199110) at 20/2 Kalicharan Saha Road, Sutrapur/Gandaria, Dhaka, with no public website or directory footprint yet."
  },
  {
    name: "Unity Concrete Bricks Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=Unity+Concrete+Bricks+Limited%2C+Village%3A+Sadipur%2C+Post+Office%3A+Baitul+Aman+Polytechnical%2C+Faridpur+Sadar%2C+Faridpur%2C+PO%3A+7800+%2C+Faridpur",
    logo: "",
    pic: "",
    address: "Village: Sadipur, Post Office: Baitul Aman Polytechnical, Faridpur Sadar, Faridpur, PO: 7800 , Faridpur",
    area: "Faridpur",
    category: "Steel & Heavy Industry",
    info: "Concrete block and eco-friendly brick manufacturing company located in Sadipur/Talma, Faridpur, Bangladesh (active on Facebook and partner listing on axisenergybd.com)."
  },
  {
    name: "UNUS VISION OPC",
    maps: "https://www.google.com/maps/search/?api=1&query=UNUS+VISION+OPC%2C+144%2C+Green+Road%2C-1215+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "144, Green Road,-1215 , Dhaka",
    area: "Green Road",
    category: "Media & Creative",
    info: "One Person Company (OPC) incorporated in July 2025 (Reg No. C-203313) at 144 Green Road, Dhaka, with no public online footprint."
  },
  {
    name: "Urtrip Xpert Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=Urtrip+Xpert+Limited%2C+G-5%2C+bti+Centara+Grand%2C+144.+144%2F1+Green+Road%2C+Dhaka-1215%2C+Bangladesh.+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "G-5, bti Centara Grand, 144. 144/1 Green Road, Dhaka-1215, Bangladesh. , Dhaka",
    area: "Green Road",
    category: "Commerce",
    info: "Travel agency and tour/ticketing service provider operating in Nikunja 2, Khilkhet and Green Road, Dhaka (also accessible via urtripxpert.com)."
  },
  {
    name: "Uttara Golden City Developers Ltd",
    maps: "https://www.google.com/maps/search/?api=1&query=Uttara+Golden+City+Developers+Ltd%2C+32%2C+Road%3A+10%2C+Sector%3A+06%2C+Uttara%2C+Dhaka-1230+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "32, Road: 10, Sector: 06, Uttara, Dhaka-1230 , Dhaka",
    area: "Uttara",
    category: "Real Estate & Construction",
    info: "Real estate and property development company registered in June 2023 (Reg No. C-189367) at Sector 06, Uttara, Dhaka, without an indexed public website."
  },
  {
    name: "VALOR GLOBAL LIMITED",
    maps: "https://www.google.com/maps/search/?api=1&query=VALOR+GLOBAL+LIMITED%2C+44%2FF%2F8-A%2C+West+Panthapath%2C+Dhaka-1205.+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "44/F/8-A, West Panthapath, Dhaka-1205. , Dhaka",
    area: "Panthapath",
    category: "Commerce",
    info: "Apparel and menswear retail brand headquartered in West Panthapath, Dhaka, with multiple retail outlets in Bashundhara City."
  },
  {
    name: "Vatical Private Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=Vatical+Private+Limited%2C+G-5%2C+bti+Centara+Grand%2C+144.+144%2F1+Green+Road%2C+Dhaka-1215%2C+Bangladesh.+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "G-5, bti Centara Grand, 144. 144/1 Green Road, Dhaka-1215, Bangladesh. , Dhaka",
    area: "Green Road",
    category: "Commerce",
    info: "Private limited company registered in August 2022 (Reg No. C-183064) at bti Centara Grand, Green Road, Dhaka; public government gazette records indicate it initiated members' voluntary winding-up/liquidation."
  },
  {
    name: "Visa Crafters BD Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=Visa+Crafters+BD+Limited%2C+House-28%2CFlat-1B%2C+Road-9%2C+Block-G%2C+Banani%2C-1213+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "House-28,Flat-1B, Road-9, Block-G, Banani,-1213 , Dhaka",
    area: "Banani",
    category: "Consulting & Services",
    info: "Visa processing, immigration, and travel consultancy firm located in Banani, Dhaka."
  },
  {
    name: "Worldlife International Company Ltd",
    maps: "https://www.google.com/maps/search/?api=1&query=Worldlife+International+Company+Ltd%2C+Sector-15%2C+House-84%2F2%2CRoad-01%28Haji+arab+ali+membar+Road%29%2CDiabari%2CUttara%2CDhaka-1230+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "Sector-15, House-84/2,Road-01(Haji arab ali membar Road),Diabari,Uttara,Dhaka-1230 , Dhaka",
    area: "Uttara",
    category: "Commerce",
    info: "Private limited company incorporated in January 2024 (Reg No. C-193009) at Sector 15, Diabari, Uttara, Dhaka, with no active public web presence."
  },
  {
    name: "WYZR Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=WYZR+Limited%2C+105%2F09%2C+Monipuripara%2C+Tejgaon%C2%BF+1215+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "105/09, Monipuripara, Tejgaon  1215 , Dhaka",
    area: "Tejgaon",
    category: "Commerce",
    info: "BPO, KPO, and IT-enabled services provider registered in Tejgaon/Paribagh, Dhaka."
  },
  {
    name: "Zaee Trims Expo Limited",
    maps: "https://www.google.com/maps/search/?api=1&query=Zaee+Trims+Expo+Limited%2C+Dohargaon%2C+Baliapara%2C+Rupganj%2C+Narayanganj%2C+%2C+Dhaka",
    logo: "",
    pic: "",
    address: "Dohargaon, Baliapara, Rupganj, Narayanganj, , Dhaka",
    area: "Narayanganj",
    category: "Textiles & Fashion",
    info: "Garment accessories manufacturer and exporter producing elastics, twill tape, rib tape, and drawstrings, with a factory in Dohargaon, Rupganj, Narayanganj and corporate office in West Panthapath, Dhaka."
  }
];
