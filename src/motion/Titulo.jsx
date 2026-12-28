import { Children, cloneElement, isValidElement } from "react";

// Separa el texto en palabras sin tocar los espacios ni los elementos que lo
// envuelven (por ejemplo, el resaltado naranja).
const separar = (nodo, cuenta) =>
  Children.map(nodo, (hijo) => {
    if (typeof hijo === "string") {
      return hijo.split(/(\s+)/).map((trozo) =>
        trozo.trim() ? (
          <span key={cuenta.n} className="palabra" style={{ "--i": cuenta.n++ }}>
            <span>{trozo}</span>
          </span>
        ) : (
          trozo
        )
      );
    }
    return isValidElement(hijo) ? cloneElement(hijo, undefined, separar(hijo.props.children, cuenta)) : hijo;
  });

// Título cuyas palabras llegan alternadas desde arriba y desde abajo y encajan
// en el renglón. `inmediato` es para los que se ven al abrir la página.
const Titulo = ({ as: Etiqueta = "h2", inmediato = false, children, ...resto }) => (
  <Etiqueta data-efecto="palabras" data-inmediato={inmediato ? "" : undefined} {...resto}>
    {separar(children, { n: 0 })}
  </Etiqueta>
);

export default Titulo;
