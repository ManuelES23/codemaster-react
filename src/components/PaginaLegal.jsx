import Seo from "./Seo";
import Titulo from "../motion/Titulo";

export const enlaceLegal = "font-semibold underline underline-offset-4 hover:no-underline";

export const Clausula = ({ titulo, children }) => (
  <section className="mt-12 first:mt-0">
    <h2 className="text-[clamp(24px,2.2vw,30px)] leading-tight font-bold tracking-[-0.015em]">{titulo}</h2>
    <div className="mt-4 grid gap-4">{children}</div>
  </section>
);

// Armazón de Privacidad, Términos y Cookies. `encabezado` es el título con su
// parte en naranja.
const PaginaLegal = ({ tituloSeo, descripcion, path, encabezado, bajada, fecha, children }) => (
  <div className="bg-ink-0">
    <Seo title={tituloSeo} description={descripcion} path={path} />
    <section className="contenedor portadilla pb-[clamp(48px,5vw,72px)]!">
      <Titulo as="h1" inmediato className="titulo-pagina">
        {encabezado}
      </Titulo>
      <p data-efecto="sube" data-inmediato="" style={{ "--i": 4 }} className="entrada mt-7 max-w-[32em] text-fg-muted">
        {bajada}
      </p>
      <p className="mt-4 text-base text-fg-muted">Última actualización: {fecha}</p>
    </section>
    <section className="corte bg-claro text-ink-0">
      <div className="contenedor seccion">
        <div className="mx-auto max-w-[720px] leading-[1.7]">{children}</div>
      </div>
    </section>
  </div>
);

export default PaginaLegal;
