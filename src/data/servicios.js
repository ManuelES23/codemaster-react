// Los tres primeros (`principal`) son el foco de CodeMaster: abren la portada
// y encabezan la página de servicios. El resto se muestra en bloques menores.
export const servicios = [
  {
    slug: "sistemas-medida",
    numero: "01",
    principal: true,
    titulo: "Sistemas a la medida",
    resumen: "Software hecho para tu forma de trabajar, que ordena y automatiza tu operación.",
    descripcion:
      "Construimos el sistema que tu empresa necesita, a partir de cómo trabajas hoy: inventario, facturación, clientes y reportes en un solo lugar.",
    features: ["ERP y CRM", "Gestión de inventario", "Facturación", "Reportes"],
    icono: "Laptop",
  },
  {
    slug: "desarrollo-web",
    numero: "02",
    principal: true,
    titulo: "Páginas web",
    resumen: "Sitios y tiendas en línea rápidos, claros y listos para aparecer en Google.",
    descripcion:
      "Diseñamos y desarrollamos sitios web a la medida, desde una página de presentación hasta una tienda en línea completa, preparados para celular y buscadores.",
    features: ["Diseño responsivo", "SEO optimizado", "Velocidad óptima", "Mantenimiento"],
    icono: "Globe",
  },
  {
    slug: "marketing-digital",
    numero: "03",
    principal: true,
    titulo: "Marketing digital",
    resumen: "Redes sociales, contenido y publicidad para que te encuentren y te contacten.",
    descripcion:
      "Llevamos tu presencia digital: estrategia de contenido, gestión de redes sociales y publicidad, con reportes de lo que está funcionando.",
    features: ["Estrategia de contenido", "Community manager", "Publicidad digital", "Analytics"],
    icono: "Megaphone",
  },
  {
    slug: "apps-moviles",
    seo: "Aplicaciones para iOS y Android hechas para tu negocio, conectadas a tus sistemas y con soporte continuo. CodeMaster, en Los Mochis, Sinaloa.",
    numero: "04",
    titulo: "Aplicaciones móviles",
    resumen: "Apps para iOS y Android que conectan con tus clientes.",
    descripcion:
      "Desarrollamos apps nativas y multiplataforma para iOS y Android con las últimas tecnologías.",
    features: ["iOS y Android", "UX/UI moderno", "Integración API", "Soporte continuo"],
    icono: "Smartphone",
  },
  {
    slug: "diseno-grafico",
    seo: "Logotipo, identidad y material impreso o para redes, para que tu negocio se reconozca en todos lados. Diseño gráfico en Los Mochis, Sinaloa.",
    numero: "05",
    titulo: "Diseño gráfico",
    resumen: "Identidad y material que hacen reconocible tu marca.",
    descripcion: "Branding, identidad corporativa y diseño creativo para destacar tu marca.",
    features: ["Logo e identidad", "Material publicitario", "Diseño web", "Redes sociales"],
    icono: "Palette",
  },
  {
    slug: "consultoria-it",
    seo: "Revisamos tus equipos, programas y seguridad, y te damos un plan de qué arreglar primero antes de comprar más. Consultoría en Los Mochis, Sinaloa.",
    numero: "06",
    titulo: "Consultoría IT",
    resumen: "Asesoría para ordenar tu infraestructura tecnológica.",
    descripcion:
      "Asesoramiento experto para optimizar tu infraestructura tecnológica y procesos digitales.",
    features: ["Auditoría IT", "Estrategia digital", "Ciberseguridad", "Optimización"],
    icono: "Search",
  },
  {
    slug: "hosting-cloud",
    seo: "Hosting web, servidores en la nube, respaldos y cambio desde tu proveedor actual, para que tu página o tu sistema esté siempre disponible.",
    numero: "07",
    titulo: "Hosting y cloud",
    resumen: "Infraestructura confiable para que nada se caiga.",
    descripcion: "Servicios de hosting confiables y soluciones en la nube para tu negocio.",
    features: ["Hosting web", "Servidores cloud", "Backups", "Migración"],
    icono: "Cloud",
  },
  {
    slug: "licencias-microsoft",
    seo: "Licencias oficiales de Microsoft 365, Windows y Azure para empresas y particulares, con ayuda para instalarlas. CodeMaster, en Los Mochis.",
    numero: "08",
    titulo: "Licencias Microsoft",
    resumen: "Licencias oficiales para empresas y particulares.",
    descripcion:
      "Venta y gestión de licencias oficiales de Microsoft para empresas y particulares.",
    features: ["Office 365", "Windows", "Azure", "Soporte técnico"],
    icono: "Key",
  },
];

export const serviciosPrincipales = servicios.filter((servicio) => servicio.principal);
export const otrosServicios = servicios.filter((servicio) => !servicio.principal);

export function getServicioBySlug(slug) {
  return servicios.find((servicio) => servicio.slug === slug);
}
