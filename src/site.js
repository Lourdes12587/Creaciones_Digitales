// Public address of the site. Every absolute URL (canonical, og:url, og:image, sitemap,
// robots.txt and JSON-LD) is built from this value, so moving to another domain is a one-line change.
// Read by the app, by vite.config.js (index.html) and by scripts/prerender.mjs (sitemap and robots.txt).
export const SITE_URL = "https://www.holaclarea.com";

// The bare domain, for texts that mention it ("holaclarea.com").
export const SITE_HOST = new URL(SITE_URL).host.replace(/^www\./, "");

// Online agenda: price and live demo, shared by the home page and the agenda service page.
// The only price shown on the site.
export const AGENDA_PRICE = "Precio de lanzamiento para los 3 primeros negocios: 250 € + 29 €/mes (+ IVA).";
// The free 30-minute call: every "Reserva tu llamada gratuita" button opens it in a new tab.
export const CALL_URL = "https://calendar.app.google/fZMY6UWmZ28qPEQa9";
export const AGENDA_DEMO_URL = "https://demo.holaclarea.com";
