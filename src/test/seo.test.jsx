import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { detalles } from "../data/detalles";
import { render, rutas } from "../entry-server";

const texto = (html) => {
  const doc = new DOMParser().parseFromString(html.replaceAll("><", "> <"), "text/html");
  return doc.querySelector("main").textContent.replace(/\s+/g, " ");
};
const indexables = rutas.filter((ruta) => ruta !== "/404");
const deServicio = rutas.filter((ruta) => ruta.startsWith("/servicios"));

describe("búsqueda local", () => {
  it.each(["/", ...deServicio, "/nosotros", "/contacto"])("%s nombra Los Mochis en el título y en el texto", (ruta) => {
    const { html, seo } = render(ruta);
    expect(seo.title).toContain("Los Mochis");
    expect(texto(html)).toContain("Los Mochis");
  });

  it("los títulos caben en los resultados de Google", () => {
    const largos = indexables.map((ruta) => render(ruta).seo.title).filter((titulo) => titulo.length > 62);
    expect(largos).toEqual([]);
  });

  it("el título de index.html es el de la portada", () => {
    expect(readFileSync("index.html", "utf8")).toContain(`<title>${render("/").seo.title}</title>`);
  });
});

describe("página de Páginas web", () => {
  const { html, seo } = render("/servicios/desarrollo-web");

  it("explica el servicio con suficiente detalle", () => {
    expect(texto(html).split(" ").length).toBeGreaterThan(450);
    ["Tienda en línea", "¿Cuánto cuesta una página web?", "Alfredo Álvarez"].forEach((t) => expect(texto(html)).toContain(t));
  });

  it("no promete precios, plazos ni lugares en Google", () => {
    expect(texto(html)).not.toMatch(/\$\s?\d|\d+ (días|semanas)|primer lugar garantizado/i);
  });

  it("enlaza al caso y a los otros servicios principales", () => {
    ["/casos/alfredo-alvarez", "/servicios/marketing-digital", "/servicios/hosting-cloud"].forEach((r) =>
      expect(html).toContain(`href="${r}"`)
    );
  });

  it("conserva los datos de servicio y la ruta de navegación", () => {
    expect(JSON.parse(seo.jsonLd)["@graph"].map((x) => x["@type"])).toEqual(["Service", "BreadcrumbList"]);
  });
});

describe("páginas de los demás servicios", () => {
  it.each(Object.keys(detalles))("%s tiene contenido propio, sin precios ni plazos inventados", (slug) => {
    const contenido = texto(render(`/servicios/${slug}`).html);
    expect(contenido.split(" ").length).toBeGreaterThan(300);
    expect(contenido).not.toMatch(/\$\s?\d|\d+ (días|semanas)|garantizad/i);
  });
});

describe("sitemap", () => {
  const xml = readFileSync("public/sitemap.xml", "utf8");
  it("lista cada página una vez, con fecha del rediseño o posterior", () => {
    const locs = [...xml.matchAll(/<loc>https:\/\/codemaster\.com\.mx([^<]*)<\/loc>/g)].map((m) => m[1]);
    expect([...locs].sort()).toEqual([...indexables].sort());
    const fechas = [...xml.matchAll(/<lastmod>([^<]+)/g)].map((m) => m[1]);
    expect(fechas).toHaveLength(locs.length);
    fechas.forEach((fecha) => expect(fecha >= "2026-12-27", fecha).toBe(true));
  });
});
