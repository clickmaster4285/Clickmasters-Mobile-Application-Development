import type { FaqItem } from "@/components/seo/StructuredData";

export type Guide = {
  kind: "hub" | "article";
  path: string;
  title: string;
  description: string;
  h1: string;
  serviceType: string;
  hubPath: string;
  body: string[];
  /** Visible FAQ + FAQPage schema (see content/guides/faqs.ts). */
  faq?: FaqItem[];
};
