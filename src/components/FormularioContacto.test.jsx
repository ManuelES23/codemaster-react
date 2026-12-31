import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, it, expect, vi } from "vitest";
import { readFileSync } from "node:fs";
import { MemoryRouter } from "react-router-dom";
import FormularioContacto from "./FormularioContacto";

const llenarYEnviar = async () => {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText("Tu nombre"), "Ana");
  await user.type(screen.getByLabelText("Tu WhatsApp"), "6680000000");
  await user.type(screen.getByLabelText(/se pierde en tu negocio/), "Las notas");
  await user.click(screen.getByRole("button", { name: "Enviar" }));
};

describe("FormularioContacto", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("posts to the Netlify form registered in contact-form.html and confirms", async () => {
    const fetch = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetch);
    render(<FormularioContacto />, { wrapper: MemoryRouter });
    await llenarYEnviar();
    const datos = new URLSearchParams(fetch.mock.calls[0][1].body);
    expect(Object.fromEntries(datos)).toEqual({
      "form-name": "contacto",
      "bot-field": "",
      subject: "Nuevo mensaje de Ana desde la página web",
      nombre: "Ana",
      telefono: "6680000000",
      mensaje: "Las notas",
    });
    expect(await screen.findByText(/ya nos llegó/i)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Enviar otro mensaje" }));
    expect(screen.getByLabelText("Tu nombre")).toHaveValue("");
  });

  it("keeps what was typed and says so when sending fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("sin red")));
    render(<FormularioContacto />, { wrapper: MemoryRouter });
    await llenarYEnviar();
    expect(await screen.findByText(/no se pudo enviar/i)).toBeInTheDocument();
    expect(screen.getByLabelText("Tu nombre")).toHaveValue("Ana");
  });

  it("keeps only digits in the phone, typed or pasted", async () => {
    const user = userEvent.setup();
    render(<FormularioContacto />, { wrapper: MemoryRouter });
    const campo = screen.getByLabelText("Tu WhatsApp");
    await user.type(campo, "668abc-123 45.67#");
    expect(campo).toHaveValue("6681234567");
    await user.clear(campo);
    await user.paste("+52 (668) 236-1072");
    expect(campo).toHaveValue("526682361072");
  });

  it("does not move the cursor when a letter is typed in the middle", async () => {
    const user = userEvent.setup();
    render(<FormularioContacto />, { wrapper: MemoryRouter });
    const campo = screen.getByLabelText("Tu WhatsApp");
    await user.type(campo, "6681234567");
    await user.type(campo, "x9", { initialSelectionStart: 3, initialSelectionEnd: 3 });
    expect(campo).toHaveValue("66891234567");
  });

  it("only sends fields that contact-form.html registers with Netlify", () => {
    const { container } = render(<FormularioContacto conTema />, { wrapper: MemoryRouter });
    const registrados = readFileSync("public/contact-form.html", "utf8");
    const campos = [...container.querySelectorAll("[name]")].map((c) => c.getAttribute("name"));
    expect(campos).toContain("tema");
    campos.forEach((campo) => expect(registrados).toContain(`name="${campo}"`));
  });

  it("registers an email subject with Netlify, without its [Netlify] prefix", () => {
    const registrado = new DOMParser().parseFromString(readFileSync("public/contact-form.html", "utf8"), "text/html");
    const asunto = registrado.querySelector('form[name="contacto"] input[name="subject"]');
    expect(asunto.getAttribute("value")).toBe("Nuevo mensaje desde la página web");
    expect(asunto.hasAttribute("data-remove-prefix")).toBe(true);
  });
});
