// Genera un HTML por ruta en dist/, a partir del build del cliente.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { applySeo, archivoDeRuta, render, rutas } from "../dist-ssr/entry-server.js";

const plantilla = await readFile("dist/index.html", "utf8");
const raiz = '<div id="root"></div>';
if (!plantilla.includes(raiz)) throw new Error(`dist/index.html no contiene ${raiz}`);

for (const ruta of rutas) {
  const { html, seo } = render(ruta);
  const salida = applySeo(plantilla, seo).replace(raiz, () => `<div id="root">${html}</div>`);
  const archivo = join("dist", archivoDeRuta(ruta));
  await mkdir(dirname(archivo), { recursive: true });
  await writeFile(archivo, salida);
}

await rm("dist-ssr", { recursive: true, force: true });
console.log(`Prerenderizadas ${rutas.length} rutas`);
