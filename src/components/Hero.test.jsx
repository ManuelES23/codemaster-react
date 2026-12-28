import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect } from "vitest";
import { setReducedMotion } from "../test/setup";
import Hero from "./Hero";

const renderHero = () =>
  render(
    <MemoryRouter>
      <Hero />
    </MemoryRouter>
  );

const comprobarPrincipales = () =>
  ["Sistemas a la medida", "Páginas web", "Marketing digital"].forEach((titulo) =>
    expect(screen.getByText(titulo)).toBeInTheDocument()
  );

describe("Hero", () => {
  it("renders exactly one level-one heading", () => {
    const { container } = renderHero();
    expect(container.querySelectorAll("h1").length).toBe(1);
  });

  it("offers both primary calls to action", () => {
    renderHero();
    expect(screen.getByRole("link", { name: /nuestros servicios/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /cuéntanos tu proyecto/i })).toBeInTheDocument();
  });

  it("does not claim round-the-clock support", () => {
    renderHero();
    expect(screen.queryByText(/24\/7/)).not.toBeInTheDocument();
  });

  it("shows the logo as two separate pieces with the three main services behind them", () => {
    const { container } = renderHero();
    expect(container.querySelectorAll("[data-pieza]")).toHaveLength(2);
    comprobarPrincipales();
    expect(container.querySelector("img")).toBeNull();
  });

  it("drops the scroll journey under reduced motion but keeps all the content", () => {
    setReducedMotion(true);
    const { container } = renderHero();
    expect(container.querySelector(".sticky")).toBeNull();
    expect(container.querySelectorAll("[data-pieza]")).toHaveLength(2);
    comprobarPrincipales();
  });
});
