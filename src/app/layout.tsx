import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { PERSONAL } from "@/lib/data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://portfolio-ajit-iitb.vercel.app/";

// JSON-LD Person schema. The email address is deliberately left out so it is not
// handed to scrapers in machine-readable form.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PERSONAL.name,
  url: SITE_URL,
  jobTitle: "Business Analyst",
  description: PERSONAL.tagline,
  alumniOf: { "@type": "CollegeOrUniversity", name: "Indian Institute of Technology Bombay" },
  worksFor: { "@type": "Organization", name: "Emoha Elder Care" },
  address: { "@type": "PostalAddress", addressLocality: "Bangalore", addressCountry: "IN" },
  knowsAbout: ["SQL", "Python", "Power BI", "Advanced Excel", "Customer Lifetime Value", "Cohort Analysis", "Reporting Automation"],
  sameAs: [PERSONAL.linkedin, PERSONAL.github],
};

export const metadata: Metadata = {
  title: "Ajit Pal Singh — Data Analyst | Business Analyst | IIT Bombay Graduate",
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  description:
    "Ajit Pal Singh, Business Analyst and Data Analyst (IIT Bombay). Portfolio covering SQL, Python and Power BI dashboards, customer retention analysis, and process automation.",
  keywords: [
    "Ajit Pal Singh",
    "Data Analyst",
    "Business Analyst",
    "Product Analyst",
    "BI Analyst",
    "MIS Analyst",
    "SQL",
    "Excel",
    "Power BI",
    "Python",
    "Zoho Analytics",
    "IIT Bombay",
    "Customer Lifetime Value",
    "LTV Analysis",
    "Reporting Automation",
    "Bangalore",
  ],
  authors: [{ name: "Ajit Pal Singh" }],
  creator: "Ajit Pal Singh",
  openGraph: {
    title: "Ajit Pal Singh — Data Analyst | Business Analyst | IIT Bombay Graduate",
    description: "Business & Data Analyst | SQL · Python · Power BI | IIT Bombay",
    type: "website",
    locale: "en_IN",
    siteName: "Ajit Pal Singh Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ajit Pal Singh — Data Analyst | Business Analyst | IIT Bombay Graduate",
    description: "Business & Data Analyst | SQL · Python · Power BI | IIT Bombay",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="min-h-full flex flex-col relative">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          // Escape "<" so the JSON can never close the script tag early.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <div className="apple-mesh-bg" aria-hidden="true" />
        <div className="relative z-10 flex flex-col flex-1">{children}</div>
      </body>
    </html>
  );
}
