import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { StaticRouter } from "react-router-dom";
import { MemoryRouter } from "react-router-dom";
import { AppShell } from "../App";
import { rutas } from "../entry-server";
import Aprende from "./Aprende";

const abrir = (ruta) => render(<StaticRouter location={ruta}><AppShell /></StaticRouter>);

describe("páginas", () => {
  it.each(rutas)("%s tiene un solo h1, sin huecos del diseño ni enlaces rotos", (ruta) => {
    const { container } = abrir(ruta);
    const principal = container.querySelector("main");
    expect(principal.querySelectorAll("h1")).toHaveLength(1);
    expect(principal.textContent).not.toMatch(/\[[A-ZÁÉÍÓÚÑ]/);
    [...container.querySelectorAll('a[href^="/"]')].forEach((a) => {
      const destino = a.getAttribute("href").split("#")[0] || "/";
      expect(rutas, `${ruta} enlaza a ${destino}`).toContain(destino);
    });
    [...container.querySelectorAll('a[href^="#"]')].forEach((a) => {
      expect(container.querySelector(a.getAttribute("href")), `${ruta}: ${a.getAttribute("href")}`).not.toBeNull();
    });
  });

  it("un caso inexistente muestra la página 404", () => {
    abrir("/casos/no-existe");
    expect(screen.getByRole("heading", { name: "Página no encontrada" })).toBeInTheDocument();
  });

  it("Aprende filtra por tema y enlaza cada artículo", async () => {
    render(<Aprende />, { wrapper: MemoryRouter });
    expect(screen.getByRole("link", { name: /la IA a veces inventa/ })).toBeInTheDocument();
    expect(screen.queryByText("Próximamente")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Software" }));
    await waitFor(() => expect(screen.getAllByRole("article")).toHaveLength(1));
    expect(screen.getByRole("link", { name: "¿Qué es la nube?" })).toBeInTheDocument();
  });

  it("la dirección antigua del portfolio redirige a Casos", () => {
    expect(readFileSync("public/_redirects", "utf8")).toMatch(/^\/portfolio\s+\/casos\s+301$/m);
  });
});
