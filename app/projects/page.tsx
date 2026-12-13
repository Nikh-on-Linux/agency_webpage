import type { Metadata } from "next";
import ProjectsClient from "./ProjectsClient";

export const metadata: Metadata = {
  title: "Past Projects & Credentials",
  description:
    "Commercial AI implementations—up to 90% faster 10,000-SKU quotation automation, international enterprise RAG, Text-to-SQL—plus NCIIPC and YUVAi Top 20 recognition.",
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
