import { Link } from "react-router-dom";

const TONOS_BOTON = {
  marca: "boton-marca bg-marca-texto text-sobre-marca",
  claro: "boton-claro bg-white text-ink-0",
  oscuro: "boton-oscuro bg-ink-0 text-fg",
};

// Botón en forma de píldora. `href` para enlaces externos o anclas, `to`
// para las rutas de la propia web.
const BotonEnlace = ({ to, href, tono = "marca", className = "", children }) => {
  const clases = `boton inline-flex min-h-13 items-center justify-center rounded-btn px-7 py-3 text-center font-bold ${TONOS_BOTON[tono]} ${className}`;
  if (to) {
    return (
      <Link to={to} className={clases}>
        {children}
      </Link>
    );
  }
  const externo = href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a href={href} className={clases} {...externo}>
      {children}
    </a>
  );
};

export default BotonEnlace;
