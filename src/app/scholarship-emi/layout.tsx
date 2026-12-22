import type { ReactNode } from "react";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Scholarship & EMI Calculator",
  description:
    "Estimate your scholarship eligibility and monthly EMI for online and distance degree programs.",
  path: "/scholarship-emi",
});

export default function ScholarshipEmiLayout({ children }: { children: ReactNode }) {
  return children;
}
