// Home additions: two summary cards at the top of the services section, and three blocks recovered from
// the page before the redesign (commit 8c9669f): sectors, reasons and the weekly-task call to action.
// Texts are kept word for word; only the styles follow the current design.

const summaries = [
  {
    id: "web",
    block: "web",
    title: "Desarrollo web",
    text: "Webs a medida, rápidas y fáciles de usar, pensadas para que tus clientes te escriban, reserven o compren. Sin plantillas genéricas: cada web se hace para tu negocio.",
    items: ["Webs corporativas y landing pages", "Webs con reservas online", "Tiendas online", "Lista para aparecer en Google"],
    cta: "Ver cómo hago tu web",
    href: "/servicios/desarrollo-web-ecommerce",
  },
  {
    id: "auto",
    block: "automatizaciones",
    title: "Automatizaciones",
    text: "Conecto las herramientas que ya usas para que las tareas repetitivas se hagan solas y no se te escape ningún cliente.",
    items: ["Agenda con recordatorios por WhatsApp", "Seguimiento de clientes", "Presupuestos automáticos", "Agente de IA en WhatsApp"],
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

// Clicking a card (anywhere but its button, which opens the service page) shows that category's
// detailed cards below. The title is the real button, for keyboard and screen reader users.
export function ServiceSummary({ navigate, activeId, onSelect }) {
  return (
    <ul className="summary-grid">
      {summaries.map((card, index) => (
        <li
          key={card.id}
          data-reveal
          style={{ "--d": index }}
          onClick={(event) => {
            if (!event.target.closest("a")) onSelect(card.block);
          }}
          className={`summary-card summary-${card.id}${card.block === activeId ? " is-active" : ""}`}
        >
          <h3 className="summary-title">
            <button type="button" aria-expanded={card.block === activeId} aria-controls={`servicios-${card.block}`} className="summary-toggle">
              {card.title}
            </button>
          </h3>
          <p className="summary-text">{card.text}</p>
          <ul className="catalog-includes">
            {card.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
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
          Cada sector tiene sus tareas repetidas. En la auditoría te digo cuáles compensa automatizar primero en el tuyo.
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
      <a href="#contacto" className="btn mt-8">
        Pedir auditoría gratis <span className="arrow" aria-hidden="true">→</span>
      </a>
    </div>
  );
}
