import Titulo from "../../motion/Titulo";

const PREGUNTAS = [
  ["¿Tengo que cambiar mi forma de trabajar?", "No de golpe. Primero entendemos cómo trabajas hoy y el sistema se adapta a eso."],
  ["¿Y si mi equipo no lo quiere usar?", "Es normal al principio. Se arranca por etapas y con capacitación."],
  ["¿Sirve para un negocio chico?", "Sí, si hay algo que hoy te quita tiempo o te causa errores."],
  ["¿Cuánto cuesta y cuánto tarda?", "Depende de cuántos procesos incluya. Te damos alcance, tiempo y costo por escrito antes de empezar."],
];

const Preguntas = ({ titulo = "Lo que casi todos preguntan", preguntas = PREGUNTAS }) => (
  <section id="preguntas" className="corte bg-claro text-ink-0">
    <div className="contenedor seccion grid gap-x-18 gap-y-10 lg:grid-cols-2">
      <Titulo className="titulo-seccion text-balance">{titulo}</Titulo>
      <div className="grid content-start gap-3.5">
        {preguntas.map(([pregunta, respuesta], indice) => (
          <details key={pregunta} open={indice === 0} data-efecto="sube" style={{ "--i": indice }} className="group rounded-card bg-white px-6.5 py-5.5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-[19px] leading-snug font-bold [&::-webkit-details-marker]:hidden">
              {pregunta}
              <span
                className="shrink-0 text-3xl leading-none transition-transform group-open:rotate-45"
                aria-hidden="true"
              >
                +
              </span>
            </summary>
            <p className="mt-3">{respuesta}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default Preguntas;
