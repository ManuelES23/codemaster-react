import { existsSync, readFileSync, statSync } from "node:fs";
import { fireEvent, render as renderDom, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { render } from "../entry-server";
import FormularioContacto from "../components/FormularioContacto";
import Navbar from "../components/Navbar";

const css = readFileSync("src/index.css", "utf8");

describe("letra de reserva", () => {
  it("cada peso tiene una con las medidas de Poppins, y se usa mientras esta llega", () => {
    [400, 500, 600, 700].forEach((peso) =>
      expect(css).toMatch(new RegExp(`font-family: "Poppins Reserva";\\s*font-weight: ${peso};[^}]*size-adjust: [\\d.]+%`))
    );
    ["display", "sans"].forEach((tipo) => expect(css).toContain(`--font-${tipo}: "Poppins", "Poppins Reserva"`));
  });
});

describe("menú", () => {
  const abrir = () => {
    renderDom(<Navbar />, { wrapper: MemoryRouter });
    fireEvent.click(screen.getByRole("button", { name: "Abrir menú" }));
  };

  it("se cierra con Escape y regresa el foco a su botón", () => {
    abrir();
    fireEvent.keyDown(document.activeElement, { key: "Escape" });
    const boton = screen.getByRole("button", { name: "Abrir menú" });
    expect(screen.queryByRole("link", { name: "Contacto" })).not.toBeInTheDocument();
    expect(boton).toHaveFocus();
  });

  it("lleva a Aprende en computadora y en celular", () => {
    abrir();
    const enlaces = screen.getAllByRole("link", { name: "Aprende" });
    expect(enlaces.map((a) => a.getAttribute("href"))).toEqual(["/aprende", "/aprende"]);
  });
});

describe("foco del formulario", () => {
  afterEach(() => vi.unstubAllGlobals());
  const enviar = async (ok) => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok }));
    renderDom(<FormularioContacto />, { wrapper: MemoryRouter });
    await userEvent.type(screen.getByLabelText("Tu nombre"), "Ana");
    await userEvent.type(screen.getByLabelText("Tu WhatsApp"), "6680000000");
    await userEvent.click(screen.getByRole("button", { name: "Enviar" }));
  };

  it("pasa a la confirmación, y al primer campo si se manda otro mensaje", async () => {
    await enviar(true);
    expect(await screen.findByRole("heading", { name: /ya nos llegó/ })).toHaveFocus();
    await userEvent.click(screen.getByRole("button", { name: "Enviar otro mensaje" }));
    expect(screen.getByLabelText("Tu nombre")).toHaveFocus();
  });

  it("se queda en el botón si el envío falla", async () => {
    await enviar(false);
    await screen.findByText(/no se pudo enviar/i);
    expect(screen.getByRole("button", { name: "Enviar" })).toHaveFocus();
  });
});

describe("imágenes", () => {
  it("el robot tiene una versión para celular de menos de 75 kB", () => {
    expect(statSync("public/img/inicio/robot-m.webp").size).toBeLessThan(75_000);
    ["/", "/aprende", "/aprende/por-que-la-ia-inventa"].forEach((ruta) =>
      expect(render(ruta).html, ruta).toMatch(/<img[^>]*robot-m\.webp \d+w/)
    );
  });

  it("no se publican las que ya no se usan", () => {
    ["img/aseasoramientoti.jpeg", "img/mk-redes.jpg", "img/office.jpeg", "img/planificacion-de-medios.png", "img/codemasterlogo.png", "vite.svg"].forEach(
      (archivo) => expect(existsSync(`public/${archivo}`), archivo).toBe(false)
    );
  });
});

describe("páginas legales", () => {
  it.each(["/privacidad", "/terminos", "/cookies"])("%s usa el diseño del resto del sitio", (ruta) => {
    const { html } = render(ruta);
    expect(html).toContain("titulo-pagina");
    expect(html).toContain("corte bg-claro");
    expect(html).not.toMatch(/bg-linear-to|from-brand\/20/);
  });

  it("la página se llama igual que en el formulario y en el pie", () => {
    const { html, seo } = render("/privacidad");
    expect(html.match(/<h1[\s\S]*?<\/h1>/)[0].replace(/<[^>]+>/g, "")).toBe("Aviso de privacidad");
    expect(seo.title).toContain("Aviso de privacidad");
    expect(html).not.toMatch(/política de privacidad/i);
  });
});
