/**
 * Analytics configuration and dataLayer events (audit CMD-04 / PF-04).
 *
 * Every tool is optional and loads only when its env var holds a valid ID
 * (see README.md). Nothing here sends personal data: events carry the event
 * name, the page path and where the link or form was, never a visitor's
 * name, email address or message text. Keep app/(landing)/privacy in step.
 */

const GTM_ID = /^GTM-[A-Z0-9]+$/i;
const GA_ID = /^G-[A-Z0-9]+$/i;
const CLARITY_ID = /^[a-z0-9]+$/i;

function valid(value: string | undefined, pattern: RegExp) {
  const id = value?.trim();
  return id && pattern.test(id) ? id : undefined;
}

// Read as literal process.env.NEXT_PUBLIC_* so Next inlines them in client code.
export const analyticsIds = {
  gtm: valid(process.env.NEXT_PUBLIC_GTM_ID, GTM_ID),
  ga: valid(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID, GA_ID),
  clarity: valid(process.env.NEXT_PUBLIC_CLARITY_ID, CLARITY_ID),
};

export const analyticsEnabled = Boolean(
  analyticsIds.gtm || analyticsIds.ga || analyticsIds.clarity,
);

export const ANALYTICS_EVENTS = [
  "generate_lead",
  "click_to_call",
  "click_to_email",
  "whatsapp_click",
  "chat_start",
  "calendar_booking",
] as const;

export type AnalyticsEvent = (typeof ANALYTICS_EVENTS)[number];

export function isAnalyticsEvent(value: string): value is AnalyticsEvent {
  return (ANALYTICS_EVENTS as readonly string[]).includes(value);
}

type Params = Record<string, string | number | boolean | undefined>;

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  clarity?: (...args: unknown[]) => void;
};

/**
 * Push `{ event, ...params }` to window.dataLayer for GTM triggers. When GA4
 * runs without GTM, also send it as a gtag event (gtag ignores plain objects
 * in the dataLayer). Clarity gets the name as a custom event.
 */
export function trackEvent(event: AnalyticsEvent, params: Params = {}) {
  if (typeof window === "undefined") return;
  const w = window as AnalyticsWindow;
  const payload = { page_path: w.location.pathname, ...params };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...payload });
  if (!analyticsIds.gtm && typeof w.gtag === "function") {
    w.gtag("event", event, payload);
  }
  if (typeof w.clarity === "function") w.clarity("event", event);
}
