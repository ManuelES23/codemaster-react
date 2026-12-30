// Sin `to`, el artículo aún no está escrito y se muestra como "Próximamente".
export const TEMAS = [
  { id: "todos", nombre: "Todos" },
  { id: "software", nombre: "Software" },
  { id: "ia", nombre: "Inteligencia artificial" },
  { id: "negocio", nombre: "Tu negocio" },
];

export const articulos = [
  {
    id: "costo-sistema",
    tema: "negocio",
    titulo: "¿Cuánto cuesta un sistema a la medida?",
    resumen:
      "Qué sube el costo, qué lo baja y qué preguntar antes de aceptar una cotización.",
    to: "/aprende/cuanto-cuesta-un-sistema",
  },
  {
    id: "excel-o-sistema",
    tema: "negocio",
    titulo: "¿Excel o un sistema?",
    resumen:
      "Cuándo te basta con tu hoja de cálculo, cómo saber que ya te quedó chica y qué hacer antes de cambiar.",
    to: "/aprende/excel-o-un-sistema",
  },
  {
    id: "nube",
    tema: "software",
    titulo: "¿Qué es la nube?",
    resumen:
      "Tu información no flota: está en la computadora de otra empresa. Qué te conviene y qué te toca cuidar.",
    to: "/aprende/que-es-la-nube",
  },
  {
    id: "costo-desorden",
    tema: "negocio",
    titulo: "¿Cuánto te cuesta no tener orden?",
    resumen:
      "Buscar cosas 30 minutos al día son 156 horas al año por persona. Haz la cuenta con tu equipo.",
    to: "/aprende/cuanto-cuesta-el-desorden",
  },
  {
    id: "ia-inventa",
    tema: "ia",
    titulo: "¿Por qué la IA a veces inventa?",
    resumen:
      "Calcula qué palabra sigue. Si le falta un dato, puede llenar el hueco con algo que suena bien.",
    to: "/aprende/por-que-la-ia-inventa",
  },
  {
    id: "cuatro-dudas",
    tema: "negocio",
    titulo: "Cuatro dudas antes de pedir un sistema",
    resumen:
      "Si tu equipo no lo quiere usar, si sirve para un negocio chico y lo demás que casi todos preguntan.",
    to: "/#preguntas",
  },
];

export const nombreTema = (id) => TEMAS.find((tema) => tema.id === id).nombre;
