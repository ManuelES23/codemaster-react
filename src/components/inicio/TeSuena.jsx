import Encaje from "../../motion/Encaje";
import Titulo from "../../motion/Titulo";
import Disco from "../../motion/Disco";

const PROBLEMAS = [
  { titulo: "Buscar", texto: "“¿Dónde quedó la nota del martes?”", lado: "[--lado:-1] lg:mr-10", giro: "lg:-rotate-[1.4deg]" },
  { titulo: "Hacerlo dos veces", texto: "Lo apuntan en la libreta y luego lo pasan a Excel.", lado: "[--lado:1] lg:[--lado:-1] lg:ml-10", giro: "lg:rotate-[1.1deg]" },
  { titulo: "Cobros que se pasan", texto: "Nadie se acordó de que ese cliente debía.", lado: "[--lado:-1] lg:mr-10", giro: "lg:-rotate-1" },
];

const TeSuena = () => (
  <section className="corte overflow-x-clip bg-claro text-ink-0">
    <div className="contenedor seccion grid items-center gap-[clamp(40px,6vw,72px)] lg:grid-cols-2">
      <div>
        <Titulo className="titulo-seccion">¿Te suena?</Titulo>
        <div className="mt-9 grid gap-5.5">
          {PROBLEMAS.map(({ titulo, texto, lado, giro }) => (
            <Encaje key={titulo} className={lado}>
              <div className={`rounded-card bg-ink-0 px-8 py-6.5 text-fg ${giro}`}>
                <h3 className="text-2xl leading-tight font-bold text-brand">{titulo}</h3>
                <p className="mt-1.5">{texto}</p>
              </div>
            </Encaje>
          ))}
        </div>
      </div>
      <div className="relative flex items-center justify-center">
        <Disco className="absolute top-[56%] left-1/2 w-[min(92%,480px)] -translate-x-1/2 -translate-y-1/2" />
        <img
          src="/img/inicio/torre-libretas.webp"
        srcSet="/img/inicio/torre-libretas-m.webp 290w, /img/inicio/torre-libretas.webp 433w"
        sizes="(min-width: 913px) 18vw, 165px"
          alt="Torre de libretas, papeles y notas con una computadora encima"
          width="433"
          height="1108"
          loading="lazy"
          data-efecto="tambaleo"
          className="relative h-[clamp(420px,46vw,640px)] w-auto"
        />
      </div>
    </div>
  </section>
);

export default TeSuena;
