import type { Metadata } from "next";
import { SITE } from "@/lib/constants";

// Pages that must never be indexed: auth, dashboards and personal tools.
const NO_INDEX_PREFIXES = [
  "/admin",
  "/login",
  "/signup",
  "/logout",
  "/student",
  "/associate",
  "/shortlist",
  "/application-tracking",
];

export function buildMetadata(params: {
  title: string;
  description: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
}): Metadata {
  const path = params.path || "";
  const canonical = `${SITE.url}${path === "/" ? "" : path}`;
  const noIndex =
    params.noIndex ?? NO_INDEX_PREFIXES.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));

  return {
    // The root layout title template appends "| <site name>", so keep this bare
    // to avoid the duplicated suffix in search results.
    title: params.title,
    description: params.description,
    alternates: {
      canonical,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title: params.title,
      description: params.description,
      url: canonical,
      siteName: SITE.name,
      type: "website",
      locale: "en_IN",
      images: params.image ? [{ url: params.image }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: params.title,
      description: params.description,
      images: params.image ? [params.image] : undefined,
    },
  };
}
