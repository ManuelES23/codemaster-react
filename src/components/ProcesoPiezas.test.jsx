import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import ProcesoPiezas from "./ProcesoPiezas";

describe("ProcesoPiezas", () => {
  it("renders the four stages in order, as an ordered list", () => {
    render(<ProcesoPiezas />);
    const etapas = screen.getAllByRole("listitem").map((li) => li.querySelector("h3").textContent);
    expect(etapas).toEqual(["Conversamos", "Proponemos", "Construimos", "Acompañamos"]);
  });
});
