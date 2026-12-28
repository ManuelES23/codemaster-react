import Titulo from "../motion/Titulo";

// Lista numerada sobre naranja: número, título (con una línea opcional
// debajo) y detalle a la derecha.
const Etapas = ({ id, titulo, etapas }) => (
  <section id={id} className="corte corte-inverso bg-brand text-sobre-marca">
    <div className="contenedor seccion">
      <Titulo className="titulo-seccion text-balance">{titulo}</Titulo>
      <ol className="mt-11">
        {etapas.map((etapa, indice) => (
          <li
            key={etapa.titulo}
            data-efecto="traza"
            className="traza grid grid-cols-[52px_1fr] gap-x-8 gap-y-1.5 border-t-[3px] [--grosor:3px] py-6 lg:grid-cols-[84px_1fr_1.1fr]"
          >
            <span className="text-[44px] leading-none font-bold tracking-[-0.03em]" aria-hidden="true">
              {indice + 1}
            </span>
            <div>
              <h3 className="text-2xl leading-tight sm:text-[28px] font-bold">{etapa.titulo}</h3>
              {etapa.resumen && <p className="texto-marca mt-1">{etapa.resumen}</p>}
            </div>
            <p className="texto-marca col-start-2 lg:col-start-3">{etapa.detalle}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Etapas;
