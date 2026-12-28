import { Link } from "react-router-dom";
import ICONOS from "./iconos";
import { TONOS } from "./tonos";

const PATRON = ["naranja", "blanco", "oscuro"];

// Uno de los tres servicios principales, como bloque grande.
const Pilar = ({ servicio, indice, conDetalle = false }) => {
  const Icono = ICONOS[servicio.icono] ?? ICONOS.Circle;

  return (
    <Link
      to={`/servicios/${servicio.slug}`}
      className={`group flex h-full flex-col justify-between gap-3 p-5 md:gap-8 md:p-8 ${TONOS[PATRON[indice % 3]]}`}
    >
      <Icono
        className="h-8 w-8 shrink-0 transition-transform duration-200 group-hover:-translate-y-1 md:h-12 md:w-12"
        aria-hidden="true"
      />
      <span>
        <span className="block font-display text-2xl leading-[1.05] font-extrabold tracking-[-0.03em] md:text-4xl">
          {servicio.titulo}
        </span>
        <span className="mt-2 block text-[15px] leading-snug font-medium md:mt-3 md:text-lg">
          {servicio.resumen}
        </span>
        {conDetalle && (
          <span className="mt-6 block border-t border-current pt-4 leading-relaxed font-semibold">
            {servicio.features.join(", ")}
          </span>
        )}
      </span>
    </Link>
  );
};

export default Pilar;
