import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Seo from "../components/Seo";
import Llamada from "../components/Llamada";
import { DIBUJOS } from "../components/DibujosAprende";
import { articulos, nombreTema, TEMAS } from "../data/articulos";
import { DURATION, EASE_OUT } from "../motion/tokens";
import Titulo from "../motion/Titulo";

const Aprende = () => {
  const [tema, setTema] = useState("todos");
  const visibles = articulos.filter((articulo) => tema === "todos" || articulo.tema === tema);

  return (
    <div className="bg-ink-0">
      <Seo
        title="Aprende: tecnología explicada fácil | CodeMaster"
        description="Lo que un dueño de negocio necesita saber de software e inteligencia artificial, sin palabras raras."
        path="/aprende"
      />
      <section className="contenedor portadilla">
        <Titulo as="h1" inmediato className="titulo-pagina max-w-[12em]">
          Tecnología <span className="text-brand">explicada fácil</span>
        </Titulo>
        <p data-efecto="sube" data-inmediato="" style={{ "--i": 4 }} className="entrada mt-7 max-w-[32em] text-fg-muted">
          Lo que un dueño de negocio necesita saber de software e inteligencia artificial, sin
          palabras raras.
        </p>
      </section>

      <section className="corte bg-claro text-ink-0">
        <div className="contenedor py-[clamp(48px,5vw,72px)]">
          <div role="group" aria-label="Filtrar por tema" className="flex flex-wrap gap-3">
            {TEMAS.map(({ id, nombre }) => (
              <button
                key={id}
                type="button"
                aria-pressed={tema === id}
                onClick={() => setTema(id)}
                className={`min-h-12 rounded-btn border-2 border-ink-0 px-6 font-semibold transition-colors ${
                  tema === id ? "bg-ink-0 text-fg" : "hover:bg-white"
                }`}
              >
                {nombre}
              </button>
            ))}
          </div>
          <div className="mt-9 grid gap-6 lg:grid-cols-2">
            <AnimatePresence mode="popLayout" initial={false}>
            {visibles.map(({ id, tema: suTema, titulo, resumen, to }) => {
              const { Dibujo, fondo } = DIBUJOS[id];
              return (
                <motion.article
                  key={id}
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92, transition: { duration: DURATION.fast } }}
                  transition={{ duration: DURATION.base, ease: EASE_OUT }}
                  className="overflow-hidden rounded-panel bg-white"
                >
                  <div className={`flex h-62.5 items-center justify-center overflow-hidden px-7 py-5 ${fondo}`}>
                    <div data-efecto="figura" className="w-full max-w-80">
                      <Dibujo />
                    </div>
                  </div>
                  <div className="px-8 pt-7 pb-8.5">
                    <p className="mb-2 text-base font-semibold text-[#4a4a52]">
                      {nombreTema(suTema)}
                      {!to && <span className="ml-3 rounded-full bg-[#ededf0] px-3 py-1">Próximamente</span>}
                    </p>
                    <h2 className="subtitulo">
                      {to ? (
                        <Link to={to} className="hover:underline">
                          {titulo}
                        </Link>
                      ) : (
                        titulo
                      )}
                    </h2>
                    <p className="mt-3">{resumen}</p>
                  </div>
                </motion.article>
              );
            })}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <Llamada
        titulo="¿Qué quieres que te expliquemos?"
        accion="Mandar mi duda"
        texto="Mándanos tu duda. Si a ti te confunde, a otros también, y puede ser el siguiente artículo."
      />
    </div>
  );
};

export default Aprende;
