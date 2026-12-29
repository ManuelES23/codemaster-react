import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, it, expect } from "vitest";
import ServicioDetalle from "./ServicioDetalle";
import { detalles } from "../data/detalles";

const renderAt = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/servicios/:id" element={<ServicioDetalle />} />
      </Routes>
    </MemoryRouter>
  );

describe("ServicioDetalle", () => {
  it("renders the service named by the route", () => {
    renderAt("/servicios/apps-moviles");
    expect(screen.getByRole("heading", { name: "Aplicaciones para iPhone y Android", level: 1 })).toBeInTheDocument();
  });

  it("muestra lo que incluye este servicio y no lo de otro", () => {
    renderAt("/servicios/apps-moviles");
    detalles["apps-moviles"].incluye.forEach(([titulo, texto]) => {
      expect(screen.getByText(titulo)).toBeInTheDocument();
      expect(screen.getByText(texto)).toBeInTheDocument();
    });
    detalles["hosting-cloud"].incluye.forEach(([, texto]) => {
      expect(screen.queryByText(texto)).not.toBeInTheDocument();
    });
  });

  it("shows a not-found message for an unknown slug instead of crashing", () => {
    renderAt("/servicios/no-existe");
    expect(screen.getByRole("heading", { name: /no encontramos/i })).toBeInTheDocument();
  });
});
