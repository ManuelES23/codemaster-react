// Círculo naranja partido como el isotipo: las mitades llegan de lados
// opuestos y se unen. Se coloca y se dimensiona con `className`.
const Disco = ({ className = "", inmediato = false }) => (
  <div
    className={`disco aspect-square ${className}`}
    data-efecto="disco"
    data-inmediato={inmediato ? "" : undefined}
    aria-hidden="true"
  >
    <span />
    <span />
  </div>
);

export default Disco;
