import { Link } from "react-router-dom";
import Seo from "../components/Seo";

const NoEncontrada = () => (
  <div className="mx-auto max-w-3xl px-4 pt-40 pb-24 text-center sm:px-6 lg:px-8">
    <Seo
      title="Página no encontrada | CodeMaster"
      description="La página que buscas no existe o cambió de dirección."
      noIndex
    />
    <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-fg">
      Página no encontrada
    </h1>
    <p className="mt-4 text-fg-muted">
      Puede que el enlace esté mal escrito o que la página haya cambiado de lugar.
    </p>
    <Link
      to="/"
      className="mt-8 inline-block rounded-btn bg-brand px-7 py-3.5 font-medium text-ink-0 transition-colors hover:bg-brand-hover"
    >
      Volver al inicio
    </Link>
  </div>
);

export default NoEncontrada;
