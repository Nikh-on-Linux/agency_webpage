import type { Metadata } from "next";
import ApplyClient from "./ApplyClient";

export const metadata: Metadata = {
  title: "How We Work & Contact",
  description:
    "Initial workflow discovery, honest AI-vs-non-AI architecture assessment, and forward-deployed implementation. Book an engineering call.",
};

export default function ApplyPage() {
  return <ApplyClient />;
}
