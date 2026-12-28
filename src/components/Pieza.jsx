// Las dos mitades del isotipo de CodeMaster, dibujadas por separado para
// poder abrirlas y cerrarlas.
const TRAZOS = {
  izquierda: "M46 4L58 16L26 47L47 70L34 84L4 53V44Z",
  derecha: "M56 116L44 104L76 73L55 50L68 36L98 67V76Z",
};

const Pieza = ({ lado, className = "" }) => (
  <svg viewBox="0 0 102 120" className={className} aria-hidden="true" data-pieza={lado}>
    <path
      d={TRAZOS[lado]}
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="8"
      strokeLinejoin="round"
    />
  </svg>
);

export default Pieza;
