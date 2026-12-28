import Titulo from "../../motion/Titulo";

const PASOS = [
  ["Diagnóstico", "Nos sentamos contigo a ver cómo funciona tu negocio de verdad."],
  ["Mapeo del proceso", "Dibujamos cada paso, desde que llega el cliente hasta la entrega."],
  ["Roles y funciones", "Definimos quién hace qué y qué necesita ver cada persona."],
  ["Construcción", "Ves entregas parciales y opinas antes de que esté terminado."],
  ["Implementación", "Capacitamos a tu equipo y arrancamos por etapas."],
  ["Ajustes", "Corregimos lo que solo se nota cuando ya se usa todos los días."],
];

const ComoTrabajamos = () => (
  <section id="como" className="corte corte-inverso bg-brand text-sobre-marca">
    <div className="contenedor seccion">
      <Titulo className="titulo-seccion max-w-[14em] text-balance">
        Primero tu proceso, después el código
      </Titulo>
      <ol className="mt-9 grid gap-x-8 gap-y-6.5 sm:mt-14 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-3">
        {PASOS.map(([titulo, texto], indice) => (
          <li
            key={titulo}
            data-efecto="traza"
            style={{ "--i": indice % 3 }}
            className="traza grid grid-cols-[60px_1fr] border-t-4 [--grosor:4px] [--paso:160ms] pt-4.5 sm:block"
          >
            <span className="row-span-2 text-[56px] leading-none font-bold tracking-[-0.03em]" aria-hidden="true">
              {indice + 1}
            </span>
            <h3 className="mt-1 mb-1.5 text-2xl leading-tight sm:text-[28px] font-bold sm:mt-3.5">{titulo}</h3>
            <p className="texto-marca col-start-2">{texto}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default ComoTrabajamos;
