import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata = {
  title: "E-Lawyers Academy — Professional Legal & Tax Courses",
  description:
    "Digital learning system for tax return, audit, and VAT advisory courses in Bangladesh. Certified professional training by E-Lawyers.",
  keywords: "tax course Bangladesh, VAT training, legal compliance, e-return, NBR, income tax",
  icons: {
    icon: [
      { url: "/favicon.png", sizes: "32x32", type: "image/png" }
    ],
    shortcut: "/favicon.png",
    apple: [
      { url: "/favicon.png", sizes: "180x180", type: "image/png" }
    ],
  },
  openGraph: {
    title: "E-Lawyers Academy — Professional Legal & Tax Courses",
    description: "Digital learning system for tax return, audit, and VAT advisory courses in Bangladesh. Certified professional training by E-Lawyers.",
    url: "https://erp.elawyersbd.com",
    siteName: "E-Lawyers ERP",
    images: [
      {
        url: "https://i.ibb.co/k6yL8s4X/Logo-E-Layers-03.png",
        width: 800,
        height: 800,
      }
    ],
    locale: "en_US",
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://elawyersbd.com" />
      </head>
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-200 font-sans">
        <AuthProvider>{children}</AuthProvider>
        {/* Google Schema.org Organization JSON-LD to display brand logo in Google Search */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "E-Lawyers",
              "url": "https://erp.elawyersbd.com",
              "logo": "https://i.ibb.co/k6yL8s4X/Logo-E-Layers-03.png",
              "sameAs": [
                "https://www.facebook.com/elawyerssbd",
                "https://linkedin.com/company/elawyersbd",
                "https://x.com/elawyerssbd",
                "https://www.youtube.com/@elawyerssbd"
              ]
            })
          }}
        />
      </body>
    </html>
  );
}
