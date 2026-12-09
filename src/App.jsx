import { useEffect, useRef, useState } from "react";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { magneticButtons, revealOnScroll } from "./motionFx";
import { AGENDA_DEMO_URL, AGENDA_PRICE, SITE_HOST, SITE_URL } from "./site";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Cases from "./components/Cases";
import Process from "./components/Process";
import { SectorsAndReasons, ServiceSummary, WeeklyTaskCta } from "./components/HomeExtras";
import AgendaOnline, { agendaFaqs } from "./components/AgendaOnline";
import AgendaDetails from "./components/AgendaDetails";
import { imageSize } from "./imageSizes";
import Mantenimiento from "./components/Mantenimiento";
import Logo from "./components/Logo";
import portfolioBlueIsland from "./assets/portfolio-blue-island.webp";
import portfolioBlueIslandTablet from "./assets/portfolio-blue-island-tablet.webp";
import portfolioBlueIslandMobile from "./assets/portfolio-blue-island-mobile.webp";
import portfolioYouEyes from "./assets/portfolio-you-eyes.webp";
import portfolioYouEyesTablet from "./assets/portfolio-you-eyes-tablet.webp";
import portfolioYouEyesMobile from "./assets/portfolio-you-eyes-mobile.webp";
import portfolioRestaurant from "./assets/portfolio-restaurante-full.webp";
import portfolioRestaurantTablet from "./assets/portfolio-restaurante-tablet-full.webp";
import portfolioRestaurantMobile from "./assets/portfolio-restaurante-mobile.webp";
import shotBluePortada from "./assets/pantallas/blue-portada.webp";
import shotBluePortadaTablet from "./assets/pantallas/blue-portada-tablet.webp";
import shotBluePortadaMobile from "./assets/pantallas/blue-portada-mobile.webp";
import shotBlueCapitan from "./assets/pantallas/blue-capitan.webp";
import shotBlueCapitanTablet from "./assets/pantallas/blue-capitan-tablet.webp";
import shotBlueCapitanMobile from "./assets/pantallas/blue-capitan-mobile.webp";
import shotBlueReservas from "./assets/pantallas/blue-reservas.webp";
import shotBlueReservasTablet from "./assets/pantallas/blue-reservas-tablet.webp";
import shotBlueReservasMobile from "./assets/pantallas/blue-reservas-mobile.webp";
import shotZappiCategorias from "./assets/pantallas/zappi-categorias.webp";
import shotZappiCategoriasTablet from "./assets/pantallas/zappi-categorias-tablet.webp";
import shotZappiCategoriasMobile from "./assets/pantallas/zappi-categorias-mobile.webp";
import shotZappiCarta from "./assets/pantallas/zappi-carta.webp";
import shotZappiCartaTablet from "./assets/pantallas/zappi-carta-tablet.webp";
import shotZappiCartaMobile from "./assets/pantallas/zappi-carta-mobile.webp";
import shotZappiCarrito from "./assets/pantallas/zappi-carrito.webp";
import shotZappiCarritoTablet from "./assets/pantallas/zappi-carrito-tablet.webp";
import shotZappiCarritoMobile from "./assets/pantallas/zappi-carrito-mobile.webp";
import shotYouPortada from "./assets/pantallas/you-portada.webp";
import shotYouPortadaTablet from "./assets/pantallas/you-portada-tablet.webp";
import shotYouPortadaMobile from "./assets/pantallas/you-portada-mobile.webp";
import shotYouMultimedia from "./assets/pantallas/you-multimedia.webp";
import shotYouMultimediaTablet from "./assets/pantallas/you-multimedia-tablet.webp";
import shotYouMultimediaMobile from "./assets/pantallas/you-multimedia-mobile.webp";
import shotYouPie from "./assets/pantallas/you-pie.webp";
import shotYouPieTablet from "./assets/pantallas/you-pie-tablet.webp";
import shotYouPieMobile from "./assets/pantallas/you-pie-mobile.webp";
import shotLuxPortada from "./assets/pantallas/lux-portada.webp";
import shotLuxPortadaTablet from "./assets/pantallas/lux-portada-tablet.webp";
import shotLuxPortadaMobile from "./assets/pantallas/lux-portada-mobile.webp";
import shotLuxNovedades from "./assets/pantallas/lux-novedades.webp";
import shotLuxNovedadesTablet from "./assets/pantallas/lux-novedades-tablet.webp";
import shotLuxNovedadesMobile from "./assets/pantallas/lux-novedades-mobile.webp";
import shotLuxProducto from "./assets/pantallas/lux-producto.webp";
import shotLuxProductoTablet from "./assets/pantallas/lux-producto-tablet.webp";
import shotLuxProductoMobile from "./assets/pantallas/lux-producto-mobile.webp";
import shotHuellaPortada from "./assets/pantallas/huella-portada.webp";
import shotHuellaPortadaTablet from "./assets/pantallas/huella-portada-tablet.webp";
import shotHuellaPortadaMobile from "./assets/pantallas/huella-portada-mobile.webp";
import shotHuellaServicios from "./assets/pantallas/huella-servicios.webp";
import shotHuellaServiciosTablet from "./assets/pantallas/huella-servicios-tablet.webp";
import shotHuellaServiciosMobile from "./assets/pantallas/huella-servicios-mobile.webp";
import shotHuellaReservar from "./assets/pantallas/huella-reservar.webp";
import shotHuellaReservarTablet from "./assets/pantallas/huella-reservar-tablet.webp";
import shotHuellaReservarMobile from "./assets/pantallas/huella-reservar-mobile.webp";

const N8N_WEBHOOK_URL = "https://n8n.creaciones-digitales.com/webhook/formularion8n";
// Production URL of the n8n "Chat Trigger" node. The chat widget stays off while this is empty.
const N8N_CHAT_URL = "https://n8n.creaciones-digitales.com/webhook/5c3d9e2a-7b41-4f6e-9a12-cd0a8e7f4b21/chat";
// The legal notice (/aviso-legal): route, footer link and sitemap entry. Its "Última actualización" date is
// still TODO-MARIA (set it on the day it goes live).
const SHOW_LEGAL_NOTICE = true;
const EMAIL = "ubedadesarrolloweb@gmail.com";
const PHONE = "+34 697 955 919";
const INSTAGRAM_URL = "https://www.instagram.com/holaclarea/";
const AGENDA_WHATSAPP_URL = `https://wa.me/${PHONE.replace(/\D/g, "")}?text=${encodeURIComponent("Hola, quiero una demo de la agenda online con el nombre y los servicios de mi negocio.")}`;

// The real n8n flow behind the chat on this site.
const FLOW_IMAGE = "/img/flujo-n8n-chatbot.png";

// Free call link, for the "¿Cuánto cuesta?" answers.
const CALL_URL = "https://calendar.app.google/fZMY6UWmZ28qPEQa9";

// Under the "Pide tu presupuesto" buttons.
const QUOTE_NOTE = "Presupuesto cerrado en 48 h, sin compromiso.";

// "¿Cuánto cuesta?" on the home page, Diseño web and Automatizaciones: no figures.
const COST_ANSWER = (
  <>
    Depende de lo que necesites. Te preparo un presupuesto cerrado en 48 horas, sin compromiso. Si quieres una cifra orientativa ya, pregúntale al asistente de la web o{" "}
    <a href={CALL_URL} target="_blank" rel="noopener noreferrer" className="link">
      reserva la llamada gratuita<span className="sr-only"> (se abre en una pestaña nueva)</span>
    </a>
    .
  </>
);

const services = [
  {
    id: "web-profesional",
    title: "Desarrollo web",
    short: "Web",
    audience: "Negocios que hoy dependen de Instagram o del boca a boca",
    promise: "Una web clara y rápida, pensada para que te escriban",
    items: [
      "Hasta 5 páginas con diseño y textos adaptados",
      "Formulario y WhatsApp conectados: cada consulta te llega al momento",
      "Preparada para Google desde el primer día",
      "Formación para actualizarla sin depender de mí",
    ],
    timeline: "3 días",
    buildDays: [3, 3],
    cta: "Pide tu presupuesto",
    ctaNote: QUOTE_NOTE,
    slug: "desarrollo-web-ecommerce",
    ogImage: "/og/desarrollo-web.png",
    schemaName: "Diseño web para pequeños negocios",
    schemaDescription: "Webs de negocio y landing pages, webs con reservas, tiendas online y rediseños para pequeños negocios de Barcelona. Incluye 30 días de soporte tras la entrega y, si quieres, mantenimiento mensual: actualizaciones, copias de seguridad, vigilancia de la web y cambios de textos y fotos.",
    image: portfolioBlueIsland,
    imageAlt: "Demo de Blue Island Boats, hecha por Clarea",
    pageTitle: "Desarrollo web",
    eyebrow: "Diseño web para negocios de Barcelona",
    faqTitle: "Preguntas frecuentes sobre diseño web",
    metaTitle: "Diseño web para pequeños negocios en Barcelona | Clarea",
    metaDescription:
      "Diseño web para pequeños negocios de Barcelona: webs claras, con reservas o tienda online y listas para Google. Pide tu presupuesto cerrado en 48 h.",
    problem:
      "Si tu negocio vive solo en Instagram o en el boca a boca, cada persona que te busca en Google acaba en la web de otro. Una página clara, rápida y conectada a tu WhatsApp convierte esas búsquedas en consultas.",
    faqs: [
      ["¿Qué necesito tener preparado?", "Tu logo, una idea de lo que quieres contar y fotos si las tienes. El diseño y los textos están incluidos: los adaptamos juntos."],
      ["¿Podré actualizarla yo?", "Sí. Te enseño a cambiar textos, fotos y precios para que no dependas de nadie en el día a día."],
      ["¿También haces tiendas online?", "Sí: catálogo, carrito, pasarela de pago y envíos. El precio depende del número de productos y de la pasarela, así que te envío un presupuesto cerrado en 48 horas."],
      ["¿Qué pasa después de la entrega?", "Tienes 30 días de soporte incluidos. Después, si quieres, puedes contratar un plan de mantenimiento mensual."],
      ["¿Cuánto cuesta?", COST_ANSWER],
    ],
  },
  {
    id: "agenda-automatica",
    title: "Agenda automática",
    short: "Agenda",
    audience: "Clínicas, centros de estética, veterinarias y otros negocios con cita previa",
    items: [
      "Confirmación al instante al reservar",
      "Recordatorio por email 24 horas antes",
      "Cambio o cancelación desde el email, sin llamarte",
      "Encuesta tras la cita y petición de reseña en Google",
      "Recordatorio por WhatsApp, como extra opcional",
    ],
    timeline: "5 días",
    buildDays: [5, 5],
    priceNote: AGENDA_PRICE,
    cta: "Ver demo",
    // The main button opens the live demo instead of the contact form.
    ctaUrl: AGENDA_DEMO_URL,
    slug: "agenda-automatica",
    ogImage: "/og/agenda-automatica.png",
    schemaName: "Agenda online con reservas y recordatorios automáticos",
    schemaDescription: "Agenda online para negocios con cita: reservas 24 h, confirmación y recordatorio por email 24 horas antes, cambio o cancelación sin llamar y cada cita en Google Calendar. El mantenimiento está incluido en la cuota mensual: alojamiento, recordatorios, copias de seguridad y ajustes.",
    image: shotHuellaReservarTablet,
    imageAlt: "Reserva de citas en la demo de Huella del Norte",
    pageTitle: "Agenda online con reservas y recordatorios automáticos",
    faqTitle: "Preguntas frecuentes sobre la agenda online",
    metaTitle: "Agenda online con recordatorios para negocios en Barcelona | Clarea",
    metaDescription:
      "Agenda online para negocios con cita en Barcelona: reservas 24 h, recordatorio por email y cambios sin llamar. Pide una demo con el nombre de tu negocio.",
    // Subtitle under the H1, then the opening paragraph (no promise line: it repeated the page's message).
    pageLead: "Tus clientes reservan solos, a cualquier hora, y reciben un recordatorio antes de cada cita.",
    problem:
      "Cada cita olvidada es un hueco que no cobras, y cada llamada para confirmar es tiempo que no dedicas a tus clientes. La agenda online confirma y recuerda cada cita por ti, y el cliente la cambia o la cancela desde el email, sin llamarte.",
    faqs: [
      ["¿Funciona con la agenda que ya uso?", "Depende de la herramienta. En la auditoría gratuita reviso cómo gestionas hoy las citas y te digo si conviene conectarla con lo que ya usas o montarla desde cero."],
      ["¿Cómo llegan los recordatorios?", "Por email, 24 horas antes de cada cita. El recordatorio por WhatsApp es un extra opcional."],
      ["¿Qué pasa si un cliente cancela?", "Cancela desde el enlace del email, sin llamarte, y el hueco queda libre en la agenda para que lo reserve otra persona."],
      ["¿Cuánto cuesta?", `${AGENDA_PRICE} El recordatorio por WhatsApp es un extra opcional con presupuesto aparte.`],
      ["¿Cuánto tarda en estar lista?", "Unos 5 días desde que cerramos la propuesta, con 30 días de soporte incluidos."],
      // The same answers as on /agenda-online.
      ...agendaFaqs.filter(([question]) => ["¿Uso mi Google Calendar?", "¿Puedo bloquear vacaciones?", "¿Cobráis comisión?"].includes(question)),
    ],
  },
  {
    id: "automatizaciones",
    title: "Automatización a medida",
    short: "Automatización",
    audience: "Equipos que copian datos entre herramientas o repiten los mismos correos",
    promise: "Convierto la tarea que más horas os quita en un flujo que funciona solo",
    items: [
      "Análisis de cómo trabajáis hoy",
      "Conexión entre lo que ya usáis: correo, hojas de cálculo, CRM, WhatsApp",
      "Pruebas y documentación",
      "30 días de soporte incluidos",
    ],
    timeline: "1 o 2 semanas",
    buildDays: [5, 10],
    cta: "Pide tu presupuesto",
    ctaNote: QUOTE_NOTE,
    slug: "automatizacion-a-medida",
    ogImage: "/og/automatizaciones.png",
    schemaName: "Automatizaciones para pequeños negocios",
    schemaDescription: "Automatizaciones con n8n para pequeños negocios de Barcelona: seguimiento de clientes, presupuestos automáticos, reseñas en Google y agente de IA en WhatsApp. Incluye 30 días de soporte y, si quieres, mantenimiento mensual para vigilar y ajustar los flujos.",
    image: FLOW_IMAGE,
    imageAlt: "Flujo de n8n del chat de esta web: mensaje recibido, agente de IA, memoria y hoja de preguntas frecuentes",
    pageTitle: "Automatizaciones",
    eyebrow: "Automatizaciones para pequeños negocios en Barcelona",
    faqTitle: "Preguntas frecuentes sobre automatizaciones",
    pageLead: "Flujos con n8n que conectan correo, hojas de cálculo, CRM y WhatsApp.",
    metaTitle: "Automatización de procesos con n8n en Barcelona | Clarea",
    metaDescription:
      "Automatizaciones con n8n para negocios de Barcelona: seguimiento de clientes, presupuestos, reseñas y WhatsApp. Pide tu presupuesto cerrado en 48 h.",
    problem:
      "Copiar datos de un sitio a otro, mandar los mismos correos o pasar pedidos a una hoja de cálculo se come horas cada semana. Una automatización hace ese trabajo sola, sin errores y a cualquier hora.",
    faqs: [
      ["¿Por dónde empezamos?", "Por la tarea que más horas os quita. En la auditoría gratuita de 30 minutos detectamos las tres que más compensa automatizar."],
      ["¿Qué pasa si algo deja de funcionar?", "Entrego cada flujo probado y documentado, con 30 días de soporte. Después, si quieres, puedes contratar un plan de mantenimiento mensual."],
      ["¿Cuánto cuesta?", COST_ANSWER],
      ["¿Qué pasa después de la entrega?", "Tienes 30 días de soporte incluidos. Después, si quieres, puedes contratar un plan de mantenimiento mensual."],
    ],
  },
];


// The home services section: two tabs of cards, no prices, every card with its delivery time.
const serviceCatalog = [
  {
    id: "web",
    tab: "Desarrollo web",
    intro: "Webs rápidas, claras y pensadas para una sola cosa: que te escriban, reserven o compren.",
    page: "/servicios/desarrollo-web-ecommerce",
    pageLabel: "Todo sobre desarrollo web",
    items: [
      {
        name: "Web que capta clientes",
        featured: true,
        hook: "Tu negocio, listo para recibir clientes",
        text: "Una web corporativa con tus servicios, quién eres y una forma clara de contactarte. Cada consulta te llega al momento por correo o WhatsApp.",
        includes: ["Hasta 5 páginas con diseño y textos adaptados a tu negocio", "Formulario y WhatsApp conectados", "Preparada para Google desde el primer día", "Formación para actualizarla tú"],
        time: "3 días",
      },
      {
        name: "Landing page",
        hook: "Una página, una acción: escribirte",
        text: "Para una campaña, un servicio o un anuncio. Todo el contenido empuja hacia un solo objetivo, sin distracciones.",
        includes: ["Estructura pensada para convertir", "Llamada a la acción visible en cada pantalla", "Conexión con formulario, WhatsApp o agenda", "Lista para campañas de Google y redes sociales"],
        time: "3 días",
      },
      {
        name: "Web con reservas",
        hook: "Que reserven sin llamarte",
        text: "Para clínicas, centros de estética, restaurantes, alojamientos o actividades. Tus clientes eligen día y hora, y la reserva queda confirmada al instante.",
        includes: ["Calendario de reservas integrado en tu web", "Confirmación automática por email", "Recordatorio por email 24 horas antes de cada cita", "Gestión de cancelaciones y huecos libres"],
        time: "5 días",
        page: "/servicios/agenda-automatica",
      },
      {
        name: "Tienda online",
        hook: "Vende mientras atiendes tu negocio",
        text: "Catálogo, carrito, pago y envíos en una tienda fácil de gestionar. Cada pedido te llega avisado y el cliente recibe la confirmación al momento.",
        includes: ["Catálogo con fichas de producto claras", "Pasarela de pago segura", "Gestión de envíos y avisos al cliente", "Formación para subir productos tú"],
        time: "a medida, presupuesto en 48 h",
      },
      {
        name: "Portafolio y micrositio",
        hook: "Tu trabajo, presentado como merece",
        text: "Para creativos, profesionales, eventos o lanzamientos de producto. Una web que muestra lo que haces y convierte visitas en contactos.",
        includes: ["Galería o presentación visual del trabajo", "Formulario de contacto o solicitud de presupuesto", "Diseño adaptado a móvil", "Optimizada para cargar rápido"],
        time: "3 días",
      },
      {
        name: "Rediseño de web",
        hook: "Tu web actual, pero que funcione",
        text: "Si tu web ya existe pero no genera consultas, la reviso, la ordeno y la convierto en una herramienta de captación.",
        includes: ["Análisis de lo que hoy frena las consultas", "Nuevo diseño y textos más claros", "Conexión con WhatsApp, formularios y agenda", "Mejoras de velocidad y posicionamiento"],
        time: "3–7 días",
      },
      {
        name: "Blog y posicionamiento en Google",
        hook: "Que te encuentren cuando te buscan",
        text: "Contenido y estructura para aparecer en Google y en los buscadores con IA, como ChatGPT, en búsquedas de tu zona y de tu servicio.",
        includes: ["Blog fácil de mantener", "SEO local: Google Business Profile y páginas por zona", "Optimización para buscadores con IA", "Medición de visitas y consultas"],
        time: "a medida, presupuesto en 48 h",
      },
      {
        name: "Aplicación web",
        hook: "Tu proceso, en una herramienta propia",
        text: "Paneles internos, portales de clientes o herramientas a medida cuando las plantillas no alcanzan.",
        includes: ["Acceso con usuario para clientes o equipo", "Paneles con la información que necesitas", "Conexión con tus herramientas actuales", "Documentación y soporte"],
        time: "a medida, presupuesto en 48 h",
      },
    ],
  },
  {
    id: "automatizaciones",
    tab: "Automatizaciones",
    intro: "Cuéntame qué repites cada semana y te digo cómo quitártelo de encima. Conecto lo que ya usas (WhatsApp, correo, hojas de cálculo, agenda, CRM) para que trabaje solo.",
    page: "/servicios/automatizacion-a-medida",
    pageLabel: "Todo sobre automatizaciones",
    items: [
      {
        name: "Agente de IA en WhatsApp",
        featured: true,
        hook: "Respuestas al instante, también a las 23 h",
        text: "Un asistente con inteligencia artificial que responde en WhatsApp e Instagram como lo harías tú: informa servicios, horarios y disponibilidad, agenda y te pasa solo las conversaciones importantes.",
        includes: ["Entrenado con la información de tu negocio", "Conectado a tu agenda, catálogo o stock", "Derivación a una persona cuando hace falta", "Resumen de conversaciones y contactos nuevos"],
        time: "1–2 semanas",
      },
      {
        name: "Agenda automática con recordatorios",
        hook: "Menos olvidos, más citas cumplidas",
        text: "Reservas con confirmación al instante y un recordatorio por email 24 horas antes. Si alguien cancela, el hueco queda libre para otro cliente. WhatsApp, como extra opcional.",
        includes: ["Reserva online 24/7", "Recordatorio con opción de cambiar o cancelar", "Cambio o cancelación desde el email, sin llamarte", "Avisos a ti y a tu equipo"],
        time: "5 días",
        page: "/servicios/agenda-automatica",
      },
      {
        name: "Captación y seguimiento de clientes",
        hook: "Ningún contacto se queda sin respuesta",
        text: "Cada consulta de tu web, redes o anuncios entra a un solo lugar y recibe respuesta inmediata. A quien no contesta le llega un seguimiento automático en el momento justo.",
        includes: ["Formularios y redes conectados a correo, WhatsApp o CRM", "Primera respuesta automática a cualquier hora", "Mensajes de seguimiento a quien no ha respondido", "Aviso cuando un cliente está listo para cerrar"],
        time: "1–2 semanas",
      },
      {
        name: "Recepcionista telefónica con IA",
        hook: "Ninguna llamada perdida",
        text: "Un asistente de voz atiende el teléfono cuando tú no puedes: responde dudas frecuentes, toma reservas y te deja el resumen de cada llamada.",
        includes: ["Atención 24/7 en español y otros idiomas", "Reservas conectadas a tu agenda", "Resumen de cada llamada por WhatsApp o correo", "Derivación a una persona en casos importantes"],
        time: "1–2 semanas",
      },
      {
        name: "Presupuestos automáticos",
        hook: "Tu presupuesto, enviado el mismo día",
        text: "El cliente rellena un formulario o te escribe, y el sistema prepara el presupuesto con tu plantilla, lo envía y hace el seguimiento.",
        includes: ["Plantilla de presupuesto con tu marca", "Generación a partir de un formulario o una conversación", "Envío automático en PDF", "Recordatorio si el cliente no responde"],
        time: "1–2 semanas",
      },
      {
        name: "Reseñas en Google y reactivación de clientes",
        hook: "Clientes contentos que lo cuentan",
        text: "Después de cada servicio pido la reseña en el momento justo y contacto a los clientes que hace tiempo no vuelven.",
        includes: ["Petición de reseña automática tras la visita o compra", "Aviso si llega una reseña negativa", "Mensajes de reactivación y recordatorios de revisión", "Campañas para fechas o días con menos movimiento"],
        time: "1 semana",
      },
      {
        name: "Cobros y facturación automática",
        hook: "Cobras sin perseguir a nadie",
        text: "Links de pago, señas para reservas, facturas que se generan solas al cobrar y recordatorios a quien tiene pagos pendientes.",
        includes: ["Links de pago y señas para evitar ausencias", "Factura automática al recibir el pago", "Recordatorios de pagos pendientes", "Preparado para Verifactu"],
        time: "1–2 semanas",
      },
      {
        name: "Documentos y datos sin copiar a mano",
        hook: "Lo que hoy copias, se carga solo",
        text: "Facturas, pedidos, formularios o fichas de clientes que la IA lee, ordena y pasa a tus hojas de cálculo o sistemas.",
        includes: ["Lectura automática de PDF, correos e imágenes", "Datos ordenados en tu hoja de cálculo o CRM", "Datos que pasan de una herramienta a otra solos", "Alertas cuando falta información"],
        time: "1–2 semanas",
      },
      {
        name: "Informes automáticos",
        hook: "Tus números, sin hacer planillas",
        text: "Un resumen semanal por correo o WhatsApp con consultas, reservas, ventas y lo que necesita tu atención.",
        includes: ["Panel con los datos clave de tu negocio", "Resumen semanal automático", "Datos de varias herramientas en un solo lugar", "Alertas cuando algo se sale de lo normal"],
        time: "1–2 semanas",
      },
      {
        name: "Procesos a medida",
        hook: "Si lo repites, se puede automatizar",
        text: "Para tareas propias de tu negocio que no encajan en un servicio estándar. Analizo cómo trabajas y construyo el flujo exacto.",
        includes: ["Análisis del proceso actual", "Automatización conectada a tus herramientas", "Pruebas antes de ponerlo en marcha", "Documentación para tu equipo"],
        time: "1–2 semanas",
      },
      {
        name: "Mantenimiento y mejoras",
        hook: "Funciona hoy y sigue funcionando",
        text: "Vigilo tus automatizaciones y tu web, aplico actualizaciones y hago mejoras cada mes para que nada se rompa sin que te enteres.",
        includes: ["Monitoreo de automatizaciones y web", "Actualizaciones y copias de seguridad", "Horas de mejoras cada mes", "Soporte por WhatsApp"],
        time: "cada mes",
      },
    ],
  },
];

// Anchor id for every catalog card, e.g. "Landing page" -> "landing-page".
function cardId(name) {
  return name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// Where each catalog block is explained in detail: the service page of its category.
const catalogPage = { web: "/servicios/desarrollo-web-ecommerce", automatizaciones: "/servicios/automatizacion-a-medida" };

// JSON-LD for search engines, rendered into the prerendered HTML of its page.
function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

const provider = { "@type": "ProfessionalService", name: "Clarea", url: `${SITE_URL}/`, telephone: PHONE };
const barcelona = { "@type": "City", name: "Barcelona" };

// Home page: the business and its three services (no prices).
const homeSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Clarea",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/og-image.png`,
  image: `${SITE_URL}/og/home.png`,
  description: "Agendas online, diseño web y automatizaciones para pequeños negocios con cita en Barcelona.",
  telephone: PHONE,
  email: EMAIL,
  address: { "@type": "PostalAddress", addressLocality: "Barcelona", addressCountry: "ES" },
  areaServed: barcelona,
  sameAs: ["https://www.instagram.com/holaclarea/"],
  makesOffer: [
    ["Agenda online", "/servicios/agenda-automatica"],
    ["Diseño web", "/servicios/desarrollo-web-ecommerce"],
    ["Automatizaciones", "/servicios/automatizacion-a-medida"],
  ].map(([name, path]) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, url: `${SITE_URL}${path}` } })),
};

// Each service page: one Service, its description mentioning the maintenance.
function serviceSchema(service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.schemaName,
    description: service.schemaDescription,
    url: `${SITE_URL}${servicePath(service)}`,
    provider,
    areaServed: barcelona,
  };
}

const homeFaqs = [
  ["¿Cuánto cuesta?", COST_ANSWER],
  ["¿Cuánto tarda?", "Una web, unos 3 días; la agenda automática, 5 días; una automatización a medida, 1 o 2 semanas."],
  ["¿Qué pasa después de la entrega?", "Tienes 30 días de soporte incluidos. Después, si quieres, puedes contratar un plan de mantenimiento mensual."],
  ["¿Tengo que cambiar mis herramientas?", "No necesariamente. Primero reviso lo que ya usas y conecto el sistema con WhatsApp, correo, formularios, hojas de cálculo o CRM cuando sea posible."],
  ["¿Puedo empezar con algo pequeño?", "Sí. La mejor entrada suele ser una agenda, un formulario conectado o un seguimiento automático que resuelva una tarea muy concreta."],
  ["¿Podré actualizar la web yo?", "Sí. Te enseño a cambiar textos, fotos y precios para que no dependas de nadie en el día a día."],
  ["¿También haces tiendas online?", "Sí: catálogo, carrito, pasarela de pago y envíos. El precio depende del número de productos y de la pasarela, así que te envío un presupuesto cerrado en 48 horas."],
  ["¿Cómo llegan los recordatorios?", "Por email, 24 horas antes de cada cita, y el cliente puede cambiarla o cancelarla desde el mismo email. El recordatorio por WhatsApp es un extra opcional."],
];

const portfolioProjects = [
  {
    title: "Tienda online con carrito, pasarela de pago y envíos",
    problem: "Vender ropa online y gestionar la tienda sin depender de nadie para cada cambio.",
    category: "Tienda online",
    // Pending: admin demo URL and the gateway test card.
    url: "https://delux-wine.vercel.app/",
    urlLabel: "Ver la tienda",
    adminUrl: "",
    adminLabel: "Entrar al panel de prueba",
    testCard: "",
    summary: "E-commerce de moda con todo el recorrido de compra y un panel de administración para gestionar la tienda sin depender de nadie.",
    tags: ["Catálogo por categorías", "Buscador de productos", "Lista de deseos", "Cuenta de cliente", "Carrito y pago en modo de prueba"],
    image: shotLuxPortada,
    tablet: shotLuxPortadaTablet,
    mobile: shotLuxPortadaMobile,
    screens: [
      [shotLuxPortada, "Portada", shotLuxPortadaTablet, shotLuxPortadaMobile],
      [shotLuxNovedades, "Novedades", shotLuxNovedadesTablet, shotLuxNovedadesMobile],
      [shotLuxProducto, "Ficha de producto", shotLuxProductoTablet, shotLuxProductoMobile],
    ],
    name: "DE LUX",
    webType: "Tienda online",
    testPayments: true,
  },
  {
    // Demo project: no testimonials or figures, and it says so in the title.
    title: "Huella del Norte — agenda online con recordatorios",
    problem: "Que los clientes de una peluquería canina y clínica veterinaria reserven solos, sin dar cada cita por WhatsApp.",
    category: "Peluquería canina y veterinaria",
    url: AGENDA_DEMO_URL,
    urlLabel: "Probar la demo",
    summary: "Proyecto de demostración: el cliente elige servicio, profesional, día y hora, y la cita queda confirmada al momento, con recordatorio por email.",
    tags: ["Reserva de servicio, profesional, día y hora", "Solo se muestran las horas libres", "Confirmación y recordatorio por email", "Cambio o cancelación desde el email"],
    result: "Elige un servicio y reserva una cita de prueba.",
    image: shotHuellaPortada,
    tablet: shotHuellaPortadaTablet,
    mobile: shotHuellaPortadaMobile,
    screens: [
      [shotHuellaPortada, "Portada", shotHuellaPortadaTablet, shotHuellaPortadaMobile],
      [shotHuellaServicios, "Lo que hacemos", shotHuellaServiciosTablet, shotHuellaServiciosMobile],
      [shotHuellaReservar, "Pide cita", shotHuellaReservarTablet, shotHuellaReservarMobile],
    ],
    name: "Huella del Norte",
    webType: "Agenda online",
  },
  {
    title: "Reservas de barco que no se pierden entre mensajes",
    problem: "Que las solicitudes de reserva no se pierdan entre mensajes sueltos y que nadie se quede sin respuesta.",
    category: "Chárter náutico",
    url: "https://blue-island-boat.vercel.app/",
    summary: "Web de presentación con solicitud de presupuesto y seguimiento automático de quien no responde.",
    tags: [
      "Solicitud de presupuesto conectada a WhatsApp y Gmail",
      "Seguimiento automático de interesados",
      "Recuperación automática de reservas pendientes",
      "Respuestas rápidas sobre disponibilidad y precios",
      "Presentación premium de embarcaciones y rutas",
    ],
    result: "Configura una salida y pide presupuesto.",
    image: portfolioBlueIsland,
    tablet: portfolioBlueIslandTablet,
    mobile: portfolioBlueIslandMobile,
    screens: [
      [shotBluePortada, "Portada", shotBluePortadaTablet, shotBluePortadaMobile],
      [shotBlueCapitan, "El capitán", shotBlueCapitanTablet, shotBlueCapitanMobile],
      [shotBlueReservas, "Formulario de reserva", shotBlueReservasTablet, shotBlueReservasMobile],
    ],
    name: "Blue Island Boats",
    webType: "Web de reservas",
  },
  {
    title: "Carta digital con pedido online para restaurantes",
    problem: "Que el cliente vea la carta y complete su pedido desde el móvil en pocos pasos.",
    category: "Restaurante",
    url: "https://zappi-app.vercel.app/",
    summary: "Tienda pensada para móvil: el cliente elige por categorías, añade al carrito y completa su pedido en pocos pasos.",
    tags: ["Catálogo por categorías", "Carrito de compra", "Proceso de pedido", "Gestión de productos", "Diseño adaptado a la marca"],
    result: "Recorre la carta, añade productos al carrito y llega hasta el final del pedido.",
    image: portfolioRestaurant,
    fullImage: true,
    tablet: portfolioRestaurantTablet,
    mobile: portfolioRestaurantMobile,
    screens: [
      [shotZappiCategorias, "Categorías y favoritos", shotZappiCategoriasTablet, shotZappiCategoriasMobile],
      [shotZappiCarta, "Carta", shotZappiCartaTablet, shotZappiCartaMobile],
      [shotZappiCarrito, "Carrito y pedido", shotZappiCarritoTablet, shotZappiCarritoMobile],
    ],
    name: "Zappi",
    webType: "Carta con pedidos",
  },
  {
    title: "Web de noticias a medida, rápida y fácil de ampliar",
    problem: "Un medio que pueda crecer en secciones y categorías sin rehacer la web cada vez.",
    category: "Medio digital",
    url: "https://you-eyes-net.vercel.app/",
    summary: "Portal desarrollado en React, preparado para sumar secciones y categorías sin rehacer el sitio.",
    tags: [
      "Desarrollo web profesional, no una plantilla genérica",
      "Diseño adaptado al estilo y objetivo del proyecto",
      "Estructura escalable para agregar secciones, categorías y nuevas páginas",
    ],
    result: "Navega por secciones y abre una noticia.",
    image: portfolioYouEyes,
    tablet: portfolioYouEyesTablet,
    mobile: portfolioYouEyesMobile,
    screens: [
      [shotYouPortada, "Portada", shotYouPortadaTablet, shotYouPortadaMobile],
      [shotYouMultimedia, "Multimedia", shotYouMultimediaTablet, shotYouMultimediaMobile],
      [shotYouPie, "Pie de página y radio", shotYouPieTablet, shotYouPieMobile],
    ],
    name: "You Eyes",
    webType: "Medio digital",
  },
];

export function servicePath(service) {
  return `/servicios/${service.slug}`;
}

export const SITE_PAGES = [
  {
    route: "/",
    title: "Agenda online, webs y automatizaciones en Barcelona | Clarea",
    ogImage: "/og/home.png",
    description:
      "Agendas online, webs y automatizaciones para pequeños negocios con cita en Barcelona. Cuéntame qué repites cada semana y te preparo un presupuesto en 48 h.",
  },
  ...services.map((service) => ({ route: servicePath(service), title: service.metaTitle, description: service.metaDescription, ogImage: service.ogImage })),
  {
    route: "/agenda-online",
    title: "Agenda online para peluquerías caninas y veterinarias | Clarea",
    ogImage: "/og/agenda-online.png",
    description:
      "Agenda online para peluquerías caninas y veterinarias de Barcelona: reservas 24 h, recordatorio por email y Google Calendar al día. Prueba la demo ahora.",
  },
  {
    route: "/portfolio",
    title: "Demos de webs y agendas online | Clarea",
    ogImage: "/og/portfolio.png",
    description: "Demos de webs, tiendas online y agendas online de Clarea, estudio de Barcelona. Pruébalas como lo haría un cliente y pide la tuya sin compromiso.",
  },
  {
    route: "/privacidad",
    title: "Política de privacidad | Clarea",
    ogImage: "/og/legal.png",
    description: "Cómo trata Clarea los datos que envías a través del formulario de contacto, WhatsApp o correo.",
  },
  {
    route: "/cookies",
    title: "Política de cookies | Clarea",
    ogImage: "/og/legal.png",
    description: `Qué cookies usa ${SITE_HOST}: ninguna. Las visitas se miden sin cookies y sin identificar a nadie.`,
  },
  // Hidden until the owner's details (name, NIF, address) are filled in: see SHOW_LEGAL_NOTICE.
  ...(SHOW_LEGAL_NOTICE
    ? [
        {
          route: "/aviso-legal",
          title: "Aviso legal | Clarea",
          ogImage: "/og/legal.png",
          description: "Aviso legal de Clarea, estudio de Barcelona de agendas online, webs y automatizaciones: titular, contacto, condiciones de uso y legislación aplicable.",
        },
      ]
    : []),
];

export const PAGE_TITLES = {
  ...Object.fromEntries(SITE_PAGES.map((page) => [page.route, page.title])),
  404: "Página no encontrada | Clarea",
};

export function normalizePath(pathname) {
  return pathname.replace(/\/+$/, "") || "/";
}

function getCurrentRoute() {
  return normalizePath(window.location.pathname);
}

function App({ initialRoute }) {
  const [route, setRoute] = useState(() => initialRoute ?? getCurrentRoute());
  const [selectedService, setSelectedService] = useState("");

  const currentService = services.find((service) => servicePath(service) === route);

  function navigate(path) {
    const [pathname, hash] = path.split("#");
    window.history.pushState({}, "", pathname || "/");
    setRoute(normalizePath(pathname || "/"));
    if (hash) {
      // Once the new page has rendered, set the hash without a new history entry: the browser scrolls to
      // the card and :target highlights it.
      window.setTimeout(() => window.location.replace(`#${hash}`), 120);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function goToSection(hash) {
    if (route !== "/") navigate("/");
    window.setTimeout(() => {
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    }, 80);
  }

  function chooseService(id) {
    setSelectedService(id);
    goToSection("#contacto");
  }

  useEffect(() => {
    document.title = PAGE_TITLES[route] || PAGE_TITLES[404];
  }, [route]);

  // Each [data-reveal] element rises once when it enters the viewport (Motion, see motionFx.js).
  useEffect(() => revealOnScroll(), [route]);

  // Buttons lean towards the mouse.
  useEffect(() => magneticButtons(), []);

  useEffect(() => {
    function handlePopState() {
      setRoute(getCurrentRoute());
    }

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const isHome = route === "/";

  // dark-page: the whole site sits on the dark ground.
  return (
    <div className="dark-page min-h-[100dvh] overflow-x-clip">
      <SkipLink />
      <Nav navigate={navigate} goToSection={goToSection} isHome={isHome} dark />
      <main id="contenido">
        {route === "/portfolio" ? (
          <PortfolioPage onChooseService={chooseService} />
        ) : route === "/agenda-online" ? (
          <AgendaOnline navigate={navigate} onChooseService={chooseService} whatsappUrl={AGENDA_WHATSAPP_URL}>
            <Faq items={agendaFaqs} id="preguntas-agenda" />
          </AgendaOnline>
        ) : route === "/privacidad" ? (
          <LegalPage title="Política de privacidad" intro="Cómo trato los datos que me envías a través de esta web, de forma clara y en pocas líneas." sections={privacySections} />
        ) : route === "/cookies" ? (
          <LegalPage title="Política de cookies" intro="Qué cookies usa esta web y cómo puedes gestionarlas." sections={cookieSections} navigate={navigate} />
        ) : SHOW_LEGAL_NOTICE && route === "/aviso-legal" ? (
          <LegalPage
            title="Aviso legal"
            sections={legalNoticeSections}
            navigate={navigate}
            privacyNote={false}
            updated="TODO-MARIA (fecha de publicación)"
          />
        ) : currentService ? (
          <ServicePage service={currentService} navigate={navigate} onChooseService={chooseService} />
        ) : !isHome ? (
          <NotFoundPage navigate={navigate} />
        ) : (
          <>
            <Hero navigate={navigate} goToSection={goToSection} />
            <Services
              schema={homeSchema}
              summary={<ServiceSummary navigate={navigate} />}
            >
              <SectorsAndReasons />
            </Services>
            <Cases projects={portfolioProjects} navigate={navigate} Showcase={DeviceShowcase}>
              <WeeklyTaskCta />
            </Cases>
            <Process />
            <Faq items={homeFaqs} />
            <Contact selectedService={selectedService} onServiceChange={setSelectedService} navigate={navigate} />
          </>
        )}
      </main>
      <Footer navigate={navigate} goToSection={goToSection} />
      <ChatWidget />
    </div>
  );
}

// n8n chat widget, self-hosted in /public/vendor/n8n-chat (copied from @n8n/chat 1.42.4).
// Patched: the chat header title renders as <p class="chat-title"> instead of <h1>, so every page keeps
// a single H1 (chat.bundle.es.js and style.css). Repeat the patch if the widget is ever updated.
// Loaded once, after the page has finished loading and the browser is idle.
const N8N_CHAT_SCRIPT = "/vendor/n8n-chat/loader.js";
const N8N_CHAT_STYLES = "/vendor/n8n-chat/style.css";
let chatStarted = false;

function ChatWidget() {
  useEffect(() => {
    if (!N8N_CHAT_URL || chatStarted) return undefined;

    let idleHandle;
    let timeoutHandle;

    function loadChat() {
      if (chatStarted) return;
      chatStarted = true;

      const styles = document.createElement("link");
      styles.rel = "stylesheet";
      styles.href = N8N_CHAT_STYLES;
      document.head.appendChild(styles);

      // Read by loader.js, which calls createChat once.
      window.__n8nChatOptions = {
        // In dev, go through the Vite proxy (vite.config.js) because n8n only allows CORS from the production domain.
        webhookUrl: import.meta.env.DEV ? N8N_CHAT_URL.replace(/^https:\/\/[^/]+\/webhook/, "/n8n-chat") : N8N_CHAT_URL,
        mode: "window",
        showWelcomeScreen: true,
        loadPreviousSession: false,
        initialMessages: [],
        i18n: {
          en: {
            title: "Clarea",
            subtitle: "Respondemos rápidamente",
            footer: "",
            getStarted: "Envíanos un mensaje",
            inputPlaceholder: "Escribe tu pregunta…",
            closeButtonTooltip: "Cerrar chat",
          },
        },
      };

      // A module <script> tag, because Vite does not allow importing files from /public in source code.
      const script = document.createElement("script");
      script.type = "module";
      script.src = N8N_CHAT_SCRIPT;
      script.onerror = () => {
        chatStarted = false;
      };
      document.body.appendChild(script);
    }

    function scheduleLoad() {
      if ("requestIdleCallback" in window) {
        idleHandle = window.requestIdleCallback(loadChat, { timeout: 4000 });
      } else {
        timeoutHandle = window.setTimeout(loadChat, 2000);
      }
    }

    if (document.readyState === "complete") {
      scheduleLoad();
    } else {
      window.addEventListener("load", scheduleLoad, { once: true });
    }

    return () => {
      window.removeEventListener("load", scheduleLoad);
      if (idleHandle && "cancelIdleCallback" in window) window.cancelIdleCallback(idleHandle);
      if (timeoutHandle) window.clearTimeout(timeoutHandle);
    };
  }, []);

  return null;
}

function SkipLink() {
  return (
    <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-bg">
      Saltar al contenido
    </a>
  );
}

// The project shown on a laptop, a tablet and a phone at once, like the original portfolio slider.
function DeviceShowcase({ project, eager = false, active = true, wide = false }) {
  const loading = eager ? "eager" : "lazy";
  const hasDevices = Boolean(project.tablet && project.mobile);
  const lower = (text) => text.charAt(0).toLowerCase() + text.slice(1);
  // Every screen keeps a descriptive alt for search engines; the hidden ones stay out of the accessibility tree.
  const describe = (caption, device) => `${project.name}, ${lower(project.webType)}: ${lower(caption)} en ${device}`;
  const screens = project.screens?.length ? project.screens : [[project.image, "Portada"]];
  const [screen, setScreen] = useState(0);
  const frameRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ["start end", "end start"] });
  const tabletY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [28, -28]);
  const phoneY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [60, -60]);

  useEffect(() => {
    if (!active || screens.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = window.setInterval(() => setScreen((current) => (current + 1) % screens.length), 3500);
    return () => window.clearInterval(timer);
  }, [active, screens.length, screen]);

  return (
    <div ref={frameRef} className={`relative mx-auto aspect-[16/9] w-full ${wide ? "max-w-5xl" : "max-w-3xl"}`}>
      <div className={`absolute top-[6%] ${hasDevices ? "right-[3%] w-[64%]" : "left-1/2 w-[80%] -translate-x-1/2"}`}>
        <div className="rounded-t-[0.9rem] bg-on-primary p-[1.4%]">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[0.35rem] bg-on-primary">
            {screens.map(([src, caption], index) => (
              <img
                key={caption}
                src={src}
                {...imageSize(src)}
                alt={describe(caption, "ordenador")}
                aria-hidden={index !== screen}
                loading={index === 0 ? loading : "lazy"}
                className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ${index === screen ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </div>
        </div>
        <div className="mx-[-5%] h-[4%] min-h-2 rounded-b-xl bg-[#a9a7a2]" />
        {screens.length > 1 && (
          <div className="mt-2 flex justify-center gap-1" role="group" aria-label={`Pantallas de ${project.name}`}>
            {screens.map(([, caption], index) => (
              <button
                key={caption}
                type="button"
                onClick={() => setScreen(index)}
                aria-label={caption}
                aria-pressed={index === screen}
                className="grid h-6 place-items-center px-0.5"
              >
                <span className={`block h-1.5 rounded-full transition-[width,background-color] duration-300 ${index === screen ? "w-5 bg-primary" : "w-1.5 bg-muted"}`} />
              </button>
            ))}
          </div>
        )}
      </div>

      {hasDevices && (
        <>
          <motion.div style={{ y: tabletY }} className="absolute left-[2%] top-[20%] w-[27%] rounded-[1.1rem] bg-on-primary p-[1.6%]">
            <div className="relative aspect-[41/59] overflow-hidden rounded-[0.6rem] bg-on-primary">
              {screens.map(([, caption, tablet], index) => (
                <img
                  key={caption}
                  src={tablet || project.tablet}
                  {...imageSize(tablet || project.tablet)}
                  alt={describe(caption, "tablet")}
                  aria-hidden={index !== screen}
                  loading={index === 0 ? loading : "lazy"}
                  className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ${index === screen ? "opacity-100" : "opacity-0"}`}
                />
              ))}
            </div>
          </motion.div>
          <motion.div style={{ y: phoneY }} className="absolute left-[22%] top-[32%] w-[12.5%] rounded-[1.1rem] border-[3px] border-surface bg-on-primary p-[1%]">
            <div className="relative aspect-[39/84] overflow-hidden rounded-[0.8rem] bg-on-primary">
              {screens.map(([, caption, , mobile], index) => (
                <img
                  key={caption}
                  src={mobile || project.mobile}
                  {...imageSize(mobile || project.mobile)}
                  alt={describe(caption, "móvil")}
                  aria-hidden={index !== screen}
                  loading={index === 0 ? loading : "lazy"}
                  className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ${index === screen ? "opacity-100" : "opacity-0"}`}
                />
              ))}
            </div>
          </motion.div>
        </>
      )}
    </div>
  );
}

// Questions as an accessible accordion (<details>/<summary>, keyboard and screen readers for free),
// styled after the neubrutalist accordion from 21st.dev: thick outline, hard shadow, a + that turns into ×.
function Faq({ items, title = "Preguntas frecuentes", id = "preguntas" }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="faq section wrap">
      <div className="faq-grid">
        <h2 id={`${id}-title`} data-reveal className="faq-title">
          {title}
        </h2>
        <div className="faq-list">
          {items.map(([question, answer], index) => (
            <details key={question} data-reveal style={{ "--d": index % 3 }} className="faq-item">
              <summary>
                <h3 className="faq-q">{question}</h3>
                <span className="faq-icon" aria-hidden="true" />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact({ selectedService, onServiceChange, navigate }) {
  const [status, setStatus] = useState("idle");

  async function handleSubmit(event) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const email = String(form.get("email") || "").trim();

    // Honeypot: people never see this field, form-filling bots do. Pretend success and drop it.
    if (String(form.get("website") || "").trim()) {
      formElement.reset();
      onServiceChange("");
      setStatus("success");
      return;
    }

    if (!email.includes("@")) {
      setStatus("error");
      return;
    }

    if (window.location.protocol === "https:" && N8N_WEBHOOK_URL.startsWith("http://")) {
      setStatus("webhook-http-error");
      return;
    }

    setStatus("loading");

    const payload = {
      nombre: String(form.get("nombre") || "").trim(),
      empresa: String(form.get("empresa") || "").trim(),
      email,
      telefono: String(form.get("telefono") || "").trim(),
      servicio: String(form.get("servicio") || "").trim(),
      presupuesto: String(form.get("presupuesto") || "").trim(),
      mensaje: String(form.get("mensaje") || "").trim(),
      website: "",
      origen: "creaciones-digitales-web",
      fecha: new Date().toISOString(),
    };

    try {
      const response = await fetch(N8N_WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("No se pudo enviar el formulario");
      }

      formElement.reset();
      onServiceChange("");
      setStatus("success");
    } catch (error) {
      setStatus("submit-error");
    }
  }

  const labelClass = "t-small block font-medium";

  return (
    <section id="contacto" aria-labelledby="contacto-title" className="contact on-dark wrap flex min-h-[100svh] flex-col justify-between gap-16 pb-10 pt-[var(--section)]">
      <div className="grid12 gap-y-10">
        <div className="col-span-12 lg:col-span-4">
          <h2 id="contacto-title" data-reveal className="contact-title">
            Cuéntame qué repites cada semana y te digo cómo quitártelo de encima.
          </h2>
          <p data-reveal style={{ "--d": 1 }} className="muted mt-6 max-w-[34ch]">
            La auditoría dura 30 minutos y es gratis. Te respondo en menos de 24 horas laborables.
          </p>
        </div>

        <form data-reveal style={{ "--d": 2 }} onSubmit={handleSubmit} className="contact-card col-span-12 grid gap-5 lg:col-span-7 lg:col-start-6 sm:grid-cols-2">
          <label className={labelClass}>
            Nombre
            <input name="nombre" autoComplete="name" required placeholder="Tu nombre" className="field" />
          </label>
          <label className={labelClass}>
            Correo electrónico
            <input name="email" type="email" autoComplete="email" required placeholder="nombre@empresa.com" className="field" />
          </label>

          <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
            <label>
              No rellenes este campo
              <input name="website" type="text" tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          <label className={labelClass}>
            WhatsApp <span className="muted font-normal">(opcional)</span>
            <input name="telefono" type="tel" autoComplete="tel" placeholder="+34 600 000 000" className="field" />
          </label>
          <label className={labelClass}>
            Servicio <span className="muted font-normal">(opcional)</span>
            <select name="servicio" value={selectedService} onChange={(event) => onServiceChange(event.target.value)} className="field cursor-pointer">
              <option value="">Elige un servicio</option>
              <option value="agenda-automatica">Agenda online</option>
              <option value="web-profesional">Diseño web</option>
              <option value="automatizaciones">Automatizaciones</option>
              <option value="no-lo-se">No lo sé todavía</option>
            </select>
          </label>
          <label className={`${labelClass} sm:col-span-2`}>
            Presupuesto <span className="muted font-normal">(opcional)</span>
            <select name="presupuesto" defaultValue="" className="field cursor-pointer">
              <option value="">Elige un rango</option>
              <option value="menos-500">Menos de 500 €</option>
              <option value="500-1000">500 € – 1.000 €</option>
              <option value="1000-3000">1.000 € – 3.000 €</option>
              <option value="3000-5000">3.000 € – 5.000 €</option>
              <option value="5000-10000">5.000 € – 10.000 €</option>
            </select>
          </label>
          <label className={`${labelClass} sm:col-span-2`}>
            ¿Qué quieres mejorar?
            <textarea name="mensaje" required rows={4} placeholder="Cuéntame qué proceso repites, qué herramientas usas y qué resultado buscas." className="field" />
          </label>

          <div className="sm:col-span-2" aria-live="polite">
            {status === "error" && <p className="bg-accent px-4 py-3 font-medium text-on-primary">Revisa el correo antes de enviar.</p>}
            {status === "success" && <p className="bg-bg px-4 py-3 font-medium text-ink">Gracias. He recibido tu mensaje y te respondo en menos de 24 horas laborables.</p>}
            {status === "submit-error" && <p className="bg-accent px-4 py-3 font-medium text-on-primary">No se pudo enviar tu mensaje. Inténtalo de nuevo o escríbeme por WhatsApp.</p>}
            {status === "webhook-http-error" && <p className="bg-accent px-4 py-3 font-medium text-on-primary">Para usarlo en Vercel, el webhook de n8n debe ser HTTPS.</p>}
          </div>

          <div className="flex flex-col gap-4 sm:col-span-2">
            <p className="t-small muted">
              Al enviar aceptas la{" "}
              <a
                href="/privacidad"
                onClick={(event) => {
                  event.preventDefault();
                  navigate("/privacidad");
                }}
                className="link"
              >
                política de privacidad
              </a>
              .
            </p>
            <button type="submit" disabled={status === "loading"} className="btn self-start disabled:cursor-wait disabled:opacity-60">
              {status === "loading" ? "Enviando…" : "Enviar mensaje"} <span className="arrow" aria-hidden="true">→</span>
            </button>
          </div>
        </form>
      </div>

      <div>
        <a href={`mailto:${EMAIL}`} className="email-display">
          ubedadesarrolloweb@<wbr />
          gmail.com
        </a>
        <div className="t-small mt-8 flex flex-col gap-3 sm:flex-row sm:justify-between">
          <p>
            <a href="tel:+34697955919" className="link">
              {PHONE}
            </a>{" "}
            · Barcelona
          </p>
          <p>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-2">
              <Instagram size={16} strokeWidth={2} className="shrink-0" aria-hidden="true" />
              @holaclarea
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

// Every service of one category explained in detail, one card each, as on the home page before the
// redesign: hook, what it is, what it includes and how long it takes. Each card has an anchor so the
// home page can link straight to it.
function ServiceCatalog({ block, navigate }) {
  return (
    <section id="catalogo" aria-labelledby="catalogo-title" className="catalog section wrap">
      <h2 id="catalogo-title" data-reveal className="catalog-title">
        {block.id === "web" ? "Todas las webs que hago" : "Todo lo que automatizo"}
      </h2>
      <p data-reveal style={{ "--d": 1 }} className="catalog-intro">
        {block.intro}
      </p>
      <ul className="catalog-grid">
        {block.items.map((item, index) => (
          <li key={item.name} id={cardId(item.name)} data-reveal style={{ "--d": index % 3 }} className={`catalog-card${item.featured ? " is-featured" : ""}`}>
            <h3 className="catalog-name">{item.name}</h3>
            <p className="catalog-hook">{item.hook}</p>
            <p className="catalog-text">{item.text}</p>
            <p className="catalog-includes-title">Qué incluye</p>
            <ul className="catalog-includes">
              {item.includes.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <div className="catalog-foot">
              <p className="catalog-time">Plazo: {item.time}.</p>
              {item.page && item.page !== catalogPage[block.id] && (
                <a
                  href={item.page}
                  onClick={(event) => {
                    event.preventDefault();
                    navigate(item.page);
                  }}
                  className="catalog-link"
                >
                  Más detalles en su página
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ServicePage({ service, navigate, onChooseService }) {
  const otherServices = services.filter((other) => other.id !== service.id);
  const catalog = serviceCatalog.find((block) => catalogPage[block.id] === servicePath(service));

  return (
    <div>
      <JsonLd data={serviceSchema(service)} />
      <section className="wrap pb-[var(--section)] pt-36">
        <nav aria-label="Ruta" className="t-small muted">
          <a
            href="/"
            onClick={(event) => {
              event.preventDefault();
              navigate("/");
            }}
            className="link"
          >
            Inicio
          </a>
          <span className="mx-2" aria-hidden="true">
            /
          </span>
          <span>{service.title}</span>
        </nav>
        {/* Keyword line (eyebrow) inside the same H1, above the unchanged visible title. */}
        <h1 data-reveal className={`t-head mt-8 ${service.eyebrow ? "max-w-[14ch]" : "max-w-[18ch]"}`}>
          {service.eyebrow && <span className="eyebrow">{service.eyebrow}</span>}{service.eyebrow && " "}
          {service.pageTitle}
        </h1>
        {service.pageLead && (
          <p data-reveal style={{ "--d": 1 }} className="t-lead mt-6 max-w-[40ch]">
            {service.pageLead}
          </p>
        )}
        {service.ctaUrl ? (
          <a href={service.ctaUrl} target="_blank" rel="noopener noreferrer" className="btn btn-accent mt-8">
            {service.cta} <span className="arrow" aria-hidden="true">→</span>
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
        ) : (
          <a
            href="/#contacto"
            onClick={(event) => {
              event.preventDefault();
              onChooseService(service.id);
            }}
            className="btn btn-accent mt-8"
          >
            {service.cta} <span className="arrow" aria-hidden="true">→</span>
          </a>
        )}
        {(service.priceNote || service.ctaNote) && (
          <p data-reveal style={{ "--d": 2 }} className="t-small muted mt-4 max-w-[52ch]">
            {service.priceNote || service.ctaNote}
          </p>
        )}
        {service.landing && (
          <p data-reveal style={{ "--d": 2 }} className="mt-6">
            <a
              href={service.landing[0]}
              onClick={(event) => {
                event.preventDefault();
                navigate(service.landing[0]);
              }}
              className="link"
            >
              {service.landing[1]} <span className="arrow" aria-hidden="true">→</span>
            </a>
          </p>
        )}
        <div className="grid12 mt-16 gap-y-10">
          <p data-reveal style={{ "--d": 2 }} className={`col-span-12 max-w-[60ch] ${service.promise ? "lg:col-span-5" : "lg:col-span-7"}`}>
            {service.problem}
          </p>
          {service.promise && (
            <p data-reveal style={{ "--d": 3 }} className="t-lead col-span-12 max-w-[28ch] font-medium lg:col-span-5 lg:col-start-8">
              {service.promise}.
            </p>
          )}
        </div>
      </section>

      {catalog && <ServiceCatalog block={catalog} navigate={navigate} />}
      {service.id === "agenda-automatica" && <AgendaDetails navigate={navigate} maintenance={<Mantenimiento variant="incluido" />} />}
      {service.id === "web-profesional" && <Mantenimiento variant="web" onContact={() => onChooseService(service.id)} />}
      {service.id === "automatizaciones" && <Mantenimiento variant="automatizaciones" onContact={() => onChooseService(service.id)} />}

      <Faq items={service.faqs} title={service.faqTitle} id="preguntas-servicio" />

      <section aria-labelledby="otros-title" className="section wrap">
        <h2 id="otros-title" data-reveal className="t-lead mb-10 font-medium">
          Otros servicios
        </h2>
        <ul>
          {otherServices.map((other, index) => (
            <li key={other.id} data-reveal style={{ "--d": index + 1 }}>
              <a
                href={servicePath(other)}
                onClick={(event) => {
                  event.preventDefault();
                  navigate(servicePath(other));
                }}
                className="work-name"
              >
                <span className="t-head">{other.title}</span>
                <span className="t-lead">
                  {other.timeline}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function PortfolioPage({ onChooseService }) {
  return (
    <div className="dark-page">
      <section className="wrap pb-16 pt-36">
        <h1 data-reveal className="t-head">
          Demos que puedes probar
        </h1>
        <p data-reveal style={{ "--d": 1 }} className="t-lead mt-6 max-w-[46ch]">
          Son proyectos de demostración, funcionales y listos para probar: puedes reservar, comprar o navegar como lo haría un cliente. Así ves exactamente cómo quedaría tu negocio antes de decidir.
        </p>
        <a
          href="/#contacto"
          onClick={(event) => {
            event.preventDefault();
            onChooseService("web-profesional");
          }}
          className="btn btn-accent mt-8"
        >
          Quiero una web así <span className="arrow" aria-hidden="true">→</span>
        </a>
      </section>

      {portfolioProjects.map((project, index) => (
        <article key={project.name} aria-labelledby={`proyecto-${index}`} className={`section wrap ${index % 2 ? "bg-surface" : ""}`}>
          <div data-reveal className={`mx-auto max-w-4xl rounded-[1.75rem] px-6 py-4 sm:px-12 sm:py-6 ${index % 2 ? "bg-bg" : "bg-surface"}`}>
            <DeviceShowcase project={project} eager={index === 0} />
          </div>
          <div className="grid12 mx-auto mt-10 max-w-4xl gap-y-8">
            <div className="col-span-12 lg:col-span-5">
              <h2 id={`proyecto-${index}`} data-reveal className="t-lead font-medium">
                {project.name}
              </h2>
              <p data-reveal style={{ "--d": 1 }} className="eyebrow mt-3 mb-0">
                Demo
              </p>
              <p data-reveal style={{ "--d": 1 }} className="t-small muted mt-2">
                {project.category} · {project.webType}
              </p>
              {project.testPayments && (
                <p data-reveal style={{ "--d": 1 }} className="t-small mt-2 font-semibold">
                  Pagos en modo de prueba
                </p>
              )}
            </div>
            <div className="col-span-12 lg:col-span-6 lg:col-start-7">
              <p data-reveal className="t-lead font-medium">
                {project.title}
              </p>
              <p data-reveal style={{ "--d": 1 }} className="mt-4 max-w-[60ch]">
                {project.summary}
              </p>
              <ul data-reveal style={{ "--d": 2 }} className="mt-6 grid gap-1">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              {project.result && (
                <p data-reveal style={{ "--d": 3 }} className="mt-6">
                  <strong className="font-medium">Qué puedes probar:</strong> {project.result}
                </p>
              )}
              {project.testCard && (
                <p className="mt-3">
                  <strong className="font-medium">Tarjeta de prueba:</strong> {project.testCard}
                </p>
              )}
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                {project.url ? (
                  <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn">
                    {project.urlLabel || "Abrir la web"} <span className="arrow" aria-hidden="true">→</span>
                  </a>
                ) : (
                  <p className="muted">Enlace de prueba disponible pronto.</p>
                )}
                {project.adminUrl && (
                  <a href={project.adminUrl} target="_blank" rel="noopener noreferrer" className="link">
                    {project.adminLabel}
                  </a>
                )}
              </div>
            </div>
          </div>
        </article>
      ))}

      <section className="section wrap on-accent">
        <p data-reveal className="t-head max-w-[16ch]">
          ¿La siguiente es la tuya?
        </p>
        <a
          href="/#contacto"
          onClick={(event) => {
            event.preventDefault();
            onChooseService("web-profesional");
          }}
          className="btn mt-10"
        >
          Contacta <span className="arrow" aria-hidden="true">→</span>
        </a>
      </section>
    </div>
  );
}

function NotFoundPage({ navigate }) {
  return (
    <section className="wrap flex min-h-[100svh] flex-col justify-center">
      <h1 className="t-head">Esta página no existe</h1>
      <p className="t-lead mt-6 max-w-[34ch]">Puede que el enlace esté mal escrito o que la página se haya movido.</p>
      <a
        href="/"
        onClick={(event) => {
          event.preventDefault();
          navigate("/");
        }}
        className="btn mt-10 self-start"
      >
        Volver al inicio <span className="arrow" aria-hidden="true">→</span>
      </a>
      <nav aria-label="Servicios" className="mt-12">
        <p className="muted">O mira mis servicios:</p>
        <ul className="mt-4 grid gap-3">
          {[
            ["Agenda online con reservas y recordatorios", "/servicios/agenda-automatica"],
            ["Diseño web para pequeños negocios", "/servicios/desarrollo-web-ecommerce"],
            ["Automatizaciones para tu negocio", "/servicios/automatizacion-a-medida"],
          ].map(([label, href]) => (
            <li key={href}>
              <a
                href={href}
                onClick={(event) => {
                  event.preventDefault();
                  navigate(href);
                }}
                className="link t-lead"
              >
                {label} <span className="arrow" aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}

const cookieSections = [
  ["Qué son las cookies", "Son pequeños archivos que algunas webs guardan en tu navegador para recordar datos de tu visita, como tus preferencias o tu sesión, o para medir cómo se usa la web."],
  ["Esta web no usa cookies", `${SITE_HOST} no instala cookies propias ni de terceros, ni de análisis ni de publicidad. Por eso no te mostramos un aviso para aceptarlas.`],
  [
    "Chat de la web",
    "Para que el chat funcione, se guarda en el almacenamiento local de tu navegador un identificador de conversación (n8n-chat/sessionId). No es una cookie de seguimiento ni sirve para identificarte, y puedes borrarlo desde la configuración de tu navegador.",
  ],
  ["Medición de visitas sin cookies", "Para saber cuántas personas visitan la web uso Vercel Web Analytics, que cuenta las visitas de forma agregada sin instalar cookies ni identificar a nadie."],
  ["Fuentes y recursos", "Las tipografías y las imágenes se sirven desde esta misma web. No cargamos recursos de Google Fonts ni de otros servicios externos que puedan instalar cookies."],
  ["Enlaces a otras webs", "Si pulsas el enlace a Instagram o a las webs del portfolio, saldrás de esta web. Esos servicios tienen sus propias políticas de cookies, que puedes consultar en sus páginas."],
  ["Cómo gestionar las cookies en tu navegador", "Puedes ver y borrar las cookies, o bloquearlas, desde la configuración de tu navegador: Chrome, Firefox, Safari y Edge lo permiten en su apartado de privacidad."],
  ["Cambios en esta política", "Si en el futuro la web empieza a usar cookies, actualizaré esta página y, cuando la ley lo exija, te pediré tu consentimiento antes de instalarlas."],
];

const privacySections = [
  ["Responsable", `Clarea, Barcelona (España). Contacto: ${EMAIL} · ${PHONE}.`],
  [
    "Qué datos recojo",
    "Los que escribes en el formulario de contacto: nombre, correo electrónico, WhatsApp (opcional), servicio y presupuesto (opcionales) y tu mensaje. Si me escribes por WhatsApp o correo, los datos de esa conversación.",
  ],
  [
    "Para qué los uso",
    "Solo para responder a tu consulta, preparar la auditoría o el presupuesto que pides y hacer el seguimiento de esa conversación. No envío publicidad ni cedo tus datos a terceros con fines comerciales.",
  ],
  ["Base legal", "Tu consentimiento al enviar el formulario o escribirme, y la aplicación de medidas precontractuales cuando me pides un presupuesto."],
  [
    "Cuánto tiempo los guardo",
    "Mientras dure la conversación o la relación profesional. Si no llegamos a trabajar juntos, los borro como máximo 12 meses después del último contacto, salvo que la ley obligue a conservarlos más tiempo.",
  ],
  [
    "Quién más los trata",
    "Proveedores que necesito para gestionar las consultas, como Google (correo y hojas de cálculo) y el servidor donde se procesan los formularios. Solo acceden a los datos para prestar ese servicio.",
  ],
  ["Analítica", "Para saber cuántas personas visitan la web uso Vercel Web Analytics, que cuenta visitas de forma agregada y sin cookies. No identifica a nadie ni guarda datos personales."],
  [
    "Chat con asistente automático",
    "El chat de la web responde con un servicio de inteligencia artificial (OpenAI) a través de mi sistema de automatización. Lo que escribas se envía a ese servicio para generar la respuesta, así que no compartas datos sensibles como datos de salud, bancarios o contraseñas. Si necesitas tratar algo personal, escríbeme por WhatsApp o por correo.",
  ],
  [
    "Tus derechos",
    `Puedes pedir acceso, rectificación, supresión, oposición, limitación o portabilidad de tus datos escribiendo a ${EMAIL}. Si crees que no se han respetado, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).`,
  ],
];

// Legal notice required by the LSSI-CE (art. 10), with the owner's own text.
// Revisar con gestoría antes de darlo por definitivo.
// A section's content is a string (one paragraph) or a function of navigate that returns JSX.
const legalNoticeSections = [
  [
    "1. Datos identificativos",
    () => (
      <>
        <p>
          En cumplimiento de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa de que este sitio
          web, {SITE_HOST}, es titularidad de:
        </p>
        <ul className="legal-list mt-3">
          <li>Titular: María de Lourdes Ortiz Ubeda</li>
          <li>Nombre comercial: Clarea</li>
          <li>NIE: Z1280486N</li>
          <li>Domicilio: Carrer de Sant Antoni Maria Claret, 33, 2º 2ª, 08025 Barcelona</li>
          <li>
            Correo electrónico: <a href={`mailto:${EMAIL}`} className="link">{EMAIL}</a>
          </li>
          <li>Teléfono: {PHONE}</li>
        </ul>
      </>
    ),
  ],
  [
    "2. Objeto",
    "Este sitio web informa sobre los servicios de diseño web, agendas online y automatización de procesos que ofrece Clarea, y permite contactar con su titular.",
  ],
  [
    "3. Condiciones de uso",
    "El acceso a este sitio web es gratuito y supone la aceptación de este aviso legal. La persona usuaria se compromete a hacer un uso adecuado de los contenidos y a no utilizarlos para actividades ilícitas o contrarias a la buena fe.",
  ],
  [
    "4. Propiedad intelectual e industrial",
    "Los textos, diseños, imágenes, código y demás contenidos de este sitio web son titularidad de María de Lourdes Ortiz Ubeda o se usan con autorización. Queda prohibida su reproducción, distribución o transformación sin autorización expresa. Los proyectos mostrados en el portfolio son demostraciones creadas por la titular.",
  ],
  [
    "5. Responsabilidad",
    "La titular no se hace responsable de los daños derivados del uso de este sitio web ni de interrupciones técnicas ajenas a su control. Los enlaces a sitios de terceros se ofrecen solo a título informativo, y la titular no se responsabiliza de su contenido.",
  ],
  [
    "6. Protección de datos",
    (navigate) => (
      <p>
        El tratamiento de los datos personales que se facilitan a través de este sitio web se rige por la{" "}
        <a
          href="/privacidad"
          onClick={(event) => {
            event.preventDefault();
            navigate("/privacidad");
          }}
          className="link"
        >
          Política de privacidad
        </a>
        .
      </p>
    ),
  ],
  ["7. Legislación aplicable", "Este aviso legal se rige por la legislación española."],
];

// privacyNote: the closing line that links to the privacy policy (off when a section already links to it).
function LegalPage({ title, intro, sections, navigate, updated = "octubre de 2026", privacyNote = true }) {
  return (
    <section className="wrap pb-[var(--section)] pt-36">
      <div className="max-w-[68ch]">
        <h1 className="t-head">{title}</h1>
        {intro && <p className="t-lead mt-6">{intro}</p>}
        <div className="mt-14 grid gap-10">
          {sections.map(([heading, text]) => (
            <div key={heading}>
              <h2 className="font-medium">{heading}</h2>
              {typeof text === "function" ? <div className="mt-2">{text(navigate)}</div> : <p className="mt-2">{text}</p>}
            </div>
          ))}
        </div>
        {navigate && privacyNote && (
          <p className="mt-12">
            Para saber cómo trato los datos que me envías, consulta la{" "}
            <a
              href="/privacidad"
              onClick={(event) => {
                event.preventDefault();
                navigate("/privacidad");
              }}
              className="link"
            >
              política de privacidad
            </a>
            .
          </p>
        )}
        <p className="t-small muted mt-12">Última actualización: {updated}.</p>
      </div>
    </section>
  );
}

function Footer({ navigate, goToSection }) {
  const columns = [
    {
      title: "Servicios",
      links: [
        ["Agenda online", "/servicios/agenda-automatica"],
        ["Diseño web", "/servicios/desarrollo-web-ecommerce"],
        ["Automatizaciones", "/servicios/automatizacion-a-medida"],
      ],
    },
    {
      title: "Navegación",
      links: [
        ["Trabajos", "/portfolio"],
        ["Proceso", "#proceso"],
        ["Contacto", "#contacto"],
      ],
    },
  ];

  function handleLink(event, href) {
    event.preventDefault();
    if (href.startsWith("/")) navigate(href);
    else goToSection(href);
  }

  return (
    <footer className="site-footer wrap pb-6 pt-10">
      <div className="mx-auto max-w-7xl text-[15px] leading-normal md:text-base">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-[minmax(0,1fr)_auto_auto_auto] lg:gap-x-16">
          <div className="col-span-2 max-w-sm sm:col-span-3 lg:col-span-1">
            <Logo className="footer-logo" />
            <p className="muted mt-3">Desarrollo web y automatizaciones para tu negocio de Barcelona.</p>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="link muted mt-4 inline-flex min-h-[44px] items-center gap-2 no-underline hover:underline">
              <Instagram size={17} strokeWidth={2} className="shrink-0" aria-hidden="true" />
              @holaclarea
            </a>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <p className="font-medium">{column.title}</p>
              <ul className="muted mt-3 grid gap-2">
                {column.links.map(([label, href]) => (
                  <li key={label}>
                    <a href={href.startsWith("/") ? href : `/${href}`} onClick={(event) => handleLink(event, href)} className="link no-underline hover:underline">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 sm:col-span-1">
            <p className="font-medium">Contacto</p>
            <ul className="muted mt-3 grid gap-2">
              <li>
                <a href="tel:+34697955919" className="link inline-flex items-center gap-2.5 no-underline hover:underline">
                  <Phone size={16} strokeWidth={2} className="shrink-0" aria-hidden="true" />
                  {PHONE}
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="link inline-flex items-center gap-2.5 break-all no-underline hover:underline">
                  <Mail size={16} strokeWidth={2} className="shrink-0" aria-hidden="true" />
                  {EMAIL}
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <MapPin size={16} strokeWidth={2} className="shrink-0" aria-hidden="true" />
                Barcelona, España
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 pr-[80px] text-[13px] sm:flex-row sm:items-center sm:justify-between lg:pr-[96px]">
          <p>© {new Date().getFullYear()} Clarea. Todos los derechos reservados.</p>
          <nav aria-label="Textos legales" className="flex flex-wrap gap-x-6 gap-y-2">
            <a
              href="/privacidad"
              onClick={(event) => {
                event.preventDefault();
                navigate("/privacidad");
              }}
              className="link no-underline hover:underline"
            >
              Política de privacidad
            </a>
            <a
              href="/cookies"
              onClick={(event) => {
                event.preventDefault();
                navigate("/cookies");
              }}
              className="link no-underline hover:underline"
            >
              Política de cookies
            </a>
            {SHOW_LEGAL_NOTICE && (
              <a
                href="/aviso-legal"
                onClick={(event) => {
                  event.preventDefault();
                  navigate("/aviso-legal");
                }}
                className="link no-underline hover:underline"
              >
                Aviso legal
              </a>
            )}
          </nav>
        </div>
      </div>
    </footer>
  );
}

export default App;
