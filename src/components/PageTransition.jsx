import { motion, useReducedMotion } from "framer-motion";
import { DURATION, EASE_OUT, EASE_PIEZAS } from "../motion/tokens";

// Dos bloques con el borde en ángulo, como las mitades del isotipo. Al salir
// de una página entran desde los lados y encajan; con la pantalla cubierta
// se cambia la página; después se separan en vertical.
const BLOQUES = [
  { signo: -1, color: "bg-brand", corte: "polygon(0 0, 66% 0, 34% 50%, 66% 100%, 0 100%)" },
  { signo: 1, color: "bg-white", corte: "polygon(65.8% 0, 100% 0, 100% 100%, 65.8% 100%, 33.8% 50%)" },
];

const variantes = (signo) => ({
  encajada: { x: "0%", y: "0%" },
  abierta: {
    x: "0%",
    y: `${signo * 101}%`,
    transition: { duration: 0.7, delay: 0.1, ease: EASE_PIEZAS },
  },
  cerrada: {
    x: [`${signo * 70}%`, "0%"],
    y: ["0%", "0%"],
    transition: { duration: 0.55, ease: EASE_PIEZAS },
  },
});

const PageTransition = ({ children }) => {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: DURATION.fast, ease: EASE_OUT }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div initial="encajada" animate="abierta" exit="cerrada">
      {children}
      <div
        className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
        aria-hidden="true"
        data-testid="piezas-transicion"
      >
        {BLOQUES.map(({ signo, color, corte }) => (
          <motion.div
            key={signo}
            variants={variantes(signo)}
            className={`absolute inset-0 ${color}`}
            style={{ clipPath: corte }}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default PageTransition;
