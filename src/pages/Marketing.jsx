import { Link } from "react-router-dom";
import { MapPin, Search } from "lucide-react";
import Seo from "../components/Seo";
import { datosServicio } from "../components/datosServicio";
import BotonEnlace from "../components/BotonEnlace";
import Etapas from "../components/Etapas";
import Llamada from "../components/Llamada";
import { WHATSAPP_URL } from "../data/contacto";
import Titulo from "../motion/Titulo";
import Disco from "../motion/Disco";

const PATH = "/servicios/marketing-digital";
const DESCRIPCION =
  "Perfil de Google, redes sociales y página web para que te encuentre quien ya te está buscando. Marketing digital en Los Mochis, Sinaloa.";

const RESULTADOS = [
  ["Tu negocio", "Abierto. Fotos, horario y teléfono al día", "bg-marca-texto text-sobre-marca"],
  ["Otro taller", "Sin fotos ni horario", "bg-[#ededf0] text-[#4a4a52]"],
  ["Otro más", "El teléfono ya no existe", "bg-[#ededf0] text-[#4a4a52]"],
];

const MES = [
  { titulo: "Planeamos", detalle: "Nos cuentas qué quieres vender y de ahí salen los temas." },
  { titulo: "Producimos", detalle: "Tomamos fotos y video contigo, diseñamos y escribimos." },
  { titulo: "Apruebas", detalle: "Nada sale sin que lo hayas visto." },
  { titulo: "Publicamos y revisamos", detalle: "Vemos qué le interesó a la gente y ajustamos el mes siguiente." },
];

const PROMESAS = [
  ["Volverte viral", "Preferimos que te vea la gente que sí te puede comprar."],
  ["Ventas de un día para otro", "Las redes necesitan constancia. Te decimos con números cómo va."],
  ["El primer lugar en Google", "Nadie lo puede garantizar. Lo que sí hacemos es dejar tu perfil completo y al día."],
];

const Celular = () => (
  <div className="relative flex justify-center py-3">
    <Disco inmediato className="absolute top-1/2 left-1/2 w-[min(100%,520px)] -translate-1/2" />
    <div data-efecto="demo" data-inmediato="" className="relative w-75 max-w-full lg:rotate-4">
    <div style={{ "--base": "300ms" }} className="demo rounded-[46px] bg-ink-0 p-3">
      <div className="grid gap-3 rounded-[35px] bg-white px-4 pt-6.5 pb-5 text-[15px] leading-snug text-ink-0">
        <p className="flex items-center gap-2.5 rounded-full border-2 border-campo px-4 py-2.5">
          <Search className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
          <span className="demo demo-teclea" style={{ "--base": "900ms" }}>
            taller cerca de mí
          </span>
        </p>
        <svg role="img" aria-label="Mapa con tu negocio marcado" viewBox="0 0 268 168" className="h-auto w-full rounded-[18px] bg-[#ededf0]">
          <path d="M-10 52L280 30M-10 124L280 104M62 -10L84 180M178 -10L198 180" stroke="#fff" strokeWidth="11" fill="none" />
          <g fill="#b9b9c0">
            <circle cx="46" cy="88" r="8" />
            <circle cx="228" cy="66" r="8" />
          </g>
          <g className="demo demo-cae" style={{ "--base": "2000ms" }}>
            <path d="M134 112s27-25 27-46a27 27 0 0 0-54 0c0 21 27 46 27 46z" className="fill-brand" />
            <circle cx="134" cy="66" r="10" className="fill-ink-0" />
          </g>
        </svg>
        {RESULTADOS.map(([nombre, nota, tono], indice) => (
          <div key={nombre} style={{ "--base": `${2300 + indice * 150}ms` }} className={`demo grid grid-cols-[26px_1fr] gap-2.5 rounded-[18px] px-4 py-3.5 ${tono}`}>
            <MapPin className="h-6.5 w-6.5" aria-hidden="true" />
            <p>
              <strong className={`block ${nombre === "Tu negocio" ? "" : "text-ink-0"}`}>{nombre}</strong>
              {nota}
            </p>
          </div>
        ))}
      </div>
      </div>
    </div>
  </div>
);

const Marketing = () => (
  <div className="bg-ink-0">
    <Seo
      title="Marketing digital en Los Mochis, Sinaloa | CodeMaster"
      description={DESCRIPCION}
      path={PATH}
      jsonLd={datosServicio({ nombre: "Marketing digital", descripcion: DESCRIPCION, path: PATH })}
    />

    <section className="contenedor portadilla grid items-center gap-[clamp(40px,6vw,72px)] lg:grid-cols-2">
      <div className="relative z-10">
        {/* El margen da lugar a "está buscando" en 1366px; sin él, el título cambia de renglones al llegar Poppins. */}
        <Titulo as="h1" inmediato className="titulo-pagina -mr-[0.15em]">
          Que te encuentre quien <span className="text-brand">ya te está buscando</span>
        </Titulo>
        <p data-efecto="sube" data-inmediato="" style={{ "--i": 4 }} className="entrada mt-7 max-w-[32em] text-fg-muted">
          Marketing digital para negocios de Los Mochis y sus alrededores. Tu perfil de Google, tus
          redes y tu página, con la misma información y alguien al pendiente.
        </p>
        <BotonEnlace href={WHATSAPP_URL} className="mt-9">
          Pregunta por este servicio
        </BotonEnlace>
      </div>
      <Celular />
    </section>

    <section className="corte bg-claro text-ink-0">
      <div className="contenedor seccion">
        <Titulo className="titulo-seccion text-balance">Tres lugares donde te buscan</Titulo>
        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.5fr]">
          <article data-efecto="carta" style={{ "--lado": -1 }} className="tarjeta elevable bg-white">
            <h3 className="subtitulo">Perfil de Google</h3>
            <p className="mt-4">Para quien busca cerca y quiere ir hoy.</p>
            <ul className="lista mt-5">
              <li>Horario, teléfono y ubicación correctos</li>
              <li>Fotos reales del lugar y del producto</li>
              <li>Respuesta a las reseñas</li>
            </ul>
          </article>
          <article data-efecto="carta" style={{ "--i": 1 }} className="tarjeta elevable bg-ink-0 text-fg">
            <h3 className="subtitulo">Redes sociales</h3>
            <p className="mt-4">Para que te conozcan antes de escribirte.</p>
            <ul className="lista mt-5">
              <li>Plan de temas para cada mes</li>
              <li>Diseño, video y textos</li>
              <li>Publicación en los días y horas acordados</li>
              <li>Revisión de qué funcionó y qué no</li>
            </ul>
          </article>
          <article data-efecto="carta" className="tarjeta elevable bg-white lg:col-span-2">
            <h3 className="subtitulo">
              <Link to="/servicios/desarrollo-web" className="hover:underline">
                Página web
              </Link>
            </h3>
            <p className="mt-4">
              Para explicar bien lo que vendes. Puede ser una página sencilla, un sitio completo o
              una tienda en línea, y se ve bien en el celular.
            </p>
            <ul className="lista mt-5">
              <li>Textos claros, con tus precios si quieres mostrarlos</li>
              <li>Botón directo a tu WhatsApp</li>
              <li>Preparada para aparecer en Google</li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <Etapas titulo="Así trabajamos cada mes" etapas={MES} />

    <section className="contenedor seccion grid items-start gap-x-18 gap-y-10 lg:grid-cols-2">
      <Titulo className="titulo-seccion text-balance">
        Lo que <span className="text-brand">no</span> te vamos a prometer
      </Titulo>
      <div className="grid gap-6.5">
        {PROMESAS.map(([titulo, texto], indice) => (
          <div key={titulo} data-efecto="sube" style={{ "--i": indice }}>
            <h3 className="text-2xl leading-tight font-bold">{titulo}</h3>
            <p className="mt-1.5 text-fg-muted">{texto}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="corte bg-claro text-ink-0">
      <div className="contenedor seccion grid items-center gap-[clamp(40px,6vw,72px)] lg:grid-cols-2">
        <div>
          <Titulo className="titulo-seccion text-balance">
            ¿Y si llegan más clientes de los que puedes atender?
          </Titulo>
          <p data-efecto="sube" style={{ "--i": 4 }} className="entrada mt-7 max-w-[32em]">
            El marketing trae gente. Un sistema a la medida ayuda a que ningún pedido se quede sin
            respuesta.
          </p>
          <BotonEnlace to="/servicios/sistemas-medida" tono="oscuro" className="mt-8">
            Ver sistemas a la medida
          </BotonEnlace>
        </div>
        <div className="relative flex justify-center">
          <Disco className="absolute top-[56%] left-1/2 w-[min(84%,400px)] -translate-1/2" />
          <img
            src="/img/inicio/torre-libretas.webp"
        srcSet="/img/inicio/torre-libretas-m.webp 290w, /img/inicio/torre-libretas.webp 433w"
        sizes="(min-width: 913px) 18vw, 165px"
            alt="Torre de libretas, papeles y notas con una computadora encima"
            width="433"
            height="1108"
            loading="lazy"
            data-efecto="tambaleo"
            className="relative h-[clamp(340px,36vw,500px)] w-auto"
          />
        </div>
      </div>
    </section>

    <Llamada
      titulo="Búscate en Google ahora mismo"
      accion="Mandar por WhatsApp"
      texto="¿Sales? ¿Tu teléfono está bien? Mándanos lo que encontraste y lo revisamos contigo."
    />
  </div>
);

export default Marketing;
