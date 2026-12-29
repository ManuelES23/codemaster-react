import { describe, expect, it } from "vitest";
import { articulos } from "../data/articulos";
import { render, rutas } from "../entry-server";

const RUTA = "/aprende/cuanto-cuesta-un-sistema";
const documento = (ruta) =>
  new DOMParser().parseFromString(render(ruta).html.replaceAll("><", "> <"), "text/html").querySelector("main");
const texto = (ruta) => documento(ruta).textContent.replace(/\s+/g, " ");

describe("artículos de Aprende", () => {
  it("cada artículo escrito tiene su página, y cada página su tarjeta", () => {
    const escritos = articulos.map(({ to }) => to).filter((to) => to?.startsWith("/aprende/"));
    expect(escritos.sort()).toEqual(rutas.filter((ruta) => ruta.startsWith("/aprende/")).sort());
  });

  it.each(rutas.filter((ruta) => ruta.startsWith("/aprende/")))("%s lleva datos de artículo y de navegación", (ruta) => {
    const { seo } = render(ruta);
    const [articulo, migas] = JSON.parse(seo.jsonLd)["@graph"];
    expect(articulo["@type"]).toBe("Article");
    expect(articulo.mainEntityOfPage).toBe(`https://codemaster.com.mx${ruta}`);
    expect(articulo.headline).toBe(documento(ruta).querySelector("h1").textContent.replace(/\s+/g, " ").trim());
    expect(migas.itemListElement).toHaveLength(3);
  });
});

describe("¿Cuánto cuesta un sistema a la medida?", () => {
  it("explica qué mueve el costo, sin precios ni plazos", () => {
    const contenido = texto(RUTA);
    expect(contenido.split(" ").length).toBeGreaterThan(600);
    ["Sube si", "Baja si", "cada mes", "por escrito"].forEach((t) => expect(contenido).toContain(t));
    expect(contenido).not.toMatch(/\$|\d+ ?(mil|pesos|días|semanas|meses|%)|garantizad/i);
  });

  it("enlaza a Sistemas a la medida, y esa página enlaza al artículo", () => {
    expect(documento(RUTA).querySelector('a[href="/servicios/sistemas-medida"]')).not.toBeNull();
    expect(documento("/servicios/sistemas-medida").querySelector(`a[href="${RUTA}"]`)).not.toBeNull();
  });
});
