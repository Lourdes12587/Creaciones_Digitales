import { AGENDA_PRICE, CALL_URL } from "../site";
// Home additions: the three service cards at the top of the services section, and three blocks recovered from
// the page before the redesign (commit 8c9669f): sectors, reasons and the weekly-task call to action.
// Texts are kept word for word; only the styles follow the current design.

// The three services of the home page, in this order. Only the agenda shows a price (its launch offer).
const summaries = [
  {
    id: "agenda",
    title: "Agenda online",
    text: "Tus clientes reservan solos y reciben recordatorios automáticos.",
    items: ["Reservas 24 h", "Recordatorio por email 24 h antes", "Cambiar o cancelar sin llamar", "Sin comisiones por reserva"],
    price: AGENDA_PRICE,
    maintenance: "Mantenimiento incluido en la cuota",
    cta: "Quiero mi agenda",
    href: "/servicios/agenda-automatica",
  },
  {
    id: "web",
    title: "Diseño web",
    text: "Webs que explican bien lo que haces y hacen que te escriban.",
    items: ["Web de negocio y landing page", "Web con reservas", "Tienda online", "Rediseño"],
    maintenance: "Con mantenimiento mensual opcional",
    cta: "Ver cómo hago tu web",
    href: "/servicios/desarrollo-web-ecommerce",
  },
  {
    id: "auto",
    title: "Automatizaciones",
    text: "Las tareas que repites cada semana, hechas solas.",
    items: ["Seguimiento de clientes", "Presupuestos automáticos", "Reseñas en Google", "Agente de IA en WhatsApp"],
    maintenance: "Con mantenimiento mensual opcional",
    cta: "Ver qué puedo automatizar",
    href: "/servicios/automatizacion-a-medida",
  },
];

const sectors = [
  "Clínicas y estética",
  "Restaurantes",
  "Alojamientos y turismo",
  "Inmobiliarias",
  "Tiendas online",
  "Peluquerías y belleza",
  "Gimnasios",
  "Abogados y gestorías",
  "Reformas y servicios del hogar",
  "Academias y formación",
];

const reasons = [
  ["Web y automatización en un solo lugar:", "sin intermediarios."],
  ["Pruebas una versión antes del segundo pago.", ""],
  ["Conecto lo que ya usas;", "no tienes que cambiar de herramientas."],
  ["30 días de soporte incluidos", "y documentación para que no dependas de mí."],
];

// One card per service: title (H3), one line, the points, the maintenance line and a button to its page.
export function ServiceSummary({ navigate }) {
  return (
    <ul className="summary-grid">
      {summaries.map((card, index) => (
        <li key={card.id} data-reveal style={{ "--d": index }} className={`summary-card summary-${card.id}`}>
          <h3 className="summary-title">{card.title}</h3>
          <p className="summary-text">{card.text}</p>
          <ul className="catalog-includes">
            {card.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {card.price && <p className="summary-price">{card.price}</p>}
          <p className="summary-maintenance">{card.maintenance}</p>
          <a
            href={card.href}
            onClick={(event) => {
              event.preventDefault();
              navigate(card.href);
            }}
            className={`btn summary-btn${card.id === "auto" ? " btn-accent" : ""}`}
          >
            {card.cta} <span className="arrow" aria-hidden="true">→</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function SectorsAndReasons() {
  return (
    <>
      <div className="home-band">
        <h3 data-reveal className="home-band-title">
          Sistemas pensados para tu sector
        </h3>
        <ul data-reveal style={{ "--d": 1 }} className="sector-chips" aria-label="Sectores">
          {sectors.map((sector) => (
            <li key={sector} className="sector-chip">
              {sector}
            </li>
          ))}
        </ul>
        <p data-reveal style={{ "--d": 2 }} className="home-band-note">
          Cada sector tiene sus tareas repetidas. En la llamada gratuita te digo cuáles compensa automatizar primero en el tuyo.
        </p>
      </div>

      <div className="home-band">
        <h3 data-reveal className="home-band-title">
          Por qué trabajar conmigo
        </h3>
        <ul className="reason-grid">
          {reasons.map(([lead, rest], index) => (
            <li key={lead} data-reveal style={{ "--d": index }} className="reason">
              <span className="reason-lead">{lead}</span> {rest && <span className="reason-rest">{rest}</span>}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export function WeeklyTaskCta() {
  return (
    <div data-reveal className="on-accent task-cta">
      <h3 className="t-head max-w-[16ch]">¿Qué tarea repites cada semana?</h3>
      <p className="t-lead mt-6 max-w-[44ch]">
        En 30 minutos la revisamos juntos y te digo las tres cosas que más compensa automatizar en tu negocio. Gratis y sin compromiso.
      </p>
      <a href={CALL_URL} target="_blank" rel="noopener noreferrer" className="btn mt-8">
        Reserva tu llamada gratuita <span className="arrow" aria-hidden="true">→</span>
        <span className="sr-only"> (30 minutos, se abre en una pestaña nueva)</span>
      </a>
    </div>
  );
}
