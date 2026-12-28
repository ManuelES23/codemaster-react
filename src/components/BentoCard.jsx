import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import ICONOS from "./iconos";
import { TONOS } from "./tonos";
import { StaggerItem } from "../motion/Stagger";

const SPANS = {
  "2x2": "sm:col-span-2 sm:row-span-2",
  "2x1": "sm:col-span-2",
  "1x1": "",
};

const BentoCard = ({ span = "1x1", to, icono = "Circle", titulo, descripcion, tono = "oscuro", children }) => {
  const Icono = ICONOS[icono] ?? ICONOS.Circle;

  const cuerpo = (
    <div className={`flex h-full flex-col justify-between gap-8 p-6 ${TONOS[tono] ?? TONOS.oscuro}`}>
      <div className="flex items-start justify-between gap-2">
        <Icono className="h-8 w-8" aria-hidden="true" />
        {to && <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />}
      </div>
      <div>
        <h3 className="font-display text-xl leading-tight font-bold">{titulo}</h3>
        {descripcion && <p className="mt-2 leading-relaxed font-medium">{descripcion}</p>}
        {children}
      </div>
    </div>
  );

  return (
    <StaggerItem className={SPANS[span] ?? ""} distance={12}>
      {to ? (
        <Link to={to} className="block h-full">
          {cuerpo}
        </Link>
      ) : (
        cuerpo
      )}
    </StaggerItem>
  );
};

export default BentoCard;
