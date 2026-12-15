import { stripLinks } from "./longform";
import { realEstateLongform } from "./longform-real-estate-app-development";
import { foodDeliveryLongform } from "./longform-food-delivery-app-development";
import { travelLongform } from "./longform-travel-app-development";
import { socialMediaLongform } from "./longform-social-media-app-development";
import { fitnessLongform } from "./longform-fitness-app-development";
import type { LandingPage } from "./types";

export const industriesB: LandingPage[] = [
  // 1. Real estate
  {
    section: "industries",
    slug: "real-estate-app-development",
    navLabel: "Real Estate",
    navBlurb: "Property search, showings, and tenant apps",
    title: "Real Estate App Development | Custom Property Apps",
    description:
      "Build custom real estate apps for property listings, search, management, rentals, and marketplaces. Explore mobile app development for real estate businesses.",
    og: {
      title: "Real Estate App Development Company | ClickMasters",
      description:
        "Property search, listing, agent, marketplace, rental and property management apps for US property businesses, with MLS and IDX integration built to your data licenses.",
      image: {
        url: "/assets/industries/real-estate/real-estate-app-development-og.jpg",
        width: 1200,
        height: 630,
        alt: "Modern two-story family home",
      },
    },
    h1: "Real Estate App Development Solutions for Modern Property Businesses",
    eyebrow: "Real estate app development",
    primaryKeyword: "real estate app development",
    secondaryKeywords: [
      "real estate app development company",
      "real estate app development services",
      "real estate mobile app development",
      "custom real estate app development",
      "property app development",
      "property listing app development",
      "real estate marketplace app development",
      "property management app development",
      "real estate agent app development",
      "proptech app development",
    ],
    serviceType: "Real estate app development",
    intro: [
      "Real estate app development helps agencies, brokerages, property managers and PropTech companies give buyers, renters, agents and owners a better digital experience: faster property discovery, organized listings, quicker agent-client communication, simpler viewings and less paperwork in rentals and property management. ClickMasters designs and builds custom real estate apps for iOS, Android and the web.",
      "We start from the listing data you are licensed to use and the workflows your people actually follow, then build search, agent, rental and management tools around them, with fair housing, privacy and MLS display rules considered from the start.",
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
    faqs: realEstateLongform.faqs.map((f) => ({ q: f.q, a: stripLinks(f.a) })),
    cta: {
      heading: "Build a Custom Real Estate App for Your Property Business",
      body: "Tell us which MLSs and systems you work with and what your agents, owners or tenants need. We will map the data, workflows and a realistic first release.",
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
    title: "Food Delivery App Development | Custom Restaurant Apps",
    description:
      "Build custom food delivery apps for restaurants, startups, and food marketplaces. Explore online ordering, restaurant management, and delivery app solutions.",
    og: {
      title: "Food Delivery App Development Company | ClickMasters",
      description:
        "Customer ordering, restaurant, driver and admin apps for restaurants, chains, cloud kitchens and food marketplaces, with POS, payment and delivery integrations.",
      image: {
        url: "/assets/industries/food-delivery/food-delivery-app-development-og.jpg",
        width: 1200,
        height: 630,
        alt: "Chefs plating a dish in a restaurant kitchen",
      },
    },
    h1: "Food Delivery App Development Solutions for Restaurants and Food Businesses",
    eyebrow: "Food delivery app development",
    primaryKeyword: "food delivery app development",
    secondaryKeywords: [
      "food delivery app development company",
      "food delivery app development services",
      "custom food delivery app development",
      "food ordering app development",
      "restaurant app development",
      "online food ordering app development",
      "multi-restaurant delivery app development",
      "cloud kitchen app development",
      "food delivery marketplace development",
      "food delivery driver app development",
      "delivery dispatch software",
    ],
    serviceType: "Food delivery app development",
    intro: [
      "Food delivery app development gives restaurants, chains, cloud kitchens and delivery startups their own ordering and delivery platform: menus customers can customize, secure checkout, orders that reach the kitchen correctly, driver dispatch and live status from the pass to the door. ClickMasters designs and builds custom food ordering and delivery apps for iOS, Android and the web.",
      "Most food delivery products are several apps on one backend: the customer app, the restaurant dashboard, the driver app and an admin console. We build all of them or the pieces you are missing, and connect them to the POS, payment and delivery providers you already use.",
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
    faqs: foodDeliveryLongform.faqs.map((f) => ({
      q: f.q,
      a: stripLinks(f.a),
    })),
    cta: {
      heading: "Build a Custom Food Delivery App for Your Restaurant Business",
      body: "Share your POS, your locations and how you deliver today. We will outline the apps, integrations and first release that fit your operation.",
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
    title: "Travel App Development Company | Custom Travel Apps",
    description:
      "Build scalable travel apps with booking, trip planning, hotel and flight integrations, and intelligent travel experiences. Explore our development solutions.",
    og: {
      title: "Travel App Development Company | ClickMasters",
      description:
        "Flight, hotel and tour booking apps, OTA platforms, itinerary and hotel guest apps with GDS, NDC and supplier API integrations, built around your travel business.",
      image: {
        url: "/assets/industries/travel/travel-app-development-og.jpg",
        width: 1200,
        height: 630,
        alt: "Traveler with a suitcase at an airport gate",
      },
    },
    h1: "Travel App Development Solutions for Modern Travel Businesses",
    eyebrow: "Travel app development",
    primaryKeyword: "travel app development",
    secondaryKeywords: [
      "travel app development company",
      "travel application development",
      "custom travel app development",
      "travel booking app development",
      "travel software development",
      "travel agency app development",
      "hotel booking app development",
      "flight booking app development",
      "tourism app development",
      "travel portal development",
    ],
    serviceType: "Travel app development",
    intro: [
      "Travel app development gives travel agencies, tour operators, OTAs, hotel groups and travel startups custom apps for flight, hotel and tour booking, trip planning and itinerary management, built on reliable integrations with the suppliers where travel inventory lives. ClickMasters designs and builds scalable travel apps for iOS, Android and the web, for new products and established businesses alike.",
      "We plan around the realities of travel: prices and availability that change between search and payment, supplier agreements and certification, travelers without signal abroad, and bookings that need changes, cancellations and refunds handled correctly.",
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
    faqs: travelLongform.faqs.map((f) => ({ q: f.q, a: stripLinks(f.a) })),
    cta: {
      heading: "Ready to Build Your Custom Travel App?",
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
      "Build custom social media and networking apps with engaging features, secure architecture and scalable technology. Explore social app development services.",
    og: {
      title: "Social Media App Development | Custom Social Networking Apps",
      description:
        "Community, creator, messaging, professional networking and live streaming apps with feeds, real-time chat, media processing and moderation built in from day one.",
      image: {
        url: "/assets/industries/social-media/social-media-app-development-og.jpg",
        width: 1200,
        height: 630,
        alt: "Friends looking at a smartphone together",
      },
    },
    h1: "Social Media App Development",
    eyebrow: "Social media and networking apps",
    primaryKeyword: "social media app development",
    secondaryKeywords: [
      "social networking app development",
      "social media app developers",
      "custom social media app development",
      "social media application development",
      "community app development",
      "social networking platform development",
      "social app development company",
      "user-generated content app development",
      "social community platform development",
    ],
    serviceType: "Social media app development",
    intro: [
      "Social media app development turns an idea for a community, creator platform or networking product into an app people want to return to and feel safe using. ClickMasters designs and builds custom social networking apps for iOS, Android and the web, for startups, brands, creators and organizations across the US.",
      "We plan the feed, messaging, media and moderation together, so the product loop that brings people back and the trust and safety tools that protect them ship in the same first release.",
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
    faqs: socialMediaLongform.faqs.map((f) => ({ q: f.q, a: stripLinks(f.a) })),
    cta: {
      heading: "Build Your Social Networking Platform",
      body: "Tell us who your app is for and what they will share. We will outline the feed, media and safety features for a launch that passes review.",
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
      "Build custom fitness applications for workouts, gym management, personal training and fitness tracking. Explore scalable fitness app development solutions.",
    og: {
      title: "Fitness App Development | Custom Workout, Gym and Coaching Apps",
      description:
        "Workout, gym, personal training, tracking, nutrition and subscription apps with HealthKit, Health Connect and wearable integrations, built for your members.",
      image: {
        url: "/assets/industries/fitness/fitness-app-development-og.jpg",
        width: 1200,
        height: 630,
        alt: "Personal trainer reviewing a workout plan with a client in a gym",
      },
    },
    h1: "Fitness App Development",
    eyebrow: "Fitness and wellness apps",
    primaryKeyword: "fitness app development",
    secondaryKeywords: [
      "fitness app development company",
      "custom fitness app development",
      "fitness mobile app development",
      "workout app development",
      "gym app development",
      "personal trainer app development",
      "fitness tracking app development",
      "nutrition app development",
      "wearable fitness app integration",
    ],
    serviceType: "Fitness app development",
    intro: [
      "Fitness app development turns workouts, coaching and memberships into an app members open every week. ClickMasters designs and builds custom fitness apps for gyms, studios, personal trainers, fitness startups and wellness brands across the US, on iOS, Android and cross-platform.",
      "We cover the full stack behind that experience: workout programs and video, tracking and wearable data, class booking and coach tools, and subscriptions that follow Apple and Google billing rules.",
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
    faqs: fitnessLongform.faqs.map((f) => ({ q: f.q, a: stripLinks(f.a) })),
    cta: {
      heading: "Build Your Custom Fitness App",
      body: "Tell us about your members, coaches and content. We will outline the features, integrations and subscription model for your first release.",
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
