import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import BotonEnlace from "../components/BotonEnlace";
import Llamada from "../components/Llamada";
import { captura, casos, productosPropios } from "../data/proyectos";
import Titulo from "../motion/Titulo";

const Casos = () => (
  <div className="bg-ink-0">
    <Seo
      title="Casos: trabajo que ya está en uso | CodeMaster"
      description="Qué necesitaba cada negocio, qué hicimos y qué cambió. Casos de CodeMaster y sus sistemas propios, Orkela y Orkela Crops."
      path="/casos"
    />
    <section className="contenedor portadilla">
      <Titulo as="h1" inmediato className="titulo-pagina max-w-[12em]">
        Trabajo que <span className="text-brand">ya está en uso</span>
      </Titulo>
      <p data-efecto="sube" data-inmediato="" style={{ "--i": 4 }} className="entrada mt-7 max-w-[32em] text-fg-muted">
        Qué necesitaba cada negocio, qué hicimos y qué cambió.
      </p>
    </section>

    <section className="corte bg-claro text-ink-0">
      <div className="contenedor seccion grid gap-6">
        {casos.map(({ slug, imagen, caso }) => (
          <article key={slug} data-efecto="carta" className="elevable grid overflow-hidden rounded-panel bg-white lg:grid-cols-2">
            <div className="grid place-items-center bg-[#dcdce0] p-5 sm:p-8">
              <div data-efecto="cortina" className="w-full rounded-2xl">
                <img
                  {...captura(imagen)}
                  sizes="(min-width: 1024px) 560px, 90vw"
                  alt={`Captura del sitio de ${caso.nombre}`}
                  className="aspect-[16/9] w-full object-cover object-top"
                />
              </div>
            </div>
            <div className="p-[clamp(28px,3.6vw,52px)]">
              <h2 className="subtitulo">{caso.nombre}</h2>
              <p className="mt-4.5">{caso.hicimos}</p>
              <p className="mt-4.5 font-semibold">{caso.cambio}</p>
              <BotonEnlace to={`/casos/${slug}`} tono="oscuro" className="mt-7">
                Ver el caso completo
              </BotonEnlace>
            </div>
          </article>
        ))}
      </div>
    </section>

    <section className="contenedor seccion">
      <Titulo className="titulo-seccion max-w-[14em] text-balance">
        También construimos <span className="text-brand">los nuestros</span>
      </Titulo>
      <p data-efecto="sube" data-inmediato="" style={{ "--i": 4 }} className="entrada mt-7 max-w-[32em] text-fg-muted">
        Dos sistemas propios que muestran hasta dónde puede llegar uno a la medida.
      </p>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {productosPropios.map(({ slug, titulo, imagen, resumen, estado }, indice) => (
          <article key={slug} data-efecto="carta" style={{ "--i": indice, "--lado": indice ? 1 : -1 }} className="elevable overflow-hidden rounded-[28px] bg-card">
            <img
              {...captura(imagen)}
              sizes="(min-width: 1024px) 560px, 90vw"
              alt={`Captura de ${titulo}`}
              loading="lazy"
              className="aspect-[16/9] w-full bg-white object-cover object-top"
            />
            <div className="px-8 py-7">
              <h3 className="text-2xl leading-tight font-bold">{titulo}</h3>
              <p className="mt-2 text-fg-muted">
                {resumen} {estado}.
              </p>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-10 text-fg-muted">
        ¿Quieres ver cómo se construye uno?{" "}
        <Link to="/servicios/sistemas-medida" className="font-semibold text-fg underline underline-offset-4">
          Conoce las etapas
        </Link>
      </p>
    </section>

    <Llamada
      titulo="¿El siguiente caso es el tuyo?"
      texto="Cuéntanos cómo trabajas hoy y qué te gustaría que cambiara."
    />
  </div>
);

export default Casos;
