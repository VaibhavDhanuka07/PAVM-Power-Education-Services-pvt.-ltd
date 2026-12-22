import { ApplicationTrackingDashboard } from "@/components/sections/application-tracking-dashboard";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Application Tracking",
  description: "Track your university application status and admission updates.",
  path: "/application-tracking",
});

export default function ApplicationTrackingPage() {
  return <ApplicationTrackingDashboard />;
}

