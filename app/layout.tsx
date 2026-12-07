import type { Metadata } from "next";
import "./styles.css";
import { Providers } from "./providers";
import { Caveat, Inter, Montserrat } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { cn } from "@/lib/utils";
import { ErpPageEdits } from "@/components/cms/ErpPageEdits";
import { CmsNavProvider } from "@/components/cms/CmsNavContext";
import { getCmsSiteInfo, getEditedPageSlugs } from "@/lib/cms/client";
import { toFooterColumns, toHeaderNav } from "@/lib/cms/navigation";
import { safeColor } from "@/lib/cms/sanitize";
import {
  erpAntiFlickerCss,
  erpAntiFlickerScript,
} from "@/lib/cms/anti-flicker";
import { SiteJsonLd } from "@/components/seo/SiteJsonLd";
import { site } from "@/lib/site";

// Self-hosted brand fonts (previously a render-blocking Google Fonts <link>
// with display=swap). next/font preloads them and generates size-adjusted
// fallbacks, so the hero text does not reflow when the web fonts arrive.
// Only the fonts used by the hero H1 (the LCP element) are preloaded;
// Inter (body copy) loads normally and swaps in without a layout shift.
// (Geist was removed: it was only set on <html> and always overridden by
// the body font, but its preload still cost ~29 KB before first paint.)
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: false,
});
const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

// GA4 is loaded only when a real Measurement ID is configured (see README /
// deployment env): NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
const gaEnabled = !!gaMeasurementId && /^G-[A-Z0-9]+$/i.test(gaMeasurementId);

const defaultOgImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "ClickMasters, mobile app development company for iOS, Android, Flutter and React Native apps",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "ClickMasters | iOS and Android App Development",
    template: "%s",
  },
  description: site.description,
  openGraph: {
    title: "ClickMasters | iOS and Android App Development",
    description: site.description,
    type: "website",
    url: site.url,
    siteName: site.name,
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "ClickMasters | iOS and Android App Development",
    description: site.description,
    images: [defaultOgImage.url],
  },
  verification: {
    google: "8Q2IR2BEPc-qizdU0b-FRF6r3OLYynSSTTK-4h-HZIU",
  },
};

// Re-generate pages at most every 60s so ERP nav, colors, edited-page SEO and
// the anti-flicker list pick up changes — even if the build ran without the
// CMS env vars (then no ERP fetch happens at build to set a revalidate).
export const revalidate = 60;

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // ERP CMS (optional): resolves to null / [] when unconfigured or unreachable,
  // in which case everything below renders exactly as before.
  const [cmsSite, editedSlugs] = await Promise.all([
    getCmsSiteInfo(),
    getEditedPageSlugs(),
  ]);
  const cmsHeaderNav = toHeaderNav(cmsSite?.navigation?.header);
  const cmsFooterColumns = toFooterColumns(cmsSite?.navigation?.footer);
  const erpPrimary = safeColor(
    cmsSite?.design?.colors?.primary ?? cmsSite?.website?.primaryColor,
  );
  const erpSecondary = safeColor(
    cmsSite?.design?.colors?.secondary ?? cmsSite?.website?.secondaryColor,
  );
  // Exposed as --erp-* tokens (used by CMS-created pages); the site's own
  // brand tokens are left untouched so existing pages look the same.
  const erpThemeVars = {
    ...(erpPrimary ? { "--erp-primary": erpPrimary } : {}),
    ...(erpSecondary ? { "--erp-secondary": erpSecondary } : {}),
  } as React.CSSProperties;
  const antiFlicker = process.env.CMS_ANTI_FLICKER !== "off";

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={cn(
        "font-sans",
        montserrat.variable,
        inter.variable,
        caveat.variable,
      )}
      style={erpThemeVars}
      // The anti-flicker <head> script may set data-erp-pending before hydration.
      suppressHydrationWarning
    >
      <head>
        {editedSlugs.length > 0 && antiFlicker && (
          <>
            <style dangerouslySetInnerHTML={{ __html: erpAntiFlickerCss }} />
            <script
              dangerouslySetInnerHTML={{
                __html: erpAntiFlickerScript(editedSlugs),
              }}
            />
          </>
        )}
      </head>
      <body>
        {/* Must stay before {children}: see ErpPageEdits for why. Renders no DOM. */}
        <ErpPageEdits editedSlugs={editedSlugs} antiFlicker={antiFlicker} />
        <SiteJsonLd />
        <CmsNavProvider header={cmsHeaderNav} footer={cmsFooterColumns}>
          <Providers>{children}</Providers>
        </CmsNavProvider>
      </body>
      {gaEnabled && <GoogleAnalytics gaId={gaMeasurementId!} />}
    </html>
  );
}
