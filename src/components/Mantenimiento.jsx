// Maintenance notice for each service, shown before the FAQ. No prices.
// Same look as the site's dark cards: dark surface, dark border and the hard cyan shadow.
const VARIANTS = {
  incluido: {
    title: "Mantenimiento incluido",
    text: "La cuota mensual cubre el alojamiento, los recordatorios, las copias de seguridad y los ajustes que necesites (cambiar horarios, servicios o profesionales). Si algo falla, lo arreglo yo.",
  },
  web: {
    title: "Mantenimiento mensual",
    text: "Tras la entrega tienes 30 días de soporte incluidos. Después puedes contratar un plan de mantenimiento: actualizaciones, copias de seguridad, vigilancia de la web y cambios de textos y fotos cada mes.",
    link: true,
  },
  automatizaciones: {
    title: "Mantenimiento mensual",
    text: "Las automatizaciones dependen de otras herramientas (Gmail, WhatsApp, tu CRM…) que a veces cambian. Con el plan de mantenimiento vigilo que todo siga funcionando, lo arreglo si algo se rompe y ajusto los flujos cuando cambia tu forma de trabajar. Incluye 30 días de soporte tras la entrega.",
    link: true,
  },
};

// variant: "incluido" | "web" | "automatizaciones"; onContact: opens the contact form (/#contacto).
export default function Mantenimiento({ variant, onContact }) {
  const { title, text, link } = VARIANTS[variant];
  return (
    <section aria-label={title} className="section wrap">
      <div data-reveal className="maintenance">
        <h3 className="maintenance-title">{title}</h3>
        <p className="maintenance-text">{text}</p>
        {link && (
          <a
            href="/#contacto"
            onClick={(event) => {
              if (!onContact) return;
              event.preventDefault();
              onContact();
            }}
            className="link maintenance-link"
          >
            Pide tu presupuesto <span className="arrow" aria-hidden="true">→</span>
          </a>
        )}
      </div>
    </section>
  );
}
