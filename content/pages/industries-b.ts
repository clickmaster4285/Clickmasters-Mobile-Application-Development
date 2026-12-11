import type { LandingPage } from "./types";

export const industriesB: LandingPage[] = [
  // 1. Real estate
  {
    section: "industries",
    slug: "real-estate-app-development",
    navLabel: "Real Estate",
    navBlurb: "Property search, showings, and tenant apps",
    title: "Real Estate App Development Company | ClickMasters",
    description:
      "Real estate app development for brokerages, teams, and property managers: IDX and RESO Web API search, showing requests, agent tools, and tenant portals.",
    h1: "Real estate app development for brokerages and property managers",
    eyebrow: "Real estate app development",
    primaryKeyword: "real estate app development",
    secondaryKeywords: [
      "property search app",
      "IDX mobile app",
      "RESO Web API integration",
      "property management app development",
      "tenant portal app",
      "real estate agent app",
    ],
    serviceType: "Real estate mobile app development",
    intro: [
      "Buyers start on a portal, but they decide on a phone in a driveway. A branded app gives your brokerage a direct line to those buyers: saved searches that alert on new listings, a showing request that reaches the right agent, and a record of every home the client has looked at. ClickMasters builds iOS and Android apps for brokerages, teams, and property managers across the US.",
      "Our real estate app development work starts with the data you are licensed to use and the workflows your agents and tenants actually follow. We wire listings in through your MLS feed, connect leads to your CRM, and build the tenant and owner side of property management with the same care as the consumer search screen.",
    ],
    overview: {
      heading: "What a real estate app has to get right",
      paragraphs: [
        "Listing data is the product, and it is not yours to use freely. Each MLS licenses its data under its own rules: who may display it, which fields are allowed, how fast updates must appear, and how the listing broker is credited. Most MLSs now expose data through the RESO Web API, while some still rely on older RETS feeds or vendor-run IDX services. We design the sync, storage, and display layer around the license agreement you sign with each MLS, not around a generic scraper.",
        "The second half is the workflow behind the search. A showing request should land in the agent's calendar or showing service, not an inbox nobody checks. A lead should arrive in your CRM with the listing, the search filters, and the source attached. For property managers, the app is about rent, maintenance tickets, documents, and messages between tenants, owners, and staff.",
        "Advertising rules apply inside the app too. The Fair Housing Act prohibits ads that indicate a preference or limitation based on protected characteristics, and many states add their own categories. That affects listing descriptions, neighborhood copy, and how you target push notifications or paid campaigns. We build review steps into the content tools; your broker and counsel make the legal calls.",
      ],
    },
    problems: {
      heading: "Problems we solve for brokerages and property managers",
      items: [
        {
          title: "Leads go to portals instead of your agents",
          body: "A branded app with saved searches and instant alerts keeps past clients and sphere contacts coming back to your agents.",
        },
        {
          title: "Listing data is stale or out of compliance",
          body: "Sold homes still showing as active, missing broker attribution, or photos used outside the license terms create MLS complaints. We build a sync that follows your MLS rules for refresh, display fields, and removal.",
        },
        {
          title: "Showing requests fall through the cracks",
          body: "When a request arrives as an email, it waits. We route requests to the listing or buyer agent, confirm through your scheduling tool, and send the client a clear status.",
        },
        {
          title: "Tenants call for everything",
          body: "Rent questions, maintenance requests, and lease documents tie up phone lines. A tenant app with payments, photo-based work orders, and message history moves routine requests out of the office.",
        },
        {
          title: "Agents juggle too many tools",
          body: "Agents switch between the CRM, the MLS, e-signature, and texting. A focused agent app brings client activity, listing alerts, and quick follow-up into one place on the phone.",
        },
      ],
    },
    features: {
      heading: "Features we build into real estate apps",
      items: [
        {
          title: "Map and list property search",
          body: "Draw-on-map search, school and commute filters, polygon boundaries, and fast photo galleries backed by a search index tuned for listing data.",
        },
        {
          title: "Saved searches and listing alerts",
          body: "Push and email alerts for new listings, price changes, and status updates, with controls so clients choose how often they hear from you.",
        },
        {
          title: "IDX and RESO Web API integration",
          body: "Scheduled and incremental sync from one or more MLSs, field mapping, media handling, and display rules for attribution and disclaimers.",
        },
        {
          title: "Showing requests and scheduling",
          body: "Request a tour from a listing, propose times, and confirm through your showing service or calendar, with reminders for both sides.",
        },
        {
          title: "CRM lead routing",
          body: "New users and inquiries sent to your CRM with source, listing, and behavior data so agents can follow up with context.",
        },
        {
          title: "Tenant and owner portals",
          body: "Rent payment through a payment provider, maintenance tickets with photos, lease documents, notices, and owner statements.",
        },
        {
          title: "Agent and team tools",
          body: "Client activity feeds, shared favorites, notes, and quick actions for calling or texting, with role-based access for teams.",
        },
      ],
    },
    process: {
      heading: "How we deliver a real estate app",
      steps: [
        {
          title: "Data and license review",
          body: "We list each MLS, its feed type, and its display rules, and confirm what your brokerage is licensed to show in a mobile app.",
        },
        {
          title: "Workflow mapping",
          body: "We trace the path from search to showing to lead, or from tenant request to resolved ticket, and decide what the app owns.",
        },
        {
          title: "Design and prototype",
          body: "We design the search, listing detail, and request flows and test them with agents and a few real clients before building.",
        },
        {
          title: "Build and integrate",
          body: "We build the apps and backend in short cycles, connecting the MLS feed, CRM, scheduling, and payment providers as each piece is ready.",
        },
        {
          title: "Compliance and store review",
          body: "We check attribution, disclaimers, and Fair Housing review points with your team, then prepare App Store and Google Play submissions.",
        },
        {
          title: "Launch and maintain",
          body: "We monitor feed health, alert delivery, and crash reports after launch, and keep up with MLS rule and API changes.",
        },
      ],
    },
    technologies: {
      heading: "Technology for real estate apps",
      intro: "We choose the stack around your MLS feeds and existing systems.",
      groups: [
        {
          label: "Mobile",
          items: [
            "Swift and SwiftUI",
            "Kotlin and Jetpack Compose",
            "Flutter",
            "React Native",
          ],
        },
        {
          label: "Listing data",
          items: [
            "RESO Web API",
            "RETS (legacy feeds)",
            "IDX vendor APIs",
            "Elasticsearch or OpenSearch",
          ],
        },
        {
          label: "Maps and location",
          items: ["MapKit", "Google Maps SDK", "Mapbox", "Geocoding services"],
        },
        {
          label: "Integrations",
          items: [
            "CRM APIs",
            "Calendar and showing services",
            "E-signature APIs",
            "Payment providers for rent",
          ],
        },
      ],
    },
    useCases: {
      heading: "Real estate apps we build",
      items: [
        {
          title: "Brokerage search app",
          body: "A branded property search app for a brokerage or team, with saved searches, alerts, and agent contact on every listing.",
          href: "/services/mobile-app-development/custom-app-development",
        },
        {
          title: "Property management app",
          body: "A tenant and owner app for rent, maintenance, documents, and messaging, connected to your management software where it has an API.",
          href: "/solutions/business-app-development",
        },
        {
          title: "Rental or listing marketplace",
          body: "A two-sided product where landlords or sellers list and renters or buyers search, with moderation and messaging.",
          href: "/solutions/marketplace-app-development",
        },
        {
          title: "Agent productivity app",
          body: "An internal app for agents that pulls together client activity, new listings, and follow-up tasks.",
          href: "/solutions/enterprise-app-development",
        },
      ],
    },
    faqs: [
      {
        q: "Can we show MLS listings in our own app?",
        a: "Usually yes, if your brokerage has an IDX or data license with the MLS that covers mobile apps. Each MLS sets its own rules on display, attribution, and refresh. We review the agreement with you and build to it; your MLS and broker of record confirm the final setup.",
      },
      {
        q: "What is the RESO Web API and do we need it?",
        a: "It is the standard RESO defined for delivering MLS data over a modern web API, replacing the older RETS format at most MLSs. If your MLS offers it, we use it. If not, we work with RETS or an IDX vendor feed and keep the data layer swappable.",
      },
      {
        q: "How do you handle Fair Housing rules in the app?",
        a: "We avoid features that let users filter or target by protected characteristics, keep neighborhood copy factual, and add review steps for listing descriptions and campaigns. Legal determinations belong to your broker and counsel; we build the controls they ask for.",
      },
      {
        q: "Can tenants pay rent through the app?",
        a: "Yes, through a payment provider that handles card and bank data, so sensitive details do not sit on your servers. If you already use property management software with payment support, we connect to it rather than building a second ledger.",
      },
      {
        q: "Should we build one app for buyers and agents, or two?",
        a: "It depends on how different the jobs are. Many brokerages start with one consumer app and an agent mode behind a role check. If agent tools grow large, a separate app keeps the consumer experience simple. We help you decide during discovery.",
      },
      {
        q: "What does a real estate app cost?",
        a: "Cost depends on the number of MLS feeds, platforms, integrations, and whether you include property management features. See our cost guide for the main drivers, then talk to us for an estimate based on your scope.",
      },
    ],
    cta: {
      heading: "Plan your real estate app",
      body: "Tell us which MLSs you work with and what your agents or tenants need. We will map the data, the workflows, and a realistic first release.",
    },
    related: [
      "/services/mobile-app-development/ios-app-development",
      "/services/mobile-app-development/android-app-development",
      "/services/app-design-engineering/api-development",
      "/solutions/marketplace-app-development",
      "/industries/fintech-app-development",
    ],
    guides: [
      "/cost-pricing",
      "/how-to-build-an-app/build-an-app-for-my-business",
      "/resources/app-development-process",
    ],
  },

  // 2. Food delivery
  {
    section: "industries",
    slug: "food-delivery-app-development",
    navLabel: "Food Delivery",
    navBlurb: "Ordering, courier, and restaurant apps with POS sync",
    title: "Food Delivery App Development Company | ClickMasters",
    description:
      "Food delivery app development for restaurants and delivery startups: customer ordering, courier and restaurant apps, POS integration, and dispatch logic.",
    h1: "Food delivery app development for restaurants and delivery brands",
    eyebrow: "Food delivery app development",
    primaryKeyword: "food delivery app development",
    secondaryKeywords: [
      "restaurant ordering app",
      "courier app development",
      "restaurant app with POS integration",
      "Toast and Square integration",
      "delivery dispatch software",
      "white-label food delivery app",
    ],
    serviceType: "Food delivery mobile app development",
    intro: [
      "Third-party marketplaces bring orders, but they also keep the customer relationship and a share of every ticket. A direct ordering app lets restaurant groups and delivery brands own the menu, the loyalty program, and the data. ClickMasters handles food delivery app development for US restaurants, multi-location groups, and startups building their own delivery service.",
      "A food delivery product is really three apps and a backend: the customer app that takes the order, the restaurant side that accepts and prepares it, and the courier app that moves it. We build all of them, or the pieces you are missing, and connect them to the point-of-sale system your kitchen already runs on.",
    ],
    overview: {
      heading: "Where food delivery apps succeed or fail",
      paragraphs: [
        "The menu is harder than it looks. Modifiers, combos, required choices, item availability by location and daypart, and price differences between dine-in and delivery all have to match what the POS expects, or orders arrive wrong at the kitchen. We treat the POS as the source of truth wherever its API allows, and sync menus from Toast, Square, Clover, or similar systems instead of retyping them.",
        "Timing is the second problem. Food has a short life, so the order flow must estimate prep time, release the order to the kitchen at the right moment, and assign a courier who arrives when the bag is ready. Some brands run their own drivers; others hand off to on-demand delivery networks through their APIs. Many use both, with rules that decide which one gets each order.",
        "Payments, tips, refunds, and promotions round it out. We use payment providers that tokenize cards so your systems stay out of most PCI DSS scope, and we design refund and substitution flows with your operations team so support has a clear answer when something goes wrong.",
      ],
    },
    problems: {
      heading: "Problems we solve for restaurants and delivery brands",
      items: [
        {
          title: "Marketplace fees eat the margin",
          body: "When most digital orders come through third-party apps, the brand pays on every order and never sees the customer. A direct app shifts repeat customers to a channel you control.",
        },
        {
          title: "Orders do not match the kitchen",
          body: "Menus maintained by hand in several places drift apart. Items get sold after they run out, and modifiers print wrong. POS-driven menu sync fixes the root cause.",
        },
        {
          title: "Drivers wait, food goes cold",
          body: "Without prep-time awareness, couriers are dispatched too early or too late. Dispatch logic that reads kitchen status and courier location shortens the gap.",
        },
        {
          title: "Customers cannot see what is happening",
          body: "Calls asking where an order is take staff off the line. Live status and courier tracking on the customer's phone answer that question before it is asked.",
        },
        {
          title: "Every location runs differently",
          body: "Hours, delivery zones, fees, and menus vary by store. We build location settings that managers can change without a developer.",
        },
      ],
    },
    features: {
      heading: "Features we build into food delivery apps",
      items: [
        {
          title: "Menu with modifiers and availability",
          body: "Nested modifier groups, required and optional choices, allergen and dietary tags, and item availability by location and time of day.",
        },
        {
          title: "POS integration",
          body: "Menu sync and order injection with systems such as Toast, Square, and Clover through their partner APIs, subject to each vendor's access approval.",
        },
        {
          title: "Checkout, tips, and payments",
          body: "Apple Pay, Google Pay, and saved cards through a tokenizing payment provider, plus tips, promo codes, and gift cards.",
        },
        {
          title: "Restaurant order management",
          body: "A tablet app or web dashboard for accepting orders, adjusting prep times, marking items out of stock, and printing tickets.",
        },
        {
          title: "Courier app",
          body: "Offer acceptance, turn-by-turn navigation handoff, pickup and drop-off confirmation with photos, and earnings history for in-house drivers.",
        },
        {
          title: "Dispatch and delivery zones",
          body: "Zone polygons, distance-based fees, courier assignment rules, and optional handoff to third-party delivery networks when your fleet is full.",
        },
        {
          title: "Live tracking and notifications",
          body: "Order status updates and courier location on a map, with push and SMS notifications at each stage.",
        },
        {
          title: "Loyalty and reordering",
          body: "Points or visit-based rewards, one-tap reorder of past orders, and targeted offers based on order history.",
        },
      ],
    },
    process: {
      heading: "How we build a food delivery platform",
      steps: [
        {
          title: "Operations walkthrough",
          body: "We watch how orders move today, from ticket to bag to handoff, and list the POS, payment, and delivery partners involved.",
        },
        {
          title: "Integration access",
          body: "We start partner API applications early, since POS and delivery network approvals often set the schedule more than the code does.",
        },
        {
          title: "Customer and kitchen flow design",
          body: "We design ordering, checkout, and the restaurant screen together, so a change in one is reflected in the other.",
        },
        {
          title: "Build in slices",
          body: "We ship a working pickup flow first, then add delivery, courier tools, and loyalty, testing each slice in one location.",
        },
        {
          title: "Pilot location",
          body: "We run a live pilot at one store, fix the issues real orders reveal, and tune prep time and dispatch settings.",
        },
        {
          title: "Rollout and support",
          body: "We roll out location by location and keep monitoring order errors, payment failures, and delivery times after launch.",
        },
      ],
    },
    technologies: {
      heading: "Technology for food delivery apps",
      groups: [
        {
          label: "Apps",
          items: [
            "Flutter",
            "React Native",
            "Swift",
            "Kotlin",
            "Tablet apps for kitchens",
          ],
        },
        {
          label: "Backend and realtime",
          items: [
            "Node.js",
            "PostgreSQL with PostGIS",
            "Redis",
            "WebSockets",
            "Firebase Cloud Messaging and APNs",
          ],
        },
        {
          label: "Integrations",
          items: [
            "Toast, Square, and Clover APIs",
            "Stripe or Braintree",
            "Third-party delivery network APIs",
            "Twilio for SMS",
          ],
        },
        {
          label: "Maps",
          items: ["Google Maps Platform", "Mapbox", "Routing and ETA services"],
        },
      ],
    },
    useCases: {
      heading: "Food delivery apps we build",
      items: [
        {
          title: "Restaurant group ordering app",
          body: "A branded pickup and delivery app for a multi-location restaurant group, with POS-synced menus and loyalty.",
          href: "/industries/ecommerce-app-development",
        },
        {
          title: "Delivery startup platform",
          body: "Customer, restaurant, and courier apps plus an admin console for a new delivery service in a set of cities.",
          href: "/solutions/on-demand-app-development",
        },
        {
          title: "Restaurant marketplace",
          body: "A local marketplace where many independent restaurants list menus and share a courier pool.",
          href: "/solutions/marketplace-app-development",
        },
        {
          title: "Grocery and convenience delivery",
          body: "Larger catalogs, substitutions, and picker workflows for grocery or convenience delivery.",
          href: "/industry-ecommerce/grocery-delivery-app",
        },
      ],
    },
    faqs: [
      {
        q: "Can the app send orders straight to our POS?",
        a: "With most major POS systems, yes, through their partner or developer APIs. Access rules differ: some require partner approval, some limit which features third parties can use. We check what your POS supports before committing to a design.",
      },
      {
        q: "Do we need our own drivers?",
        a: "No. Many restaurants use third-party delivery networks that accept orders through an API and send a driver, while the customer stays in your app. Others run their own fleet. We can support either, or both with rules for which handles each order.",
      },
      {
        q: "How do you handle payment security?",
        a: "We use payment providers that tokenize card data, so card numbers never touch your servers. That greatly reduces your PCI DSS scope, though you still have responsibilities your payment provider and QSA can explain.",
      },
      {
        q: "How is this different from an on-demand services app?",
        a: "Food delivery adds menu complexity, kitchen timing, and POS integration on top of the dispatch model shared by on-demand apps. If you are building a broader services marketplace, see our on-demand app development page.",
      },
      {
        q: "Can we launch with pickup only and add delivery later?",
        a: "Yes, and it is often the smarter start. Pickup proves the menu sync, payments, and kitchen flow with less operational risk. Delivery, courier tools, and zones come in the next release.",
      },
      {
        q: "How long does a food delivery app take to build?",
        a: "A pickup-first app for one brand is a much smaller project than a three-sided delivery platform. Integration approvals often drive the timeline. See our cost guide for scope drivers, then we can estimate your specific build.",
      },
    ],
    cta: {
      heading: "Talk through your delivery app",
      body: "Share your POS, your locations, and how you deliver today. We will outline the apps, integrations, and first release that fit your operation.",
    },
    related: [
      "/solutions/on-demand-app-development",
      "/industries/ecommerce-app-development",
      "/industries/logistics-app-development",
      "/solutions/marketplace-app-development",
      "/services/app-design-engineering/backend-development",
    ],
    guides: [
      "/industry-ecommerce/delivery-app",
      "/industry-ecommerce/grocery-delivery-app",
      "/cost-pricing",
    ],
  },

  // 3. Travel
  {
    section: "industries",
    slug: "travel-app-development",
    navLabel: "Travel & Hospitality",
    navBlurb: "Booking, itineraries, and guest experience apps",
    title: "Travel App Development Company | ClickMasters",
    description:
      "Travel app development for agencies, tour operators, and hotels: flight and hotel booking APIs, offline itineraries, maps, loyalty, and guest apps.",
    h1: "Travel app development for booking, trips, and hospitality",
    eyebrow: "Travel app development",
    primaryKeyword: "travel app development",
    secondaryKeywords: [
      "travel booking app development",
      "GDS API integration",
      "hotel app development",
      "itinerary app",
      "tour operator app",
      "hospitality mobile app",
    ],
    serviceType: "Travel and hospitality mobile app development",
    intro: [
      "Travelers use their phones at the worst possible moments: on airport Wi-Fi, in a taxi with roaming off, at a front desk with a line behind them. A travel app has to hold up in those moments. ClickMasters builds mobile apps for US travel agencies, tour operators, hotel groups, and travel startups that need booking, trip management, and on-the-ground support in one product.",
      "Our travel app development work covers the supply side, where inventory and prices come from, and the trip side, where the traveler needs confirmations, directions, and help when plans change. We connect to the booking APIs you have access to and design the app to keep working when the network does not.",
    ],
    overview: {
      heading: "What makes travel apps different",
      paragraphs: [
        "Inventory lives in other people's systems. Flights come through global distribution systems such as Amadeus, Sabre, and Travelport, through airline NDC connections, or through aggregator APIs like Duffel. Hotels come through bed banks, channel managers, or affiliate programs from the large online travel agencies. Each source has its own contract, certification steps, rate rules, and cancellation logic. Choosing sources is a business decision first, and we help you weigh the technical side of it.",
        "Prices and availability change between search and payment. The app has to re-check before charging, explain fare rules in plain language, and handle a failed booking without double-charging. After booking, the itinerary becomes the product: confirmations, check-in times, gate changes, transfer details, and local directions, ideally stored on the device so they open offline.",
        "Selling travel also brings regulation. Several US states require seller-of-travel registration, and federal rules govern how airfares and fees are displayed. Hotel and tour apps collect personal and payment data. We build disclosure, consent, and payment flows to the requirements your counsel identifies, and keep card data with a compliant payment provider.",
      ],
    },
    problems: {
      heading: "Problems we solve for travel and hospitality businesses",
      items: [
        {
          title: "Booking flows break at the payment step",
          body: "Stale prices and sold-out rooms surface only after the customer enters a card. We re-price before payment and design clear recovery paths when a fare or room disappears.",
        },
        {
          title: "Itineraries are buried in email",
          body: "Travelers dig through inboxes for confirmation numbers. A single trip timeline with every booking, document, and contact solves the most common support call.",
        },
        {
          title: "The app is useless without signal",
          body: "Boarding passes, maps, and addresses that need a connection fail abroad. We cache trip data and key map areas on the device.",
        },
        {
          title: "Guests wait in line for simple requests",
          body: "Hotels want mobile check-in, digital keys where the lock system supports them, and in-stay requests without a phone call.",
        },
        {
          title: "Loyalty is disconnected from the app",
          body: "Points and member rates stuck in a separate system mean the app cannot reward direct bookings. We connect loyalty so members see their benefits where they book.",
        },
      ],
    },
    features: {
      heading: "Features we build into travel apps",
      items: [
        {
          title: "Flight and hotel search",
          body: "Search, filters, fare families, and room types from your connected suppliers, with caching to keep searches fast and supplier costs in check.",
        },
        {
          title: "Booking and payments",
          body: "Re-pricing before checkout, passenger and guest details, payment through a tokenizing provider, and clear fare and cancellation rules.",
        },
        {
          title: "Offline itinerary",
          body: "A trip timeline stored on the device with confirmations, addresses, contact numbers, and documents that open without a connection.",
        },
        {
          title: "Maps and local guidance",
          body: "Directions to hotels, meeting points, and venues, with offline map regions for tours and destinations with weak coverage.",
        },
        {
          title: "Trip change alerts",
          body: "Push notifications for schedule changes, gate updates, and booking changes from supplier webhooks or status feeds.",
        },
        {
          title: "Hotel guest features",
          body: "Mobile check-in, room service and housekeeping requests, messaging with the front desk, and digital key integration where your lock vendor offers an SDK.",
        },
        {
          title: "Loyalty and member pricing",
          body: "Member sign-in, points balance, tier benefits, and member-only rates connected to your loyalty platform.",
        },
      ],
    },
    process: {
      heading: "How we deliver a travel app",
      steps: [
        {
          title: "Supplier and scope review",
          body: "We list the inventory sources you have or need, their contract and certification steps, and which trip stages the app will cover.",
        },
        {
          title: "Traveler journey design",
          body: "We map search, booking, pre-trip, in-trip, and post-trip moments, and design for low connectivity and stressful situations.",
        },
        {
          title: "Integration build",
          body: "We build the booking backend against supplier sandboxes, including error handling for price changes, timeouts, and partial failures.",
        },
        {
          title: "App build",
          body: "We build the iOS and Android apps with offline storage, maps, and notifications, testing on real devices in airplane mode.",
        },
        {
          title: "Certification and launch",
          body: "We help complete supplier certification where required, then handle App Store and Google Play submission.",
        },
        {
          title: "Operate and extend",
          body: "We watch booking errors and supplier API changes after launch and add new suppliers or destinations as you grow.",
        },
      ],
    },
    technologies: {
      heading: "Technology for travel apps",
      groups: [
        {
          label: "Mobile",
          items: [
            "Swift",
            "Kotlin",
            "Flutter",
            "React Native",
            "SQLite and Realm for offline data",
          ],
        },
        {
          label: "Travel supply",
          items: [
            "GDS APIs (Amadeus, Sabre, Travelport)",
            "NDC airline connections",
            "Aggregator APIs such as Duffel",
            "Hotel bed bank and channel manager APIs",
          ],
        },
        {
          label: "Maps and location",
          items: ["Google Maps Platform", "Mapbox offline maps", "MapKit"],
        },
        {
          label: "Backend",
          items: [
            "Node.js or Kotlin services",
            "PostgreSQL",
            "Redis caching",
            "Stripe or Adyen",
          ],
        },
      ],
    },
    useCases: {
      heading: "Travel apps we build",
      items: [
        {
          title: "Agency booking app",
          body: "A mobile booking app for a travel agency or consolidator, connected to its existing GDS or aggregator accounts.",
          href: "/services/app-design-engineering/api-development",
        },
        {
          title: "Hotel guest app",
          body: "A guest app for a hotel group with direct booking, mobile check-in, in-stay requests, and loyalty.",
          href: "/solutions/business-app-development",
        },
        {
          title: "Tour operator app",
          body: "Trip details, offline maps, guide messaging, and day-by-day schedules for group and self-guided tours.",
          href: "/services/mobile-app-development/custom-app-development",
        },
        {
          title: "Travel experiences marketplace",
          body: "A marketplace where local hosts list tours and activities and travelers book and review them.",
          href: "/solutions/marketplace-app-development",
        },
      ],
    },
    faqs: [
      {
        q: "Can you connect our app to a GDS like Amadeus or Sabre?",
        a: "Yes, if you have or obtain access. GDS providers require a commercial agreement and often a certification process before production use. We build against their test environments and support you through certification. Aggregator APIs can be a faster path for smaller businesses.",
      },
      {
        q: "Which is better for flights, a GDS or an aggregator API?",
        a: "It depends on volume, ticketing setup, and which airlines you need. A GDS gives broad content but more contract overhead; aggregators trade some control for simpler onboarding. We lay out the tradeoffs for your case; the commercial choice is yours.",
      },
      {
        q: "Will the app work offline?",
        a: "Trip details, documents, and selected map regions can be stored on the device and open without a connection. Searching and booking still need a network, so we design those flows to fail gracefully and retry safely.",
      },
      {
        q: "Can hotel guests use their phone as a room key?",
        a: "Only if your lock system supports it. Several lock vendors provide mobile key SDKs. We integrate with the vendor your properties use; we do not replace the lock system itself.",
      },
      {
        q: "Do we need seller-of-travel registration?",
        a: "Some states require it for businesses that sell travel to their residents. That is a question for your counsel. We build the disclosures and records they ask for into the booking flow.",
      },
      {
        q: "What drives the cost of a travel app?",
        a: "The number of suppliers, the depth of the booking flow, offline needs, and hotel system integrations matter most. Our cost guide covers the general drivers, and we can estimate once we know your suppliers.",
      },
    ],
    cta: {
      heading: "Plan your travel app",
      body: "Tell us where your inventory comes from and what travelers need on the road. We will outline the integrations and the first release.",
    },
    related: [
      "/services/app-design-engineering/api-development",
      "/services/mobile-app-development/cross-platform-app-development",
      "/solutions/marketplace-app-development",
      "/industries/ecommerce-app-development",
      "/services/app-design-engineering/backend-development",
    ],
    guides: [
      "/cost-pricing",
      "/resources/app-development-process",
      "/how-to-build-an-app",
    ],
  },

  // 4. Social media
  {
    section: "industries",
    slug: "social-media-app-development",
    navLabel: "Social Media",
    navBlurb: "Feeds, messaging, media, and moderation at scale",
    title: "Social Media App Development Company | ClickMasters",
    description:
      "Social media app development for communities and creator platforms: feeds, messaging, media upload, moderation and reporting tools, and realtime scaling.",
    h1: "Social media app development built for trust and scale",
    eyebrow: "Social media app development",
    primaryKeyword: "social media app development",
    secondaryKeywords: [
      "social networking app development",
      "community app development",
      "content moderation tools",
      "in-app messaging",
      "video upload and transcoding",
      "creator platform app",
    ],
    serviceType: "Social media and community app development",
    intro: [
      "A social app is judged by two things: whether people find something worth coming back for, and whether they feel safe while they are there. ClickMasters builds community, creator, and niche social apps for US companies, with the feed, media, and messaging people expect and the moderation tools the app stores require.",
      "We approach social media app development as a product and an operations problem at the same time. The app needs a fast feed and smooth uploads, and your team needs a way to review reports, remove abuse, and respond to legal requests from the first day the app is public.",
    ],
    overview: {
      heading: "What a social app has to handle",
      paragraphs: [
        "User-generated content brings platform rules. Apple's App Store guidelines expect apps with user content to filter objectionable material, let users report content and block abusive users, act on reports in a timely way, and publish contact information. Google Play has a comparable user-generated content policy. Both stores also require apps that let people create accounts to let them delete those accounts, starting from inside the app. We build these features in from the start rather than bolting them on before review.",
        "Media is the expensive part. Photos and video must upload reliably on weak connections, be resized or transcoded into streaming formats, and be served through a CDN. Large uploads need resumable transfers; video needs adaptive bitrate playback. Each of these choices affects storage and bandwidth costs, so we size them to your expected usage.",
        "Realtime features change the backend. Live comments, typing indicators, presence, and chat need persistent connections and a fan-out design that holds up when one account has far more followers than the rest. We plan the data model for that from the beginning so you are not rewriting the feed after your first growth spike.",
      ],
    },
    problems: {
      heading: "Problems we solve for social and community apps",
      items: [
        {
          title: "App review rejections over user content",
          body: "Apps without reporting, blocking, or a clear moderation path get rejected or pulled. We build the required safety features and document them for reviewers.",
        },
        {
          title: "Uploads fail on real networks",
          body: "Large videos time out on cellular connections. Resumable, background uploads with clear progress keep creators from giving up.",
        },
        {
          title: "Feeds slow down as the graph grows",
          body: "A feed query that works for a thousand users can collapse later. We design feed generation, caching, and pagination for the growth you are planning.",
        },
        {
          title: "Moderators have no tools",
          body: "Reports pile up in a database table nobody reads. A moderation console with queues, context, actions, and audit logs makes policy enforceable.",
        },
        {
          title: "Young users and sensitive data",
          body: "If children under 13 may use the app, COPPA applies. We design age screening and parental consent flows with your counsel, or build to keep under-13 users out.",
        },
      ],
    },
    features: {
      heading: "Features we build into social media apps",
      items: [
        {
          title: "Profiles and social graph",
          body: "Profiles, follows or friend requests, groups or communities, privacy settings, and blocking that applies everywhere.",
        },
        {
          title: "Feeds and discovery",
          body: "Following, community, and topic feeds with ranking options, plus search, hashtags, and suggested accounts.",
        },
        {
          title: "Posts and media upload",
          body: "Text, photo, and video posts with resumable uploads, client-side compression, and server-side transcoding to streaming formats.",
        },
        {
          title: "Messaging and realtime",
          body: "Direct and group messages, read receipts, typing indicators, and live comments over persistent connections.",
        },
        {
          title: "Reporting and blocking",
          body: "Report flows on every post, comment, profile, and message, with reasons that map to your content policy.",
        },
        {
          title: "Moderation console",
          body: "Review queues, automated pre-screening with image and text classifiers, reviewer actions, appeals, and audit history.",
        },
        {
          title: "Account deletion and data controls",
          body: "In-app account deletion, data export, and the web deletion path Google Play asks for, with defined retention for legal holds.",
        },
        {
          title: "Notifications",
          body: "Push and in-app notifications for follows, replies, mentions, and messages, with per-type controls and quiet hours.",
        },
      ],
    },
    process: {
      heading: "How we build a social media app",
      steps: [
        {
          title: "Community and policy definition",
          body: "We define who the app is for, what content is allowed, and how reports are handled before designing screens.",
        },
        {
          title: "Core loop prototype",
          body: "We prototype the post, react, and return loop and test it with a small group to see what actually brings people back.",
        },
        {
          title: "Architecture for media and realtime",
          body: "We choose storage, transcoding, CDN, and realtime infrastructure sized to your launch and growth targets.",
        },
        {
          title: "Build with safety features",
          body: "We build the apps, backend, and moderation console together so safety features ship with the first public release.",
        },
        {
          title: "Load testing and store review",
          body: "We load test feeds and messaging, then prepare App Store and Google Play submissions with notes on moderation and deletion.",
        },
        {
          title: "Launch and iterate",
          body: "We monitor performance, abuse patterns, and engagement after launch, and adjust ranking, limits, and tooling.",
        },
      ],
    },
    technologies: {
      heading: "Technology for social apps",
      groups: [
        {
          label: "Mobile",
          items: [
            "Swift and SwiftUI",
            "Kotlin and Jetpack Compose",
            "Flutter",
            "React Native",
          ],
        },
        {
          label: "Media",
          items: [
            "Object storage with CDN",
            "FFmpeg or managed transcoding",
            "HLS adaptive streaming",
            "Managed video platforms such as Mux",
          ],
        },
        {
          label: "Realtime and data",
          items: [
            "WebSockets",
            "Redis",
            "PostgreSQL",
            "Message queues",
            "Search engines for discovery",
          ],
        },
        {
          label: "Safety",
          items: [
            "Image and text moderation APIs",
            "Hash-matching services for known abuse material",
            "Rate limiting",
            "Audit logging",
          ],
        },
      ],
    },
    useCases: {
      heading: "Social apps we build",
      items: [
        {
          title: "Niche community app",
          body: "A community for a specific interest, profession, or brand, with groups, events, and discussion.",
          href: "/solutions/mvp-development",
        },
        {
          title: "Creator platform",
          body: "Video and photo posting for creators, with followers, subscriptions, and creator tools.",
          href: "/solutions/saas-app-development",
        },
        {
          title: "Internal social network",
          body: "A company feed, recognition, and messaging app for distributed teams, tied to single sign-on.",
          href: "/solutions/enterprise-app-development",
        },
        {
          title: "Learning community",
          body: "A cohort or course community where students post, discuss, and get feedback from instructors.",
          href: "/industries/education-app-development",
        },
      ],
    },
    faqs: [
      {
        q: "What do Apple and Google require for apps with user content?",
        a: "Both expect a way to report objectionable content, block abusive users, filter content, and act on reports, along with published contact information. Both also require in-app account deletion for apps with account creation. Exact wording changes, so we check current guidelines before each submission.",
      },
      {
        q: "Who is responsible for content users post?",
        a: "In the US, Section 230 generally limits platform liability for user content, but it has exceptions, and federal law requires providers to report child sexual abuse material they become aware of. This is not legal advice; your counsel should define your obligations and policies. We build the tools to carry them out.",
      },
      {
        q: "Can the app support video like the big platforms?",
        a: "Yes, with resumable uploads, transcoding to adaptive streaming formats, and CDN delivery. Video is the largest infrastructure cost in most social apps, so we size encoding settings and storage policies to your budget.",
      },
      {
        q: "Can we use automated moderation?",
        a: "Yes, as a first pass. Image and text classifiers can flag or hold content for review, and hash-matching services catch known illegal material. Automated tools make mistakes, so we pair them with human review queues and appeals.",
      },
      {
        q: "How do we scale if the app takes off?",
        a: "We design the feed and messaging architecture for growth from the start: caching, queues, and fan-out strategies that handle accounts with very large followings. Then we load test before launch so you know where the limits are.",
      },
      {
        q: "What does a social media app cost to build?",
        a: "Media handling, realtime features, and moderation tooling are the biggest drivers. A focused community MVP is far smaller than a video-first platform. Our cost guide explains the drivers; we can estimate your scope after a short discovery.",
      },
    ],
    cta: {
      heading: "Build a community people trust",
      body: "Tell us who your app is for and what they will share. We will outline the feed, media, and safety features for a launch that passes review.",
    },
    related: [
      "/solutions/mvp-development",
      "/services/app-design-engineering/backend-development",
      "/solutions/ai-mobile-app-development",
      "/services/quality-testing/mobile-app-testing",
      "/industries/education-app-development",
    ],
    guides: [
      "/cost-pricing",
      "/resources/flutter-vs-react-native",
      "/resources/app-development-process",
    ],
  },

  // 5. Fitness
  {
    section: "industries",
    slug: "fitness-app-development",
    navLabel: "Fitness & Wellness",
    navBlurb: "Workout, coaching, and wearable-connected apps",
    title: "Fitness App Development Company | ClickMasters",
    description:
      "Fitness app development for gyms, coaches, and studios: workout and coaching apps, HealthKit and Health Connect, wearables, video, and subscriptions.",
    h1: "Fitness app development for coaches, gyms, and studios",
    eyebrow: "Fitness app development",
    primaryKeyword: "fitness app development",
    secondaryKeywords: [
      "workout app development",
      "personal training app",
      "HealthKit integration",
      "Health Connect integration",
      "wearable app development",
      "fitness subscription app",
    ],
    serviceType: "Fitness and wellness mobile app development",
    intro: [
      "Most people who download a workout app stop using it within a few weeks. The apps that keep members are the ones that fit into a routine: the right session ready when they open it, progress they can see, and a coach or community that notices when they skip. ClickMasters builds fitness apps for US gyms, studios, personal trainers, and fitness brands.",
      "Our fitness app development covers the full stack behind that experience: workout programming, video delivery, wearable and health data, subscriptions through Apple and Google billing, and the coach tools that make personal programs possible without spreadsheets.",
    ],
    overview: {
      heading: "What goes into a fitness app",
      paragraphs: [
        "Health data comes with platform rules. On iOS, HealthKit lets your app read and write workouts, heart rate, steps, and more, with the user granting each data type separately. Apple's guidelines bar using HealthKit data for advertising or selling it, and require a privacy policy. On Android, Health Connect plays a similar role, and Google Play requires you to declare and justify the health permissions you request. We request only what the product uses and explain why on the permission screen.",
        "Subscriptions shape the business. When you sell digital content such as on-demand workouts or training plans inside the app, Apple and Google generally require their in-app purchase systems, StoreKit and Google Play Billing. Rules for in-person services, coaching delivered outside the app, and links to outside purchase options differ and have changed in the US recently, so we check current guidelines when we design your pricing flow.",
        "Video and programming are the content engine. Workouts may be follow-along classes, short exercise demos, or live sessions. Programs adapt to the member's level and schedule. The coach side needs tools to build programs, assign them, and review member progress without a developer in the loop.",
      ],
    },
    problems: {
      heading: "Problems we solve for fitness businesses",
      items: [
        {
          title: "Members drop off after the first month",
          body: "Generic content and no accountability lead to churn. Personalized programs, streaks, reminders, and coach check-ins give members reasons to return.",
        },
        {
          title: "Wearable data does not reach the app",
          body: "Members track workouts on watches and bands, but the app cannot see it. HealthKit, Health Connect, and wearable APIs bring that activity in.",
        },
        {
          title: "Coaching does not scale",
          body: "Trainers write programs in documents and chase clients by text. Coach tools for templates, assignments, and progress review let one trainer serve more clients well.",
        },
        {
          title: "Subscriptions get rejected or leak revenue",
          body: "Misusing payment methods leads to store rejection, while poor renewal and grace-period handling loses paying members. We implement billing to platform rules with server-side receipt validation.",
        },
        {
          title: "Video buffers mid-workout",
          body: "Stalled playback in the middle of a set ruins the session. Adaptive streaming and downloads for offline use keep workouts running in basement gyms.",
        },
      ],
    },
    features: {
      heading: "Features we build into fitness apps",
      items: [
        {
          title: "Workout player",
          body: "Guided sessions with timers, sets, reps, rest periods, audio cues, and logging that works with the screen locked.",
        },
        {
          title: "Programs and personalization",
          body: "Multi-week plans that adjust to level, equipment, and schedule, with progress tracking and personal records.",
        },
        {
          title: "HealthKit and Health Connect",
          body: "Read and write workouts, heart rate, energy, and steps with per-type permissions and clear explanations for users.",
        },
        {
          title: "Wearable integration",
          body: "Apple Watch and Wear OS companion apps, plus connections to wearable vendor APIs where they offer them.",
        },
        {
          title: "Video on demand and live classes",
          body: "Streaming class libraries, downloads for offline use, and live sessions through a video provider.",
        },
        {
          title: "Subscriptions and memberships",
          body: "StoreKit and Google Play Billing subscriptions, free trials, server-side receipt checks, and links to gym memberships where allowed.",
        },
        {
          title: "Coach tools",
          body: "Program builder, client roster, messaging, form-check video review, and progress dashboards for trainers.",
        },
        {
          title: "Community and challenges",
          body: "Leaderboards, group challenges, and activity feeds, with the reporting and blocking tools the app stores expect.",
        },
      ],
    },
    process: {
      heading: "How we build a fitness app",
      steps: [
        {
          title: "Member and coach research",
          body: "We talk with members and coaches about routines, devices, and drop-off points to decide what the first release must do.",
        },
        {
          title: "Monetization and data plan",
          body: "We set the subscription model against store rules and list the health data types the app will request and why.",
        },
        {
          title: "Design and prototype",
          body: "We design the workout player, program flow, and coach tools, and test them with people mid-workout, not just at a desk.",
        },
        {
          title: "Build and integrate",
          body: "We build the apps, backend, video pipeline, billing, and health integrations, testing on real watches and phones.",
        },
        {
          title: "Store review and launch",
          body: "We prepare privacy labels, health permission declarations, and subscription details for App Store and Google Play review.",
        },
        {
          title: "Retention and iteration",
          body: "After launch we track retention and workout completion, and refine programs, reminders, and features with your team.",
        },
      ],
    },
    technologies: {
      heading: "Technology for fitness apps",
      groups: [
        {
          label: "Mobile and wearables",
          items: [
            "Swift and SwiftUI",
            "Kotlin",
            "Flutter",
            "React Native",
            "watchOS",
            "Wear OS",
          ],
        },
        {
          label: "Health data",
          items: ["HealthKit", "Health Connect", "Wearable vendor APIs"],
        },
        {
          label: "Billing",
          items: [
            "StoreKit 2",
            "Google Play Billing",
            "Server-side receipt validation",
            "Subscription management services",
          ],
        },
        {
          label: "Video and backend",
          items: [
            "HLS streaming",
            "Managed video platforms",
            "Node.js",
            "PostgreSQL",
            "Push notification services",
          ],
        },
      ],
    },
    useCases: {
      heading: "Fitness apps we build",
      items: [
        {
          title: "Personal training app",
          body: "A coaching app where trainers build programs, assign them to clients, and review progress and form videos.",
          href: "/solutions/saas-app-development",
        },
        {
          title: "Gym and studio member app",
          body: "Class booking, check-in, membership details, and on-demand workouts for a gym or studio brand.",
          href: "/solutions/business-app-development",
        },
        {
          title: "Workout content subscription",
          body: "A video-first subscription app with programs, downloads, and a watch companion.",
          href: "/services/mobile-app-development/ios-app-development",
        },
        {
          title: "Wellness program for employers",
          body: "A challenge and activity app for workplace wellness programs, connected to health platforms.",
          href: "/solutions/enterprise-app-development",
        },
      ],
    },
    faqs: [
      {
        q: "Can our app read data from Apple Health and Android devices?",
        a: "Yes. On iOS we use HealthKit; on Android we use Health Connect. Users grant access per data type, and both platforms restrict how the data may be used, including no advertising use. We request only what your features need.",
      },
      {
        q: "Do we have to use Apple and Google in-app purchases?",
        a: "For digital content and subscriptions consumed in the app, generally yes. In-person training, physical goods, and some person-to-person services follow different rules, and US rules on linking to outside payment have changed. We check current guidelines for your model before building.",
      },
      {
        q: "Can you build an Apple Watch or Wear OS app?",
        a: "Yes. Watch apps work well for workout tracking, timers, and heart rate during sessions. We usually build them as companions to the phone app and sync data through the health platforms and your backend.",
      },
      {
        q: "Is health data from a fitness app covered by HIPAA?",
        a: "Often not, if the app is a consumer product not working for a healthcare provider or health plan. It can be if you work with covered entities. Other rules, such as the FTC Health Breach Notification Rule and state privacy laws, may still apply. Your counsel should decide; we build to their requirements.",
      },
      {
        q: "How do you keep members engaged?",
        a: "We build the mechanics: personalized programs, reminders tied to the member's schedule, streaks, challenges, and coach check-ins. Then we measure completion and retention after launch and adjust with your team.",
      },
      {
        q: "What does a fitness app cost?",
        a: "Video libraries, wearable companions, live classes, and coach tools each add scope. A focused coaching app is smaller than a full content platform. See our cost guide for the main drivers, then contact us for an estimate.",
      },
      {
        q: "Which mobile app development companies specialize in wearable device integration?",
        a: "Look for developers who connect apps with smartwatches, fitness trackers, and other devices through Bluetooth, data synchronization, and wearable APIs. Experience with Apple Watch, Wear OS, and device compatibility is valuable.",
      },
    ],
    cta: {
      heading: "Plan your fitness app",
      body: "Tell us about your members, coaches, and content. We will outline the features, integrations, and subscription model for your first release.",
    },
    related: [
      "/industries/healthcare-app-development",
      "/services/mobile-app-development/ios-app-development",
      "/services/mobile-app-development/android-app-development",
      "/solutions/saas-app-development",
      "/services/app-design-engineering/mobile-app-design",
    ],
    guides: [
      "/cost-pricing",
      "/ios-development/app-store-optimization",
      "/resources/ios-vs-android",
    ],
  },
];
