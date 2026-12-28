import { Link } from "react-router-dom";
import Seo, { SITE_NAME, SITE_URL } from "../components/Seo";
import Llamada from "../components/Llamada";
import { Nube } from "../components/DibujosAprende";
import { articulos, nombreTema } from "../data/articulos";
import Disco from "../motion/Disco";
import Titulo from "../motion/Titulo";

const PATH = "/aprende/que-es-la-nube";
const DESCRIPCION =
  "La nube es una computadora encendida todo el día, pero de otra empresa. En qué te ayuda, qué te toca cuidar y tres preguntas antes de contratar un sistema.";

const PREGUNTAS = [
  ["¿Quién puede ver mi información?", "Pide que te digan quién entra, y si puedes dar y quitar permisos tú mismo."],
  ["¿Cada cuánto la respaldan?", "Pregunta también cuánto tardan en recuperarla si algo falla."],
  ["Si cancelo, ¿me la puedo llevar completa?", "Casi nadie lo pregunta, y es lo que más cuesta cuando llega el momento de cambiar."],
];

const seguir = articulos.filter(({ id }) => id === "cuatro-dudas" || id === "ia-inventa").reverse();
const h2 = "mt-13 text-[clamp(26px,2.6vw,34px)] leading-tight font-bold tracking-[-0.015em]";

const QueEsLaNube = () => (
  <div className="bg-ink-0">
    <Seo
      title="¿Qué es la nube? Explicado fácil | CodeMaster"
      description={DESCRIPCION}
      path={PATH}
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "¿Qué es la nube?",
        description: DESCRIPCION,
        inLanguage: "es-MX",
        author: { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/` },
        mainEntityOfPage: `${SITE_URL}${PATH}`,
      }}
    />
    <section className="contenedor portadilla grid items-center gap-[clamp(40px,6vw,72px)] pb-[clamp(48px,5vw,72px)]! lg:grid-cols-2">
      <div className="relative z-10">
        <Link to="/aprende" className="inline-block py-2.5 font-semibold text-fg-muted hover:underline">
          <span aria-hidden="true">← </span>Aprende
        </Link>
        <Titulo as="h1" inmediato className="titulo-pagina mt-3">
          ¿Qué es <span className="text-brand">la nube?</span>
        </Titulo>
        <p data-efecto="sube" data-inmediato="" style={{ "--i": 4 }} className="entrada mt-7 max-w-[32em] text-fg-muted">
          Y tres preguntas para hacer antes de contratar un sistema.
        </p>
      </div>
      <div className="flex justify-center">
        <div className="relative flex aspect-square w-[min(100%,420px)] items-center p-6">
          <Disco inmediato className="absolute inset-0" />
          <div data-efecto="figura" data-inmediato="" className="relative w-full">
            <Nube />
          </div>
        </div>
      </div>
    </section>

    <section className="corte bg-claro text-ink-0">
      <div className="contenedor seccion">
        <article className="mx-auto max-w-[720px] text-[clamp(18px,1.4vw,20px)] leading-[1.7]">
          <p className="text-[clamp(21px,1.9vw,26px)] leading-normal font-medium">
            La nube es una computadora que está encendida todo el día, pero es de otra empresa. Ahí
            se guarda tu correo, las fotos que respaldas y muchos de los sistemas que usas.
          </p>
          <Titulo className={h2}>¿Y eso en qué me ayuda?</Titulo>
          <p className="mt-3.5">
            Si tu computadora se descompone, tu información sigue ahí. Entras desde otra y continúas.
            También puedes abrir lo mismo en la oficina, en la casa o en el celular, sin andar
            pasando archivos en una memoria.
          </p>
          <Titulo className={h2}>¿Qué me toca cuidar?</Titulo>
          <p className="mt-3.5">
            Tus contraseñas y quién tiene acceso. La empresa cuida sus computadoras, pero si alguien
            que ya no trabaja contigo sigue teniendo la clave, puede entrar igual que tú.
          </p>
          <Titulo className={h2}>Tres preguntas antes de contratar</Titulo>
          <ol className="mt-6 grid gap-3.5">
            {PREGUNTAS.map(([pregunta, detalle], indice) => (
              <li key={pregunta} data-efecto="carta" style={{ "--lado": indice % 2 ? 1 : -1 }} className="grid grid-cols-[40px_1fr] gap-x-2.5 rounded-[22px] bg-white px-6.5 py-5.5">
                <span className="text-[32px] leading-tight font-bold text-[#c23d00]" aria-hidden="true">
                  {indice + 1}
                </span>
                <div>
                  <h3 className="text-xl leading-snug font-bold">{pregunta}</h3>
                  <p className="mt-1.5">{detalle}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-10">
            Si te contestan las tres con claridad, vas bien. Si le dan vueltas, sigue buscando.
          </p>
        </article>
      </div>
    </section>

    <section className="contenedor seccion">
      <Titulo className="text-[clamp(30px,3.2vw,44px)] leading-tight font-bold tracking-[-0.02em]">Sigue leyendo</Titulo>
      <div className="mt-9 grid gap-6 md:grid-cols-2">
        {seguir.map(({ id, tema, titulo, to }, indice) => (
          <div key={id} data-efecto="carta" style={{ "--i": indice, "--lado": indice ? 1 : -1 }} className="elevable rounded-[28px] bg-card p-8">
            <p className="mb-2 text-base font-semibold text-fg-muted">
              {nombreTema(tema)}
              {!to && ". Próximamente"}
            </p>
            <h3 className="text-2xl leading-tight font-bold">
              {to ? (
                <Link to={to} className="hover:underline">
                  {titulo}
                </Link>
              ) : (
                titulo
              )}
            </h3>
          </div>
        ))}
      </div>
    </section>

    <Llamada
      titulo="¿Dudas con un sistema que te están ofreciendo?"
      texto="Mándanos la propuesta y te ayudamos a entenderla."
    />
  </div>
);

export default QueEsLaNube;
