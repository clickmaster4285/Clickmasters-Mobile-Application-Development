import {
  checkLongformLinks,
  type Card,
  type LongformHead,
  type LongformPage,
} from "./longform";

/**
 * /technologies/frontend-technologies: Frontend Technologies pillar, a
 * category pillar under the Technology Stack page (/technologies). Built from
 * the Frontend Technologies pillar SEO brief (December 15, 2026). Targets
 * "frontend technologies".
 *
 * The brief plans four child pages under /technologies/frontend-technologies/
 * <x> and says not to build them in this task. Until a page exists (set
 * `live` in FRONTEND_PAGES and register the route in paths.ts and in
 * codeLongformPaths in ./index.ts), each card is clickable to the closest
 * existing page and says a dedicated guide is coming soon.
 *
 * Accuracy: React is a UI library, Next.js is a React framework, Angular is a
 * full application framework and Vue is a progressive framework; each card
 * states its category. No benchmarks or performance rankings.
 *
 * Images: public/assets/technologies/frontend-technologies (see
 * ../CREDITS.md). Technology tiles are original typographic illustrations,
 * not official logos.
 */

const A = "/assets/technologies/frontend-technologies";
const PL = "/technologies/programming-languages";

const photo = (name: string, alt: string) => ({
  src: `${A}/${name}.webp`,
  alt,
  width: 1376,
  height: 768,
});

const tile = (name: string, alt: string) => ({
  src: `${A}/${name}.webp`,
  alt,
  width: 960,
  height: 540,
});

export const frontendTechnologiesHead: LongformHead = {
  section: "technologies",
  navLabel: "Frontend Technologies",
  eyebrow: "Technology stack · Frontend technologies",
  h1: "Frontend Technologies for Modern Web Applications",
  intro: [
    "Frontend technologies are what people see and use in a browser: the screens, navigation, forms, dashboards and interactions of a website or web application. They decide how fast a product feels, how easy it is to use, and how well it works on phones, tablets and desktops.",
    "This guide covers four of the most widely used: React.js, a library for building interfaces; Next.js, a framework built on React; Angular, a complete application framework; and Vue.js, a progressive framework. The right choice shapes your architecture, performance, maintainability and future development.",
  ],
};

/** Planned child pages. Flip `live` once a page exists (see file comment). */
const FRONTEND_PAGES: Record<string, { path: string; live: boolean }> = {
  "react-js": {
    path: "/technologies/frontend-technologies/react-js",
    live: false,
  },
  "next-js": {
    path: "/technologies/frontend-technologies/next-js",
    live: false,
  },
  angular: {
    path: "/technologies/frontend-technologies/angular",
    live: false,
  },
  "vue-js": { path: "/technologies/frontend-technologies/vue-js", live: false },
};

type Tech = {
  key: keyof typeof FRONTEND_PAGES;
  name: string;
  category: string;
  alt: string;
  overview: string;
  howItWorks: string;
  capabilities: string;
  useCases: string;
  advantages: string;
  considerations: string;
  /** Closest existing page: the card's destination until its guide is live. */
  fallback: { href: string; label: string };
  related: string;
};

const technologies: Tech[] = [
  {
    key: "react-js",
    name: "React.js",
    category: "JavaScript UI library",
    alt: "Illustration tile for React.js: monogram Re with the label UI library, components and hooks",
    overview:
      "React is an open-source JavaScript library from Meta for building user interfaces. It focuses on the view layer: describing what the interface should look like for a given state.",
    howItWorks:
      "Interfaces are built from components written in JSX, a syntax that mixes markup with JavaScript or TypeScript. Components receive data through props, keep their own state, and share logic through hooks. When state changes, React updates only the parts of the page that need to change. Routing, server rendering and data loading come from additional libraries or a React framework such as Next.js; the React team recommends starting new apps with a framework.",
    capabilities:
      "reusable components, hooks, a large ecosystem for routing, forms, data fetching and state management, and integration with any REST or GraphQL API.",
    useCases:
      "interactive web applications, SaaS dashboards, admin panels, customer portals, e-commerce interfaces and data-driven apps.",
    advantages:
      "flexible, widely known, and backed by a very large ecosystem; the same React concepts are used in React Native for mobile apps.",
    considerations:
      "as a library, it leaves architecture choices to the team, so projects need agreed conventions for routing, state and data fetching.",
    fallback: {
      href: `${PL}/javascript`,
      label: "Explore JavaScript",
    },
    related:
      "React and [React Native](/services/mobile-app-development/react-native-app-development) share the component model, so teams can carry skills from web to mobile.",
  },
  {
    key: "next-js",
    name: "Next.js",
    category: "React-based web framework",
    alt: "Illustration tile for Next.js: monogram Nx with the label React framework, rendering and routing",
    overview:
      "Next.js is an open-source React framework from Vercel. It adds what React leaves out: file-based routing, rendering strategies, data fetching, metadata and build tooling. This website is built with Next.js.",
    howItWorks:
      "With the App Router, folders define routes, and layouts wrap pages. Components are Server Components by default and run on the server; Client Components handle interactivity in the browser. Each route can be prerendered at build time, regenerated periodically or rendered on each request, depending on its content. Route handlers and server functions can serve as a lightweight backend.",
    capabilities:
      "static generation and prerendering, server-side rendering and streaming, a metadata API for SEO tags, built-in image optimization, and deployment to Vercel, a Node.js server, containers or a static export.",
    useCases:
      "SEO-focused and content-driven websites, marketing sites, SaaS applications, e-commerce storefronts and web application portals.",
    advantages:
      "rendering can be chosen per route, search engines receive complete HTML, and routing and optimization are built in.",
    considerations:
      "the server and client split adds concepts to learn, and features that run on the server need hosting that supports them. Not every page needs server-side rendering; many are best prerendered.",
    fallback: {
      href: "/technologies/nodejs-development",
      label: "Explore Node.js Development",
    },
    related: `Next.js apps are written in [TypeScript](${PL}/typescript) or JavaScript and run their server code on Node.js.`,
  },
  {
    key: "angular",
    name: "Angular",
    category: "Full frontend application framework",
    alt: "Illustration tile for Angular: monogram Ng with the label Application framework, TypeScript",
    overview:
      "Angular is an open-source application framework maintained by Google. It provides a complete, opinionated structure for building large web applications in TypeScript.",
    howItWorks:
      "Applications are built from components with HTML templates and data binding. Services hold business logic and are provided through dependency injection. Angular includes a router, template-driven and reactive forms, an HTTP client and a command-line tool that generates, tests and builds code, with signals for fine-grained reactivity and optional server-side rendering.",
    capabilities:
      "dependency injection, routing with guards and lazy loading, robust forms and validation, HTTP communication, internationalization, and testing support through the CLI.",
    useCases:
      "enterprise web applications, complex admin dashboards, internal business portals, data-intensive tools and large, structured frontend projects.",
    advantages:
      "consistent architecture across teams, batteries included, and predictable conventions for long-lived codebases.",
    considerations:
      "more concepts to learn up front, and a more prescriptive structure than React or Vue for small projects.",
    fallback: {
      href: `${PL}/typescript`,
      label: "Explore TypeScript",
    },
    related:
      "Angular is a common choice for [enterprise applications](/solutions/enterprise-app-development) with many forms, roles and screens.",
  },
  {
    key: "vue-js",
    name: "Vue.js",
    category: "Progressive JavaScript framework",
    alt: "Illustration tile for Vue.js: monogram Vu with the label Progressive framework, reactivity",
    overview:
      "Vue.js is an open-source progressive framework for building user interfaces. Progressive means it can enhance a single part of an existing page or power a full single-page application.",
    howItWorks:
      "Components are usually written as single-file components that keep template, logic and styles together. Vue's reactivity system tracks data and updates the page when it changes. Logic is organized with the Composition API (or the Options API), Vue Router handles navigation, Pinia manages shared state, and Nuxt adds server rendering for larger sites.",
    capabilities:
      "single-file components, a fine-grained reactivity system, official router and state libraries, TypeScript support and straightforward API integration.",
    useCases:
      "interactive websites, business dashboards, customer portals, single-page applications, content-driven interfaces and enhancing existing websites.",
    advantages:
      "approachable templates, incremental adoption, and official libraries for routing and state.",
    considerations:
      "a smaller ecosystem and hiring pool than React in many markets, and server rendering requires Nuxt or custom setup.",
    fallback: {
      href: `${PL}/javascript`,
      label: "Explore JavaScript",
    },
    related:
      "Vue can be added to an existing site one feature at a time, which suits [app modernization](/services/app-lifecycle/app-modernization) work.",
  },
];

const techCards: Card[] = technologies.map((tech) => {
  const page = FRONTEND_PAGES[tech.key];
  return {
    id: tech.key,
    title: tech.name,
    image: tile(`frontend-technologies-${tech.key}-illustration`, tech.alt),
    body: [tech.overview, tech.howItWorks],
    bullets: [
      { label: "Technical category:", text: tech.category },
      { label: "Main capabilities:", text: tech.capabilities },
      { label: "Common use cases:", text: tech.useCases },
      { label: "Advantages:", text: tech.advantages },
      { label: "Considerations:", text: tech.considerations },
    ],
    href: page.live ? page.path : tech.fallback.href,
    hrefLabel: page.live ? `Explore ${tech.name}` : tech.fallback.label,
    link: page.live
      ? tech.related
      : `A dedicated ${tech.name} guide is coming soon. ${tech.related}`,
  };
});

export const frontendTechnologiesLongform: LongformPage = {
  path: "/technologies/frontend-technologies",
  breadcrumbName: "Frontend Technologies",
  hero: {
    image: photo(
      "frontend-technologies-analytics-dashboard-on-laptop",
      "Laptop screen showing a web analytics dashboard with charts and performance metrics",
    ),
    cta: {
      primaryLabel: "Discuss Your Frontend Development Project",
      secondaryLabel: "Explore the Technologies",
      secondaryHref: "#technologies",
    },
    trust: [
      "NDA before you share details",
      "Reply within 24 hours",
      "You own the code",
    ],
  },
  sections: [
    {
      id: "technologies",
      kicker: "Four technologies",
      heading: "Explore Modern Frontend Technologies",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "React, Next.js, Angular and Vue are often compared, but they are not the same kind of tool. One is a library, one is a framework built on that library, and two are frameworks with different philosophies.",
        },
        {
          type: "image",
          photo: {
            src: `${A}/frontend-technologies-categories-diagram.webp`,
            alt: "Diagram of frontend technology categories: React is a UI library for components and state; Next.js is a React framework that adds routing, rendering and data fetching; Angular is a full application framework with routing, forms, HTTP and dependency injection built in; Vue is a progressive framework that scales from one widget to a full application with Vue Router, Pinia and Nuxt",
            width: 1600,
            height: 900,
          },
          caption:
            "Four technologies, three categories. How much each one includes out of the box differs.",
        },
        { type: "cards", columns: 2, items: techCards },
      ],
    },
    {
      id: "what-is-frontend",
      kicker: "Fundamentals",
      heading: "What Is Frontend Development?",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Frontend development is building the part of a website or web application that runs in the user's browser. It turns data and business logic from the backend into screens people can read, navigate and act on.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "HTML, CSS and JavaScript.",
              text: "The browser's building blocks for structure, presentation and behavior; most frontends write JavaScript through [TypeScript](/technologies/programming-languages/typescript).",
            },
            {
              label: "User interface development.",
              text: "Layouts, navigation, forms, tables, charts and feedback.",
            },
            {
              label: "Component architecture.",
              text: "Reusable pieces such as buttons, cards and data grids, assembled into pages.",
            },
            {
              label: "Responsive layouts.",
              text: "Interfaces that adapt to phones, tablets and desktops.",
            },
            {
              label: "User interactions.",
              text: "Clicks, input, validation, loading and error states.",
            },
            {
              label: "Accessibility.",
              text: "Interfaces usable with keyboards, screen readers and other assistive technology.",
            },
            {
              label: "API-connected interfaces.",
              text: "Data loaded from and sent to backend services.",
            },
            {
              label: "Browser-based functionality.",
              text: "Routing, caching and state that run in the browser.",
            },
          ],
        },
        {
          type: "p",
          text: "Frontend technologies are distinct from [programming languages](/technologies/programming-languages), which they are written in; from [backend technologies](/technologies/backend-technologies), which run on servers; and from [mobile frameworks](/technologies/mobile-frameworks), which build native apps for phones.",
        },
      ],
    },
    {
      id: "how-to-choose",
      kicker: "Choosing",
      heading: "How to Choose the Right Frontend Technology",
      tone: "white",
      aside: photo(
        "frontend-technologies-team-wireframing",
        "Team sketching website wireframes on paper with sticky notes beside a laptop",
      ),
      blocks: [
        {
          type: "p",
          lead: true,
          text: "There is no universally best frontend technology. These factors point to the right one for your project.",
        },
        {
          type: "list",
          columns: 1,
          items: [
            {
              label: "Application requirements.",
              text: "A public website, an internal tool, a dashboard or a portal.",
            },
            {
              label: "Project complexity.",
              text: "Number of screens, roles, forms and integrations.",
            },
            {
              label: "SEO requirements.",
              text: "Whether pages must be indexed by search engines.",
            },
            {
              label: "Rendering strategy.",
              text: "Prerendered, server-rendered or client-rendered pages.",
            },
            {
              label: "User experience.",
              text: "Interactivity, real-time updates and offline needs.",
            },
            {
              label: "Performance expectations.",
              text: "Load time on mobile networks and large data views.",
            },
            {
              label: "Team expertise.",
              text: "React, Angular or Vue experience in your team.",
            },
            {
              label: "Ecosystem and integrations.",
              text: "Libraries for charts, forms, payments and auth.",
            },
            {
              label: "Accessibility.",
              text: "Requirements your audience or contracts set.",
            },
            {
              label: "Long-term maintenance.",
              text: "Who will maintain the codebase, and for how long.",
            },
          ],
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              title: "Marketing or content site that must rank",
              body: ["Next.js, prerendering most pages."],
            },
            {
              title: "Large enterprise portal with many teams",
              body: ["Angular's structure, or React with strong conventions."],
            },
            {
              title: "SaaS dashboard behind a login",
              body: ["React or Vue as a single-page app, or Next.js."],
            },
            {
              title: "Adding interactivity to an existing site",
              body: ["Vue, adopted one feature at a time."],
            },
          ],
        },
        {
          type: "cta",
          text: "Not sure which fits? Tell us about your project and we will recommend a frontend technology and explain why.",
          primaryLabel: "Choose the Right Frontend Technology",
          secondaryLabel: "Talk to Our Development Team",
          secondaryHref: "/contact",
        },
      ],
    },
    {
      id: "comparison",
      kicker: "Comparison",
      heading: "React.js vs Next.js vs Angular vs Vue.js",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "React and Next.js are not alternatives in the usual sense: Next.js is built on React and adds a full application structure around it. The table compares roles and approaches, not speed.",
        },
        {
          type: "table",
          caption: "React.js, Next.js, Angular and Vue.js compared",
          columns: ["", "React.js", "Next.js", "Angular", "Vue.js"],
          rows: [
            [
              "Technical category",
              "UI library",
              "React framework",
              "Full application framework",
              "Progressive framework",
            ],
            [
              "Main approach",
              "Components with JSX and hooks",
              "React plus routing, rendering and data conventions",
              "Components, services and dependency injection",
              "Single-file components and reactivity",
            ],
            [
              "Language",
              "JavaScript or TypeScript",
              "JavaScript or TypeScript",
              "TypeScript",
              "JavaScript or TypeScript",
            ],
            [
              "Rendering",
              "Client-side by default; server rendering through a framework",
              "Static, server-side, streaming and client rendering per route",
              "Client-side, with optional server rendering",
              "Client-side, with server rendering through Nuxt",
            ],
            [
              "Routing",
              "Separate library",
              "File-based, built in",
              "Built-in router",
              "Official Vue Router",
            ],
            [
              "Ecosystem",
              "Very large, many choices",
              "React ecosystem plus framework features",
              "Integrated official packages",
              "Official router and state libraries, growing ecosystem",
            ],
            [
              "Common use cases",
              "Dashboards, SPAs, interactive UIs",
              "SEO sites, SaaS, e-commerce, portals",
              "Enterprise apps, internal portals",
              "Dashboards, portals, enhancing sites",
            ],
            [
              "Flexibility vs. structure",
              "Most flexible",
              "Structured within React",
              "Most structured",
              "Flexible, with conventions",
            ],
            [
              "Learning and maintenance",
              "Simple core; architecture is your choice",
              "More concepts (server and client)",
              "Steeper start; consistent long term",
              "Gentle start; scales with conventions",
            ],
          ],
        },
      ],
    },
    {
      id: "business-applications",
      kicker: "By application",
      heading: "Frontend Technologies for Different Business Applications",
      tone: "white",
      blocks: [
        {
          type: "cards",
          columns: 2,
          items: [
            {
              title: "SaaS platforms",
              body: [
                "Fast dashboards, role-based screens and shared design systems; React, Next.js or Vue.",
              ],
              link: "See [SaaS app development](/solutions/saas-app-development).",
            },
            {
              title: "E-commerce websites",
              body: [
                "Indexable product pages and fast checkout favor prerendering and server rendering, often with Next.js.",
              ],
              link: "See [e-commerce app development](/industries/ecommerce-app-development).",
            },
            {
              title: "Enterprise portals",
              body: [
                "Many forms, permissions and teams benefit from Angular's structure or well-governed React.",
              ],
              link: "See [enterprise app development](/solutions/enterprise-app-development).",
            },
            {
              title: "Admin dashboards",
              body: [
                "Tables, filters, charts and bulk actions; a single-page app behind a login works well.",
              ],
              link: "See [business app development](/solutions/business-app-development).",
            },
            {
              title: "Customer portals",
              body: [
                "Accounts, billing and support views connected securely to your backend.",
              ],
            },
            {
              title: "Content management interfaces",
              body: [
                "Editors, previews and publishing workflows connected to a CMS.",
              ],
            },
            {
              title: "Marketplace platforms",
              body: [
                "Search, listings and messaging for buyers and sellers, often alongside mobile apps.",
              ],
              link: "See [marketplace app development](/solutions/marketplace-app-development).",
            },
            {
              title: "Business web applications and MVPs",
              body: [
                "A focused first version to validate a product before scaling.",
              ],
              link: "See [MVP development](/solutions/mvp-development).",
            },
          ],
        },
        {
          type: "p",
          text: "Browse all our [solutions](/solutions) for how web and mobile products fit together.",
        },
      ],
    },
    {
      id: "frontend-backend-integration",
      kicker: "Integration",
      heading: "Frontend and Backend Integration",
      tone: "dark",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "A frontend is only as useful as the data behind it. It talks to backend services through APIs, and the boundary between the two must be designed carefully.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "REST APIs.",
              text: "The most common way to read and write data.",
            },
            {
              label: "GraphQL APIs.",
              text: "Useful when screens need flexible, combined data.",
            },
            {
              label: "Authentication and authorization.",
              text: "Sign-in on the frontend; permissions enforced on the server.",
            },
            {
              label: "Data fetching.",
              text: "Loading, caching and refreshing data without blocking the page.",
            },
            {
              label: "Form submissions.",
              text: "Validation in the browser for usability, and again on the server for safety.",
            },
            {
              label: "Error handling.",
              text: "Clear messages, retries and fallbacks when requests fail.",
            },
            {
              label: "Real-time updates.",
              text: "WebSockets or server-sent events for live data.",
            },
            {
              label: "Secure session management.",
              text: "Secure, HTTP-only cookies or short-lived tokens.",
            },
          ],
        },
        {
          type: "p",
          text: "Code sent to the browser can be read by anyone, so API keys, credentials and other secrets must never be stored in frontend code. They belong on the server. We build the server side through our [API development](/services/app-design-engineering/api-development) and [backend development](/services/app-design-engineering/backend-development) services, often with [Node.js](/technologies/nodejs-development) or [Python](/technologies/python-development).",
        },
      ],
    },
    {
      id: "responsive-accessibility-performance",
      kicker: "Quality",
      heading: "Responsive Design, Accessibility and Performance",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Accessibility and performance have to be designed in from the first screen. Added at the end, they cost far more and work less well.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Responsive, mobile-first layouts.",
              text: "Design for small screens first, then enhance for larger ones.",
            },
            {
              label: "Semantic HTML.",
              text: "Headings, landmarks, buttons and lists that assistive technology understands.",
            },
            {
              label: "Accessible navigation and keyboard use.",
              text: "Every action reachable without a mouse, with visible focus.",
            },
            {
              label: "Appropriate contrast.",
              text: "Text and controls readable for people with low vision.",
            },
            {
              label: "Image optimization.",
              text: "Modern formats, correct sizes and lazy loading.",
            },
            {
              label: "Code splitting.",
              text: "Load only the code a page needs.",
            },
            {
              label: "Rendering strategy.",
              text: "Prerender what can be prerendered; render on demand only where needed.",
            },
            {
              label: "Core Web Vitals.",
              text: "Loading (LCP), responsiveness (INP) and visual stability (CLS).",
            },
            {
              label: "Performance monitoring.",
              text: "Measure real-user performance after launch and keep improving.",
            },
          ],
        },
      ],
    },
    {
      id: "process",
      kicker: "Process",
      heading: "Our Frontend Development Process",
      tone: "white",
      aside: photo(
        "frontend-technologies-wireframe-sketches",
        "Watercolor wireframe sketches of website page layouts on paper",
      ),
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Business and User Requirements",
              body: "Understand goals, users, content and the tasks the interface must support.",
              output: "Requirements and user flows",
            },
            {
              title: "Frontend Architecture Planning",
              body: "Decide structure, rendering approach, state management and how the app connects to APIs.",
              output: "Architecture plan",
            },
            {
              title: "UI/UX Design and Prototyping",
              body: "Design layouts and interactions, and test them with clickable prototypes.",
              output: "Designs and prototype",
            },
            {
              title: "Technology Selection",
              body: "Choose React, Next.js, Angular or Vue based on requirements and your team.",
              output: "Recommended stack",
            },
            {
              title: "Component and Interface Development",
              body: "Build a reusable component library, then the screens.",
              output: "Working interface",
            },
            {
              title: "Backend and API Integration",
              body: "Connect authentication, data, forms and real-time features.",
              output: "Integrated application",
            },
            {
              title: "Responsive and Accessibility Testing",
              body: "Test across devices, browsers, keyboards and screen readers.",
              output: "Tested release candidate",
            },
            {
              title: "Performance Optimization",
              body: "Measure Core Web Vitals and fix bottlenecks.",
              output: "Optimized build",
            },
            {
              title: "Deployment and Maintenance",
              body: "Release, monitor and keep frameworks and dependencies current.",
              output: "Live, maintained application",
            },
          ],
        },
        {
          type: "p",
          text: "Interface design is part of our [app design](/services/app-design-engineering/mobile-app-design) service, and quality checks run through [testing](/services/quality-testing/mobile-app-testing).",
        },
      ],
    },
    {
      id: "why-clickmasters",
      kicker: "Why ClickMasters",
      heading: "Why Choose ClickMasters for Frontend Development?",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "We build web frontends alongside the mobile apps and backends they share data with, so the whole product works as one.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              title: "Frontend architecture planning",
              body: ["Structure and rendering chosen for your product."],
            },
            {
              title: "Responsive interfaces",
              body: ["Layouts that work on every screen size."],
              link: "See [app design](/services/app-design-engineering/mobile-app-design).",
            },
            {
              title: "Modern web technologies",
              body: ["React, Next.js, Angular and Vue, chosen per project."],
            },
            {
              title: "API integration",
              body: ["Secure connections to your backend and services."],
              link: "See [API development](/services/app-design-engineering/api-development).",
            },
            {
              title: "Quality assurance",
              body: ["Device, accessibility and performance testing."],
              link: "See [testing](/services/quality-testing/mobile-app-testing).",
            },
            {
              title: "Maintenance and modernization",
              body: [
                "Framework upgrades and gradual rewrites of older frontends.",
              ],
              link: "See [app maintenance](/services/app-lifecycle/app-maintenance).",
            },
          ],
        },
        {
          type: "p",
          text: "Every project starts with an NDA, a reply within 24 hours and full ownership of your code. [Explore our technology stack](/technologies) to see how frontend fits with languages, mobile frameworks, backend and cloud.",
        },
      ],
    },
  ],
  faqHeading: "Frontend Technologies FAQs",
  faqs: [
    {
      q: "What are frontend technologies?",
      a: "They are the languages, libraries and frameworks used to build the part of a website or web app that runs in the browser, such as HTML, CSS, JavaScript or TypeScript, React, Next.js, Angular and Vue.",
    },
    {
      q: "What is the difference between frontend and backend development?",
      a: "Frontend development builds what users see and interact with in the browser. Backend development builds the servers, APIs, databases and business logic the frontend relies on.",
    },
    {
      q: "What are the most commonly used frontend technologies?",
      a: "HTML, CSS and JavaScript or TypeScript underpin every frontend. React, Next.js, Angular and Vue are among the most widely used libraries and frameworks built on them.",
    },
    {
      q: "Is React a framework or a library?",
      a: "React is a library for building user interfaces. Frameworks such as Next.js build on React and add routing, rendering and data-fetching conventions.",
    },
    {
      q: "What is the difference between React and Next.js?",
      a: "React provides components and state for the interface. Next.js is a framework built on React that adds file-based routing, server and static rendering, metadata and image optimization.",
    },
    {
      q: "What is Angular used for?",
      a: "Angular is used for large, structured web applications such as enterprise systems, admin dashboards and internal portals, where its built-in routing, forms, HTTP client and dependency injection keep teams consistent.",
    },
    {
      q: "What is Vue.js used for?",
      a: "Vue is used for interactive websites, dashboards, customer portals and single-page apps, and to add interactivity to existing pages one feature at a time.",
    },
    {
      q: "Which frontend technology is suitable for enterprise applications?",
      a: "Angular is a common choice because of its structure, and React with clear conventions is equally common. The right one depends on your team, integrations and long-term ownership.",
    },
    {
      q: "Can Next.js improve SEO for websites?",
      a: "It helps: prerendered and server-rendered pages give search engines complete HTML, and Next.js manages titles, descriptions and other metadata. Rankings still depend on content quality, site structure and performance.",
    },
    {
      q: "Can React, Angular and Vue connect with backend APIs?",
      a: "Yes. All three work with REST and GraphQL APIs, authentication services and real-time connections. Secrets and permissions stay on the server.",
    },
    {
      q: "How do frontend technologies support responsive web design?",
      a: "Components are built with responsive CSS layouts, flexible images and breakpoints, so the same interface adapts to phones, tablets and desktops.",
    },
    {
      q: "How do I choose the right frontend technology for my project?",
      a: "Weigh your application type, SEO needs, rendering strategy, complexity, team skills, integrations and maintenance plans. [Contact us](/contact) and we will recommend an option with its trade-offs.",
    },
  ],
  finalCta: {
    primaryLabel: "Get a Custom Development Quote",
    heading: "Build Your Web Application With the Right Frontend",
    body: "Tell us about your website, dashboard or portal, your users and your backend. We will recommend a frontend technology and rendering approach, explain the trade-offs and outline a practical plan.",
    points: [
      "Share your project under NDA",
      "Get a technology recommendation with trade-offs",
      "Hear back within 24 hours",
    ],
    secondaryLabel: "Talk to Our Development Team",
    secondaryHref: "/contact",
  },
  schema: {
    name: "Frontend Technologies for Modern Web Applications",
    serviceType: "Web application development",
    description:
      "An overview of frontend technologies (React.js, Next.js, Angular and Vue.js), how they differ, and how ClickMasters chooses and builds frontends for websites and web applications.",
    image: `${A}/frontend-technologies-analytics-dashboard-on-laptop.webp`,
    parent: { name: "Technology Stack", path: "/technologies" },
  },
};

checkLongformLinks(frontendTechnologiesLongform);
