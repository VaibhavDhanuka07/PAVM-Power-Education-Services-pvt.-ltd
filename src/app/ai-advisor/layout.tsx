import type { ReactNode } from "react";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "AI Course Advisor",
  description:
    "Get a personalised shortlist of online, distance and regular degree programs matched to your budget, city and career goal.",
  path: "/ai-advisor",
});

export default function AiAdvisorLayout({ children }: { children: ReactNode }) {
  return children;
}
