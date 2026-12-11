const securityHeaders = [
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      // googletagmanager.com: GA4 gtag.js / GTM; clarity.ms: Microsoft
      // Clarity. Each loads only when its NEXT_PUBLIC_* ID is set. Beacons
      // go to *.google-analytics.com / *.clarity.ms (connect-src https:).
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.clarity.ms https://*.clarity.ms",
      // GTM <noscript> fallback iframe.
      "frame-src 'self' https://www.googletagmanager.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com data:",
      "img-src 'self' data: blob: https:",
      "media-src 'self' blob:",
      "connect-src 'self' https:",
      "frame-ancestors 'self'",
      "base-uri 'self'",
      "form-action 'self'",
      "object-src 'none'",
    ].join("; "),
  },
];

/**
 * Service pages nested under a parent page: /services/<parent>/<slug>.
 * Each old flat URL /services/<slug> 301-redirects to the nested one.
 */
const nestedServices = {
  "mobile-app-development": [
    "ios-app-development",
    "android-app-development",
    "cross-platform-app-development",
    "flutter-app-development",
    "react-native-app-development",
    "custom-app-development",
  ],
  "app-design-engineering": [
    "mobile-app-design",
    "backend-development",
    "api-development",
  ],
  "quality-testing": ["mobile-app-testing"],
  "app-lifecycle": ["app-maintenance", "app-modernization"],
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ["192.168.88.62"],
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
  async redirects() {
    return [
      // The privacy page moved to /privacy (audit CMD-05).
      {
        source: "/privacy-policy",
        destination: "/privacy",
        permanent: true,
      },
      // E-commerce lives under industries; the /solutions URL used in the
      // SEO briefs points there (owner decision, December 11, 2026).
      {
        source: "/solutions/ecommerce-app-development",
        destination: "/industries/ecommerce-app-development",
        statusCode: 301,
      },
      // Services moved under their parent page (pillar or category). 301
      // so the old indexed URLs pass their signals to the new ones. Keep
      // these indefinitely.
      ...Object.entries(nestedServices).flatMap(([parent, slugs]) =>
        slugs.map((slug) => ({
          source: `/services/${slug}`,
          destination: `/services/${parent}/${slug}`,
          statusCode: 301,
        })),
      ),
    ];
  },
  async rewrites() {
    return [
      {
        source: "/sitemap.xml",
        destination: "/sitemap_index.xml",
      },
    ];
  },
};

export default nextConfig;
