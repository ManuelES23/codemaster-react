import { useState } from "react";
import Seo from "../components/Seo";
import Llamada from "../components/Llamada";
import ProyectoGaleria from "../components/ProyectoGaleria";
import { TONOS } from "../components/tonos";
import Encaje from "../motion/Encaje";
import { categorias, getProyectosPorCategoria } from "../data/proyectos";

const conProyectos = categorias.filter(({ id }) => getProyectosPorCategoria(id).length > 0);

const Dato = ({ titulo, children }) => (
  <div>
    <dt className="font-bold">{titulo}</dt>
    <dd className="mt-1 leading-relaxed">{children}</dd>
  </div>
);

const Portfolio = () => {
  const [filtro, setFiltro] = useState("todos");
  const visibles = getProyectosPorCategoria(filtro);

  return (
    <div className="bg-ink-0">
      <Seo
        title="Portfolio de Proyectos | CodeMaster"
        description="Sitios web y sistemas de CodeMaster: productos propios en desarrollo y proyectos hechos para empresas y profesionales."
        path="/portfolio"
      />
      <section className="mx-auto max-w-7xl px-4 pt-32 pb-14 sm:px-6 md:pt-40 lg:px-8">
        <h1 className="font-display text-5xl leading-none font-extrabold tracking-[-0.03em] text-fg md:text-8xl">
          Proyectos
        </h1>
        <div className="mt-10 flex flex-wrap">
          {conProyectos.map((categoria) => (
            <button
              key={categoria.id}
              type="button"
              onClick={() => setFiltro(categoria.id)}
              aria-pressed={filtro === categoria.id}
              className={`min-h-12 px-5 font-bold transition-colors ${
                filtro === categoria.id ? "bg-brand text-fg" : "bg-card text-fg hover:bg-card-hover"
              }`}
            >
              {categoria.nombre}
            </button>
          ))}
        </div>
      </section>

      {visibles.map((proyecto, indice) => {
        const invertido = indice % 2 === 1;
        return (
          <article key={proyecto.slug} className="grid overflow-x-clip lg:grid-cols-2">
            <Encaje
              className={`[--lado:-1] ${invertido ? "lg:order-2 lg:[--lado:1]" : ""}`}
              interior="flex items-center bg-ink-2 p-4 sm:p-8"
            >
              <ProyectoGaleria proyecto={proyecto} />
            </Encaje>

            <Encaje
              className={`[--lado:1] ${invertido ? "lg:[--lado:-1]" : ""}`}
              interior={`flex flex-col justify-center px-4 py-12 sm:px-8 lg:px-14 lg:py-20 ${invertido ? TONOS.blanco : TONOS.oscuro}`}
            >
              {proyecto.esPlantilla && (
                <span className="mb-4 self-start border border-current px-2 py-1 text-sm font-semibold">
                  Plantilla: pendiente de sustituir
                </span>
              )}
              <p className="font-semibold">
                {proyecto.cliente}
                {proyecto.estado && <span className="ml-3 bg-brand px-2.5 py-1 text-fg">{proyecto.estado}</span>}
              </p>
              <h2 className="mt-4 font-display text-3xl leading-[1.05] font-extrabold tracking-[-0.02em] text-balance md:text-4xl">
                {proyecto.titulo}
              </h2>
              <dl className="mt-7 max-w-xl space-y-5">
                <Dato titulo="Reto">{proyecto.reto}</Dato>
                <Dato titulo="Solución">{proyecto.solucion}</Dato>
                <Dato titulo="Resultado">{proyecto.resultado}</Dato>
                <Dato titulo="Hecho con">{proyecto.tecnologias.join(", ")}</Dato>
              </dl>
              {proyecto.url && (
                <a
                  href={proyecto.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex min-h-12 items-center self-start border-2 border-current px-6 font-bold"
                >
                  Visitar el sitio
                </a>
              )}
            </Encaje>
          </article>
        );
      })}

      <Llamada titulo="¿Quieres ser el siguiente?" accion="Iniciar un proyecto" />
    </div>
  );
};

export default Portfolio;
