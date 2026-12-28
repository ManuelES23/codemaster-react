import { Link, useParams } from "react-router-dom";
import ICONOS from "../components/iconos";
import Seo, { SITE_URL, SITE_NAME } from "../components/Seo";
import Reveal from "../motion/Reveal";
import Llamada from "../components/Llamada";
import Stagger, { StaggerItem } from "../motion/Stagger";
import BentoGrid from "../components/BentoGrid";
import BentoCard from "../components/BentoCard";
import { getServicioBySlug, servicios } from "../data/servicios";

const NoEncontrado = () => (
  <div className="mx-auto max-w-3xl px-4 pt-40 pb-24 text-center sm:px-6 lg:px-8">
    <Seo
      title="Servicio no encontrado | CodeMaster"
      description="El servicio que buscas no existe o cambió de nombre. Consulta el listado completo de servicios de CodeMaster."
      path="/servicios"
      noIndex
    />
    <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-fg">
      No encontramos ese servicio
    </h1>
    <p className="mt-4 text-fg-muted">
      Puede que el enlace esté mal escrito o que hayamos cambiado el nombre.
    </p>
    <Link
      to="/servicios"
      className="mt-8 inline-block rounded-btn bg-brand px-7 py-3.5 font-bold text-fg transition-colors hover:bg-brand-hover"
    >
      Ver todos los servicios
    </Link>
  </div>
);

const ServicioDetalle = () => {
  const { id } = useParams();
  const servicio = getServicioBySlug(id);

  if (!servicio) return <NoEncontrado />;

  const Icono = ICONOS[servicio.icono] ?? ICONOS.Circle;
  const otros = servicios.filter((s) => s.slug !== servicio.slug).slice(0, 3);
  const path = `/servicios/${servicio.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: servicio.titulo,
        description: servicio.descripcion,
        provider: { "@type": "ProfessionalService", name: SITE_NAME, url: `${SITE_URL}/` },
        areaServed: "MX",
        url: `${SITE_URL}${path}`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Servicios", item: `${SITE_URL}/servicios` },
          { "@type": "ListItem", position: 3, name: servicio.titulo, item: `${SITE_URL}${path}` },
        ],
      },
    ],
  };

  return (
    <div className="bg-ink-0">
      <Seo
        title={`${servicio.titulo} | CodeMaster`}
        description={servicio.descripcion}
        path={path}
        jsonLd={jsonLd}
      />
      <section className="border-b border-line pt-28 pb-14 md:pt-36 md:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center gap-4">
            <Icono className="h-12 w-12 text-brand" aria-hidden="true" />
          </div>
          <Reveal>
            <h1 className="font-display text-4xl leading-none font-extrabold tracking-[-0.03em] text-balance text-fg md:text-7xl">
              {servicio.titulo}
            </h1>
          </Reveal>
          <Reveal as="p" delay={0.2} className="mt-8 max-w-2xl text-lg leading-relaxed text-fg-muted">
            {servicio.descripcion}
          </Reveal>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 font-display text-3xl font-bold text-fg">Qué incluye</h2>
          <BentoGrid columnas={4}>
            {servicio.features.map((feature) => (
              <BentoCard key={feature} icono="Check" titulo={feature} />
            ))}
          </BentoGrid>
        </div>
      </section>

      <section className="border-t border-line py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 font-display text-3xl font-bold text-fg">Otros servicios</h2>
          <Stagger as="ul" className="border-t border-line">
            {otros.map((otro) => (
              <StaggerItem as="li" key={otro.slug} className="border-b border-line">
                <Link
                  to={`/servicios/${otro.slug}`}
                  className="group flex items-baseline gap-6 py-6 transition-colors hover:bg-ink-1"
                >
                  <span className="font-display text-xl text-fg transition-colors group-hover:text-brand">
                    {otro.titulo}
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <Llamada titulo="Hablemos de tu proyecto" accion="Contáctanos" />
    </div>
  );
};

export default ServicioDetalle;
