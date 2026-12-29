import BotonEnlace from "./BotonEnlace";
import { WHATSAPP_URL } from "../data/contacto";
import Titulo from "../motion/Titulo";
import Disco from "../motion/Disco";

const Hero = () => (
  <section className="contenedor grid items-end gap-8 pt-28 md:pt-32 lg:grid-cols-2">
    <div className="relative z-10 self-center lg:pb-[6vw]">
      <Titulo as="h1" inmediato className="font-display text-[clamp(42px,5.4vw,76px)] leading-[1.06] font-bold tracking-[-0.025em] text-balance text-fg">
        Tu negocio no cabe en un <span className="text-brand">sistema genérico</span>
      </Titulo>
      <p data-efecto="sube" data-inmediato="" style={{ "--i": 4 }} className="mt-7 max-w-[30em] text-[clamp(18px,1.5vw,21px)] text-fg-muted">
        Hacemos sistemas a la medida en Los Mochis, Sinaloa. Primero entendemos cómo trabajas,
        después lo construimos y acompañamos a tu equipo hasta que lo use.
      </p>
      <div data-efecto="sube" data-inmediato="" style={{ "--i": 6 }} className="mt-9 flex flex-wrap gap-3.5">
        <BotonEnlace href={WHATSAPP_URL}>Platiquemos por WhatsApp</BotonEnlace>
        <BotonEnlace href="#como" tono="claro">
          Ver cómo trabajamos
        </BotonEnlace>
      </div>
    </div>
    <div className="relative flex min-h-[clamp(400px,46vw,660px)] items-end justify-center">
      <Disco inmediato className="absolute -bottom-[12%] left-1/2 w-[min(100%,560px)] -translate-x-1/2" />
      <img
        src="/img/inicio/dueno-negocio.webp"
        srcSet="/img/inicio/dueno-negocio-m.webp 520w, /img/inicio/dueno-negocio.webp 743w"
        sizes="(min-width: 870px) 30vw, 260px"
        alt="Dueño de negocio con mandil, pensativo"
        width="743"
        height="1145"
        fetchPriority="high"
        data-efecto="figura"
        data-inmediato=""
        className="relative h-[clamp(400px,46vw,660px)] w-auto max-w-full object-contain object-bottom"
      />
    </div>
  </section>
);

export default Hero;
