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

describe("¿Por qué la IA a veces inventa?", () => {
  const IA = "/aprende/por-que-la-ia-inventa";

  it("explica la causa, qué revisar y qué no pegar, sin prometer de más", () => {
    const contenido = texto(IA);
    expect(contenido.split(" ").length).toBeGreaterThan(600);
    ["qué palabra sigue", "Air Canada", "no lo sé", "contraseñas"].forEach((t) => expect(contenido).toContain(t));
    expect(contenido).not.toMatch(/\$|garantizad|nunca se equivoca/i);
  });

  it("cita sus fuentes y se enlaza desde el inicio", () => {
    const fuentes = [...documento(IA).querySelectorAll('article a[href^="https://"]')];
    expect(fuentes).toHaveLength(2);
    expect(documento("/").querySelector(`a[href="${IA}"]`)).not.toBeNull();
  });
});

describe("¿Cuánto te cuesta no tener orden?", () => {
  const ORDEN = "/aprende/cuanto-cuesta-el-desorden";

  it("trae la calculadora ya resuelta y explica la cuenta, sin precios", () => {
    const contenido = texto(ORDEN);
    expect(contenido.split(" ").length).toBeGreaterThan(500);
    ["780", "horas al año", "52 semanas"].forEach((t) => expect(contenido).toContain(t));
    expect(contenido).not.toMatch(/\$|garantizad/i);
  });

  it("enlaza a los otros artículos, y el de Excel lo recomienda", () => {
    ["/aprende/excel-o-un-sistema", RUTA, "/servicios/sistemas-medida"].forEach((ruta) =>
      expect(documento(ORDEN).querySelector(`article a[href="${ruta}"]`)).not.toBeNull()
    );
    expect(documento("/aprende/excel-o-un-sistema").querySelector(`a[href="${ORDEN}"]`)).not.toBeNull();
  });
});

describe("¿Excel o un sistema?", () => {
  const EXCEL = "/aprende/excel-o-un-sistema";

  it("dice cuándo basta Excel y cuándo no, sin precios ni plazos", () => {
    const contenido = texto(EXCEL);
    expect(contenido.split(" ").length).toBeGreaterThan(600);
    ["Excel te basta si", "En Excel", "En un sistema", "respaldo"].forEach((t) => expect(contenido).toContain(t));
    expect(contenido).not.toMatch(/\$|\d+ ?(mil|pesos|días|semanas|meses|%)|garantizad/i);
  });

  it("enlaza al costo y a Sistemas a la medida, y ambas páginas lo enlazan", () => {
    [RUTA, "/servicios/sistemas-medida"].forEach((ruta) => {
      expect(documento(EXCEL).querySelector(`article a[href="${ruta}"]`)).not.toBeNull();
      expect(documento(ruta).querySelector(`a[href="${EXCEL}"]`)).not.toBeNull();
    });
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
