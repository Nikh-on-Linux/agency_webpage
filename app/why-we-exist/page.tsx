import type { Metadata } from "next";
import WhyWeExistClient from "./WhyWeExistClient";

export const metadata: Metadata = {
  title: "Our Philosophy",
  description:
    "Why generic AI fails to create business value—and how forward-deployed engineers embed into real operations to ship systems that move the numbers.",
};

export default function WhyWeExistPage() {
  return <WhyWeExistClient />;
}
