import { Link } from "react-router-dom";
import ICONOS from "./iconos";
import Pilar from "./Pilar";
import Encaje from "../motion/Encaje";
import { otrosServicios, serviciosPrincipales } from "../data/servicios";

// Los tres servicios principales, con lo que incluye cada uno.
export const Principales = () => (
  <ul className="grid overflow-x-clip lg:grid-cols-3">
    {serviciosPrincipales.map((servicio, indice) => (
      <Encaje
        as="li"
        key={servicio.slug}
        className={`min-h-80 lg:min-h-[28rem] ${indice === 1 ? "[--lado:1] lg:[--lado:-1]" : indice === 2 ? "[--lado:-1] lg:[--lado:1]" : "[--lado:-1]"}`}
      >
        <Pilar servicio={servicio} indice={indice} conDetalle />
      </Encaje>
    ))}
  </ul>
);

// El resto, en filas compactas para que no compitan con los principales.
export const Otros = () => (
  <ul className="grid overflow-x-clip sm:grid-cols-2 lg:grid-cols-5">
    {otrosServicios.map((servicio, indice) => {
      const Icono = ICONOS[servicio.icono] ?? ICONOS.Circle;
      return (
        <Encaje
          as="li"
          key={servicio.slug}
          className={`${indice % 2 === 0 ? "[--lado:-1]" : "[--lado:1]"} ${indice < 3 ? "lg:[--lado:-1]" : "lg:[--lado:1]"} ${indice === 4 ? "sm:max-lg:col-span-2" : ""}`}
        >
          <Link
            to={`/servicios/${servicio.slug}`}
            className={`group flex h-full items-center gap-4 p-5 text-fg transition-colors hover:bg-brand lg:flex-col lg:items-start lg:justify-between lg:gap-10 lg:p-6 ${indice % 2 === 0 ? "bg-card" : "bg-card-hover"}`}
          >
            <Icono className="h-7 w-7 shrink-0" aria-hidden="true" />
            <span>
              <span className="block font-display text-lg leading-tight font-bold">{servicio.titulo}</span>
              <span className="mt-1 block text-[15px] leading-snug">{servicio.resumen}</span>
            </span>
          </Link>
        </Encaje>
      );
    })}
  </ul>
);
