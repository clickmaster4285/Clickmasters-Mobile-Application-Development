import { checkLongformLinks, type LongformPage } from "./longform";

/**
 * /services/app-design-engineering/mobile-app-design: mobile app UI/UX design service page under
 * the mobile app development pillar. Title, description, OG, H1 and intro
 * live on the LandingPage entry in services-engineering.ts.
 *
 * Images: public/assets/services/design (see CREDITS.md there).
 * No portfolio exists (/case-studies is 410), so the "projects" section
 * describes types of design work only.
 */
const img = (name: string, alt: string, width = 1200, height = 675) => ({
  src: `/assets/services/design/${name}.webp`,
  alt,
  width,
  height,
});

export const designLongform: LongformPage = {
  path: "/services/app-design-engineering/mobile-app-design",
  breadcrumbName: "Mobile App UI/UX Design",
  parents: [
    {
      name: "App Design & Engineering",
      path: "/services/app-design-engineering",
    },
  ],
  hero: {
    image: img(
      "mobile-app-design-services-hero",
      "Person holding a smartphone showing a travel app design in front of a laptop displaying app screens",
    ),
    trust: [
      "NDA before you share details",
      "Reply within 24 hours",
      "You own the design files and assets",
    ],
  },
  sections: [
    {
      id: "what-is-ui-ux",
      kicker: "Overview",
      heading: "What Are Mobile App UI and UX Design?",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "UX and UI are often mentioned together, but they solve different problems. UX design decides how the app works. UI design decides how it looks and feels.",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              title: "User experience (UX) design",
              body: ["How the app works. It covers:"],
              bullets: [
                {
                  label: "User research:",
                  text: "who the users are, what they're trying to do and what gets in their way.",
                },
                {
                  label: "User journeys:",
                  text: "the steps someone takes to reach a goal, such as booking an appointment.",
                },
                {
                  label: "Navigation structure and information architecture:",
                  text: "how content and features are organized and found.",
                },
                {
                  label: "Interaction patterns:",
                  text: "how gestures, forms, feedback and errors behave.",
                },
                {
                  label: "Usability, accessibility and task completion:",
                  text: "whether real people, including people with disabilities, can finish what they came to do.",
                },
              ],
            },
            {
              title: "User interface (UI) design",
              body: ["How the app looks and feels. It covers:"],
              bullets: [
                { label: "Visual layout", text: "and hierarchy." },
                { label: "Colors", text: "and typography." },
                { label: "Buttons, controls", text: "and icons." },
                { label: "Visual elements", text: "and motion." },
                { label: "Consistency", text: "between screens." },
                {
                  label: "The design system",
                  text: "that makes all of the above reusable.",
                },
              ],
            },
          ],
        },
        {
          type: "p",
          text: "The two depend on each other. A beautiful interface can't save a confusing flow, and a well-planned flow still fails if buttons look disabled or text is hard to read. Good mobile app UI/UX design treats them as one job.",
        },
        {
          type: "image",
          photo: img(
            "ui-vs-ux-design",
            "Diagram comparing UX design responsibilities with UI design responsibilities in a mobile app",
            1600,
            900,
          ),
        },
      ],
    },
    // Kept from the previous version of the page.
    {
      id: "problems",
      kicker: "Challenges we solve",
      heading: "Design Problems We Are Usually Brought In to Fix",
      tone: "white",
      blocks: [
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Screens without states.",
              text: "The happy path is polished, but nobody drew the empty list, the loading skeleton, the offline banner, or the failed payment. Engineers fill those gaps on the fly, and the app feels inconsistent.",
            },
            {
              label: "A web design squeezed onto a phone.",
              text: "Hover menus, dense tables and tiny tap targets copied from a desktop product. The layout technically fits, but the app is hard to use one-handed.",
            },
            {
              label: "No reusable components.",
              text: "Every screen was drawn from scratch, so there are nine button styles and four spacing scales. The code ends up with the same sprawl, and every change touches many files.",
            },
            {
              label: "Accessibility left for later.",
              text: "Low-contrast text, icons with no labels, and layouts that break at larger Dynamic Type or Android font scales. Retrofitting this after launch costs more than designing for it.",
            },
            {
              label: "Onboarding that loses people.",
              text: "Long sign-up forms and permission requests fired on first launch, before the user understands why the app needs location or notifications.",
            },
          ],
        },
      ],
    },
    {
      id: "features",
      kicker: "Services",
      heading: "Our Mobile App UI/UX Design Services",
      tone: "cream",
      blocks: [
        {
          type: "cards",
          columns: 2,
          items: [
            {
              title: "Custom Mobile App UI Design",
              body: [
                "Visual design built for your brand and your users, not a template restyled with your logo. It covers color, typography, iconography, imagery, motion, and every state of every screen: empty, loading, error, offline and success.",
              ],
              bullets: [
                {
                  label: "Problem it solves:",
                  text: "apps that look generic, inconsistent or unfinished.",
                },
                {
                  label: "Deliverables:",
                  text: "high-fidelity screens, visual style guide, icon set and motion specs (for example Lottie or Rive files).",
                },
              ],
            },
            {
              title: "Mobile App UX Design",
              body: [
                "Structure, flows and interactions that make the app easy to use. We simplify onboarding, sign-up, checkout and other critical journeys, and design forms and errors that help people succeed.",
              ],
              bullets: [
                {
                  label: "Problem it solves:",
                  text: "users who get lost, give up halfway or contact support for simple tasks.",
                },
                {
                  label: "Deliverables:",
                  text: "user flows, navigation model and interaction specs.",
                },
              ],
            },
            {
              title: "User Research and Discovery",
              image: img(
                "ux-research-affinity-mapping",
                "Sticky notes grouped on a research board during a UX affinity mapping session",
              ),
              body: [
                "We learn about your users and your business before designing anything. That means stakeholder workshops, short interviews with real users, and a review of analytics, support tickets and competitor apps.",
              ],
              bullets: [
                {
                  label: "Problem it solves:",
                  text: "designing from assumptions.",
                },
                {
                  label: "Deliverables:",
                  text: "research summary, key insights, problem statements and design priorities.",
                },
              ],
            },
            {
              title: "User Journey Mapping",
              body: [
                "Step-by-step maps of how each type of user moves through a task, including what they think and feel at each step and where friction happens. Lightweight personas can be added where they help the team make decisions.",
              ],
              bullets: [
                {
                  label: "Problem it solves:",
                  text: "features designed in isolation that don't connect into a smooth experience.",
                },
                {
                  label: "Deliverables:",
                  text: "journey maps, personas (when useful) and an opportunity list.",
                },
              ],
            },
            {
              title: "Mobile App Wireframing",
              image: img(
                "mobile-app-wireframe-sketches",
                "Designer sketching mobile app wireframes on paper with sticky notes nearby",
              ),
              body: [
                "Low-fidelity layouts that settle structure, content and navigation before visual design. Because wireframes are quick to change, this is the cheapest point to fix a flow.",
              ],
              bullets: [
                {
                  label: "Problem it solves:",
                  text: "expensive late changes after visual design or development has started.",
                },
                {
                  label: "Deliverables:",
                  text: "sitemap, information architecture and wireframes for key screens.",
                },
              ],
            },
            {
              title: "Interactive Prototyping",
              body: [
                "Clickable prototypes in Figma that feel like the real app, with taps, transitions and realistic content. You can use them for stakeholder review, usability testing and investor demos.",
              ],
              bullets: [
                {
                  label: "Problem it solves:",
                  text: "misunderstandings that only show up once the app is built.",
                },
                {
                  label: "Deliverables:",
                  text: "an interactive prototype of the main journeys.",
                },
              ],
            },
            {
              title: "iOS App Interface Design",
              body: [
                "iPhone and iPad screens that follow Apple's Human Interface Guidelines. That means tab bars, navigation stacks, sheets, SF Symbols, Dynamic Type and edge-swipe back, so the app feels native to iOS users.",
              ],
              link: "See [iOS app development](/services/mobile-app-development/ios-app-development).",
            },
            {
              title: "Android App Interface Design",
              body: [
                "Android screens based on Material Design 3: navigation bars and rails, system back behavior, dynamic color, and adaptive layouts for tablets and foldables.",
              ],
              link: "See [Android app development](/services/mobile-app-development/android-app-development).",
            },
            {
              title: "Design Systems and Component Libraries",
              image: img(
                "mobile-app-design-system",
                "Monitor showing a design system with color tokens, components and mobile screen templates",
              ),
              body: [
                "A shared library of components, styles and design tokens (named values for color, type, spacing and radius) built with auto layout in Figma. The tokens map directly to code, so designers and developers use the same building blocks.",
              ],
              bullets: [
                {
                  label: "Problem it solves:",
                  text: "inconsistent screens, slow design work and drift between design and code.",
                },
                {
                  label: "Deliverables:",
                  text: "component library, token set, usage guidelines and documentation.",
                },
              ],
            },
            {
              title: "Mobile App Redesign",
              body: [
                "Updating an app that already ships, based on evidence. We use a UX audit, analytics, user feedback and usability tests. Redesigns can be phased so that improvements roll out without disrupting existing users.",
              ],
              link: "See [app modernization](/services/app-lifecycle/app-modernization).",
            },
            {
              title: "Accessibility-Focused Design",
              body: [
                "Design that works for everyone, reviewed against WCAG 2.2. It covers color contrast, touch-target size, support for larger text sizes, clear labels, focus order, and screen reader behavior with VoiceOver and TalkBack. We check designs with tools such as Stark and verify them on devices with the Xcode Accessibility Inspector and Android Accessibility Scanner.",
              ],
            },
            {
              title: "Usability Testing and Design Validation",
              body: [
                "Moderated or unmoderated sessions in which real users try key tasks on a prototype or a live app. Tools such as Maze, Lookback or UserTesting can be used, depending on the project.",
              ],
              bullets: [
                {
                  label: "Problem it solves:",
                  text: "launching without knowing whether people can use the app.",
                },
                {
                  label: "Deliverables:",
                  text: "test plan, findings ranked by severity, and recommended changes.",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "why-it-matters",
      kicker: "Why it matters",
      heading: "Why UI/UX Design Matters for Mobile Applications",
      tone: "white",
      blocks: [
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "First impressions.",
              text: "Onboarding and the first screens decide whether people keep the app or delete it.",
            },
            {
              label: "Easy navigation.",
              text: "Users should always know where they are, where to go next and how to get back.",
            },
            {
              label: "Clear information hierarchy.",
              text: "On a small screen, the most important action and information have to stand out.",
            },
            {
              label: "Consistent interaction patterns.",
              text: "When controls behave the same way everywhere, users stop having to think about them.",
            },
            {
              label: "Reduced confusion.",
              text: "Clear labels, helpful errors and visible system status mean fewer abandoned tasks and support requests.",
            },
            {
              label: "Accessibility.",
              text: "Accessible design serves people with disabilities, older users and anyone using a phone in bright sun or with one hand.",
            },
            {
              label: "Better task completion.",
              text: "Fewer steps and better defaults help people finish what they came to do.",
            },
            {
              label: "Consistent visual identity.",
              text: "The app should feel like your brand, the same way your website and marketing do.",
            },
            {
              label: "Usability across screen sizes.",
              text: "Layouts have to work on small phones, large phones, tablets and foldables.",
            },
          ],
        },
        {
          type: "p",
          text: "Good UI/UX design for mobile apps supports business goals such as sign-ups, purchases, retention and fewer support tickets, because it removes the reasons people fail. The results still depend on the product, the market and how the app is built, so we measure them after launch instead of promising numbers up front.",
        },
      ],
    },
    {
      id: "process",
      kicker: "Process",
      heading: "Our Mobile App Design Process",
      tone: "dark",
      blocks: [
        {
          type: "image",
          photo: img(
            "mobile-app-design-process",
            "Ten-step mobile app design process from discovery and user research to developer handoff and iteration",
            1600,
            900,
          ),
        },
        {
          type: "steps",
          items: [
            {
              title: "Discovery and business understanding",
              body: "Goals, audience, constraints, success measures and existing assets. It keeps design decisions tied to business goals.",
              output: "Design brief.",
            },
            {
              title: "User research",
              body: "Interviews, analytics, support data and competitor review. It replaces assumptions with evidence.",
              output: "Research insights.",
            },
            {
              title: "User personas and journey mapping",
              body: "Who the users are, what they need, and how they move through key tasks. It reveals friction before screens exist.",
              output: "Personas (where useful) and journey maps.",
            },
            {
              title: "Information architecture",
              body: "Content structure, navigation model and naming, so people find things where they expect them.",
              output: "Sitemap and navigation plan.",
            },
            {
              title: "Wireframing",
              body: "Low-fidelity layouts for key screens and flows. Structure is settled while it's still cheap to change.",
              output: "Wireframes and user flows.",
            },
            {
              title: "Visual UI design",
              body: "Brand applied to every screen and state, with platform conventions for iOS and Android. This is the look and feel users will trust.",
              output: "High-fidelity designs and a style guide.",
            },
            {
              title: "Interactive prototyping",
              body: "Clickable Figma prototypes of the main journeys, so stakeholders and users can try the app before it's built.",
              output: "Prototype.",
            },
            {
              title: "Usability testing",
              body: "Real users attempt real tasks, and issues are prioritized and fixed. Problems are found before launch, not after.",
              output: "Test findings and design updates.",
            },
            {
              title: "Developer handoff",
              body: "Specs, tokens, assets and states delivered in Figma Dev Mode, with walkthroughs, so the built app matches the approved design.",
              output: "Handoff package.",
            },
            {
              title: "Design iteration and improvements",
              body: "After launch, we review analytics such as Firebase funnels or Hotjar, plus feedback, and keep improving.",
              output: "A prioritized improvement backlog.",
            },
          ],
        },
        {
          type: "p",
          text: "Design is one phase of our broader [app development process](/resources/app-development-process).",
        },
      ],
    },
    {
      id: "technologies",
      kicker: "Tools",
      heading: "Mobile App Design Tools and Technologies",
      tone: "cream",
      aside: img(
        "mobile-app-prototyping-tablet",
        "Designer using a stylus on a tablet to refine mobile app wireframes",
      ),
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Our design work runs on Figma, FigJam and Figma Dev Mode, with auto layout, design tokens (Tokens Studio), Lottie, Rive, SF Symbols and Material Symbols. Research and testing use Maze, Lookback, UserTesting, Hotjar and Firebase Analytics funnels. Accessibility is checked against WCAG 2.2 with Stark, the Xcode Accessibility Inspector and the Android Accessibility Scanner.",
        },
        {
          type: "table",
          caption: "Mobile app design tools and concepts, and what each is for",
          columns: ["Tool or concept", "What it's for"],
          rows: [
            [
              "Figma",
              "Interface design, prototyping and collaboration in one shared file",
            ],
            ["FigJam", "Workshops, flows, journey maps and research synthesis"],
            [
              "Adobe XD files",
              "Some existing products still have XD files. We can work from them and move them into Figma where that helps",
            ],
            [
              "Design systems",
              "Rules, components and patterns that keep the product consistent",
            ],
            [
              "Component libraries",
              "Reusable buttons, inputs, cards and navigation elements with all their states",
            ],
            [
              "Auto layout",
              "Components that resize correctly with content, like real app layouts",
            ],
            [
              "Design tokens",
              "Named values for color, type and spacing that map directly to code",
            ],
            [
              "Interactive prototypes",
              "Clickable flows for reviews and usability tests",
            ],
            [
              "Responsive layouts",
              "Designs that adapt to phones, tablets and foldables",
            ],
            [
              "Accessibility guidelines",
              "WCAG 2.2 criteria for contrast, sizing, labels and navigation",
            ],
            [
              "iOS Human Interface Guidelines",
              "Apple's conventions for iPhone and iPad apps",
            ],
            ["Material Design 3", "Google's design system for Android apps"],
          ],
        },
        {
          type: "p",
          text: "Why design-to-code consistency matters: if the design file and the app use different spacing, colors or component behaviors, the product drifts with every release. Tokens and a shared component library keep both in sync. Developers implement exactly what was designed, and future design changes are faster to ship.",
        },
      ],
    },
    {
      id: "ios-vs-android",
      kicker: "Platforms",
      heading: "iOS vs Android App UI/UX Design",
      tone: "white",
      blocks: [
        {
          type: "image",
          photo: img(
            "ios-vs-android-app-design",
            "Comparison of iOS and Android design conventions with a shared brand design system",
            1600,
            900,
          ),
        },
        {
          type: "table",
          caption: "iOS and Android design conventions compared",
          columns: [
            "Area",
            "iOS (Apple Human Interface Guidelines)",
            "Android (Material Design 3)",
          ],
          rows: [
            [
              "Primary navigation",
              "Tab bar at the bottom; navigation stacks",
              "Navigation bar, navigation rail on larger screens, or drawer",
            ],
            [
              "Back behavior",
              "Back button in the navigation bar and edge-swipe gesture",
              "System back gesture and button",
            ],
            [
              "Typography",
              "San Francisco (SF Pro), Dynamic Type sizes",
              "Roboto or a brand font, Material type scale",
            ],
            [
              "Common controls",
              "Switches, pickers, segmented controls, action sheets",
              "Switches, chips, FABs, snackbars, bottom sheets",
            ],
            ["Icons", "SF Symbols", "Material Symbols"],
            [
              "Screen variety",
              "iPhone sizes and iPad, with predictable dimensions",
              "Many sizes, densities, tablets and foldables",
            ],
            [
              "Color",
              "Semantic system colors, light and dark modes",
              "Dynamic color from the user's wallpaper, light and dark modes",
            ],
          ],
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              title: "When a shared design system works",
              body: [
                "Brand colors, typography tokens, icon style, content, illustrations and core journeys can be shared across iOS and Android. This keeps the brand consistent and saves a lot of duplicate design work. It suits most cross-platform apps.",
              ],
              link: "Built with [Flutter](/services/mobile-app-development/flutter-app-development) or [React Native](/services/mobile-app-development/react-native-app-development).",
            },
            {
              title: "When to adapt per platform",
              body: [
                "Navigation, back behavior, system controls, date pickers, permission prompts and share sheets should follow each platform's conventions. Users expect them to work the way the rest of their phone does.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "deliverables",
      kicker: "Deliverables",
      heading: "Mobile App Design Features and Deliverables",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "What you receive depends on the project scope. A full engagement can include:",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "User flows:",
              text: "diagrams of each key task from start to finish.",
            },
            {
              label: "Sitemap and information architecture:",
              text: "how screens and content are organized.",
            },
            {
              label: "Low-fidelity wireframes:",
              text: "structure and layout without visual styling.",
            },
            {
              label: "High-fidelity screen designs:",
              text: "final visuals for every screen and state.",
            },
            {
              label: "Interactive prototypes:",
              text: "clickable Figma flows.",
            },
            {
              label: "Component libraries:",
              text: "reusable UI components with variants and states.",
            },
            {
              label: "Design systems:",
              text: "tokens, components, patterns and usage guidelines.",
            },
            {
              label: "Responsive screen layouts:",
              text: "phone, tablet and foldable variations where needed.",
            },
            {
              label: "UI specifications:",
              text: "spacing, sizing, typography, motion and behavior details.",
            },
            {
              label: "Developer handoff documentation:",
              text: "annotated files in Dev Mode, exported assets and walkthrough sessions.",
            },
          ],
        },
        {
          type: "p",
          text: "Ownership is clear: you own the design files, components, tokens and assets. They live in your Figma organization or are transferred to it.",
        },
      ],
    },
    {
      id: "use-cases",
      kicker: "Industries",
      heading: "Mobile App UI/UX Design for Different Industries",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "These are typical design considerations for each industry. The details for your industry are confirmed during discovery.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Healthcare.",
              text: "Simple booking and check-in for patients of every age. Large, readable text, careful handling of sensitive information, and clear consent screens. See [healthcare app development](/industries/healthcare-app-development).",
            },
            {
              label: "E-commerce and retail.",
              text: "Fast product discovery, filters that work on small screens, and a short checkout with Apple Pay and Google Pay. See [e-commerce app development](/industries/ecommerce-app-development).",
            },
            {
              label: "Education.",
              text: "Clear progress tracking, distraction-free lessons, and interfaces suited to the age group. See [education app development](/industries/education-app-development).",
            },
            {
              label: "Fintech.",
              text: "Trust-building onboarding and identity checks, clear balances and transaction history, and confirmation steps for money movement. See [fintech app development](/industries/fintech-app-development).",
            },
            {
              label: "Logistics and transportation.",
              text: "Driver screens readable at a glance, large touch targets for gloves, offline states and quick scanning flows. See [logistics app development](/industries/logistics-app-development).",
            },
            {
              label: "Real estate.",
              text: "Map and list views, saved searches, photo-rich listings and easy contact with agents. See [real estate app development](/industries/real-estate-app-development).",
            },
            {
              label: "Travel and hospitality.",
              text: "Booking flows, itineraries available offline, and mobile check-in. See [travel app development](/industries/travel-app-development).",
            },
            {
              label: "On-demand services.",
              text: "Separate customer, provider and admin experiences, with live status and tracking. See [on-demand app development](/solutions/on-demand-app-development).",
            },
            {
              label: "Enterprise applications.",
              text: "Role-based screens, dense data presented clearly, and workflows that match how staff actually work. See [enterprise app development](/solutions/enterprise-app-development).",
            },
          ],
        },
      ],
    },
    {
      id: "redesign",
      kicker: "Redesign",
      heading: "Mobile App Redesign and UX Improvements",
      tone: "cream",
      aside: img(
        "mobile-ui-color-palette",
        "Color swatch fan deck used to define a mobile app color palette",
      ),
      blocks: [
        {
          type: "p",
          lead: true,
          text: "An existing app may need a redesign when users struggle with it, when it looks behind current iOS and Android conventions, or when the original design wasn't built to grow. We don't promise specific improvement numbers up front. We agree on what to measure and report what changes.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Confusing navigation:",
              text: "users can't find key features.",
            },
            {
              label: "An outdated interface:",
              text: "it looks behind current iOS and Android conventions.",
            },
            {
              label: "Inconsistent components:",
              text: "different buttons, inputs and styles on different screens.",
            },
            {
              label: "Poor accessibility:",
              text: "low contrast, tiny targets, or no screen reader support.",
            },
            {
              label: "Difficult user journeys:",
              text: "too many steps or confusing forms.",
            },
            {
              label: "Unclear calls to action:",
              text: "users don't know what to do next.",
            },
            {
              label: "Inconsistent behavior across screens:",
              text: "the same gesture or control does different things.",
            },
            {
              label: "New business or feature requirements:",
              text: "the original design wasn't built to grow.",
            },
          ],
        },
        {
          type: "steps",
          items: [
            {
              title: "UX audit",
              body: "We review heuristics, accessibility and consistency, and add analytics and user feedback.",
            },
            {
              title: "Usability testing",
              body: "Real users try key tasks so we see where they struggle.",
            },
            {
              title: "Prioritized plan",
              body: "Changes are ranked by user impact and effort.",
            },
            {
              title: "Iterative releases",
              body: "A design system is often introduced first, then journeys are improved one at a time and measured after each release.",
            },
          ],
        },
      ],
    },
    {
      id: "cost",
      kicker: "Cost",
      heading: "Mobile App UI/UX Design Cost",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "The cost of mobile app design services depends on scope. The main factors are:",
        },
        {
          type: "table",
          caption: "What drives mobile app UI/UX design cost",
          columns: ["Cost factor", "How it affects the budget"],
          rows: [
            [
              "Number of screens",
              "More screens and states mean more design time",
            ],
            [
              "Application complexity",
              "Roles, rules, data-heavy screens and edge cases",
            ],
            [
              "Research requirements",
              "Interviews, analytics review and competitor analysis",
            ],
            [
              "Number of user journeys",
              "Each key journey needs flows, wireframes, design and testing",
            ],
            [
              "Custom illustrations and visual assets",
              "Illustrations, icon sets, animation and motion work",
            ],
            [
              "Prototype requirements",
              "Simple click-through vs high-fidelity interactive prototypes",
            ],
            [
              "Design system complexity",
              "Starting fresh vs extending an existing system, and the number of components and variants",
            ],
            [
              "Platform requirements",
              "iOS only, Android only, both, tablets or foldables",
            ],
            [
              "Usability testing",
              "Number of sessions and rounds, moderated or unmoderated",
            ],
            [
              "Revisions and handoff",
              "Review cycles, documentation depth and support during the build",
            ],
          ],
        },
        {
          type: "p",
          text: "Why scope comes first: a 10-screen MVP with an existing brand needs very different work from a 60-screen enterprise app that needs a new design system and accessibility testing. We scope design after a discovery call, based on the number of flows, how much research is needed, and whether a design system already exists. Then we give you a clear estimate. See our [mobile app development cost guide](/cost-pricing).",
        },
        {
          type: "cta",
          text: "Discuss your app design requirements and get a recommended scope.",
        },
      ],
    },
    {
      id: "why-clickmasters",
      kicker: "Why ClickMasters",
      heading: "Why Work With ClickMasters?",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "What you can expect from us as your mobile app design company:",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Design that holds up in code.",
              text: "Our designers and engineers work on the same team, so every design is checked for what can actually be built.",
            },
            {
              label: "Discovery before pixels.",
              text: "We start with your business goals and your users, not a mood board.",
            },
            {
              label: "Collaboration you can see.",
              text: "You get shared Figma and FigJam files, regular reviews, and prototypes you can test yourself. We're a remote-first team working with clients in the United States and worldwide.",
            },
            {
              label: "Consistency by design.",
              text: "Component libraries and design tokens keep every screen, and future screens, consistent.",
            },
            {
              label: "A clean developer handoff.",
              text: "Specs, states and tokens are delivered in Figma Dev Mode, and the designer stays available during the build.",
            },
            {
              label: "Quality checks built in.",
              text: "We test accessibility against WCAG 2.2 and run usability tests with real users where the scope allows.",
            },
            {
              label: "You own the work.",
              text: "You own the design files, components, tokens and assets, in your own Figma organization. We sign an NDA before you share details.",
            },
          ],
        },
        {
          type: "p",
          text: "Need the app built too? See our [mobile app development services](/services/mobile-app-development) or [custom mobile app development](/services/mobile-app-development/custom-app-development).",
        },
      ],
    },
    {
      id: "projects",
      kicker: "What we design",
      heading: "Design Work We Can Deliver",
      tone: "white",
      blocks: [
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "New product design:",
              text: "research, flows, prototype and a complete UI for an MVP before development starts.",
            },
            {
              label: "Redesigns:",
              text: "a UX audit, usability testing and a phased redesign of an app already in the stores.",
            },
            {
              label: "Design systems:",
              text: "a component library and token set for a growing app or a family of apps.",
            },
            {
              label: "Accessibility reviews:",
              text: "WCAG 2.2 checks and remediation designs for existing apps.",
            },
          ],
        },
      ],
    },
  ],
  faqHeading: "Mobile App UI/UX Design: Frequently Asked Questions",
  faqs: [
    {
      q: "What is mobile app UI/UX design?",
      a: "It's the work of making an app easy to use (UX) and clear and attractive to look at (UI). It includes research, user flows, wireframes, prototypes, visual design, design systems and usability testing for iOS and Android apps.",
    },
    {
      q: "What is the difference between UI and UX design?",
      a: "UX design decides how the app works: structure, navigation, flows and usability. UI design decides how it looks: layout, color, typography, controls and visual consistency. An app needs both to be useful and pleasant.",
    },
    {
      q: "How much do mobile app design services cost?",
      a: "It depends on the number of screens and journeys, how much research is needed, prototype fidelity, design system complexity, platforms and testing. We scope it after a discovery call and give you a clear estimate. See our [cost guide](/cost-pricing).",
    },
    {
      q: "How long does mobile app UI/UX design take?",
      a: "It depends on scope. A focused MVP with a few core journeys takes much less time than a large app that needs research, a full design system and several testing rounds. Your timeline is set during scoping. Design can also overlap with development, so building starts on approved flows.",
    },
    {
      q: "Why is UX design important for mobile applications?",
      a: "Mobile users have small screens, limited attention and many alternatives. UX design makes key tasks quick and obvious, which reduces abandonment, mistakes and support requests. It also catches problems before they become expensive to fix in code.",
    },
    {
      q: "What is included in a mobile app design process?",
      a: "Typically: discovery, user research, personas and journey maps, information architecture, wireframes, visual UI design, interactive prototypes, usability testing, developer handoff and iteration after launch. The exact steps depend on scope.",
    },
    {
      q: "What is the difference between wireframes and prototypes?",
      a: "Wireframes are simple, static layouts that settle structure and content. Prototypes link screens together so you can tap through a flow as if it were the real app. Wireframes come first; prototypes test whether the flow works.",
    },
    {
      q: "Can you design applications for both iOS and Android?",
      a: "Yes. We usually create one shared design system for brand, typography and components. Then we adapt navigation, controls and system behaviors to Apple's Human Interface Guidelines and Material Design 3, so the app feels native on each platform.",
    },
    {
      q: "What tools are used for mobile app UI/UX design?",
      a: "We use Figma for design and prototyping, FigJam for workshops and flows, and design tokens for consistency with code. For testing and accessibility checks we use tools such as Maze, Lookback and Stark.",
    },
    {
      q: "Can an existing mobile application be redesigned?",
      a: "Yes. A redesign starts with a UX audit, analytics review and usability testing to find what's actually causing problems. Changes are often released in phases, so existing users aren't disrupted. See [app modernization](/services/app-lifecycle/app-modernization).",
    },
    {
      q: "Do mobile app designers provide developer handoff files?",
      a: "Yes. Handoff includes annotated designs in Figma Dev Mode, component and token documentation, exported assets, and specs for every state. Our designers also stay available to answer questions during development.",
    },
    {
      q: "How does usability testing improve mobile app design?",
      a: "Real users try real tasks on a prototype or app while we observe where they hesitate, misunderstand or fail. Those findings are prioritized and fixed before launch, which is far cheaper than fixing them after release.",
    },
  ],
  finalCta: {
    heading: "Start Your Mobile App Design Project",
    body: "Planning a new app, redesigning an existing one, or need a design system your developers can build? Tell us about your users, your goals and where you are today. We'll recommend the right scope, from a focused prototype to a complete design system, and give you a clear plan and estimate.",
    points: [
      "Share your idea under NDA",
      "Get a recommended design scope",
      "Receive a clear plan, timeline and pricing within 24 hours",
    ],
    secondaryLabel: "Explore Our Services",
    secondaryHref: "/services",
  },
  schema: {
    name: "Mobile App UI/UX Design Services",
    serviceType: "Mobile application UI/UX design",
    description:
      "UX research, user flows, wireframes, Figma prototypes, UI design, design systems, accessibility review, usability testing and developer handoff for iOS and Android apps.",
    image: "/assets/services/design/mobile-app-design-services-hero.webp",
    parent: {
      name: "Mobile App Development Services",
      path: "/services/mobile-app-development",
    },
  },
};

checkLongformLinks(designLongform);
