import Seo from "../components/Seo";
import Reveal from "../motion/Reveal";
import Llamada from "../components/Llamada";
import { Otros, Principales } from "../components/ServiciosPiezas";

const Servicios = () => (
  <div className="bg-ink-0">
    <Seo
      title="Sistemas a la medida, webs y marketing digital | CodeMaster"
      description="Sistemas a la medida, páginas web y marketing digital. También apps, diseño gráfico, consultoría IT, hosting y licencias Microsoft. Los Mochis, Sinaloa."
      path="/servicios"
    />
    <section className="border-b border-line bg-ink-0 pt-28 pb-14 md:pt-36 md:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h1 className="font-display text-4xl leading-none font-extrabold tracking-[-0.03em] text-balance text-fg md:text-7xl">
            Todo lo que<br />podemos construir
          </h1>
        </Reveal>
        <Reveal as="p" delay={0.2} className="mt-8 max-w-xl text-lg text-fg-muted">
          Ocho servicios, un mismo criterio: que lo que entreguemos te sirva el lunes por la
          mañana.
        </Reveal>
      </div>
    </section>

    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Principales />
        <h2 className="mt-24 mb-10 font-display text-3xl font-extrabold tracking-[-0.03em] text-fg md:text-5xl">
          También hacemos
        </h2>
        <Otros />
      </div>
    </section>

    <Llamada titulo="¿Listo para empezar?" accion="Solicitar cotización" />
  </div>
);

export default Servicios;
