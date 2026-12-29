import { SITE_NAME, SITE_URL } from "./Seo";

// Datos para Google de una página de servicio: qué es y su ruta en el sitio.
export const datosServicio = ({ nombre, descripcion, path }) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: nombre,
      description: descripcion,
      provider: { "@type": "ProfessionalService", name: SITE_NAME, url: `${SITE_URL}/` },
      areaServed: [{ "@type": "City", name: "Los Mochis" }, { "@type": "Country", name: "México" }],
      url: `${SITE_URL}${path}`,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Servicios", item: `${SITE_URL}/servicios` },
        { "@type": "ListItem", position: 3, name: nombre, item: `${SITE_URL}${path}` },
      ],
    },
  ],
});
