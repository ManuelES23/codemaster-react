import { Link } from "react-router-dom";
import Seo, { SITE_NAME, SITE_URL } from "./Seo";
import Llamada from "./Llamada";
import { articulos, nombreTema } from "../data/articulos";
import Disco from "../motion/Disco";
import Titulo from "../motion/Titulo";

const datosArticulo = ({ titulo, descripcion, path, fecha }) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: titulo,
      description: descripcion,
      inLanguage: "es-MX",
      ...(fecha && { datePublished: fecha }),
      author: { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/` },
      mainEntityOfPage: `${SITE_URL}${path}`,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Aprende", item: `${SITE_URL}/aprende` },
        { "@type": "ListItem", position: 3, name: titulo, item: `${SITE_URL}${path}` },
      ],
    },
  ],
});

export const Apartado = ({ titulo, children }) => (
  <>
    <Titulo className="mt-13 text-[clamp(26px,2.6vw,34px)] leading-tight font-bold tracking-[-0.015em]">{titulo}</Titulo>
    {children}
  </>
);

export const Lista = ({ puntos }) => (
  <ul className="lista mt-5">
    {puntos.map(([punto, detalle]) => (
      <li key={punto}>
        <strong className="font-bold">{punto}</strong> {detalle}
      </li>
    ))}
  </ul>
);

// Armazón de los artículos de Aprende. `encabezado` es el título con su parte
// en naranja; `seguir`, los ids de los artículos que se recomiendan al final.
const Articulo = ({ titulo, tituloSeo, encabezado, bajada, descripcion, path, fecha, dibujo, seguir, cierre, children }) => (
  <div className="bg-ink-0">
    <Seo
      title={tituloSeo}
      description={descripcion}
      path={path}
      jsonLd={datosArticulo({ titulo, descripcion, path, fecha })}
    />
    <section className="contenedor portadilla grid items-center gap-[clamp(40px,6vw,72px)] pb-[clamp(48px,5vw,72px)]! lg:grid-cols-2">
      <div className="relative z-10">
        <Link to="/aprende" className="inline-block py-2.5 font-semibold text-fg-muted hover:underline">
          <span aria-hidden="true">← </span>Aprende
        </Link>
        <Titulo as="h1" inmediato className="titulo-pagina mt-3">
          {encabezado}
        </Titulo>
        <p data-efecto="sube" data-inmediato="" style={{ "--i": 4 }} className="entrada mt-7 max-w-[32em] text-fg-muted">
          {bajada}
        </p>
      </div>
      <div className="flex justify-center">
        <div className="relative flex aspect-square w-[min(100%,420px)] items-center p-6">
          <Disco inmediato className="absolute inset-0" />
          <div data-efecto="figura" data-inmediato="" className="relative w-full">
            {dibujo}
          </div>
        </div>
      </div>
    </section>

    <section className="corte bg-claro text-ink-0">
      <div className="contenedor seccion">
        <article className="mx-auto max-w-[720px] text-[clamp(18px,1.4vw,20px)] leading-[1.7]">{children}</article>
      </div>
    </section>

    <section className="contenedor seccion">
      <Titulo className="text-[clamp(30px,3.2vw,44px)] leading-tight font-bold tracking-[-0.02em]">Sigue leyendo</Titulo>
      <div className="mt-9 grid gap-6 md:grid-cols-2">
        {seguir
          .map((id) => articulos.find((articulo) => articulo.id === id))
          .map(({ id, tema, titulo: suTitulo, to }, indice) => (
            <div key={id} data-efecto="carta" style={{ "--i": indice, "--lado": indice ? 1 : -1 }} className="elevable rounded-[28px] bg-card p-8">
              <p className="mb-2 text-base font-semibold text-fg-muted">{nombreTema(tema)}</p>
              <h3 className="text-2xl leading-tight font-bold">
                <Link to={to} className="hover:underline">
                  {suTitulo}
                </Link>
              </h3>
            </div>
          ))}
      </div>
    </section>

    <Llamada {...cierre} />
  </div>
);

export default Articulo;
