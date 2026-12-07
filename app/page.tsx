import type { Metadata } from "next";
import { HomePage } from "@/components/landing/HomePage";
import { withEditedSeo } from "@/lib/cms/metadata";
import { site } from "@/lib/site";

const title = "Mobile App Development Company | iOS & Android | ClickMasters";
const description =
  "ClickMasters is a mobile app development company building custom iOS, Android, Flutter and React Native apps, from strategy to launch. Discuss your project.";
const ogImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "ClickMasters, mobile app development company for iOS, Android, Flutter and React Native apps",
};

const baseMetadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    type: "website",
    url: site.url,
    siteName: site.name,
    locale: "en_US",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage.url],
  },
};

// Edited-page SEO from the ERP (B4), layered on the page's own metadata.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo("/", baseMetadata);
}

export default function Page() {
  return <HomePage />;
}
