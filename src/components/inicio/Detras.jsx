import Pieza from "../Pieza";
import Titulo from "../../motion/Titulo";

const Detras = () => (
  <section className="grid lg:grid-cols-2">
    <div className="flex px-[clamp(20px,5vw,72px)] py-[clamp(64px,8vw,120px)] lg:justify-end">
      <div className="w-full max-w-[540px]">
        <Titulo className="titulo-seccion">
          Quién está <span className="text-brand">detrás</span>
        </Titulo>
        <p data-efecto="sube" style={{ "--i": 3 }} className="mt-6 text-[clamp(18px,1.5vw,21px)] text-fg-muted">
          Soy Manuel, arquitecto de software. CodeMaster está en Los Mochis, Sinaloa, y trabaja con
          negocios que quieren orden sin cambiar lo que ya les funciona.
        </p>
        <p data-efecto="sube" style={{ "--i": 4 }} className="mt-4.5 text-fg-muted">
          He visto buenos sistemas quedarse sin usar porque nadie preparó al equipo. Por eso la
          implementación es parte del trabajo, no un extra.
        </p>
      </div>
    </div>
    {/* Espacio para la foto de Manuel o del equipo; mientras, el isotipo. */}
    <div className="grid min-h-80 place-items-center border-t-12 border-brand bg-card lg:min-h-105 lg:border-t-0 lg:border-l-12">
      <div data-efecto="isotipo" className="relative aspect-[102/120] h-52 text-brand lg:h-72">
        <Pieza lado="izquierda" className="absolute inset-0 h-full w-full overflow-visible" />
        <Pieza lado="derecha" className="absolute inset-0 h-full w-full overflow-visible" />
      </div>
    </div>
  </section>
);

export default Detras;
