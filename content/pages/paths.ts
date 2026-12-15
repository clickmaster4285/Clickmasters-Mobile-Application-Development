/**
 * URL architecture and keyword map. One primary keyword per URL; a keyword
 * appears here once, so pages do not compete with each other.
 *
 * Keywords are mapped by search intent. Volumes and difficulty were NOT
 * researched for this file (no Semrush access in the build environment);
 * validate them in Semrush (US database) and the live US SERP before
 * treating any of them as final.
 */
export type PlannedPage = {
  path: string;
  primaryKeyword: string;
  intent: "commercial" | "transactional" | "informational" | "navigational";
};

export const plannedPages: PlannedPage[] = [
  // Core pages
  {
    path: "/",
    primaryKeyword: "mobile app development company",
    intent: "commercial",
  },
  {
    path: "/services",
    primaryKeyword: "mobile application development services",
    intent: "commercial",
  },
  {
    path: "/solutions",
    primaryKeyword: "mobile app solutions",
    intent: "commercial",
  },
  {
    path: "/industries",
    primaryKeyword: "mobile app development by industry",
    intent: "commercial",
  },
  {
    path: "/hire-developers",
    primaryKeyword: "hire app developers",
    intent: "transactional",
  },
  {
    path: "/resources",
    primaryKeyword: "mobile app development resources",
    intent: "informational",
  },
  {
    path: "/blog",
    primaryKeyword: "mobile app development blog",
    intent: "informational",
  },
  {
    path: "/about",
    primaryKeyword: "about ClickMasters",
    intent: "navigational",
  },
  {
    path: "/contact",
    primaryKeyword: "contact mobile app developers",
    intent: "transactional",
  },

  // Services
  {
    path: "/services/mobile-app-development",
    primaryKeyword: "mobile app development services",
    intent: "commercial",
  },
  {
    path: "/services/mobile-app-development/ios-app-development",
    primaryKeyword: "ios app development services",
    intent: "commercial",
  },
  {
    path: "/services/mobile-app-development/android-app-development",
    primaryKeyword: "android app development services",
    intent: "commercial",
  },
  {
    path: "/services/mobile-app-development/cross-platform-app-development",
    primaryKeyword: "cross platform app development",
    intent: "commercial",
  },
  {
    path: "/services/mobile-app-development/flutter-app-development",
    primaryKeyword: "flutter app development services",
    intent: "commercial",
  },
  {
    path: "/services/mobile-app-development/react-native-app-development",
    primaryKeyword: "react native app development services",
    intent: "commercial",
  },
  {
    path: "/services/mobile-app-development/custom-app-development",
    primaryKeyword: "custom mobile app development",
    intent: "commercial",
  },
  {
    // Category page: parent of design, backend and API development.
    path: "/services/app-design-engineering",
    primaryKeyword: "mobile app design and engineering services",
    intent: "commercial",
  },
  {
    path: "/services/app-design-engineering/mobile-app-design",
    primaryKeyword: "mobile app design services",
    intent: "commercial",
  },
  {
    path: "/services/app-design-engineering/backend-development",
    primaryKeyword: "mobile backend development services",
    intent: "commercial",
  },
  {
    path: "/services/app-design-engineering/api-development",
    primaryKeyword: "api development and integration services",
    intent: "commercial",
  },
  {
    // Category page: parent of mobile app testing.
    path: "/services/quality-testing",
    primaryKeyword: "mobile app quality assurance services",
    intent: "commercial",
  },
  {
    path: "/services/quality-testing/mobile-app-testing",
    primaryKeyword: "mobile app testing services",
    intent: "commercial",
  },
  {
    // Category page: parent of app maintenance and app modernization.
    path: "/services/app-lifecycle",
    primaryKeyword: "app lifecycle services",
    intent: "commercial",
  },
  {
    path: "/services/app-lifecycle/app-maintenance",
    primaryKeyword: "mobile app maintenance services",
    intent: "commercial",
  },
  {
    path: "/services/app-lifecycle/app-modernization",
    primaryKeyword: "mobile app modernization services",
    intent: "commercial",
  },

  // Solutions (e-commerce lives under industries; modernization under services)
  {
    path: "/solutions/mvp-development",
    primaryKeyword: "startup mvp development",
    intent: "commercial",
  },
  {
    path: "/solutions/enterprise-app-development",
    primaryKeyword: "enterprise app development",
    intent: "commercial",
  },
  {
    path: "/solutions/business-app-development",
    primaryKeyword: "custom business applications",
    intent: "commercial",
  },
  {
    path: "/solutions/on-demand-app-development",
    primaryKeyword: "on-demand app development",
    intent: "commercial",
  },
  {
    path: "/solutions/saas-app-development",
    primaryKeyword: "saas mobile app development",
    intent: "commercial",
  },
  {
    path: "/solutions/marketplace-app-development",
    primaryKeyword: "marketplace app development",
    intent: "commercial",
  },
  {
    path: "/solutions/ai-mobile-app-development",
    primaryKeyword: "ai-powered mobile applications",
    intent: "commercial",
  },
  {
    path: "/solutions/app-modernization",
    primaryKeyword: "app modernization solutions",
    intent: "commercial",
  },

  // Industries (on-demand lives under solutions)
  {
    path: "/industries/healthcare-app-development",
    primaryKeyword: "healthcare app development",
    intent: "commercial",
  },
  {
    path: "/industries/fintech-app-development",
    primaryKeyword: "fintech app development",
    intent: "commercial",
  },
  {
    path: "/industries/banking-app-development",
    primaryKeyword: "banking app development",
    intent: "commercial",
  },
  {
    path: "/industries/ecommerce-app-development",
    primaryKeyword: "ecommerce app development",
    intent: "commercial",
  },
  {
    path: "/industries/education-app-development",
    primaryKeyword: "education app development",
    intent: "commercial",
  },
  {
    path: "/industries/logistics-app-development",
    primaryKeyword: "logistics app development",
    intent: "commercial",
  },
  {
    path: "/industries/real-estate-app-development",
    primaryKeyword: "real estate app development",
    intent: "commercial",
  },
  {
    path: "/industries/food-delivery-app-development",
    primaryKeyword: "food delivery app development",
    intent: "commercial",
  },
  {
    path: "/industries/travel-app-development",
    primaryKeyword: "travel app development",
    intent: "commercial",
  },
  {
    path: "/industries/social-media-app-development",
    primaryKeyword: "social media app development",
    intent: "commercial",
  },
  {
    path: "/industries/fitness-app-development",
    primaryKeyword: "fitness app development",
    intent: "commercial",
  },

  // Technologies (Flutter, React Native, Swift and AI link to the existing
  // service, guide and solution pages instead of duplicating them)
  {
    path: "/technologies",
    primaryKeyword: "technology stack for mobile app development",
    intent: "commercial",
  },
  {
    path: "/technologies/programming-languages",
    primaryKeyword: "programming languages for mobile app development",
    intent: "informational",
  },
  {
    path: "/technologies/mobile-frameworks",
    primaryKeyword: "mobile app development frameworks",
    intent: "informational",
  },
  {
    path: "/technologies/frontend-technologies",
    primaryKeyword: "frontend technologies",
    intent: "informational",
  },
  {
    path: "/technologies/backend-technologies",
    primaryKeyword: "backend development technologies",
    intent: "informational",
  },
  {
    path: "/technologies/cloud-infrastructure",
    primaryKeyword: "cloud infrastructure services",
    intent: "commercial",
  },
  {
    path: "/technologies/databases",
    primaryKeyword: "database technologies for mobile app development",
    intent: "informational",
  },
  {
    path: "/technologies/programming-languages/swift",
    primaryKeyword: "swift programming language for ios",
    intent: "informational",
  },
  {
    path: "/technologies/programming-languages/kotlin",
    primaryKeyword: "kotlin programming language for android",
    intent: "informational",
  },
  {
    path: "/technologies/programming-languages/java",
    primaryKeyword: "java for android app development",
    intent: "informational",
  },
  {
    path: "/technologies/programming-languages/dart",
    primaryKeyword: "dart programming language for flutter",
    intent: "informational",
  },
  {
    path: "/technologies/programming-languages/javascript",
    primaryKeyword: "javascript for mobile app development",
    intent: "informational",
  },
  {
    path: "/technologies/programming-languages/typescript",
    primaryKeyword: "typescript for app development",
    intent: "informational",
  },
  {
    path: "/technologies/programming-languages/python",
    primaryKeyword: "python for mobile app backends",
    intent: "informational",
  },
  {
    path: "/technologies/kotlin-development",
    primaryKeyword: "kotlin app development",
    intent: "commercial",
  },
  {
    path: "/technologies/nodejs-development",
    primaryKeyword: "node.js development services",
    intent: "commercial",
  },
  {
    path: "/technologies/python-development",
    primaryKeyword: "python development services",
    intent: "commercial",
  },
  {
    path: "/technologies/aws-development",
    primaryKeyword: "aws app development",
    intent: "commercial",
  },
  {
    path: "/technologies/firebase-development",
    primaryKeyword: "firebase app development",
    intent: "commercial",
  },

  // Hire developers (published only when enabled in lib/site.ts)
  {
    path: "/hire-developers/mobile-app-developers",
    primaryKeyword: "hire mobile app developers",
    intent: "transactional",
  },
  {
    path: "/hire-developers/ios-developers",
    primaryKeyword: "hire ios developers",
    intent: "transactional",
  },
  {
    path: "/hire-developers/android-developers",
    primaryKeyword: "hire android developers",
    intent: "transactional",
  },
  {
    path: "/hire-developers/flutter-developers",
    primaryKeyword: "hire flutter developers",
    intent: "transactional",
  },
  {
    path: "/hire-developers/react-native-developers",
    primaryKeyword: "hire react native developers",
    intent: "transactional",
  },
  {
    path: "/hire-developers/dedicated-development-team",
    primaryKeyword: "dedicated app development team",
    intent: "transactional",
  },
  {
    path: "/hire-developers/staff-augmentation",
    primaryKeyword: "mobile developer staff augmentation",
    intent: "transactional",
  },

  // Resources (new)
  {
    path: "/resources/app-development-process",
    primaryKeyword: "mobile app development process",
    intent: "informational",
  },
  {
    path: "/resources/ios-vs-android",
    primaryKeyword: "ios vs android development",
    intent: "informational",
  },
  {
    path: "/resources/flutter-vs-react-native",
    primaryKeyword: "flutter vs react native",
    intent: "informational",
  },
  {
    path: "/resources/mobile-app-trends",
    primaryKeyword: "mobile app development trends",
    intent: "informational",
  },
  {
    path: "/resources/faqs",
    primaryKeyword: "mobile app development faq",
    intent: "informational",
  },

  // Existing guides (kept; indexed URLs)
  {
    path: "/ios-development",
    primaryKeyword: "ios app development guide",
    intent: "informational",
  },
  {
    path: "/ios-development/swift-app-development",
    primaryKeyword: "swift app development",
    intent: "informational",
  },
  {
    path: "/ios-development/develop-ios-app",
    primaryKeyword: "develop an ios app",
    intent: "informational",
  },
  {
    path: "/ios-development/app-store-optimization",
    primaryKeyword: "app store optimization",
    intent: "informational",
  },
  {
    path: "/android-development",
    primaryKeyword: "android app development guide",
    intent: "informational",
  },
  {
    path: "/android-development/android-software-development",
    primaryKeyword: "android software development",
    intent: "informational",
  },
  {
    path: "/android-development/publish-to-google-play",
    primaryKeyword: "publish app to google play",
    intent: "informational",
  },
  {
    path: "/android-development/android-tv-app-development",
    primaryKeyword: "android tv app development",
    intent: "commercial",
  },
  {
    path: "/cross-platform-flutter-rn",
    primaryKeyword: "flutter and react native guide",
    intent: "informational",
  },
  {
    path: "/cross-platform-flutter-rn/kotlin-multiplatform",
    primaryKeyword: "kotlin multiplatform",
    intent: "informational",
  },
  {
    path: "/cost-pricing",
    primaryKeyword: "mobile app development cost",
    intent: "informational",
  },
  {
    path: "/cost-pricing/cost-to-develop-an-app",
    primaryKeyword: "cost to develop an app",
    intent: "informational",
  },
  {
    path: "/cost-pricing/app-build-cost",
    primaryKeyword: "app build cost",
    intent: "informational",
  },
  {
    path: "/how-to-build-an-app",
    primaryKeyword: "how to build a mobile app",
    intent: "informational",
  },
  {
    path: "/how-to-build-an-app/build-an-app-for-my-business",
    primaryKeyword: "build an app for my business",
    intent: "informational",
  },
  {
    path: "/how-to-build-an-app/hybrid-app-development",
    primaryKeyword: "hybrid app development",
    intent: "informational",
  },
  {
    path: "/industry-ecommerce/grocery-delivery-app",
    primaryKeyword: "grocery delivery app",
    intent: "informational",
  },
  {
    path: "/industry-ecommerce/delivery-app",
    primaryKeyword: "delivery app development guide",
    intent: "informational",
  },
];

/** Every internal path a content file may link to. */
export const validPaths = new Set(plannedPages.map((page) => page.path));
