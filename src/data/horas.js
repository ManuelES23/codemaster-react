export const LIMITES = {
  personas: [1, 1000],
  minutos: [1, 720],
  dias: [1, 7],
};
export const SEMANAS = 52;

export const esValido = (campo, valor) => {
  const numero = Number(valor);
  const [minimo, maximo] = LIMITES[campo];
  return valor !== "" && Number.isInteger(numero) && numero >= minimo && numero <= maximo;
};

// Horas perdidas al año, o null si algún dato falta o no tiene sentido.
export const horasAlAno = (datos) => {
  if (!Object.keys(LIMITES).every((campo) => esValido(campo, datos[campo]))) return null;
  return (datos.personas * datos.minutos * datos.dias * SEMANAS) / 60;
};
