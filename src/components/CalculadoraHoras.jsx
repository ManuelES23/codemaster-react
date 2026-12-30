import { useId, useState } from "react";
import { esValido, horasAlAno, LIMITES } from "../data/horas";

const CAMPOS = [
  ["personas", "Personas"],
  ["minutos", "Minutos al día"],
  ["dias", "Días por semana"],
];
const JORNADA = 8;
const redondo = (numero) => Math.round(numero).toLocaleString("es-MX");

const CalculadoraHoras = () => {
  const [datos, setDatos] = useState({ personas: "5", minutos: "30", dias: "6" });
  const id = useId();
  const horas = horasAlAno(datos);
  const malos = CAMPOS.filter(([campo]) => !esValido(campo, datos[campo]));

  return (
    <div role="group" aria-labelledby={`${id}-titulo`} className="mt-8 rounded-panel bg-ink-0 p-[clamp(24px,4vw,44px)] text-fg">
      <h2 id={`${id}-titulo`} className="text-[clamp(26px,2.6vw,34px)] leading-tight font-bold tracking-[-0.015em]">
        Haz la cuenta con tu equipo
      </h2>
      <p className="mt-3 text-[18px] leading-[1.55] text-fg-muted">
        Cuántas personas buscan, preguntan o repiten cosas, y cuánto tiempo pierde cada una.
      </p>
      <div className="mt-6 grid gap-5 sm:grid-cols-3">
        {CAMPOS.map(([campo, nombre]) => (
          <label key={campo} className="grid gap-2 text-[17px] leading-snug font-semibold">
            {nombre}
            <input
              type="number"
              inputMode="numeric"
              min={LIMITES[campo][0]}
              max={LIMITES[campo][1]}
              value={datos[campo]}
              onChange={({ target }) => setDatos((antes) => ({ ...antes, [campo]: target.value }))}
              aria-invalid={!esValido(campo, datos[campo])}
              aria-describedby={`${id}-resultado`}
              className="w-full min-w-0 rounded-[14px] border-2 border-campo bg-white px-4 py-3 text-2xl font-bold text-ink-0"
            />
          </label>
        ))}
      </div>
      <div id={`${id}-resultado`} role="status" className="mt-8 min-h-38 border-t-2 border-line-strong pt-6">
        {horas === null ? (
          <p>
            {malos.map(([campo, nombre]) => (
              <span key={campo} className="block">
                Revisa “{nombre}”: escribe un número entero del {LIMITES[campo][0]} al {LIMITES[campo][1].toLocaleString("es-MX")}.
              </span>
            ))}
          </p>
        ) : (
          <>
            <p className="font-bold">
              <span className="text-[clamp(52px,8vw,88px)] leading-none tracking-[-0.03em] text-brand tabular-nums">
                {redondo(horas)}
              </span>{" "}
              <span className="text-2xl whitespace-nowrap">horas al año</span>
            </p>
            {horas >= JORNADA * 2 && (
              <p className="mt-3 text-fg-muted">
                Es como {redondo(horas / JORNADA)} jornadas de {JORNADA} horas.
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default CalculadoraHoras;
