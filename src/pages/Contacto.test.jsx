import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect } from "vitest";
import Contacto from "./Contacto";

describe("Contacto", () => {
  it("offers WhatsApp, email and the form with a topic", () => {
    const { container } = render(<Contacto />, { wrapper: MemoryRouter });
    expect(screen.getByRole("link", { name: "668 236 1072" })).toHaveAttribute("href", "https://wa.me/526682361072");
    expect(screen.getByRole("link", { name: /@codemaster\.com\.mx/ })).toBeInTheDocument();
    expect(screen.getByLabelText(/sobre qué quieres platicar/i)).toBeInTheDocument();
    expect(container.querySelector('input[name="form-name"]')).toHaveValue("contacto");
  });
});
