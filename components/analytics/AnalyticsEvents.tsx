"use client";

import { useEffect } from "react";
import { isAnalyticsEvent, trackEvent } from "@/lib/analytics";

const WHATSAPP =
  /^(https?:\/\/)?(wa\.me|api\.whatsapp\.com|chat\.whatsapp\.com)\/|^whatsapp:/i;

/** Where on the page the click happened: header, footer, or a section id. */
function linkLocation(el: Element) {
  const area = el.closest("header, footer, section[id], aside, nav");
  if (!area) return "page";
  return area.id || area.tagName.toLowerCase();
}

/**
 * One delegated click listener for contact links across the site, so pages
 * need no per-link code:
 *   tel:       -> click_to_call
 *   mailto:    -> click_to_email
 *   WhatsApp   -> whatsapp_click
 * Any element with data-track="<event>" (e.g. a future chat launcher or
 * calendar link: chat_start, calendar_booking) sends that event instead.
 * generate_lead is sent by the contact form itself.
 */
export function AnalyticsEvents() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const el = target?.closest?.("[data-track], a[href]");
      if (!el) return;
      const link_location = linkLocation(el);

      const explicit = el.getAttribute("data-track");
      if (explicit && isAnalyticsEvent(explicit)) {
        trackEvent(explicit, { link_location });
        return;
      }

      const href = el.getAttribute("href") ?? "";
      if (/^tel:/i.test(href)) trackEvent("click_to_call", { link_location });
      else if (/^mailto:/i.test(href)) {
        trackEvent("click_to_email", { link_location });
      } else if (WHATSAPP.test(href)) {
        trackEvent("whatsapp_click", { link_location });
      }
    };
    document.addEventListener("click", onClick, { capture: true });
    return () =>
      document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
