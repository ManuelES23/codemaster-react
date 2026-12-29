import BotonEnlace from "../BotonEnlace";
import { captura, casos } from "../../data/proyectos";
import Titulo from "../../motion/Titulo";

const Casos = () => {
  if (casos.length === 0) return null;

  return (
    <section id="casos" className="corte bg-claro text-ink-0">
      <div className="contenedor seccion">
        <Titulo className="titulo-seccion">Trabajo que ya está en uso</Titulo>
        {casos.map(({ slug, titulo, imagen, caso }) => (
          <article key={slug} data-efecto="carta" className="elevable mt-12 grid overflow-hidden rounded-panel bg-white lg:grid-cols-2">
            <div className="grid place-items-center bg-[#dcdce0] p-5 sm:p-8">
              <div data-efecto="cortina" className="w-full rounded-2xl">
                <img
                  {...captura(imagen)}
                  sizes="(min-width: 1024px) 560px, 90vw"
                  alt={`Captura de ${titulo}`}
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover object-top"
                />
              </div>
            </div>
            <div className="p-[clamp(28px,3.6vw,48px)]">
              <h3 className="text-[clamp(26px,2.6vw,34px)] leading-[1.15] font-bold tracking-[-0.015em]">
                {caso.nombre}
              </h3>
              <dl className="mt-6 grid gap-4">
                {[
                  ["Reto", caso.reto],
                  ["Qué hicimos", caso.hicimos],
                  ["Qué cambió", caso.cambio],
                ].map(([termino, texto]) => (
                  <div key={termino}>
                    <dt className="font-bold">{termino}</dt>
                    <dd>{texto}</dd>
                  </div>
                ))}
              </dl>
              <BotonEnlace to={`/casos/${slug}`} tono="oscuro" className="mt-7">
                Ver el caso completo
              </BotonEnlace>
            </div>
          </article>
        ))}
        <BotonEnlace to="/casos" tono="oscuro" className="mt-8">
          Ver todos los casos
        </BotonEnlace>
      </div>
    </section>
  );
};

export default Casos;
