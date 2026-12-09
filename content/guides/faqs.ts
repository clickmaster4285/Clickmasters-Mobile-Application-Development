import type { FaqItem } from "@/components/seo/StructuredData";

// Visible FAQs (and FAQPage schema) for hub guides and a few static pages.
// Do not add results or company claims the page itself does not make. The
// owner-supplied SEO FAQ set (2026-12-09) adds market price ranges to
// /cost-pricing, each labelled as a planning estimate rather than a quote.
export const guideFaqs: Record<string, FaqItem[]> = {
  "/ios-development": [
    {
      q: "When should I choose native iOS app development?",
      a: "Choose native iOS when the product depends on Apple frameworks such as HealthKit, StoreKit, Apple Pay, Live Activities, widgets, or tight camera and audio work, or when most of your audience is on iPhone and the budget should buy one polished app instead of two thinner ones.",
    },
    {
      q: "Should a new iOS app use SwiftUI or UIKit?",
      a: "SwiftUI is the default for new screens. UIKit still matters for mature controls, complex text input, and libraries that have not moved, so a mixed app is normal. Rewrite a screen when its behavior is changing, not because the framework fashion changed.",
    },
    {
      q: "How long does App Store review take?",
      a: "Review times vary. Plan a buffer of several days and plan a second submission, because incomplete metadata, a missing demo account, or unfinished privacy answers often send the first binary back.",
    },
    {
      q: "What does a first iOS release usually include?",
      a: "Accounts, the core task the user came for, push notifications, password recovery, and a basic settings screen, with offline behavior made explicit. Analytics, crash reporting, and the privacy nutrition label are release work too.",
    },
    {
      q: "How much does an iOS app cost?",
      a: "It is a scope question. Public planning conversations often place a small single-platform iOS MVP in a broad band from the mid five figures upward, and products with payments, roles, and an admin tool much higher. Those bands are not a ClickMasters measurement or a quote; ask for a scoped estimate once the flows are listed.",
    },
  ],
  "/android-development": [
    {
      q: "When should I choose native Android app development?",
      a: "Choose native Android when you need the platform's APIs directly, such as reliable background tasks, custom notifications, foldable layouts, Android TV, Wear OS, or tight camera and sensor integration, or when most of your audience is on Android.",
    },
    {
      q: "Should new Android screens use Jetpack Compose or XML views?",
      a: "Compose is a good default for new UI because state and layout live in one place. Existing XML screens do not need a rewrite to start a new feature, since the two interoperate. Rewrite a screen when the interaction is changing.",
    },
    {
      q: "Why do Google Play submissions get rejected?",
      a: "Common reasons are a data safety form that disagrees with the SDKs in the binary and a permission the app requests but never uses. Check the form against the dependency list before you submit.",
    },
    {
      q: "What is the Google Play target SDK requirement?",
      a: "Google Play raises the minimum target SDK on a published calendar, and missing it blocks updates. Put that date next to your release date so it is not a surprise.",
    },
    {
      q: "How should an Android app handle background work?",
      a: "Work that must finish needs WorkManager or a foreground service with a notification the user can understand. Design sync around meaningful moments, such as the app opening, a form being submitted, or a push arriving, rather than a timer that hopes the process stays alive.",
    },
  ],
  "/cross-platform-flutter-rn": [
    {
      q: "Are Flutter and React Native apps real native apps?",
      a: "Yes. Both produce real apps installed from the App Store and Google Play, not a wrapped website. Both still contain native iOS and Android projects; what is shared is the UI and business logic.",
    },
    {
      q: "What is the difference between Flutter and React Native?",
      a: "Flutter is written in Dart and draws its own widgets, so the UI looks the same on both platforms unless you branch it. React Native is written in JavaScript or TypeScript and hosts native views, which suits teams that already ship React on the web, but native modules become part of the work when a library lags a platform release.",
    },
    {
      q: "When is a shared codebase the right choice?",
      a: "When the product does the same job on both phones, the design can live with a shared component set, and you would rather hire one application team than two. Choose native when the product is mostly Apple frameworks, Android system integration, or a game-like custom renderer.",
    },
    {
      q: "Does cross-platform development cut the cost in half?",
      a: "Not usually. A shared codebase is often cheaper for content-shaped products, but release work still doubles: two store listings, two signing setups, and two review processes. Products that are mostly platform integration save much less.",
    },
    {
      q: "How can I test whether cross-platform fits my product?",
      a: "Build one vertical slice on both platforms: sign-in, the core task, and a store build. If that slice is already painful, a larger shared app will be more painful; if it is calm, you have evidence about your own product.",
    },
  ],
  "/cost-pricing": [
    {
      q: "How much does a mobile app cost?",
      a: "The cost follows the decisions in the app: platforms, user roles, payments, offline use, and how finished the design is. Public planning conversations often start a narrow single-platform first release in the tens of thousands of US dollars, rising with payments, moderation, or regulated data. That band is not a ClickMasters benchmark or a bid.",
    },
    {
      q: "What should I send to get an accurate estimate?",
      a: "The platforms, the first-release flows written as steps, the systems you already run, the countries you will launch in, and what you will postpone.",
    },
    {
      q: "Is a Flutter or React Native app cheaper than two native apps?",
      a: "Often, for an ordinary product UI. The savings shrink when the work involves Bluetooth, a custom camera, or heavy background processing.",
    },
    {
      q: "Should I ask for a fixed price?",
      a: "A fixed bid is honest only when the scope is fixed. If you still expect to discover the product during the build, a capped discovery phase followed by a build quote is cleaner.",
    },
    {
      q: "Is maintenance part of the cost of an app?",
      a: "Yes. Store SDK deadlines, new OS releases, and dependencies that stop compiling are ordinary. Plan a retainer or a named hypercare window with hours rather than a budget that ends on launch day.",
    },
    {
      q: "How much does it cost to hire a mobile app development company in the USA?",
      a: "Costs can range from approximately $10,000 to $150,000 or more depending on application complexity, features, design, integrations, and development requirements. Enterprise applications may require larger budgets. These are planning estimates; request a detailed project estimate for accurate pricing.",
    },
    {
      q: "How should I compare quotes from different mobile app development companies?",
      a: "Compare project scope, included features, technology stack, development timeline, UI/UX design, testing, and post-launch support. Also evaluate source code ownership, communication, and maintenance costs. The best proposal should offer long-term value rather than simply the lowest price.",
    },
    {
      q: "How much do US-based app development studios charge per hour?",
      a: "US-based studios may charge approximately $75–$200 or more per hour depending on developer experience, location, specialization, and project complexity. Rates vary by provider and are not fixed market prices. Request a detailed quote and compare deliverables as well as hourly rates.",
    },
    {
      q: "What should I budget for app design, testing, and launch services?",
      a: "Budget for UI/UX design, prototyping, development, quality assurance, security testing, and app store deployment. Costs depend on scope and complexity. Request an itemized estimate that identifies included deliverables and any recurring or third-party expenses.",
    },
    {
      q: "How do mobile development companies price projects billed by the hour?",
      a: "Hourly pricing depends on developer skills, experience, location, project complexity, and required roles. Ask for estimated hours by task, rates for each role, project management costs, testing estimates, and a process for approving additional work.",
    },
  ],
  "/how-to-build-an-app": [
    {
      q: "What are the steps to build a mobile app?",
      a: "Name the user and the job, sketch the path from install to that job being done, decide the platform, build a thin slice that runs on a phone, and only then widen it.",
    },
    {
      q: "What is a thin slice?",
      a: "Sign-in if you need accounts, the core task, and a build anyone on the team can install through TestFlight or an internal Google Play track. A simulator demo is not an install.",
    },
    {
      q: "What do I need to submit an app to the App Store or Google Play?",
      a: "The store listing, a privacy policy, a support contact, and review credentials. Prepare screenshots from the build you are actually submitting.",
    },
    {
      q: "How should a new app be tested?",
      a: "With a written script that lists the devices, the account roles, and the steps, including airplane mode if you promised offline use, a large font setting, and a failed payment if you take money.",
    },
    {
      q: "What should happen after the app launches?",
      a: "Watch crashes and the one task you promised, and fix whatever blocks that task before adding the next idea.",
    },
  ],
};

export const contactFaqs: FaqItem[] = [
  {
    q: "What should I include when I contact ClickMasters?",
    a: "The flows the app needs, the platforms, and the systems the app must call. Keep the first-release list and the later list separate so the estimate describes the product you are building.",
  },
  {
    q: "How quickly will I hear back?",
    a: "We reply within one business day with next steps.",
  },
  {
    q: "Where is ClickMasters based?",
    a: "ClickMasters is a remote-first studio working with clients worldwide. You can reach us by email, phone, or WhatsApp.",
  },
  {
    q: "Does the contact form store my message?",
    a: "No. The form opens your email app with the message addressed to our sales email. Send it from there so it reaches us; this page does not store it.",
  },
  {
    q: "How can I find local mobile app development agencies near me?",
    a: "Search local business listings and software directories, review client feedback, and compare agencies' portfolios, technical capabilities, pricing, and communication. Consider both nearby providers and experienced remote teams serving your area.",
  },
  {
    q: "How do I request a proposal from a mobile software agency?",
    a: "Provide a project brief describing business objectives, target users, features, platforms, and budget. Ask for the proposed technology, timeline, itemized pricing, milestones, deliverables, and post-launch support so you can compare agencies consistently.",
  },
  {
    q: "Can I book a consultation with a mobile app development company?",
    a: "Yes. A consultation can cover project requirements, technical challenges, estimated costs, and development strategy. Explain your idea, ask about the process, and discuss how the company could turn the concept into a functional mobile product.",
  },
];

export const solutionsFaqs: FaqItem[] = [
  {
    q: "What is a mobile app solution?",
    a: "A mobile client for a job you already run or are about to run. The hard part is usually the system behind the phone, such as a record sandbox, a core ledger, a store catalog, or a list of stops.",
  },
  {
    q: "Which industries do you have guides for?",
    a: "Healthcare, banking, grocery delivery, and local delivery. Startup MVPs and education products use the how-to-build guide and, for operating companies, the business-app guide.",
  },
  {
    q: "Are these pages case studies?",
    a: "No. The guides describe scope and do not report client results.",
  },
  {
    q: "What should I prepare before asking about an industry app?",
    a: "Who holds the data, what the phone is allowed to store, and what done looks like for one order, one visit, or one transfer, with the first-release list and the later list kept separate.",
  },
  {
    q: "Should a delivery app use the grocery or the delivery guide?",
    a: "Use the grocery guide when substitutions and delivery slots dominate the scope. Use the delivery guide when the job is a pickup and a dropoff.",
  },
];
