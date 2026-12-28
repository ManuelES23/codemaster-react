import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect } from "vitest";
import Hero from "./Hero";

describe("Hero", () => {
  it("states the promise in a single h1", () => {
    render(<Hero />, { wrapper: MemoryRouter });
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Tu negocio no cabe en un sistema genérico"
    );
  });

  it("offers WhatsApp first and the way of working second", () => {
    render(<Hero />, { wrapper: MemoryRouter });
    expect(screen.getByRole("link", { name: /whatsapp/i }).href).toMatch(/^https:\/\/wa\.me\/52\d{10}$/);
    expect(screen.getByRole("link", { name: /cómo trabajamos/i })).toHaveAttribute("href", "#como");
  });
});
