import type { Metadata } from "next";
import HomeClient from "./HomeClient";

export const metadata: Metadata = {
  title: "Arogya AI — Forward-Deployed AI Automation & Integration",
  description:
    "Forward-deployed AI engineers building production AI automations, 10,000-SKU quotation systems, enterprise RAG, and ERP/CRM integrations.",
};

export default function Homepage() {
  return <HomeClient />;
}
