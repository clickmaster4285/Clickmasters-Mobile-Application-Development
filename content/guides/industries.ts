import type { Guide } from "./types";

export const industryGuides: Guide[] = [
  {
    kind: "article",
    path: "/industry-ecommerce/grocery-delivery-app",
    hubPath: "/industries",
    title: "Grocery Delivery App Guide | ClickMasters",
    description:
      "How a grocery delivery app is scoped: catalog, substitutions, slots, shopper tools, and the live order states between them.",
    h1: "Grocery delivery apps",
    serviceType: "Grocery delivery app development",
    body: [
      "A grocery delivery app is a set of roles around a perishable order. The customer builds a basket, picks a slot, and pays. A shopper in a store substitutes items. A driver or a courier moves the bags. Support fixes the order that went wrong. If your first release tries to be all four roles in four apps, you have four products. Decide which role is yours and which role is a person with a phone and a simple tool.",
      "The catalog is the hard part, not the map. Grocery items have sizes, tax rules, age restrictions, and stock that changes while the customer is shopping. A picture and a price are not a catalog. You need a source of truth for availability at the store you will actually pick from. Promising 'live inventory' without a feed is a slogan.",
      "Substitutions are the feature that separates grocery from ordinary parcels. The customer needs a preference: contact me, pick a close item, or skip. The shopper needs a short list of allowed substitutes, not a search of the whole store under time pressure. The order total changes. The payment capture has to allow that change or you will take the wrong amount. Design the money path with the substitution path, not after it.",
      "Slots and capacity are an operations problem expressed in software. A slot that can be booked by more orders than the store can pick will miss the window and create refunds. Show fewer slots rather than pretending capacity you do not have. Delivery windows should be ranges you can keep.",
      "The customer app should show a state the operations team also sees: placed, picking, substituted, out for delivery, delivered, cancelled. A custom tracker animation does not help if the state is wrong. Push messages should fire on those transitions and should not spam the thread in between.",
      "Maps and drivers are a second product if you run your own fleet. Many grocery services start with store staff and a contracted courier, which means the app hands off a manifest rather than drawing a live car. Live location is worth it when you control the driver app and the privacy notice. It is theater when the location is updated by hand.",
      "Store review will look at payments, age-restricted items, and whether the photos are of the real service. Do not use another company's courier brand in your screenshots. This page is a scope guide. It is not a claim that we operated a grocery network or measured a delivery time.",
      "ClickMasters can build the customer client and the shopper tool when the catalog and the payment rules are known. The broader delivery page covers non-grocery orders. The solutions page is the index for industry work. If the catalog feed does not exist yet, the first milestone is the feed, not the home screen.",
    ],
  },
  {
    kind: "article",
    path: "/industry-ecommerce/delivery-app",
    hubPath: "/industries",
    title: "Delivery App Development | ClickMasters",
    description:
      "How to scope a delivery app for orders that are not a full grocery catalog: dispatch, proof of delivery, and status.",
    h1: "Delivery app development",
    serviceType: "Delivery app development",
    body: [
      "A delivery app coordinates a pickup, a dropoff, and the person who moves the item. Food from a single kitchen, parcels from a counter, and field equipment returns are all delivery problems, and they do not need a grocery catalog. They do need addresses that geocode, a way to know the order is ready, and a way to know it arrived.",
      "Model the job as stops. A stop has a contact, an address, a window, and a completion rule. Completion might be a photo, a signature, a PIN, or a scan. Pick one for the first release. Adding four proof types before you have completed a single real route is how the driver UI becomes a form nobody finishes.",
      "Dispatch can be a person with a queue. Automatic assignment is an optimization project that needs historical trips you may not have. A first version where a coordinator assigns the next stop is honest and shippable. Write the coordinator's screen before you write a marketplace of independent drivers. Marketplaces add identity checks, payouts, and disputes.",
      "The customer needs a small set of messages: accepted, collected, nearby, delivered, failed. Failed needs a reason the coordinator can act on, such as 'no one available' or 'address not found'. A red pin with no reason creates a phone call. The app should make that call less necessary, not more.",
      "Offline mode matters for drivers in basements and rural stretches. The stop list and the proof photo should queue. Customer live maps that depend on a constant socket will look frozen in those places. Tell the customer the location is delayed rather than inventing a moving dot. Inventing position is worse than silence.",
      "Payments depend on what you deliver. A parcel the sender already paid for is different from a cash-on-delivery order, and cash on delivery is an operational policy with theft and reconciliation costs. If you do not want those costs, do not put cash in the first release because a stakeholder mentioned it once.",
      "Grocery-specific problems, including substitutions and store inventory, live on the grocery delivery page. Restaurant marketplaces that clone a national brand's entire courier economy are a larger regulated product than a local delivery operation. Scope the operation you run this quarter.",
      "ClickMasters builds driver and customer clients for a defined stop model. This page does not report a fleet's on-time rate, because we are not publishing a client's operations as if they were a benchmark. Bring the completion rule and the system that currently holds the orders.",
    ],
  },
];
