import { Link } from "react-router-dom";
import Titulo from "../../motion/Titulo";
import Disco from "../../motion/Disco";

const ConIA = () => (
  <section className="contenedor seccion grid items-center gap-[clamp(40px,6vw,72px)] lg:grid-cols-2">
    <div className="relative flex justify-center">
      <Disco className="absolute top-[54%] left-1/2 w-[min(86%,460px)] -translate-x-1/2 -translate-y-1/2" />
      <img
        src="/img/inicio/robot.webp"
        srcSet="/img/inicio/robot-m.webp 640w, /img/inicio/robot.webp 883w"
        sizes="(min-width: 600px) 540px, 90vw"
        alt="Robot de lámina encogiéndose de hombros"
        width="882"
        height="862"
        loading="lazy"
        data-efecto="tambaleo"
        className="relative h-auto w-[min(100%,540px)]"
      />
    </div>
    <div>
      <Titulo className="titulo-seccion">
        ¿Y si lo hago <span className="whitespace-nowrap text-brand">con IA?</span>
      </Titulo>
      <p data-efecto="sube" style={{ "--i": 3 }} className="mt-6 text-[clamp(18px,1.5vw,21px)] text-fg-muted">
        Puedes, y nosotros también la usamos. La IA es muy buena herramienta, pero no conoce tu
        negocio ni convence a tu equipo de cambiar.
      </p>
      <div className="mt-8 grid gap-3.5">
        <div data-efecto="carta" style={{ "--lado": -1 }} className="rounded-card bg-card px-6.5 py-5.5">
          <h3 className="text-xl font-bold">Lo que hace la IA</h3>
          <p className="text-fg-muted">Escribe código rápido y ayuda a probar ideas.</p>
        </div>
        <div data-efecto="carta" style={{ "--i": 1 }} className="rounded-card bg-white px-6.5 py-5.5 text-ink-0">
          <h3 className="text-xl font-bold">Lo que hacemos nosotros</h3>
          <p>Entender el proceso, decidir qué construir, revisar que esté bien y lograr que se use.</p>
        </div>
      </div>
      <p className="mt-6">
        <Link to="/aprende/por-que-la-ia-inventa" className="inline-block py-2.5 font-semibold underline underline-offset-4 hover:no-underline">
          ¿Por qué la IA a veces inventa?
        </Link>
      </p>
    </div>
  </section>
);

export default ConIA;
