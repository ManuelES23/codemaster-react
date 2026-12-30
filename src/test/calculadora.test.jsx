import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import CalculadoraHoras from "../components/CalculadoraHoras";
import { articulos } from "../data/articulos";
import { horasAlAno } from "../data/horas";

describe("horas perdidas al año", () => {
  it("coincide con la cuenta de la tarjeta de Aprende", () => {
    const horas = horasAlAno({ personas: 1, minutos: 30, dias: 6 });
    expect(horas).toBe(156);
    expect(articulos.find(({ id }) => id === "costo-desorden").resumen).toContain(`${horas} horas al año por persona`);
  });

  it.each([
    ["vacío", { personas: "", minutos: 30, dias: 6 }],
    ["cero personas", { personas: 0, minutos: 30, dias: 6 }],
    ["media persona", { personas: 1.5, minutos: 30, dias: 6 }],
    ["más minutos de los que tiene un turno largo", { personas: 1, minutos: 721, dias: 6 }],
    ["ocho días a la semana", { personas: 1, minutos: 30, dias: 8 }],
  ])("no calcula con datos imposibles: %s", (_, datos) => {
    expect(horasAlAno(datos)).toBeNull();
  });
});

describe("calculadora", () => {
  const campo = (nombre) => screen.getByLabelText(nombre);
  const escribir = (nombre, value) => fireEvent.change(campo(nombre), { target: { value } });

  it("recalcula al cambiar los datos y separa los miles", () => {
    render(<CalculadoraHoras />);
    expect(screen.getByRole("status")).toHaveTextContent("780 horas al año");
    escribir("Personas", "20");
    escribir("Minutos al día", "45");
    escribir("Días por semana", "5");
    expect(screen.getByRole("status")).toHaveTextContent("3,900 horas al año");
    expect(screen.getByRole("status")).toHaveTextContent("488 jornadas de 8 horas");
  });

  it("si falta un dato lo pide, en vez de enseñar un número falso", () => {
    render(<CalculadoraHoras />);
    escribir("Personas", "");
    expect(screen.getByRole("status")).not.toHaveTextContent("horas al año");
    expect(screen.getByRole("status")).toHaveTextContent("Revisa");
    expect(campo("Personas")).toHaveAttribute("aria-invalid", "true");
    expect(campo("Minutos al día")).toHaveAttribute("aria-invalid", "false");
  });
});
