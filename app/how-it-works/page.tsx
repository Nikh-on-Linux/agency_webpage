import type { Metadata } from "next";
import HowItWorksClient from "./HowItWorksClient";

export const metadata: Metadata = {
  title: "System Walkthrough",
  description:
    "See how our forward-deployed AI automation systems connect email enquiries, 10,000-SKU catalogues, enterprise RAG, and ERP/CRM workflows.",
};

export default function HowItWorksPage() {
  return <HowItWorksClient />;
}
