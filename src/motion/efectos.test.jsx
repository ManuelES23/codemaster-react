import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Titulo from "./Titulo";
import Disco from "./Disco";
import { ESPERA_CORTINA, useEfectos } from "./useEfectos";

describe("Titulo", () => {
  it("conserva el texto completo aunque separe las palabras", () => {
    render(
      <Titulo as="h1">
        Tu negocio no cabe en un <span className="text-brand">sistema genérico</span>
      </Titulo>
    );
    const titulo = screen.getByRole("heading", { level: 1 });
    expect(titulo.textContent).toBe("Tu negocio no cabe en un sistema genérico");
    expect(titulo.querySelector(".text-brand").textContent).toBe("sistema genérico");
    expect(titulo.querySelectorAll(".palabra")).toHaveLength(8);
  });

  it("numera las palabras de corrido, también dentro del resaltado", () => {
    const { container } = render(
      <Titulo>
        Uno <span>dos tres</span>
      </Titulo>
    );
    const orden = [...container.querySelectorAll(".palabra")].map((p) => p.style.getPropertyValue("--i"));
    expect(orden).toEqual(["0", "1", "2"]);
  });
});

describe("Disco", () => {
  it("son dos mitades decorativas", () => {
    const { container } = render(<Disco />);
    expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
    expect(container.firstChild.children).toHaveLength(2);
  });
});

const Pagina = ({ extra }) => {
  useEfectos();
  return (
    <>
      <p data-efecto="sube">Uno</p>
      {extra && <p data-efecto="sube">Dos</p>}
    </>
  );
};

describe("useEfectos", () => {
  beforeEach(() => vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] }));
  afterEach(() => {
    vi.useRealTimers();
    delete document.documentElement.dataset.listo;
  });

  it("marca lo que entra en pantalla y avisa que ya está activo", () => {
    render(<Pagina />);
    expect(screen.getByText("Uno")).toHaveAttribute("data-visto");
    expect(document.documentElement).toHaveAttribute("data-listo");
  });

  it("espera a que se abra la cortina para lo que se monta después", async () => {
    const { rerender } = render(<Pagina />);
    rerender(<Pagina extra />);
    await act(async () => {});
    expect(screen.getByText("Dos")).not.toHaveAttribute("data-visto");
    act(() => vi.advanceTimersByTime(ESPERA_CORTINA));
    expect(screen.getByText("Dos")).toHaveAttribute("data-visto");
  });
});
