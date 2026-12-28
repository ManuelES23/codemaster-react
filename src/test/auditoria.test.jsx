import { existsSync, readFileSync, statSync } from "node:fs";
import { render as renderDom, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { render, rutas } from "../entry-server";
import { casos, productosPropios } from "../data/proyectos";
import Cookies from "../pages/Cookies";
import Privacidad from "../pages/Privacidad";
import FormularioContacto from "../components/FormularioContacto";

const leer = (ruta) => readFileSync(ruta, "utf8");
const css = leer("src/index.css");
const color = (nombre) => css.match(new RegExp(`--color-${nombre}: (#[0-9a-f]{6})`))[1];

const luminancia = (hex) => {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contraste = (a, b) => {
  const [claro, oscuro] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (claro + 0.05) / (oscuro + 0.05);
};

describe("contraste", () => {
  it("el naranja que lleva texto encima cumple 4.5 con blanco", () => {
    expect(contraste(color("marca-texto"), color("sobre-marca"))).toBeGreaterThanOrEqual(4.5);
  });

  it("sobre el naranja del logo el texto es grande y en negrita", () => {
    // Con 3:1 basta si el texto mide al menos 18.66px en negrita.
    expect(contraste(color("brand"), color("sobre-marca"))).toBeGreaterThanOrEqual(3);
    const regla = css.match(/\.texto-marca \{([^}]*)\}/)[1];
    expect(Number(regla.match(/font-size: clamp\((\d+)px/)[1])).toBeGreaterThanOrEqual(19);
    expect(regla).toMatch(/font-weight: 700/);
  });

  it.each(["/", "/contacto", "/nosotros", "/servicios", "/servicios/marketing-digital", "/servicios/sistemas-medida"])(
    "%s: los fondos grandes usan el naranja del logo sin textos chicos",
    (ruta) => {
      const { container } = renderDom(<div dangerouslySetInnerHTML={{ __html: render(ruta).html }} />);
      const fondos = [...container.querySelectorAll(".bg-brand.text-sobre-marca:not(a)")];
      expect(fondos.length).toBeGreaterThan(0);
      const chicos = fondos.flatMap((fondo) =>
        [...fondo.querySelectorAll("p, dt, dd, li > span")].filter(
          (el) => !el.closest(".bg-white, .bg-ink-0, .texto-marca") && !/text-\[(44|56)px\]/.test(el.className)
        )
      );
      expect(chicos.map((el) => el.textContent)).toEqual([]);
      expect(container.querySelectorAll("section.bg-marca-texto")).toHaveLength(0);
    }
  );

  it("los botones naranjas siguen con el tono oscuro", () => {
    expect(leer("src/components/BotonEnlace.jsx")).toContain("boton-marca bg-marca-texto");
  });
});

describe("textos legales", () => {
  it("la política de cookies no declara servicios que el sitio no usa", () => {
    const { container } = renderDom(<Cookies />, { wrapper: MemoryRouter });
    expect(container.textContent).toMatch(/no usa cookies/i);
    expect(container.textContent).not.toMatch(/Google Analytics|Google Fonts|CSRF|autenticación/);
  });

  it("el aviso de privacidad describe los datos que pide el formulario", () => {
    const { container } = renderDom(<Privacidad />, { wrapper: MemoryRouter });
    const recopilamos = container.textContent.split("2. Cómo utilizamos")[0];
    expect(recopilamos).toMatch(/nombre, número de WhatsApp/i);
    expect(recopilamos).not.toMatch(/correo\s+electrónico|empresa/);
    expect(container.textContent).not.toMatch(/Utilizamos cookies/);
    expect(container.textContent).toContain("Netlify");
  });
});

describe("WhatsApp del formulario", () => {
  it.each([
    ["abc", false],
    ["12345", false],
    ["6682361072", true],
    ["668 236 1072", true],
    ["+52 (668) 236-1072", true],
  ])("%s → válido: %s", (valor, valido) => {
    renderDom(<FormularioContacto />, { wrapper: MemoryRouter });
    const campo = screen.getByLabelText("Tu WhatsApp");
    campo.value = valor;
    expect(campo.validity.patternMismatch).toBe(!valido);
  });
});

describe("imágenes de proyectos", () => {
  it("pesan menos de 150 kB y tienen versión para celular", () => {
    [...casos, ...productosPropios].forEach(({ imagen }) => {
      expect(statSync(`public${imagen}`).size, imagen).toBeLessThan(150_000);
      expect(existsSync(`public${imagen.replace(".webp", "-800.webp")}`), imagen).toBe(true);
    });
  });

  it("la captura del caso reserva su espacio y no se carga tarde", () => {
    const { html } = render("/casos/alfredo-alvarez");
    const img = html.match(/<img[^>]*en computadora[^>]*>/)[0];
    expect(img).toMatch(/width="\d+"/);
    expect(img).toMatch(/height="\d+"/);
    expect(img).toMatch(/fetchpriority="high"/i);
  });
});

describe("servidor", () => {
  it("manda cabeceras de seguridad y guarda los archivos con huella", () => {
    const toml = leer("netlify.toml");
    ["X-Frame-Options", "X-Content-Type-Options", "Referrer-Policy", "Permissions-Policy", "frame-ancestors 'none'"].forEach(
      (c) => expect(toml).toContain(c)
    );
    expect(toml).toMatch(/for = "\/assets\/\*"[\s\S]*?max-age=31536000, immutable/);
  });
});

describe("descripciones para Google", () => {
  it("tienen entre 90 y 165 caracteres", () => {
    const fuera = rutas
      .filter((ruta) => ruta !== "/404")
      .map((ruta) => [ruta, render(ruta).seo.description.length])
      .filter(([, largo]) => largo < 90 || largo > 165);
    expect(fuera).toEqual([]);
  });
});
