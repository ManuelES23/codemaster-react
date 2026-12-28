import { readFileSync, readdirSync } from "node:fs";
import { render as renderDom, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import App from "../App";
import About from "../pages/About";
import { MemoryRouter } from "react-router-dom";
import { render, rutas } from "../entry-server";
import { applySeo, archivoDeRuta } from "../prerender/applySeo";

const leer = (ruta) => readFileSync(ruta, "utf8");

describe("contraste sobre naranja", () => {
  it("ninguna clase combina fondo naranja con texto blanco", () => {
    const fallos = ["src/components", "src/pages"].flatMap((carpeta) =>
      readdirSync(carpeta)
        .filter((f) => f.endsWith(".jsx") && !f.includes(".test."))
        .flatMap((f) =>
          leer(`${carpeta}/${f}`)
            .split("\n")
            .filter((l) => /(?<![\w:-])bg-brand(?![\w/-])/.test(l) && /(?<![\w:-])text-fg(?![\w-])/.test(l))
            .map((l) => `${f}: ${l.trim()}`)
        )
    );
    expect(fallos).toEqual([]);
  });

  it("los iconos dentro de cajas naranjas no son blancos", () => {
    const { container } = renderDom(
      <MemoryRouter>
        <About />
      </MemoryRouter>
    );
    expect(container.querySelectorAll(".bg-brand svg").length).toBeGreaterThan(0);
    expect(container.querySelectorAll(".bg-brand svg.text-fg")).toHaveLength(0);
  });
});

describe("dominio sin www", () => {
  it.each(["index.html", "public/sitemap.xml", "public/robots.txt", "src/components/Seo.jsx", "src/pages/Terminos.jsx"])(
    "%s no usa www",
    (archivo) => {
      expect(leer(archivo)).not.toContain("www.codemaster.com.mx");
    }
  );
});

describe("página 404", () => {
  afterEach(() => window.history.pushState({}, "", "/"));

  it("muestra un aviso y pide no indexar una dirección inexistente", () => {
    window.history.pushState({}, "", "/no-existe");
    renderDom(<App />);
    expect(screen.getByRole("heading", { name: "Página no encontrada" })).toBeInTheDocument();
    expect(document.querySelector('meta[name="robots"]').content).toContain("noindex");
    expect(document.querySelector('link[rel="canonical"]')).toBeNull();
  });

  it("el hosting ya no responde 200 a cualquier dirección", () => {
    expect(leer("netlify.toml")).toMatch(/to = "\/404\.html"\s+status = 404/);
    expect(leer("public/_redirects")).toMatch(/^\/\*\s+\/404\.html\s+404$/m);
  });
});

describe("prerenderizado", () => {
  it("cubre todas las direcciones del sitemap", () => {
    const delSitemap = [...leer("public/sitemap.xml").matchAll(/<loc>https:\/\/codemaster\.com\.mx(.*?)<\/loc>/g)].map(
      (m) => m[1] || "/"
    );
    expect(delSitemap.length).toBeGreaterThan(0);
    expect(rutas).toEqual(expect.arrayContaining(delSitemap));
  });

  it("cada ruta sale con su contenido, título y canonical propios", () => {
    const template = leer("index.html");
    const titulos = new Set();
    rutas
      .filter((ruta) => ruta !== "/404")
      .forEach((ruta) => {
        const { html, seo } = render(ruta);
        const salida = applySeo(template, seo);
        expect(html).toContain("<h1");
        expect(salida).toContain(`<link rel="canonical" href="https://codemaster.com.mx${ruta}" />`);
        expect(salida).toContain(`<title>${seo.title.replaceAll("&", "&amp;")}</title>`);
        titulos.add(seo.title);
      });
    expect(titulos.size).toBe(rutas.length - 1);
  });

  it("aplica descripción, Open Graph y JSON-LD a la plantilla", () => {
    const { seo } = render("/servicios/desarrollo-web");
    const salida = applySeo(leer("index.html"), seo);
    const doc = new DOMParser().parseFromString(salida, "text/html");
    const meta = (sel) => doc.querySelector(sel).getAttribute("content");
    expect(meta('meta[name="description"]')).toBe(seo.description);
    expect(meta('meta[property="og:title"]')).toBe(seo.title);
    expect(meta('meta[property="og:url"]')).toBe("https://codemaster.com.mx/servicios/desarrollo-web");
    expect(doc.getElementById("seo-jsonld").textContent).toContain("BreadcrumbList");
  });

  it("la 404 sale como noindex y sin canonical", () => {
    const salida = applySeo(leer("index.html"), render("/404").seo);
    expect(salida).toContain('content="noindex, follow"');
    expect(salida).not.toContain('rel="canonical"');
  });

  it("guarda cada ruta en el archivo que Netlify sirve sin barra final", () => {
    expect(archivoDeRuta("/")).toBe("index.html");
    expect(archivoDeRuta("/servicios/desarrollo-web")).toBe("servicios/desarrollo-web.html");
    expect(archivoDeRuta("/404")).toBe("404.html");
  });
});
