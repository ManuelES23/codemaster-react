import { Link, useParams } from "react-router-dom";
import Seo from "../components/Seo";
import BotonEnlace from "../components/BotonEnlace";
import Llamada from "../components/Llamada";
import NoEncontrada from "./NoEncontrada";
import { captura, casos } from "../data/proyectos";
import Titulo from "../motion/Titulo";

const Bloque = ({ titulo, children }) => (
  <div data-efecto="traza" className="traza grid gap-x-10 gap-y-1.5 border-t-2 py-9 lg:grid-cols-[1fr_2fr]">
    <h2 className="subtitulo">{titulo}</h2>
    <div className="entrada">{children}</div>
  </div>
);

const Caso = () => {
  const { slug } = useParams();
  const proyecto = casos.find((candidato) => candidato.slug === slug);
  if (!proyecto) return <NoEncontrada />;
  const { caso, imagen, url } = proyecto;

  return (
    <div className="bg-ink-0">
      <Seo title={`Caso: ${caso.nombre} | CodeMaster`} description={`${caso.hicimos} ${caso.cambio}`} path={`/casos/${slug}`} />
      <section className="contenedor portadilla pb-0!">
        <Link to="/casos" className="inline-block py-2.5 font-semibold text-fg-muted hover:underline">
          <span aria-hidden="true">← </span>Todos los casos
        </Link>
        <Titulo as="h1" inmediato className="titulo-pagina mt-3 max-w-[13em]">
          {caso.titular[0]} <span className="text-brand">{caso.titular[1]}</span>
        </Titulo>
        <p data-efecto="sube" data-inmediato="" style={{ "--i": 4 }} className="entrada mt-7 text-fg-muted">
          {caso.nombre}. {caso.servicios}.
        </p>
      </section>

      <section className="bg-[linear-gradient(var(--color-ink-0)_50%,var(--color-claro)_50%)]">
        <div className="contenedor pt-[clamp(36px,5vw,64px)]">
          <div data-efecto="cortina" className="rounded-panel">
            <img
              {...captura(imagen)}
              sizes="(min-width: 1240px) 1144px, 90vw"
              width="1707"
              height="932"
              fetchPriority="high"
              alt={`Sitio de ${caso.nombre} en computadora`}
              className="h-auto w-full rounded-panel border-b-12 border-brand"
            />
          </div>
        </div>
      </section>

      <section className="bg-claro text-ink-0">
        <div className="contenedor seccion">
          <Bloque titulo="El reto">
            <p>{caso.reto}</p>
          </Bloque>
          <Bloque titulo="Qué hicimos">
            <ul className="lista">
              {caso.detalle.map((punto) => (
                <li key={punto}>{punto}</li>
              ))}
            </ul>
          </Bloque>
          <Bloque titulo="Qué cambió">
            <p>{caso.cambio}</p>
            {url && (
              <BotonEnlace href={url} tono="oscuro" className="mt-7 text-lg">
                Visitar el sitio
              </BotonEnlace>
            )}
          </Bloque>
          {caso.movil && (
            <div className="mt-6 grid place-items-center overflow-hidden rounded-[28px] bg-[#dcdce0] px-6 pt-10">
              <img
                src={caso.movil}
                alt={`Sitio de ${caso.nombre} en el celular`}
                width="390"
                height="844"
                loading="lazy"
                data-efecto="figura"
                className="h-auto w-[min(100%,300px)] rounded-t-[32px] border-x-8 border-t-8 border-ink-0"
              />
            </div>
          )}
        </div>
      </section>

      <Llamada
        titulo="¿Tu cliente sabe todo lo que haces?"
        texto="Mándanos tu página o tus redes y te decimos qué no se entiende."
      />
    </div>
  );
};

export default Caso;
