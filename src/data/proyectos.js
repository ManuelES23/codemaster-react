export const proyectos = [
  {
    slug: "orkela",
    titulo: "Orkela, gestión de proyectos",
    estado: "En desarrollo",
    cliente: "Producto propio",
    categoria: "sistema",
    resumen:
      "SaaS de gestión de proyectos y equipos con calendario sincronizado a Google y Microsoft, para organizar tu operación y medir el avance de tu equipo.",
    reto:
      "Los equipos pequeños coordinan proyectos, tareas y soporte en herramientas sueltas, con el calendario aparte de todo lo demás y sin una forma clara de ver cómo va cada quien.",
    solucion:
      "Organiza proyectos, tareas y tickets en un solo lugar, con el calendario sincronizado a Google Calendar o Microsoft Calendar para que nada se cruce entre plataformas. Mide el avance de cada equipo y cada persona, y agiliza tanto la operación de tu empresa como tu día a día.",
    resultado:
      "Producto propio en desarrollo activo, sin landing pública todavía — estas capturas son un adelanto de cómo se ve por dentro.",
    tecnologias: ["React", "Laravel", "Tailwind CSS", "WebSockets"],
    imagen: "/img/proyectos/orkela-dashboard.webp",
    galeria: [
      "/img/proyectos/orkela-dashboard.png",
      "/img/proyectos/orkela-proyectos.png",
      "/img/proyectos/orkela-login.png",
    ],
    url: "",
    esPlantilla: false,
  },
  {
    slug: "orkela-crops",
    titulo: "Orkela Crops, gestión agrícola",
    estado: "En desarrollo",
    cliente: "Producto propio",
    categoria: "sistema",
    resumen:
      "Sistema a la medida para agrícolas y exportadoras: controla cultivos, cosechas, rendimientos, empaque, embarques y personal con información veraz de tu operación.",
    reto:
      "Las fincas y exportadoras agrícolas manejan cultivos, cosechas, rendimientos, empaque, embarques y personal en hojas de cálculo dispersas, sin información veraz para decidir a tiempo.",
    solucion:
      "Un sistema construido a la medida de cada agrícola para controlar todo el ciclo del campo — cultivos, cosechas, rendimientos, empaque, embarques y personal — con información veraz y centralizada, ya sea que operes una sola finca o varias empresas del grupo a la vez.",
    resultado:
      "Producto propio en desarrollo activo, sin landing pública todavía — estas capturas son un adelanto de cómo se ve por dentro.",
    tecnologias: ["React", "Laravel", "Tailwind CSS", "WebSockets"],
    imagen: "/img/proyectos/orkela-crops-login.webp",
    galeria: [
      "/img/proyectos/orkela-crops-login.png",
      "/img/proyectos/orkela-crops-select-enterprise.png",
    ],
    url: "",
    esPlantilla: false,
  },
  {
    slug: "alfredo-alvarez",
    // Con `caso`, el proyecto sale en la página de inicio.
    caso: {
      nombre: "Alfredo Álvarez, contador público",
      titular: ["Un contador que", "explica lo que hace"],
      servicios: "Sitio web y redes sociales",
      detalle: [
        "Un sitio web que lo presenta como especialista en RESICO y CFDI 4.0.",
        "Blog, podcast y cursos dentro del mismo sitio, y un camino directo para agendar consulta.",
        "El manejo de sus redes sociales.",
      ],
      movil: "/img/proyectos/alfredo-alvarez-movil.webp",
      reto: "Necesitaba una presencia digital que transmitiera autoridad fiscal y convirtiera visitas en consultas.",
      hicimos:
        "Su sitio web como especialista en RESICO y CFDI 4.0, y el manejo de sus redes sociales.",
      cambio: "Su sitio ya está en línea, con un camino directo para agendar consulta.",
    },
    titulo: "Sitio web de Alfredo Álvarez",
    estado: "En línea",
    cliente: "Alfredo Álvarez — Contador Público",
    categoria: "web",
    resumen: "Sitio profesional para un contador público especializado en RESICO y CFDI 4.0.",
    reto:
      "Necesitaba presencia digital que transmitiera autoridad fiscal y convirtiera visitas en consultas agendadas.",
    solucion:
      "Landing page a medida con servicios, blog, podcast y cursos, y un flujo directo para agendar consulta.",
    resultado: "Sitio en producción en corporativoaa.com.mx.",
    tecnologias: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
    imagen: "/img/proyectos/alfredo-alvarez.webp",
    url: "https://corporativoaa.com.mx/",
    esPlantilla: false,
  },
  {
    slug: "contactos-graficos",
    titulo: "Sitio web de Contactos Gráficos",
    estado: "Por publicar",
    cliente: "Contactos Gráficos — Publicidad y Diseño Gráfico",
    categoria: "web",
    resumen: "Sitio para una agencia de publicidad y diseño gráfico con más de 10 años de trayectoria.",
    reto:
      "Con más de 10 años y 2000+ proyectos entregados, no tenía un sitio que mostrara su portafolio ni permitiera cotizar en línea.",
    solucion:
      "Sitio a medida con catálogo de servicios y productos, portafolio de trabajos y un flujo directo de cotización.",
    resultado: "Sitio terminado, pendiente de despliegue.",
    tecnologias: ["React", "Vite", "Tailwind CSS", "GSAP"],
    imagen: "/img/proyectos/contactos-graficos.png",
    url: "",
    esPlantilla: false,
  },
];

// Casos: proyectos que un cliente ya usa. Productos propios: los de la casa.
export const casos = proyectos.filter((proyecto) => proyecto.caso);
export const productosPropios = proyectos.filter((proyecto) => proyecto.cliente === "Producto propio");

// Cada captura tiene una versión de 800 px (-800.webp) para pantallas chicas.
export const captura = (imagen) => ({
  src: imagen,
  srcSet: `${imagen.replace(".webp", "-800.webp")} 800w, ${imagen} 1700w`,
});
