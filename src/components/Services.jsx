// Home services: the three service cards (agenda, web, automations), each linking to its own page,
// where the detailed cards live.
// The opening repeats the hero's design: thin vertical lines on the right and a large title aligned
// with the logo whose letters move away from the pointer and catch the light.
import { Fragment, useRef } from "react";
import useLetterField from "./useLetterField";

// Four balanced lines; the longest ("automatizaciones", "que trabajan solas") is about 10.6 em wide in Syne.
const TITLE = ["Webs que captan", "clientes y", "automatizaciones", "que trabajan solas"];
const LINES = [0, 1, 2, 3];

// schema: the home page JSON-LD (ProfessionalService); summary: the three service cards; children: blocks after them.
export default function Services({ schema, summary, children }) {
  const headRef = useRef(null);
  const titleRef = useRef(null);
  useLetterField(headRef, titleRef);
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
          {/* One copy of the text: the letters are spans, so the heading reads as plain words. */}
          <span ref={titleRef} className="hero-field">
            {TITLE.map((line, i) => (
              <span key={line} className="line">
                {i > 0 ? " " : null}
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

      <div className="services-body section wrap">
        {summary}
        {children}
      </div>
    </section>
  );
}
