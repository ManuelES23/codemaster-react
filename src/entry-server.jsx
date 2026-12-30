import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { AppShell } from "./App";
import { SeoContext } from "./components/SeoContext";
import { servicios } from "./data/servicios";
import { casos } from "./data/proyectos";

export { applySeo, archivoDeRuta } from "./prerender/applySeo";

export const rutas = [
  "/",
  "/servicios",
  ...servicios.map((servicio) => `/servicios/${servicio.slug}`),
  "/casos",
  ...casos.map((proyecto) => `/casos/${proyecto.slug}`),
  "/aprende",
  "/aprende/que-es-la-nube",
  "/aprende/cuanto-cuesta-un-sistema",
  "/aprende/excel-o-un-sistema",
  "/aprende/cuanto-cuesta-el-desorden",
  "/aprende/por-que-la-ia-inventa",
  "/nosotros",
  "/contacto",
  "/privacidad",
  "/terminos",
  "/cookies",
  "/404",
];

export function render(ruta) {
  let seo = null;
  const html = renderToString(
    <SeoContext.Provider value={(datos) => (seo = datos)}>
      <StaticRouter location={ruta}>
        <AppShell />
      </StaticRouter>
    </SeoContext.Provider>
  );
  return { html, seo };
}
