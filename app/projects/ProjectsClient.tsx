"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import SmoothScroll from "../components/SmoothScroll";

interface ProjectItem {
  index: string;
  title: string;
  domain: string;
  metric: string;
  summary: string;
  architecture: string[];
  link?: { label: string; href: string };
}

const COMMERCIAL_WORK: ProjectItem[] = [
  {
    index: "01",
    title: "AI Quotation Automation",
    domain: "Manufacturing & Industrial Distribution",
    metric: "Up to 90% faster quoting · 10,000 SKUs",
    summary:
      "Production quotation engine that ingests incoming RFQs, identifies matching products from a 10,000-SKU catalogue, validates pricing, generates quotes, and syncs across databases and sales workflows.",
    architecture: [
      "Enquiry parsing & requirement extraction",
      "Intelligent 10,000-SKU product selection & filtering",
      "Automated pricing validation & quote generation",
      "Multi-database & CRM/ERP workflow integration",
    ],
    link: {
      label: "Manufacturing quotation solution →",
      href: "/solutions/manufacturing-quotation-automation",
    },
  },
  {
    index: "02",
    title: "Enterprise RAG Systems",
    domain: "International Clients",
    metric: "Production knowledge pipelines",
    summary:
      "Retrieval-Augmented Generation pipelines engineered for international businesses to query internal documentation securely with verifiable context—far beyond generic PDF chatbots.",
    architecture: [
      "Structured & unstructured document ingestion",
      "Embeddings & semantic vector retrieval",
      "Contextual LLM reasoning with source attribution",
      "Enterprise knowledge access & permission boundaries",
    ],
    link: {
      label: "Enterprise RAG architecture →",
      href: "/solutions/enterprise-rag",
    },
  },
  {
    index: "03",
    title: "Text-to-SQL Intelligence",
    domain: "Operational & Database Analytics",
    metric: "Plain English → Validated SQL",
    summary:
      "Translates natural-language operational questions into structured, validated database queries so founders and operations teams get live answers without waiting on manual SQL.",
    architecture: [
      "Schema-aware natural language parsing",
      "Query validation & read-only guardrails",
      "Direct retrieval over live enterprise databases",
      "Automated reporting & decision support",
    ],
  },
];

const RECOGNITION_WORK: ProjectItem[] = [
  {
    index: "04",
    title: "NCIIPC Startup India AI Grand Challenge",
    domain: "National Security AI · DPIIT & IIT Delhi FITT",
    metric: "Selected for Onsite Evaluation",
    summary:
      "Built a fully functioning, end-to-end Retrieval-Augmented Generation question-answering system against demanding challenge specifications and earned selection for onsite evaluation.",
    architecture: [
      "End-to-end working RAG QA system (not a slide prototype)",
      "High-precision retrieval under strict technical criteria",
      "Evaluated in national initiative with NCIIPC, DPIIT & FITT",
    ],
    link: {
      label: "Official challenge reference ↗",
      href: "https://ai-grand-challenge.in/",
    },
  },
  {
    index: "05",
    title: "ArogyaAI — YUVAi Global Youth Challenge",
    domain: "India AI Impact Summit 2026 · Clinical Intelligence",
    metric: "Top 20 of 2,500+ · 38 Countries",
    summary:
      "Clinical-intelligence platform built to analyze patient history, automate medical documentation, and support clinical reasoning—selected among the Top 20 finalists and showcased in New Delhi.",
    architecture: [
      "Patient-history synthesis & contextual reasoning",
      "Automated clinical documentation workflow",
      "Selected from 2,500+ entries across 38 countries",
    ],
    link: {
      label: "Official PIB press release ↗",
      href: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2228327&lang=2&reg=3",
    },
  },
];

function ProjectRow({
  item,
  isOpen,
  onToggle,
}: {
  item: ProjectItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const isExternal = item.link?.href.startsWith("http");

  return (
    <div className="border-b border-foreground/10">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full py-7 md:py-9 flex flex-col md:flex-row md:items-baseline justify-between gap-3 text-left group cursor-pointer"
      >
        <div className="flex items-baseline gap-5 md:gap-8">
          <span className="font-mono text-xs text-foreground/40 tracking-[0.2em]">
            {item.index}
          </span>
          <div>
            <h3 className="font-sans font-semibold text-xl md:text-2xl tracking-tight text-foreground/90 group-hover:text-foreground transition-colors">
              {item.title}
            </h3>
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-foreground/40 mt-1.5">
              {item.domain}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between md:justify-end gap-6 pl-9 md:pl-0">
          <span className="font-mono text-xs md:text-sm text-foreground/70 tracking-wide">
            {item.metric}
          </span>
          <span
            className={`font-mono text-sm text-foreground/40 group-hover:text-foreground transition-transform duration-300 ${
              isOpen ? "rotate-45" : ""
            }`}
          >
            +
          </span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-8 pl-9 md:pl-14 pr-2 md:pr-12 grid grid-cols-1 md:grid-cols-12 gap-6">
              <p className="md:col-span-7 text-sm md:text-base text-foreground/65 leading-relaxed font-light">
                {item.summary}
              </p>

              <div className="md:col-span-5 flex flex-col gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/40 mb-1">
                  Engineered Scope
                </span>
                {item.architecture.map((point) => (
                  <span
                    key={point}
                    className="font-mono text-xs text-foreground/60 leading-relaxed"
                  >
                    — {point}
                  </span>
                ))}

                {item.link && (
                  <div className="pt-3">
                    {isExternal ? (
                      <a
                        href={item.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs uppercase tracking-[0.15em] text-foreground/75 hover:text-foreground transition-colors"
                      >
                        {item.link.label}
                      </a>
                    ) : (
                      <Link
                        href={item.link.href}
                        className="font-mono text-xs uppercase tracking-[0.15em] text-foreground/75 hover:text-foreground transition-colors"
                      >
                        {item.link.label}
                      </Link>
                    )}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ProjectsClient() {
  const [openIndex, setOpenIndex] = useState<string | null>("01");

  const toggle = (idx: string) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <SmoothScroll>
      <main className="w-full min-h-screen bg-background text-foreground pt-36 pb-28 px-6 md:px-12 relative">
        <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top,var(--foreground)_0%,transparent_55%)] opacity-[0.03] pointer-events-none" />

        <div className="max-w-4xl mx-auto relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mb-20"
          >
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-foreground/45 mb-5">
              Deployed Work &amp; Credibility
            </p>
            <h1 className="font-sans font-semibold text-4xl md:text-6xl tracking-tighter leading-[1.08] text-foreground/90 mb-6">
              Everyone has demos.
              <br />
              We ship into production.
            </h1>
            <p className="text-foreground/60 text-base md:text-lg font-light max-w-2xl leading-relaxed">
              Commercial AI systems engineered inside live business operations—alongside national and global technical recognition.
            </p>
          </motion.div>

          {/* Commercial Implementations */}
          <section className="mb-20">
            <div className="flex items-center justify-between border-b border-foreground/15 pb-3 mb-2">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-foreground/50">
                Commercial Implementations
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/35">
                Select to inspect
              </span>
            </div>
            {COMMERCIAL_WORK.map((item) => (
              <ProjectRow
                key={item.index}
                item={item}
                isOpen={openIndex === item.index}
                onToggle={() => toggle(item.index)}
              />
            ))}
          </section>

          {/* Government Challenges & Recognition */}
          <section className="mb-24">
            <div className="flex items-center justify-between border-b border-foreground/15 pb-3 mb-2">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-foreground/50">
                AI Challenges &amp; Recognition
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/35">
                Verified milestones
              </span>
            </div>
            {RECOGNITION_WORK.map((item) => (
              <ProjectRow
                key={item.index}
                item={item}
                isOpen={openIndex === item.index}
                onToggle={() => toggle(item.index)}
              />
            ))}
          </section>

          {/* Next Action — Matches original narrative handoff */}
          <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-6 pt-4">
            <Link
              href="/how-it-works"
              className="font-mono text-xs uppercase tracking-[0.2em] text-foreground/45 hover:text-foreground transition-colors"
            >
              Watch system walkthrough →
            </Link>
            <Link
              href="/why-we-exist"
              className="group flex items-center gap-3 text-foreground/60 hover:text-foreground transition-colors text-sm md:text-base font-mono uppercase tracking-[0.2em] font-bold"
            >
              Read our philosophy
              <span className="group-hover:translate-x-2 transition-transform">
                →
              </span>
            </Link>
          </div>
        </div>
      </main>
    </SmoothScroll>
  );
}
