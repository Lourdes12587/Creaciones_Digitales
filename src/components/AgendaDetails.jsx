// /servicios/agenda-automatica: the full explanation of the online agenda for any business with appointments.
// Only content that already exists on /agenda-online and on the home page, rearranged for any sector,
// and drawn with the site's existing pieces (catalog cards, numbered steps, sector chips, the pink box).
import { AGENDA_DEMO_URL, AGENDA_PRICE } from "../site";
import { agendaFeatures, agendaSteps } from "./AgendaOnline";

// The /agenda-online features that are not specific to pets.
const features = agendaFeatures.filter(([title]) => title !== "Datos de la mascota");

// From the "¿Para qué negocios sirve?" answer on /agenda-online.
const sectors = [
  "Peluquerías caninas y felinas",
  "Clínicas veterinarias",
  "Fisioterapia, osteopatía y masajes",
  "Psicología, nutrición y otras consultas",
  "Centros de estética, uñas y pestañas",
  "Entrenamiento personal",
  "Peluquerías y barberías",
];

// maintenance: the "Mantenimiento incluido" block, shown before the FAQ.
export default function AgendaDetails({ navigate, maintenance }) {
  return (
    <>
      <section aria-labelledby="agenda-que-es" className="section wrap">
        <h2 id="agenda-que-es" data-reveal className="t-head max-w-[20ch]">
          ¿Qué es la agenda online?
        </h2>
        <div className="grid12 mt-10 gap-y-6">
          <p data-reveal style={{ "--d": 1 }} className="t-lead col-span-12 max-w-[44ch] lg:col-span-6">
            Es tu propia web de reservas, con tu nombre, tu logo, tus colores, tus servicios y tus precios. Tus clientes reservan desde el móvil, también de noche o en domingo, y tú dejas de dar citas por WhatsApp.
          </p>
          <div data-reveal style={{ "--d": 2 }} className="col-span-12 max-w-[56ch] lg:col-span-5 lg:col-start-8">
            <ul className="catalog-includes">
              <li>Eligen servicio, profesional y hora.</li>
              <li>Reciben la confirmación al instante por email y un recordatorio 24 horas antes.</li>
              <li>Cambian o cancelan la cita desde el email, sin llamarte.</li>
              <li>Cada cita aparece sola en tu Google Calendar.</li>
              <li>No pagas comisiones por reserva.</li>
            </ul>
            <p className="mt-6">Tú te dedicas a tus clientes; la agenda se ocupa del resto.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="agenda-como" className="section wrap">
        <h2 id="agenda-como" data-reveal className="t-head">
          Cómo funciona
        </h2>
        <ol className="agenda-steps">
          {agendaSteps.map(([title, text], index) => (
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

      <section aria-labelledby="agenda-negocios" className="section wrap">
        <h2 id="agenda-negocios" data-reveal className="t-head max-w-[20ch]">
          Para qué negocios
        </h2>
        <p data-reveal style={{ "--d": 1 }} className="t-lead mt-6 max-w-[52ch]">
          Para negocios que trabajan con cita previa, de 1 a 6 profesionales, y que hoy dan las horas por WhatsApp o por teléfono.
        </p>
        <ul data-reveal style={{ "--d": 2 }} className="sector-chips" aria-label="Negocios">
          {sectors.map((sector) => (
            <li key={sector} className="sector-chip">
              {sector}
            </li>
          ))}
        </ul>
        <p data-reveal style={{ "--d": 3 }} className="mt-8 max-w-[56ch]">
          ¿Tu negocio no está en la lista? Si atiendes con cita, escríbeme y lo vemos. Si tienes una peluquería canina o una veterinaria,{" "}
          <a
            href="/agenda-online"
            onClick={(event) => {
              event.preventDefault();
              navigate("/agenda-online");
            }}
            className="link"
          >
            mira la agenda online preparada para tu sector
          </a>
          .
        </p>
      </section>

      <section aria-labelledby="agenda-incluye" className="catalog section wrap">
        <h2 id="agenda-incluye" data-reveal className="catalog-title">
          Qué incluye
        </h2>
        <ul className="catalog-grid">
          {features.map(([title, text], index) => (
            <li key={title} data-reveal style={{ "--d": index % 3 }} className="catalog-card">
              <h3 className="catalog-name">{title}</h3>
              <p className="catalog-text">{text}</p>
            </li>
          ))}
        </ul>
        <p data-reveal className="muted mt-10 max-w-[60ch]">
          Por ahora no incluye pagos online, lista de espera ni historial clínico. Los recordatorios por WhatsApp se pueden añadir como extra opcional.
        </p>
      </section>

      <section aria-labelledby="agenda-oferta" className="agenda-price section wrap">
        <div data-reveal className="on-accent task-cta">
          <h2 id="agenda-oferta" className="t-head max-w-[18ch]">
            Oferta de lanzamiento
          </h2>
          <p className="t-lead mt-6 max-w-[48ch]">{AGENDA_PRICE}</p>
          <p className="mt-6 max-w-[56ch]">
            <strong className="font-semibold">Garantía:</strong> si en los primeros 30 días no te convence, cancelas y no pagas ninguna cuota; la puesta en marcha no se devuelve.
          </p>
          <div className="mt-8">
            <a href={AGENDA_DEMO_URL} target="_blank" rel="noopener noreferrer" className="btn">
              Prueba la demo <span className="arrow" aria-hidden="true">→</span>
              <span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
          </div>
        </div>
      </section>

      {maintenance}
    </>
  );
}
