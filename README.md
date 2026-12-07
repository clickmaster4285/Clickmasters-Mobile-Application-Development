# clickmastersmobiledevelopmentcompany.com

Marketing site and guides for ClickMasters, built with Next.js 16 (App Router), React 19 and Tailwind CSS v4.

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build && npm run start
```

## Environment variables

Set these in the production environment (for example `.env.production.local` on the server, or the host's env settings). `NEXT_PUBLIC_*` values are inlined at **build** time, so rebuild after changing them.

### Analytics (all optional)

Each tool loads only when its variable holds a valid ID. When a variable is unset or malformed, nothing is rendered for it. No IDs are committed to the repo.

| Variable                        | Format                                | Loads                                                                           |
| ------------------------------- | ------------------------------------- | ------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_GTM_ID`            | `GTM-XXXXXXX`                         | Google Tag Manager (`next/script`, after hydration) and its `<noscript>` iframe |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | `G-XXXXXXXXXX`                        | Google Analytics 4 directly (`@next/third-parties`)                             |
| `NEXT_PUBLIC_CLARITY_ID`        | letters and digits, e.g. `abcd1234ef` | Microsoft Clarity (`next/script`, when the page is idle)                        |

Use **either** GTM (with a GA4 tag configured inside the container) **or** `NEXT_PUBLIC_GA_MEASUREMENT_ID`, not both, or page views are counted twice.

Where to find the IDs:

- GTM: Tag Manager → your container → the `GTM-…` ID at the top.
- GA4: Admin → Data streams → Web stream → Measurement ID (`G-…`).
- Clarity: Clarity project → Settings → Overview → Project ID.

The Content-Security-Policy in `next.config.mjs` already allows `googletagmanager.com` and `clarity.ms`. If a GTM container loads other vendors' scripts, add their hosts to `script-src`.

#### dataLayer events

`lib/analytics.ts` pushes `{ event, page_path, ... }` to `window.dataLayer` (for GTM triggers). Without GTM, it also sends the event to GA4 via `gtag`. Clarity receives the event name as a custom event. Events never include a visitor's name, email address or message.

| Event              | Fired when                                                           | Extra params                                |
| ------------------ | -------------------------------------------------------------------- | ------------------------------------------- |
| `generate_lead`    | The contact form passes validation and opens the visitor's email app | `form_id: "contact"`, `method: "email_app"` |
| `click_to_call`    | Any `tel:` link is clicked                                           | `link_location`                             |
| `click_to_email`   | Any `mailto:` link is clicked                                        | `link_location`                             |
| `whatsapp_click`   | Any `wa.me` / WhatsApp link is clicked                               | `link_location`                             |
| `chat_start`       | An element with `data-track="chat_start"` is clicked                 | `link_location`                             |
| `calendar_booking` | An element with `data-track="calendar_booking"` is clicked           | `link_location`                             |

`link_location` is the enclosing `header`, `footer`, `nav`, `aside` or section `id`. Link clicks are captured by one delegated listener (`components/analytics/AnalyticsEvents.tsx`), so new contact links are tracked automatically. The site has no chat widget or booking calendar yet. When one is added, put `data-track="chat_start"` / `data-track="calendar_booking"` on its launcher. In GTM, create a Custom Event trigger per event name and a GA4 Event tag that forwards it.

When analytics tools change, keep the privacy page (`app/(landing)/privacy/page.tsx`) in step.

### ERP CMS (optional)

| Variable              | Purpose                                                                        |
| --------------------- | ------------------------------------------------------------------------------ |
| `CMS_API_URL`         | Base URL of the ERP CMS API. Unset: the CMS is off.                            |
| `CMS_SITE_DOMAIN`     | This site's domain in the CMS, e.g. `clickmastersmobiledevelopmentcompany.com` |
| `CMS_ANTI_FLICKER`    | `off` disables the anti-flicker style for edited pages                         |
| `CMS_ALLOW_CUSTOM_JS` | `true` runs a CMS page's custom JS (off by default)                            |
| `CMS_DEBUG`           | `1` also logs CMS warnings in production                                       |

## Company facts

`company` in `lib/site.ts` feeds the About page "Company facts" block and the Organization JSON-LD. Founder, founding year, office address, team and official profile URLs (`sameAs`) are empty until verified facts are provided; empty fields are not shown.
