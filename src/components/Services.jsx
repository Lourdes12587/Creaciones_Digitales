// Home services: two summary cards (web development, automations) choose which category's detailed
// cards are shown below them, in the current dark design. No prices here.
// The opening repeats the hero's design: thin vertical lines on the right and a large title aligned
// with the logo whose letters move away from the pointer and catch the light.
import { Fragment, useRef, useState } from "react";
import useLetterField from "./useLetterField";

// Four balanced lines; the longest ("automatizaciones", "que trabajan solas") is about 10.6 em wide in Syne.
const TITLE = ["Webs que captan", "clientes y", "automatizaciones", "que trabajan solas"];
const LINES = [0, 1, 2, 3];

// summary({ activeId, onSelect }): the cards that pick a category; children: blocks shown after the cards.
export default function Services({ schema, catalog, summary, children }) {
  const headRef = useRef(null);
  const titleRef = useRef(null);
  useLetterField(headRef, titleRef);
  const [activeId, setActiveId] = useState(catalog[0].id);
  return (
    <section id="servicios" aria-labelledby="servicios-title" className="services">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />

      <div ref={headRef} className="services-head">
        <div className="services-lines" aria-hidden="true">
          {LINES.map((line) => (
            <span key={line} style={{ "--x": line, "--i": line }} />
          ))}
        </div>
        <h2 id="servicios-title" data-reveal className="services-title">
          <span className="sr-only">Webs que captan clientes y automatizaciones que trabajan solas</span>
          <span ref={titleRef} className="hero-field" aria-hidden="true">
            {TITLE.map((line) => (
              <span key={line} className="line">
                {line.split(" ").map((word, w) => (
                  <Fragment key={w}>
                    {w > 0 ? " " : null}
                    <span className="word">
                      {[...word].map((ch, c) => (
                        <span key={c} data-ch className="ch">
                          {ch}
                        </span>
                      ))}
                    </span>
                  </Fragment>
                ))}
              </span>
            ))}
          </span>
        </h2>
        <p data-reveal style={{ "--d": 1 }} className="services-intro">
          Diseño tu web y automatizo todo lo que pasa después del clic: cada consulta respondida, cada cita confirmada y cada cliente con seguimiento. Tú te dedicas a tu negocio; el sistema se ocupa del resto.
        </p>
      </div>

      {/* The detailed cards of the chosen category (hook, what it is, what it includes, how long it takes).
          The other category stays in the HTML, hidden, so search engines still read every service. */}
      <div className="services-body section wrap">
        {summary({ activeId, onSelect: setActiveId })}
        {catalog.map((block) => (
          <ul key={block.id} id={`servicios-${block.id}`} aria-label={block.tab} hidden={block.id !== activeId} className="catalog-grid">
            {block.items.map((item) => (
              <li key={item.name} className={`catalog-card${item.featured ? " is-featured" : ""}`}>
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
                </div>
              </li>
            ))}
          </ul>
        ))}
        {children}
      </div>
    </section>
  );
}
