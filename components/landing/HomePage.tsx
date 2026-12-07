// Server component: sections render as static HTML. Only the navbar and
// the small islands in ./interactive ship JavaScript, and
// none of them load framer-motion.
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { ServicesSection } from "@/components/landing/ServicesSection";
import { MeetPartner } from "@/components/landing/MeetPartner";
import { Process } from "@/components/landing/Process";
import { TechStack } from "@/components/landing/TechStack";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";
import { FAQ } from "@/components/landing/FAQ";
import { Industries } from "@/components/landing/Industries";
import { FloatingContact } from "@/components/landing/FloatingContact";
import { ParallaxBackdrop } from "@/components/landing/scroll-effects";
import { ScrollReveal, SmoothScroll } from "@/components/landing/interactive";

export function HomePage() {
  return (
    <div className="relative min-h-screen bg-cream overflow-x-clip">
      <ParallaxBackdrop />
      {/* The CinematicEntry intro screen is not mounted: it can only appear
          after the server-rendered page has painted, so it covered the
          header and CTAs at ~2 s on mobile (audit CMD-02). */}
      <Navbar />
      <main>
        <Hero />
        <MeetPartner />
        <ServicesSection />
        <Industries />
        <Process />
        <TechStack />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingContact />
      <ScrollReveal />
      <SmoothScroll />
    </div>
  );
}
