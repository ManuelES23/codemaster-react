import { useEffect } from "react";

// Lo que tarda la cortina de PageTransition en empezar a descubrir la página.
export const ESPERA_CORTINA = 300;

// Enciende los efectos de index.css: pone data-visto en cada [data-efecto] la
// primera vez que entra en pantalla. Vigila también lo que se monta después,
// así que basta con llamarlo una vez en toda la aplicación.
export function useEfectos() {
  useEffect(() => {
    const esperas = new Set();
    const visor = new IntersectionObserver(
      (entradas) =>
        entradas.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return;
          target.dataset.visto = "";
          visor.unobserve(target);
        }),
      { rootMargin: "0px 0px -12% 0px" }
    );
    const observar = (raiz) => {
      if (raiz.matches("[data-efecto]:not([data-visto])")) visor.observe(raiz);
      raiz.querySelectorAll("[data-efecto]:not([data-visto])").forEach((el) => visor.observe(el));
    };

    observar(document.body);
    const cambios = new MutationObserver((registros) => {
      const nuevos = registros.flatMap(({ addedNodes }) => [...addedNodes]).filter((n) => n.nodeType === 1);
      if (nuevos.length === 0) return;
      const espera = setTimeout(() => {
        esperas.delete(espera);
        nuevos.forEach(observar);
      }, ESPERA_CORTINA);
      esperas.add(espera);
    });
    cambios.observe(document.body, { childList: true, subtree: true });
    // index.html retira la clase "js" si esta señal no llega a tiempo.
    document.documentElement.dataset.listo = "";

    return () => {
      visor.disconnect();
      cambios.disconnect();
      esperas.forEach(clearTimeout);
    };
  }, []);
}
