// "Webs hechas": one case at a time, moved with previous and next arrows: the project's name, its device
// preview (pattern from the 21st.dev "Portfolio Projects Showcase") and its story.
// Each case reads business -> problem -> what I did -> result. Results are not invented: until there is
// a real figure in project.outcome, the result row is left out.
// (project.result is a different thing: the "try it" hint used on the portfolio page.)
import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";

// children: content shown after the carousel, still inside the section.
export default function Cases({ projects, navigate, Showcase, children }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const total = projects.length;
  const project = projects[active];
  const go = (step) => setActive((current) => (current + step + total) % total);

  // The arrows sit on the case image, inside the animated case, so they remount on every change.
  // Remember which arrow had focus and give it back once the new case is in: Tab + Enter keeps working.
  const panelRef = useRef(null);
  const focusedArrow = useRef(null);
  const restoreArrowFocus = () => {
    const label = focusedArrow.current;
    if (!label) return;
    requestAnimationFrame(() => {
      if (document.activeElement && document.activeElement !== document.body) return;
      panelRef.current?.querySelector(`.case-arrow[aria-label="${label}"]`)?.focus();
    });
  };

  const swap = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, y: 24, rotate: -1.5 },
        animate: { opacity: 1, y: 0, rotate: 0, transition: { type: "spring", stiffness: 140, damping: 20 } },
        exit: { opacity: 0, y: -16, transition: { duration: 0.2 } },
      };

  return (
    <section id="trabajos" aria-labelledby="trabajos-title" className="cases section wrap">
      {/* The heading stays for screen readers and search engines; it is not shown. */}
      <h2 id="trabajos-title" className="sr-only">
        Webs hechas
      </h2>

      <div className="cases-grid">
        {/* One case at a time, moved with the previous and next arrows. */}
        <div ref={panelRef} className="case-panel" role="region" aria-roledescription="carrusel" aria-label="Proyectos" aria-live="polite">
          <AnimatePresence mode="wait" initial={false} onExitComplete={restoreArrowFocus}>
            <motion.div key={project.name} {...swap}>
              <p className="project-label">{project.label}</p>
              <h3 className="case-name">
                {project.name} <span className="case-type">{project.webType}</span>
              </h3>
              <div className="case-stage">
                <div className="case-preview">
                  <Showcase project={project} eager={active === 0} active />
                </div>
                <div
                  className="case-nav"
                  onFocus={(event) => {
                    focusedArrow.current = event.target.getAttribute("aria-label");
                  }}
                  onBlur={(event) => {
                    // A blur with no new target means the swap removed the arrow: keep it to restore focus.
                    if (event.relatedTarget) focusedArrow.current = null;
                  }}
                >
                  <button type="button" onClick={() => go(-1)} aria-label="Caso anterior" className="case-arrow">
                    <ArrowLeft size={22} strokeWidth={2.5} aria-hidden="true" />
                  </button>
                  <button type="button" onClick={() => go(1)} aria-label="Caso siguiente" className="case-arrow">
                    <ArrowRight size={22} strokeWidth={2.5} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <dl className="case-story">
                <div>
                  <dt>Negocio</dt>
                  <dd>
                    {project.name}, {project.category.charAt(0).toLowerCase() + project.category.slice(1)}.
                  </dd>
                </div>
                <div>
                  <dt>Problema</dt>
                  <dd>{project.problem}</dd>
                </div>
                <div>
                  <dt>Qué hice</dt>
                  <dd>{project.summary}</dd>
                </div>
                {project.outcome && (
                  <div>
                    <dt>Resultado</dt>
                    <dd>{project.outcome}</dd>
                  </div>
                )}
              </dl>

              {project.url && (
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn mt-8">
                  Abrir la web de {project.name} <span className="arrow" aria-hidden="true">→</span>
                </a>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="cases-foot">
        <a
          href="/portfolio"
          onClick={(event) => {
            event.preventDefault();
            navigate("/portfolio");
          }}
          className="cases-all"
        >
          Ver el portfolio completo <span className="arrow" aria-hidden="true">→</span>
        </a>
      </div>
      {children}
    </section>
  );
}
