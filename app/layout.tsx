import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "./components/header";
import Footer from "./components/footer";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://arogyai.tech";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Arogya AI — Forward-Deployed AI Automation & Integration",
    template: "%s | Arogya AI",
  },
  description:
    "Forward-deployed AI engineers building production quotation automation, enterprise RAG, Text-to-SQL, and ERP/CRM integrations for manufacturing, distribution, and enterprise operations.",
  keywords: [
    "AI automation company",
    "forward deployed AI engineers",
    "AI quotation automation for manufacturers",
    "automated RFQ processing",
    "enterprise RAG implementation",
    "Text to SQL business intelligence",
    "ERP CRM AI integration",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Arogya AI",
    title: "Arogya AI — Forward-Deployed AI Automation & Integration",
    description:
      "We engineer production AI automations inside your real operations—10,000-SKU quotation engines, permissioned enterprise RAG, and ERP-connected workflows.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arogya AI — Forward-Deployed AI Automation & Integration",
    description:
      "Production AI automations engineered inside real operations.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Arogya AI",
  url: siteUrl,
  email: "info@arogyai.tech",
  telephone: "+919561894119",
  description:
    "Forward-deployed AI automation and integration engineers building production quotation automation, enterprise RAG, Text-to-SQL, and ERP/CRM workflows.",
  areaServed: ["IN", "AE", "GB", "US"],
  serviceType: [
    "Enterprise AI Workflow Automation",
    "Manufacturing Quotation & RFQ Automation",
    "Enterprise RAG & Knowledge Systems",
    "Text-to-SQL & Database Intelligence",
    "CRM & ERP Integration",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Header />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
