// /agenda-online: landing page of the online booking system for dog groomers and small vet clinics.
// Built from the site's own pieces (catalog cards, buttons, the accent box) so it keeps the current design.
// The FAQ comes in as children, rendered with the site's shared accordion.
import { AGENDA_DEMO_URL, AGENDA_PRICE, SITE_URL } from "../site";

// [title, one-line benefit]
const features = [
  ["Reservas 24 h desde el móvil", "Tus clientes eligen servicio, profesional y hora, también de noche o en domingo."],
  ["Solo horas libres de verdad", "Nunca dos clientes a la misma hora."],
  ["Varios profesionales", "Cada uno con su horario y sus servicios; el cliente elige con quién o «cualquiera»."],
  ["Datos de la mascota", "Nombre, especie, raza, edad y motivo de la visita, antes de que llegue."],
  ["Confirmación al instante por email", "Con la cita para añadir a su calendario."],
  ["Recordatorio 24 h antes", "Menos clientes que se olvidan."],
  ["Cambiar o cancelar desde el email, sin llamarte", "El hueco queda libre para otro."],
  ["Tu Google Calendar al día", "Cada cita aparece sola en la agenda de cada profesional; si bloqueas vacaciones, desaparecen de la web."],
  ["Aviso al momento", "Te enteras de cada reserva, cambio o cancelación."],
  ["Más reseñas en Google", "Después de la cita, el cliente recibe un email para valorarte."],
  ["Tu marca", "Tu nombre, logo, colores, servicios y precios."],
  ["WhatsApp como puerta de entrada", "Mensaje automático con el enlace para reservar, y enlace en tu Instagram y tu ficha de Google."],
  ["Sin comisiones por reserva", "Alojamiento con HTTPS, copias de seguridad y soporte incluidos."],
];

const steps = [
  ["El cliente reserva desde el móvil", "Elige servicio, profesional y hora en tu web de reservas."],
  ["Recibe confirmación y recordatorio", "Al instante por email, y otro aviso 24 horas antes."],
  ["La cita aparece en tu Google Calendar", "En la agenda del profesional que la atiende, sin que copies nada."],
];

const notIncluded = ["Pagos online", "Recordatorios por WhatsApp (extra opcional)", "Lista de espera", "Historial clínico"];

export const agendaFaqs = [
  ["¿Uso mi Google Calendar?", "Sí. Cada cita aparece sola en el Google Calendar de cada profesional, y lo que bloquees en él deja de estar disponible en la web de reservas."],
  ["¿Puedo bloquear vacaciones?", "Sí. Bloquéalas en tu Google Calendar y esas horas desaparecen de la web, para que nadie reserve cuando no estás."],
  ["¿Cobráis comisión?", "No. No hay comisión por reserva: pagas la puesta en marcha y la cuota mensual, y nada más."],
  ["¿Qué pasa si dejo de pagar?", "[COMPLETAR: qué pasa con la agenda y con los datos del negocio si deja de pagar la cuota]"],
  ["¿Dónde están los datos?", "En un alojamiento con HTTPS y copias de seguridad. [COMPLETAR: proveedor de alojamiento y país o región (UE)]"],
  ["¿Cuánto tarda en estar lista?", "La demo con el nombre y los servicios de tu negocio, en 48 horas. La agenda, lista en unos 5 días desde que cerramos la propuesta."],
];

const schema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Agenda online para peluquerías caninas y veterinarias",
  serviceType: "Agenda online de reservas",
  description:
    "Reservas 24 h desde el móvil, confirmación y recordatorio por email, cambio o cancelación sin llamar y tu Google Calendar al día. Para peluquerías caninas y clínicas veterinarias de 1 a 6 profesionales.",
  url: `${SITE_URL}/agenda-online`,
  audience: { "@type": "BusinessAudience", name: "Peluquerías caninas y clínicas veterinarias pequeñas (1 a 6 profesionales)" },
  areaServed: { "@type": "Country", name: "España" },
  provider: { "@type": "ProfessionalService", name: "Clarea", url: `${SITE_URL}/` },
  offers: [
    {
      "@type": "Offer",
      name: "Precio de lanzamiento para los 3 primeros negocios",
      priceCurrency: "EUR",
      price: 250,
      priceSpecification: [
        { "@type": "UnitPriceSpecification", name: "Puesta en marcha", price: 250, priceCurrency: "EUR", valueAddedTaxIncluded: false },
        { "@type": "UnitPriceSpecification", name: "Cuota mensual", price: 29, priceCurrency: "EUR", unitText: "MONTH", valueAddedTaxIncluded: false },
      ],
    },
    {
      "@type": "Offer",
      name: "Precio general",
      priceCurrency: "EUR",
      priceSpecification: [
        { "@type": "PriceSpecification", name: "Puesta en marcha", minPrice: 390, priceCurrency: "EUR", valueAddedTaxIncluded: false },
        { "@type": "UnitPriceSpecification", name: "Cuota mensual", minPrice: 49, priceCurrency: "EUR", unitText: "MONTH", valueAddedTaxIncluded: false },
      ],
    },
  ],
};

export default function AgendaOnline({ navigate, onChooseService, whatsappUrl, children }) {
  const demoLink = (className) => (
    <a href={AGENDA_DEMO_URL} target="_blank" rel="noopener noreferrer" className={className}>
      Prueba la demo <span className="arrow" aria-hidden="true">→</span>
      <span className="sr-only"> (se abre en una pestaña nueva)</span>
    </a>
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />

      <section aria-labelledby="agenda-title" className="wrap pb-[var(--section)] pt-36">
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
          <span>Agenda online</span>
        </nav>
        <p data-reveal className="agenda-eyebrow mt-8">
          Agenda online para peluquerías caninas y veterinarias
        </p>
        <h1 id="agenda-title" data-reveal className="t-head mt-4 max-w-[18ch]">
          Tus clientes reservan solos. Tú dejas de dar citas por WhatsApp.
        </h1>
        <p data-reveal style={{ "--d": 1 }} className="t-lead mt-6 max-w-[44ch]">
          Reservas 24 h desde el móvil, confirmación y recordatorio por email, y cada cita en tu Google Calendar.
        </p>
        <div data-reveal style={{ "--d": 2 }} className="mt-8">
          {demoLink("btn btn-accent agenda-demo-btn")}
        </div>
      </section>

      <section aria-labelledby="agenda-funciones" className="catalog section wrap">
        <h2 id="agenda-funciones" data-reveal className="catalog-title">
          Todo lo que hace por tu negocio
        </h2>
        <ul className="catalog-grid">
          {features.map(([title, text], index) => (
            <li key={title} data-reveal style={{ "--d": index % 3 }} className="catalog-card">
              <h3 className="catalog-name">{title}</h3>
              <p className="catalog-text">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="agenda-pasos" className="section wrap">
        <h2 id="agenda-pasos" data-reveal className="t-head">
          Cómo funciona
        </h2>
        <ol className="agenda-steps">
          {steps.map(([title, text], index) => (
            <li key={title} data-reveal style={{ "--d": index }} className="agenda-step">
              <span className="agenda-step-n" aria-hidden="true">
                {index + 1}
              </span>
              <h3 className="agenda-step-title">{title}</h3>
              <p className="agenda-step-text">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-label="Para quién es y qué no incluye" className="section wrap bg-surface">
        <div className="grid12 gap-y-12">
          <div className="col-span-12 lg:col-span-5">
            <h2 data-reveal className="t-lead font-medium">
              Para quién es
            </h2>
            <p data-reveal style={{ "--d": 1 }} className="mt-4 max-w-[44ch]">
              Peluquerías caninas y clínicas veterinarias pequeñas, de 1 a 6 profesionales.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <h2 data-reveal className="t-lead font-medium">
              Qué no incluye todavía
            </h2>
            <ul data-reveal style={{ "--d": 1 }} className="agenda-missing mt-4">
              {notIncluded.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="agenda-precio" className="agenda-price section wrap">
        <div data-reveal className="on-accent task-cta">
          <h2 id="agenda-precio" className="t-head max-w-[18ch]">
            Precio de lanzamiento
          </h2>
          <p className="t-lead mt-6 max-w-[48ch]">{AGENDA_PRICE}</p>
          <p className="mt-6 max-w-[56ch]">
            <strong className="font-semibold">Garantía:</strong> si en los primeros 30 días no te convence, cancelas y no pagas ninguna cuota; la puesta en marcha no se devuelve.
          </p>
          <div className="mt-8">{demoLink("btn")}</div>
        </div>
      </section>

      {children}

      <section aria-labelledby="agenda-final" className="section wrap">
        <h2 id="agenda-final" data-reveal className="t-head max-w-[22ch]">
          Te preparo una demo con el nombre y los servicios de tu negocio en 48 horas
        </h2>
        <div data-reveal style={{ "--d": 1 }} className="agenda-final-actions mt-8">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-accent">
            Pedirla por WhatsApp <span className="arrow" aria-hidden="true">→</span>
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
          <a
            href="/#contacto"
            onClick={(event) => {
              event.preventDefault();
              onChooseService("agenda-automatica");
            }}
            className="btn"
          >
            Pedirla por el formulario <span className="arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </section>
    </>
  );
}
