import type { Metadata } from "next";
import Link from "next/link";
import SmoothScroll from "../../components/SmoothScroll";
import BrandCrop from "../../components/BrandCrop";
import TopScrollFade from "../../components/TopScrollFade";

export const metadata: Metadata = {
  title: "AI Quotation Automation for Manufacturers & Distributors",
  description:
    "Automate enquiry-to-quotation workflows across 10,000+ SKU catalogues—up to 90% faster quoting integrated directly with Tally, Zoho, SAP, and your CRM.",
  keywords: [
    "AI quotation automation for manufacturers",
    "automated RFQ processing software",
    "industrial catalogue product matching AI",
    "enquiry to quote automation Tally Zoho",
    "manufacturing workflow automation India",
  ],
};

const WORKFLOW_STEPS = [
  {
    step: "01",
    label: "Enquiry Intake",
    detail: "Reads unstructured customer RFQs from email, PDFs, or spreadsheets.",
  },
  {
    step: "02",
    label: "10,000-SKU Matching",
    detail: "Selects and filters exact specifications across large industrial product catalogues.",
  },
  {
    step: "03",
    label: "Pricing & Validation",
    detail: "Checks stock, pricing tiers, and business rules with human approval checkpoints.",
  },
  {
    step: "04",
    label: "Quote & ERP/CRM Sync",
    detail: "Generates the formatted quotation and updates Tally, Zoho, HubSpot, or your ERP.",
  },
];

const FAQS = [
  {
    q: "Do we need to replace Tally, Zoho, or our existing ERP?",
    a: "No. Our forward-deployed engineers integrate directly around your current ERP, CRM, Excel price sheets, and email inbox.",
  },
  {
    q: "What if our RFQ process is better solved without AI?",
    a: "During the initial discovery call we map your flow and cost first. If deterministic rules or a simpler script will beat AI on reliability and cost, we tell you upfront.",
  },
  {
    q: "How fast can a manufacturing quotation system go live?",
    a: "We start with a focused workflow assessment and paid pilot on one product line or enquiry channel before scaling across your full catalogue.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function ManufacturingQuotationPage() {
  return (
    <SmoothScroll>
      <main className="w-full min-h-screen bg-background text-foreground pt-28 md:pt-36 pb-24 px-5 sm:px-8 md:px-12 relative overflow-x-clip">
        <TopScrollFade surface="background" />
        <BrandCrop
          variant="intake"
          className="fixed inset-0 w-full h-full z-0"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="mb-20">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-foreground/45 mb-5">
              Manufacturing &amp; Industrial Distribution
            </p>
            <h1 className="font-sans font-semibold text-4xl md:text-6xl tracking-tighter leading-[1.08] text-foreground/90 mb-6">
              Enquiry to quotation.
              <br />
              Up to 90% faster.
            </h1>
            <p className="text-foreground/60 text-base md:text-lg font-light max-w-2xl leading-relaxed">
              Built for manufacturers and industrial distributors managing thousands of SKUs, complex specifications, and manual RFQ quoting across email, Excel, Tally, and CRM.
            </p>
          </div>

          <section className="mb-20 border-t border-foreground/10">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="py-7 border-b border-foreground/10 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
              >
                <span className="md:col-span-2 font-mono text-xs tracking-[0.2em] text-foreground/40">
                  {item.step}
                </span>
                <h2 className="md:col-span-4 font-sans font-semibold text-lg md:text-xl tracking-tight text-foreground/90">
                  {item.label}
                </h2>
                <p className="md:col-span-6 text-sm md:text-base text-foreground/60 font-light leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </section>

          <section className="mb-20">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-foreground/45 mb-8">
              Common Questions
            </p>
            <div className="border-t border-foreground/10">
              {FAQS.map((item) => (
                <div key={item.q} className="py-6 border-b border-foreground/10">
                  <h3 className="font-sans font-medium text-base md:text-lg text-foreground/90 mb-2">
                    {item.q}
                  </h3>
                  <p className="text-sm text-foreground/60 font-light leading-relaxed">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <Link
              href="/projects"
              className="font-mono text-xs uppercase tracking-[0.2em] text-foreground/50 hover:text-foreground transition-colors"
            >
              ← Back to past projects
            </Link>
            <Link
              href="/apply"
              className="group flex items-center gap-3 text-foreground/80 hover:text-foreground transition-colors text-sm md:text-base font-mono uppercase tracking-[0.2em] font-bold"
            >
              Book a workflow audit
              <span className="group-hover:translate-x-2 transition-transform">→</span>
            </Link>
          </div>
        </div>
      </main>
    </SmoothScroll>
  );
}
