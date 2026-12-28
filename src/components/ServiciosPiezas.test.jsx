import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect } from "vitest";
import { Otros, Principales } from "./ServiciosPiezas";
import { servicios } from "../data/servicios";

const titulos = (container) =>
  [...container.querySelectorAll("a")].map((a) => a.getAttribute("href"));

describe("ServiciosPiezas", () => {
  it("leads with custom systems, websites and digital marketing, in that order", () => {
    const { container } = render(<Principales />, { wrapper: MemoryRouter });
    expect(titulos(container)).toEqual([
      "/servicios/sistemas-medida",
      "/servicios/desarrollo-web",
      "/servicios/marketing-digital",
    ]);
    expect(screen.getByText("Sistemas a la medida")).toBeInTheDocument();
  });

  it("between both groups, links every service exactly once", () => {
    const { container } = render(
      <MemoryRouter>
        <Principales />
        <Otros />
      </MemoryRouter>
    );
    expect(titulos(container).sort()).toEqual(servicios.map((s) => `/servicios/${s.slug}`).sort());
  });
});
