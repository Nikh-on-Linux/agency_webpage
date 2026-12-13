import type { Metadata } from "next";
import Link from "next/link";
import SmoothScroll from "../../components/SmoothScroll";
import BrandCrop from "../../components/BrandCrop";
import TopScrollFade from "../../components/TopScrollFade";

export const metadata: Metadata = {
  title: "Enterprise RAG & Internal Knowledge Systems",
  description:
    "Production Retrieval-Augmented Generation pipelines with source citations, role-based access control, and Text-to-SQL integration over enterprise databases.",
  keywords: [
    "enterprise RAG implementation",
    "private AI knowledge base",
    "engineering SOP AI search",
    "Text to SQL enterprise reporting",
    "RAG pipeline engineers",
  ],
};

const CAPABILITIES = [
  {
    step: "01",
    label: "Ingestion & Embeddings",
    detail: "Processes engineering SOPs, technical manuals, contracts, and ERP documentation reliably.",
  },
  {
    step: "02",
    label: "Source-Cited Retrieval",
    detail: "Semantic vector search grounded in verified internal records—no unverified answers.",
  },
  {
    step: "03",
    label: "Permissions & Auditability",
    detail: "Role-based access boundaries so teams only retrieve documents they are authorized to see.",
  },
  {
    step: "04",
    label: "Text-to-SQL Bridge",
    detail: "Pairs unstructured document search with validated natural-language queries over live SQL databases.",
  },
];

export default function EnterpriseRagPage() {
  return (
    <SmoothScroll>
      <main className="w-full min-h-screen bg-background text-foreground pt-28 md:pt-36 pb-24 px-5 sm:px-8 md:px-12 relative overflow-x-clip">
        <TopScrollFade surface="background" />
        <BrandCrop
          variant="beams"
          className="fixed inset-0 w-full h-full z-0"
        />
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="mb-20">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-foreground/45 mb-5">
              Enterprise Knowledge Systems
            </p>
            <h1 className="font-sans font-semibold text-4xl md:text-6xl tracking-tighter leading-[1.08] text-foreground/90 mb-6">
              Beyond generic
              <br />
              PDF chatbots.
            </h1>
            <p className="text-foreground/60 text-base md:text-lg font-light max-w-2xl leading-relaxed">
              Permissioned RAG and Text-to-SQL pipelines engineered for international clients and high-precision challenge benchmarks (NCIIPC Startup India AI Grand Challenge onsite evaluation).
            </p>
          </div>

          <section className="mb-20 border-t border-foreground/10">
            {CAPABILITIES.map((item) => (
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
              Book a discovery call
              <span className="group-hover:translate-x-2 transition-transform">→</span>
            </Link>
          </div>
        </div>
      </main>
    </SmoothScroll>
  );
}
