import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import { datosServicio } from "../components/datosServicio";
import BotonEnlace from "../components/BotonEnlace";
import Etapas from "../components/Etapas";
import Llamada from "../components/Llamada";
import { WHATSAPP_URL } from "../data/contacto";
import Titulo from "../motion/Titulo";
import Disco from "../motion/Disco";

const PATH = "/servicios/sistemas-medida";
const DESCRIPCION =
  "Sistemas a la medida para ventas, inventario, cobranza, pedidos y facturación. Lo que hoy vive en libretas y Excel, en un solo lugar. Los Mochis, Sinaloa.";

const PEDIDOS = [
  ["Pedido 118", "Sale a las 11:00", "En ruta", "bg-ink-0 text-fg"],
  ["Pedido 119", "Falta una pieza", "Detenido", "bg-marca-texto text-sobre-marca"],
  ["Pedido 120", "Entregado y firmado", "Listo", "bg-[#dcdce0] text-ink-0"],
];

const PREGUNTAS = [
  ["¿Quién me debe y desde cuándo?", "Ventas y cobranza con saldos, fechas y avisos antes de que se pase un cobro."],
  ["¿Hay o no hay?", "Inventario que se mueve con cada venta y cada compra, sin contar dos veces."],
  ["¿En qué va ese pedido?", "Órdenes y entregas con responsable, fecha y estado que todos ven igual."],
  ["¿Quién lo hizo y quién lo autorizó?", "Cada persona entra a lo suyo, y queda registro de los cambios."],
  ["¿Ya se facturó?", "Facturación ligada a la venta, para no capturar lo mismo otra vez."],
  ["¿Cómo vamos este mes?", "Reportes con tus números del día, sin esperar a que alguien arme el Excel."],
];

const quedas = (texto) => (
  <>
    <strong className="font-bold">Te quedas con:</strong> {texto}
  </>
);

const ETAPAS = [
  { titulo: "Diagnóstico", resumen: "Vemos cómo se trabaja hoy.", detalle: quedas("la lista de lo que más se busca, se repite o se pierde.") },
  { titulo: "Mapeo del proceso", resumen: "Dibujamos el camino completo.", detalle: quedas("el dibujo de tu proceso, revisado contigo.") },
  { titulo: "Roles y funciones", resumen: "Definimos quién hace qué.", detalle: quedas("quién captura, quién consulta y quién autoriza, más alcance, tiempo y costo por escrito.") },
  { titulo: "Construcción", resumen: "Avanzamos por partes.", detalle: quedas("entregas parciales para probar y opinar.") },
  { titulo: "Implementación", resumen: "Entra tu equipo.", detalle: quedas("gente capacitada y un arranque por etapas.") },
  { titulo: "Ajustes", resumen: "Corregimos con el uso diario.", detalle: quedas("un sistema afinado con lo que tu equipo encontró.") },
];

const SI = [
  "Capturan lo mismo en dos o más lugares.",
  "Todo depende de una persona que “sabe dónde está”.",
  "Ya probaste un sistema y terminaste adaptándote a él.",
];
const NO = [
  "Tu proceso cambia cada semana. Primero hay que definirlo.",
  "Un programa ya hecho resuelve tu caso por una mensualidad.",
  "Nadie en el negocio puede dedicarle tiempo al arranque.",
];

const Sistemas = () => (
  <div className="bg-ink-0">
    <Seo
      title="Sistemas a la medida en Los Mochis, Sinaloa | CodeMaster"
      description={DESCRIPCION}
      path={PATH}
      jsonLd={datosServicio({ nombre: "Sistemas a la medida", descripcion: DESCRIPCION, path: PATH })}
    />

    <section className="contenedor portadilla grid items-center gap-[clamp(40px,6vw,72px)] lg:grid-cols-2">
      <div className="relative z-10">
        <Titulo as="h1" inmediato className="titulo-pagina">
          Un sistema que sigue <span className="text-brand">tu forma de trabajar</span>
        </Titulo>
        <p data-efecto="sube" data-inmediato="" style={{ "--i": 4 }} className="entrada mt-7 max-w-[32em] text-fg-muted">
          Hacemos sistemas a la medida para negocios de Los Mochis y todo Sinaloa. Lo que hoy vive
          en libretas, Excel y mensajes, en un solo lugar y con los pasos que ya tienes.
        </p>
        <div data-efecto="sube" data-inmediato="" style={{ "--i": 6 }} className="mt-9 flex flex-wrap gap-3.5">
          <BotonEnlace href={WHATSAPP_URL}>Cuéntanos tu caso</BotonEnlace>
          <BotonEnlace href="#etapas" tono="claro">
            Ver las etapas
          </BotonEnlace>
        </div>
      </div>
      <div className="relative flex justify-center py-7">
        <Disco inmediato className="absolute top-1/2 left-1/2 w-[min(100%,520px)] -translate-1/2" />
        <div data-efecto="demo" data-inmediato="" className="relative grid w-[min(100%,440px)] gap-4">
          <div style={{ "--base": "350ms" }} className="demo rounded-[26px] bg-white px-6.5 pt-6 pb-3 text-ink-0 lg:-rotate-2">
            <div className="flex items-baseline justify-between gap-3 pb-3.5">
              <p className="text-xl font-bold whitespace-nowrap">Pedidos de hoy</p>
              <span className="text-sm text-[#4a4a52]">Ejemplo</span>
            </div>
            <ul>
              {PEDIDOS.map(([pedido, nota, estado, tono], indice) => (
                <li key={pedido} style={{ "--base": `${800 + indice * 260}ms` }} className="demo flex items-start justify-between gap-3 border-t border-[#dcdce0] py-3 text-[15px] leading-snug">
                  <span>
                    <strong className="block">{pedido}</strong>
                    <span className="text-[#4a4a52]">{nota}</span>
                  </span>
                  <span style={{ "--base": `${1050 + indice * 260}ms` }} className={`demo demo-salta rounded-full px-3 py-1 text-[13px] font-semibold ${tono}`}>{estado}</span>
                </li>
              ))}
            </ul>
          </div>
          <div style={{ "--base": "2000ms" }} className="demo demo-cae rounded-[22px] bg-card-hover px-6 py-5 lg:-mr-5 lg:ml-12 lg:rotate-[1.6deg]">
            <p className="font-bold text-brand">Aviso para compras</p>
            <p>El pedido 119 espera una pieza. Pídela hoy.</p>
          </div>
        </div>
      </div>
    </section>

    <section className="corte bg-claro text-ink-0">
      <div className="contenedor seccion">
        <Titulo className="titulo-seccion max-w-[14em] text-balance">
          Preguntas que tu sistema debería contestar
        </Titulo>
        <dl className="mt-12">
          {PREGUNTAS.map(([pregunta, respuesta]) => (
            <div key={pregunta} className="fila traza py-6.5" data-efecto="traza">
              <dt className="text-[clamp(21px,1.9vw,26px)] leading-tight font-bold">{pregunta}</dt>
              <dd>{respuesta}</dd>
            </div>
          ))}
        </dl>
        <p data-efecto="traza" className="traza border-t-2 pt-6.5 font-medium">
          Se usa en computadora y, si tu equipo anda en la calle, también en el celular.
        </p>
      </div>
    </section>

    <Etapas id="etapas" titulo="Qué te toca ver en cada etapa" etapas={ETAPAS} />

    <section className="grid lg:grid-cols-2">
      <div data-efecto="cortina" className="relative min-h-110">
        <img
          src="/img/inicio/bodega-tableta.jpg"
          alt="Trabajador de bodega con chaleco naranja revisa una tableta"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-[50%_30%]"
        />
      </div>
      <div className="self-center px-[clamp(20px,5vw,72px)] py-[clamp(64px,8vw,112px)]">
        <div className="max-w-[540px]">
          <Titulo className="titulo-seccion text-balance">
            Que tu equipo <span className="text-brand">sí lo use</span>
          </Titulo>
          <p data-efecto="sube" style={{ "--i": 4 }} className="entrada mt-7 text-fg-muted">
            Un sistema puede estar bien hecho y aun así fracasar si nadie lo usa. Por eso preparamos
            el cambio desde el principio.
          </p>
          <ul data-efecto="sube" style={{ "--i": 5 }} className="lista mt-5 text-fg-muted">
            <li>Hablamos con quienes lo van a usar, no solo con quien lo paga.</li>
            <li>Arrancamos con un área y luego seguimos con las demás.</li>
            <li>Cada quien aprende solo la parte que le toca.</li>
          </ul>
        </div>
      </div>
    </section>

    <section className="corte bg-claro text-ink-0">
      <div className="contenedor seccion">
        <Titulo className="titulo-seccion">¿Te conviene uno?</Titulo>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div data-efecto="carta" style={{ "--lado": -1 }} className="tarjeta elevable bg-white">
            <h3 className="subtitulo">Sí, si…</h3>
            <ul className="lista mt-5">{SI.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <div data-efecto="carta" style={{ "--i": 1 }} className="tarjeta elevable bg-ink-0 text-fg">
            <h3 className="subtitulo">Todavía no, si…</h3>
            <ul className="lista mt-5">{NO.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </div>
        <p className="mt-9 font-medium">
          ¿Te preocupa el precio? Lee{" "}
          <Link to="/aprende/cuanto-cuesta-un-sistema" className="font-semibold underline underline-offset-4 hover:no-underline">
            cuánto cuesta un sistema a la medida
          </Link>
          : qué lo sube, qué lo baja y qué preguntar. Y si todo lo llevas en hojas de cálculo,{" "}
          <Link to="/aprende/excel-o-un-sistema" className="font-semibold underline underline-offset-4 hover:no-underline">
            revisa si ya te quedaron chicas
          </Link>
          .
        </p>
      </div>
    </section>

    <Llamada titulo="¿Qué es lo que más se pierde en tu negocio?" texto="Dinos eso por WhatsApp y empezamos por ahí." />
  </div>
);

export default Sistemas;
