import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

// Un bloque que llega desde un lado y encaja en su sitio según el scroll.
// La referencia se mide en el contenedor, que nunca se mueve. El lado sale
// de la variable CSS --lado (-1 izquierda, 1 derecha) para poder cambiarlo
// con el ancho de pantalla sin JavaScript.
const Encaje = ({ as: Contenedor = "div", className = "", interior = "", children }) => {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 45%"] });
  const transform = useTransform(
    scrollYProgress,
    (q) => `translateX(calc(var(--lado, -1) * ${((1 - q) ** 2 * 70).toFixed(2)}%))`
  );

  return (
    <Contenedor ref={ref} className={className}>
      <motion.div className={`h-full ${interior}`} style={reduced ? undefined : { transform }}>
        {children}
      </motion.div>
    </Contenedor>
  );
};

export default Encaje;
