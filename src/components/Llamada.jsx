import { Link } from "react-router-dom";

// Cierre de página: un bloque naranja a todo el ancho con una sola acción.
const Llamada = ({ titulo, texto, accion = "Hablemos" }) => (
  <section className="flex min-h-[70svh] flex-col justify-center bg-brand py-24 text-fg">
    <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <h2 className="max-w-4xl font-display text-4xl leading-none font-extrabold tracking-[-0.03em] text-balance md:text-7xl">
        {titulo}
      </h2>
      {texto && <p className="mt-6 max-w-lg text-xl font-semibold">{texto}</p>}
      <Link
        to="/contacto"
        className="mt-8 inline-flex min-h-13 items-center bg-white px-8 font-bold text-ink-0 transition-colors hover:bg-ink-0 hover:text-fg"
      >
        {accion}
      </Link>
    </div>
  </section>
);

export default Llamada;
