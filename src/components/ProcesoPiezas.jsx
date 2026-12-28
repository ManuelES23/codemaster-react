const etapas = [
  { titulo: "Conversamos", texto: "Entendemos qué hace tu negocio y dónde te duele hoy. Sin tecnicismos." },
  { titulo: "Proponemos", texto: "Te presentamos alcance, tiempo y costo por escrito antes de escribir una línea." },
  { titulo: "Construimos", texto: "Avanzas viendo entregas parciales, no un silencio de tres meses." },
  { titulo: "Acompañamos", texto: "El lanzamiento no es el final. Mantenemos, actualizamos y respondemos." },
];

// Cada etapa termina en punta y entra en la siguiente: hacia abajo en móvil,
// hacia la derecha en escritorio.
const CORTE =
  "[clip-path:polygon(0_0,50%_22px,100%_0,100%_calc(100%-22px),50%_100%,0_calc(100%-22px))] lg:[clip-path:polygon(0_0,calc(100%-34px)_0,100%_50%,calc(100%-34px)_100%,0_100%,34px_50%)]";

const ProcesoPiezas = () => (
  <section className="bg-ink-0 py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <h2 className="font-display text-4xl leading-none font-extrabold tracking-[-0.03em] text-balance text-fg md:text-6xl">
        Sin sorpresas en el camino
      </h2>
      <ol className="mt-12 grid lg:grid-cols-4">
        {etapas.map((etapa, indice) => (
          <li
            key={etapa.titulo}
            className={`px-6 pt-12 pb-14 lg:py-12 lg:pr-9 lg:pl-14 ${CORTE} ${
              indice > 0 ? "-mt-3.5 lg:mt-0 lg:-ml-5" : ""
            } ${indice % 2 === 0 ? "bg-white text-ink-0" : "bg-card text-fg"}`}
          >
            <h3 className="font-display text-xl font-bold">{etapa.titulo}</h3>
            <p className="mt-2 leading-relaxed">{etapa.texto}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default ProcesoPiezas;
