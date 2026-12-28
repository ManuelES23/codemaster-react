const escapar = (texto) =>
  String(texto)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

// Reemplazo con función: así un "$" en el contenido no se interpreta.
function reemplazar(html, patron, nuevo) {
  if (!patron.test(html)) throw new Error(`index.html no contiene ${patron}`);
  return html.replace(patron, () => nuevo);
}

const meta = (html, atributo, clave, valor) =>
  reemplazar(
    html,
    new RegExp(`<meta\\s+${atributo}="${clave}"\\s+content="[^"]*"\\s*/>`),
    `<meta ${atributo}="${clave}" content="${escapar(valor)}" />`
  );

/** Escribe en la plantilla los datos SEO que declaró la página. */
export function applySeo(plantilla, { title, description, url, image, jsonLd, noIndex }) {
  let html = reemplazar(plantilla, /<title>[\s\S]*?<\/title>/, `<title>${escapar(title)}</title>`);
  html = meta(html, "name", "description", description);
  html = meta(html, "name", "robots", noIndex ? "noindex, follow" : "index, follow");
  for (const [atributo, prefijo] of [["property", "og"], ["property", "twitter"]]) {
    html = meta(html, atributo, `${prefijo}:title`, title);
    html = meta(html, atributo, `${prefijo}:description`, description);
    html = meta(html, atributo, `${prefijo}:url`, url);
    html = meta(html, atributo, `${prefijo}:image`, image);
  }
  html = reemplazar(
    html,
    /<link rel="canonical" href="[^"]*"\s*\/>/,
    noIndex ? "" : `<link rel="canonical" href="${escapar(url)}" />`
  );
  if (jsonLd) {
    const seguro = jsonLd.replaceAll("<", "\\u003c");
    html = reemplazar(
      html,
      /<\/head>/,
      `<script type="application/ld+json" id="seo-jsonld">${seguro}</script>\n  </head>`
    );
  }
  return html;
}

export const archivoDeRuta = (ruta) => (ruta === "/" ? "index.html" : `${ruta.slice(1)}.html`);
