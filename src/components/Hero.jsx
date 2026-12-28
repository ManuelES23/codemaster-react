import { useRef } from "react";
import { Link } from "react-router-dom";
import { easeInOut, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Pieza from "./Pieza";
import Pilar from "./Pilar";
import { serviciosPrincipales } from "../data/servicios";

const mezclar = (a, b, t) => a + (b - a) * t;

const Texto = () => (
  <>
    <h1 className="font-display text-[clamp(2.1rem,4.6vw,4.25rem)] leading-[1.02] font-extrabold tracking-[-0.03em] text-balance text-fg">
      Sistemas, webs y marketing que encajan con tu empresa
    </h1>
    <p className="mt-5 max-w-md text-lg leading-relaxed text-fg-muted">
      Los hacemos a la medida, a partir de cómo trabajas hoy. Desde Los Mochis, para donde haga falta.
    </p>
    <div className="mt-7 flex flex-wrap gap-3">
      <Link
        to="/contacto"
        className="inline-flex min-h-13 items-center bg-brand px-7 font-bold text-fg transition-colors hover:bg-brand-hover"
      >
        Cuéntanos tu proyecto
      </Link>
      <Link
        to="/servicios"
        className="inline-flex min-h-13 items-center border border-line-strong px-7 max-md:[@media(max-height:780px)]:hidden font-bold text-fg transition-colors hover:border-fg"
      >
        Nuestros servicios
      </Link>
    </div>
  </>
);

const Pilares = ({ className = "" }) => (
  <ul className={`grid grid-rows-3 lg:grid-cols-3 lg:grid-rows-1 ${className}`}>
    {serviciosPrincipales.map((servicio, indice) => (
      <li key={servicio.slug} className="min-h-0">
        <Pilar servicio={servicio} indice={indice} />
      </li>
    ))}
  </ul>
);

// Con movimiento reducido no hay recorrido: el logo y los servicios se
// muestran uno debajo del otro, ya colocados.
const HeroEstatico = () => (
  <section className="bg-ink-0 pt-28">
    <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 sm:px-6 md:grid-cols-2 lg:px-8">
      <div>
        <Texto />
      </div>
      <div className="relative mx-auto aspect-[102/120] h-72 text-brand md:h-96">
        <Pieza lado="izquierda" className="absolute inset-0 h-full w-full overflow-visible" />
        <Pieza lado="derecha" className="absolute inset-0 h-full w-full overflow-visible" />
      </div>
    </div>
    <Pilares className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:min-h-96 lg:px-8" />
  </section>
);

// La sección mide 340svh y su contenido, que siempre cabe en una pantalla,
// queda fijo mientras se recorre: el isotipo se abre y descubre los tres
// servicios principales.
const HeroAnimado = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const avance = useTransform(scrollYProgress, [0, 0.72], [0, 1], { ease: easeInOut });
  const textoOpacidad = useTransform(scrollYProgress, [0, 0.22], [1, 0]);
  const textoX = useTransform(scrollYProgress, [0, 0.72], [0, -160]);
  const textoVisible = useTransform(scrollYProgress, (p) => (p > 0.23 ? "hidden" : "visible"));

  // --hx y --hy: dónde descansa el logo antes de abrirse, según la pantalla.
  const centro = useTransform(
    avance,
    (v) => `translate(calc(var(--hx) * ${1 - v}), calc(var(--hy) * ${1 - v} + ${v * 4}svh))`
  );
  const izquierda = useTransform(
    avance,
    (v) => `translate(${-58 * v}vw, ${-33 * v}svh) scale(${mezclar(1, 1.35, v)})`
  );
  const derecha = useTransform(
    avance,
    (v) => `translate(${58 * v}vw, ${33 * v}svh) scale(${mezclar(1, 1.35, v)})`
  );
  const panelEscala = useTransform(avance, [0, 1], [0.12, 1]);
  const panelOpacidad = useTransform(avance, [0, 0.07], [0, 1]);
  const panelVisible = useTransform(avance, (v) => (v < 0.01 ? "hidden" : "visible"));
  const panelClics = useTransform(avance, (v) => (v > 0.9 ? "auto" : "none"));

  return (
    <section ref={ref} className="relative h-[340svh] bg-ink-0">
      <div className="sticky top-0 h-svh overflow-hidden [--hx:0vw] [--hy:22svh] max-md:[@media(max-height:780px)]:[--hy:30svh] md:[--hx:24vw] md:[--hy:4svh]">
        <motion.div
          style={{ opacity: textoOpacidad, x: textoX, visibility: textoVisible }}
          className="absolute inset-x-0 top-24 z-20 md:top-1/2 md:-translate-y-1/2"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="md:w-1/2">
              <Texto />
            </div>
          </div>
        </motion.div>

        <motion.div
          style={{ transform: centro }}
          className="pointer-events-none absolute inset-0 grid place-items-center"
        >
          <motion.div
            style={{
              scale: panelEscala,
              opacity: panelOpacidad,
              visibility: panelVisible,
              pointerEvents: panelClics,
            }}
            className="col-start-1 row-start-1 h-[72svh] w-[min(92vw,80rem)] lg:h-[62svh]"
          >
            <Pilares className="h-full" />
          </motion.div>
          <div className="relative col-start-1 row-start-1 aspect-[102/120] h-[38svh] text-brand max-md:[@media(max-height:780px)]:h-[28svh] md:h-[62svh]">
            <motion.div style={{ transform: izquierda }} className="absolute inset-0">
              <Pieza lado="izquierda" className="h-full w-full overflow-visible" />
            </motion.div>
            <motion.div style={{ transform: derecha }} className="absolute inset-0">
              <Pieza lado="derecha" className="h-full w-full overflow-visible" />
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

const Hero = () => (useReducedMotion() ? <HeroEstatico /> : <HeroAnimado />);

export default Hero;
