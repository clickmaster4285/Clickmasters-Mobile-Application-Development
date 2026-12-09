import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";

const baseMetadata: Metadata = {
  title: "About ClickMasters | Mobile App Studio",
  description:
    "ClickMasters is a mobile app studio for iOS, Android, Flutter, and React Native. No unverified awards or review scores.",
  alternates: { canonical: "/about" },
};

// Edited-page SEO from the ERP (B4), layered on the page's own metadata.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo("/about", baseMetadata);
}

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Navbar and Footer are server components (they read the page registry),
  // so they render here rather than inside the client page.
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
