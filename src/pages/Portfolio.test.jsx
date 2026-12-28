import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, afterEach } from "vitest";
import Portfolio from "./Portfolio";
import { proyectos, categorias } from "../data/proyectos";

const renderPortfolio = () =>
  render(
    <MemoryRouter>
      <Portfolio />
    </MemoryRouter>
  );

describe("Portfolio", () => {
  afterEach(() => {
    vi.doUnmock("../data/proyectos");
    vi.resetModules();
  });

  it("ships no placeholder image service URLs", () => {
    const { container } = renderPortfolio();
    const images = [...container.querySelectorAll("img")];
    expect(images.length).toBeGreaterThan(0);
    images.forEach((img) => {
      expect(img.getAttribute("src")).not.toMatch(/placehold\.co/);
    });
  });

  it("offers a filter only for categories that have projects", async () => {
    renderPortfolio();
    categorias.forEach(({ id, nombre }) => {
      const boton = screen.queryByRole("button", { name: nombre });
      const hay = id === "todos" || proyectos.some((p) => p.categoria === id);
      expect(Boolean(boton), nombre).toBe(hay);
    });
    await userEvent.click(screen.getByRole("button", { name: "Desarrollo web" }));
    expect(screen.getAllByRole("article")).toHaveLength(
      proyectos.filter((p) => p.categoria === "web").length
    );
  });

  it("says plainly what state each project is in", () => {
    renderPortfolio();
    expect(screen.getAllByText("En desarrollo")).toHaveLength(2);
    expect(screen.getByText("En línea")).toBeInTheDocument();
    expect(screen.getByText("Por publicar")).toBeInTheDocument();
  });

  // Placeholder projects shouldn't ship at all — an empty category is
  // meant to fall back to the honest "todavía no tenemos" state above,
  // not a fake card with nothing in it. The badging mechanism itself
  // (for the day a template *is* mid-migration) is still verified below
  // with controlled mock data, independent of production content.
  it("never ships a template placeholder in production data", () => {
    renderPortfolio();
    expect(proyectos.some((p) => p.esPlantilla)).toBe(false);
    expect(screen.queryByText(/pendiente de sustituir/i)).not.toBeInTheDocument();
  });

  it("badges template entries and leaves real ones unmarked", async () => {
    const base = {
      categoria: "web",
      resumen: "Resumen.",
      reto: "Reto.",
      solucion: "Solución.",
      resultado: "Resultado.",
      tecnologias: ["React"],
      imagen: "/img/proyectos/plantilla-web.png",
      url: "",
    };

    vi.doMock("../data/proyectos", () => ({
      categorias: [{ id: "todos", nombre: "Todos" }, { id: "web", nombre: "Desarrollo web" }],
      proyectos: [
        { ...base, slug: "real", titulo: "Proyecto real", cliente: "Cliente real", esPlantilla: false },
        { ...base, slug: "plantilla", titulo: "Proyecto plantilla", cliente: "Pendiente de completar", esPlantilla: true },
      ],
      getProyectosPorCategoria: (id) =>
        id === "todos"
          ? [
              { ...base, slug: "real", titulo: "Proyecto real", cliente: "Cliente real", esPlantilla: false },
              { ...base, slug: "plantilla", titulo: "Proyecto plantilla", cliente: "Pendiente de completar", esPlantilla: true },
            ]
          : [],
    }));
    vi.resetModules();

    const { default: Componente } = await import("./Portfolio");
    render(
      <MemoryRouter>
        <Componente />
      </MemoryRouter>
    );

    const filaReal = screen.getByText("Proyecto real").closest("article");
    const filaPlantilla = screen.getByText("Proyecto plantilla").closest("article");
    expect(filaReal).not.toBeNull();
    expect(filaPlantilla).not.toBeNull();
    expect(within(filaReal).queryByText(/pendiente de sustituir/i)).not.toBeInTheDocument();
    expect(within(filaPlantilla).getByText(/pendiente de sustituir/i)).toBeInTheDocument();
  });
});
