import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import Titulo from "../motion/Titulo";

const NoEncontrada = () => (
  <div className="mx-auto max-w-3xl px-4 pt-40 pb-24 text-center sm:px-6 lg:px-8">
    <Seo
      title="Página no encontrada | CodeMaster"
      description="La página que buscas no existe o cambió de dirección."
      noIndex
    />
    <Titulo as="h1" inmediato className="font-display text-4xl font-bold tracking-[-0.025em] text-fg">
      Página no encontrada
    </Titulo>
    <p className="mt-4 text-fg-muted">
      Puede que el enlace esté mal escrito o que la página haya cambiado de lugar.
    </p>
    <Link
      to="/"
      className="mt-8 inline-block rounded-btn bg-brand px-7 py-3.5 font-bold text-fg transition-colors hover:bg-brand-hover"
    >
      Volver al inicio
    </Link>
  </div>
);

export default NoEncontrada;
