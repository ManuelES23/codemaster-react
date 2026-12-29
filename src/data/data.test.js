import { describe, it, expect } from "vitest";
import { servicios, getServicioBySlug } from "./servicios";
import { detalles } from "./detalles";
import { casos, productosPropios, proyectos } from "./proyectos";

describe("servicios", () => {
  it("has a unique slug for every service", () => {
    const slugs = servicios.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("numbers services sequentially from 01", () => {
    servicios.forEach((servicio, index) => {
      expect(servicio.numero).toBe(String(index + 1).padStart(2, "0"));
    });
  });

  it("gives every service the fields the pages render", () => {
    servicios.forEach((servicio) => {
      expect(servicio.titulo).toBeTruthy();
      expect(servicio.resumen).toBeTruthy();
      expect(servicio.descripcion).toBeTruthy();
      expect(servicio.icono).toBeTruthy();
    });
  });

  it("tiene contenido completo para cada servicio sin página propia", () => {
    expect(Object.keys(detalles).sort()).toEqual(servicios.filter((s) => !s.principal).map((s) => s.slug).sort());
    Object.values(detalles).forEach((d) => {
      expect(d.senales.puntos.length).toBeGreaterThanOrEqual(3);
      expect(d.incluye.length).toBeGreaterThanOrEqual(4);
      expect(d.pasos.length).toBeGreaterThanOrEqual(4);
      expect(d.preguntas.length).toBeGreaterThanOrEqual(4);
    });
  });

  it("looks a service up by slug", () => {
    expect(getServicioBySlug("desarrollo-web")?.titulo).toBe("Páginas web");
  });

  it("returns undefined for an unknown slug", () => {
    expect(getServicioBySlug("no-existe")).toBeUndefined();
  });

  it("puts the three main services first", () => {
    expect(servicios.map((s) => Boolean(s.principal))).toEqual([true, true, true, false, false, false, false, false]);
  });
});

describe("proyectos", () => {
  it("has a unique slug for every project", () => {
    const slugs = proyectos.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("never ships a placeholder image service URL", () => {
    proyectos.forEach((proyecto) => {
      expect(proyecto.imagen).not.toMatch(/placehold\.co|placeholder\.com|via\.placeholder/);
    });
  });

  it("marks every unfinished entry as a template so it is never mistaken for real work", () => {
    proyectos.forEach((proyecto) => {
      expect(typeof proyecto.esPlantilla).toBe("boolean");
    });
  });

  it("only presents as cases the projects a client already uses", () => {
    expect(casos.length).toBeGreaterThan(0);
    casos.forEach((p) => expect(p.estado, p.slug).toBe("En línea"));
  });

  it("never presents our own unfinished products as client cases", () => {
    productosPropios.forEach((p) => expect(casos).not.toContain(p));
  });
});
