// Public address of the site. Every absolute URL (canonical, og:url, og:image, sitemap,
// robots.txt and JSON-LD) is built from this value, so moving to another domain is a one-line change.
// Read by the app, by vite.config.js (index.html) and by scripts/prerender.mjs (sitemap and robots.txt).
export const SITE_URL = "https://www.holaclarea.com";

// The bare domain, for texts that mention it ("holaclarea.com").
export const SITE_HOST = new URL(SITE_URL).host.replace(/^www\./, "");

// Online booking for dog groomers and vets: price and live demo, shared by the service page,
// the /agenda-online landing page, the FAQs and the structured data.
// The only price shown on the site.
export const AGENDA_PRICE = "Precio de lanzamiento para los 3 primeros negocios: 250 € + 29 €/mes (+ IVA).";
export const AGENDA_DEMO_URL = "https://demo.holaclarea.com";
