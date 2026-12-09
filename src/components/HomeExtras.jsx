// Home additions: the three service cards at the top of the services section, and three blocks recovered from
// the page before the redesign (commit 8c9669f): sectors, reasons and the weekly-task call to action.
// Texts are kept word for word; only the styles follow the current design.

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

// The three services, one card each: title (H3), one line, 3 or 4 points, the "desde" price and a link
// to the service page. cards: [{ id, title, phrase, items, fromPrice, href, cta }]; note: the add-on for all three.
export function ServiceSummary({ navigate, cards, note }) {
  return (
    <>
      <ul className="summary-grid">
        {cards.map((card, index) => (
          <li key={card.id} data-reveal style={{ "--d": index }} className={`summary-card summary-${card.id}`}>
            <h3 className="summary-title">{card.title}</h3>
            <p className="summary-text">{card.phrase}</p>
            <ul className="catalog-includes">
              {card.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="summary-price">{card.fromPrice}</p>
            <a
              href={card.href}
              onClick={(event) => {
                event.preventDefault();
                navigate(card.href);
              }}
              className={`btn summary-btn${index === 1 ? " btn-accent" : ""}`}
            >
              {card.cta} <span className="arrow" aria-hidden="true">→</span>
            </a>
          </li>
        ))}
      </ul>
      <p data-reveal className="summary-note">{note}</p>
    </>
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
