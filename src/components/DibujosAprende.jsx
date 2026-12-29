export const Nube = () => (
  <svg aria-hidden="true" viewBox="0 0 400 260" className="h-auto w-full">
    <path d="M112 196a52 52 0 0 1-6-103 78 78 0 0 1 148-22 60 60 0 0 1 40 125z" fill="#fff" />
    <g className="fill-ink-0">
      <rect x="138" y="112" width="124" height="34" rx="9" />
      <rect x="138" y="154" width="124" height="34" rx="9" />
    </g>
    <g className="fill-brand">
      <circle cx="156" cy="129" r="6" />
      <circle cx="156" cy="171" r="6" />
    </g>
    <path d="M182 129h60M182 171h60" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
  </svg>
);

// Tres pilas: con cada pieza que se agrega, crece el sistema (y su costo).
export const Bloques = () => (
  <svg aria-hidden="true" viewBox="0 0 400 260" className="h-auto w-full">
    <g fill="#fff">
      <rect x="54" y="172" width="88" height="52" rx="12" />
      <rect x="156" y="172" width="88" height="52" rx="12" />
      <rect x="258" y="172" width="88" height="52" rx="12" />
      <rect x="258" y="56" width="88" height="52" rx="12" />
    </g>
    <g className="fill-ink-0">
      <rect x="156" y="114" width="88" height="52" rx="12" />
      <rect x="258" y="114" width="88" height="52" rx="12" />
    </g>
    <path d="M76 198h44M178 198h44M280 198h44M280 82h44" className="stroke-ink-0" strokeWidth="8" strokeLinecap="round" />
    <path d="M178 140h44M280 140h44" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
  </svg>
);

const Reloj = () => (
  <svg aria-hidden="true" viewBox="0 0 400 260" className="h-auto w-full">
    <circle cx="200" cy="130" r="98" className="fill-ink-0" />
    <path d="M200 130V32a98 98 0 0 1 0 196z" className="fill-brand" />
    <path d="M200 130V62M200 130v62" stroke="#fff" strokeWidth="12" strokeLinecap="round" />
    <circle cx="200" cy="130" r="12" fill="#fff" />
  </svg>
);

const Dudas = () => (
  <svg aria-hidden="true" viewBox="0 0 400 260" className="h-auto w-full">
    <g transform="rotate(-6 200 130)" fill="#fff">
      <rect x="82" y="44" width="170" height="104" rx="26" />
      <path d="M116 140v38l38-34z" />
    </g>
    <g transform="rotate(4 200 130)" className="fill-ink-0">
      <rect x="158" y="112" width="170" height="96" rx="26" />
      <path d="M292 200v36l-38-32z" />
    </g>
    <text x="160" y="122" fontSize="72" fontWeight="700" textAnchor="middle" className="fill-brand">
      ?
    </text>
    <path d="M206 146h78M204 174h52" stroke="#fff" strokeWidth="10" strokeLinecap="round" />
  </svg>
);

const Robot = () => (
  <img src="/img/inicio/robot.webp" alt="" width="882" height="862" loading="lazy" className="h-auto w-full" />
);

export const DIBUJOS = {
  "costo-sistema": { Dibujo: Bloques, fondo: "bg-[#b9b9c0]" },
  nube: { Dibujo: Nube, fondo: "bg-brand" },
  "ia-inventa": { Dibujo: Robot, fondo: "bg-ink-0" },
  "costo-desorden": { Dibujo: Reloj, fondo: "bg-[#dcdce0]" },
  "cuatro-dudas": { Dibujo: Dudas, fondo: "bg-[#b9b9c0]" },
};
