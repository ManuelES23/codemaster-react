import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import BotonEnlace from "../components/BotonEnlace";
import Etapas from "../components/Etapas";
import Llamada from "../components/Llamada";
import Preguntas from "../components/inicio/Preguntas";
import { datosServicio } from "../components/datosServicio";
import { WHATSAPP_URL } from "../data/contacto";
import { captura, casos } from "../data/proyectos";
import Titulo from "../motion/Titulo";
import Disco from "../motion/Disco";

const PATH = "/servicios/desarrollo-web";
const DESCRIPCION =
  "Páginas web y tiendas en línea para negocios de Los Mochis y todo Sinaloa. Textos claros, botón a tu WhatsApp y listas para que Google las encuentre.";

const { slug, caso, imagen } = casos.find((proyecto) => proyecto.slug === "alfredo-alvarez");

const TIPOS = [
  ["Página sencilla", "Para que sepan quién eres y te escriban. Todo en una sola página.",
    ["Qué vendes y para quién", "Horario, ubicación y teléfono", "Botón directo a tu WhatsApp"], "bg-white"],
  ["Sitio completo", "Para explicar varios servicios sin amontonarlos.",
    ["Una página para cada servicio", "Trabajos o casos que ya hiciste", "Blog o preguntas, si te sirven"], "bg-ink-0 text-fg"],
  ["Tienda en línea", "Para que tu cliente vea, elija y compre sin esperar a que le contestes.",
    ["Catálogo con fotos y precios", "Carrito y pedidos", "Conexión con tu inventario, si ya tienes sistema"], "bg-white"],
];

const BASE = [
  ["Se ve bien en el celular", "Es donde te va a buscar la mayoría. Lo revisamos ahí primero."],
  ["Carga rápido", "Fotos ligeras y sin adornos que estorben."],
  ["Google la entiende", "Títulos, descripciones y textos con las palabras que usa tu cliente."],
  ["Se puede mantener", "Nos encargamos de los cambios y del hosting, si así lo prefieres."],
];

const PASOS = [
  { titulo: "Platicamos", detalle: "Qué vendes, a quién y qué te preguntan siempre antes de comprar." },
  { titulo: "Propuesta por escrito", detalle: "Qué lleva la página, cuánto tarda y cuánto cuesta." },
  { titulo: "Textos y diseño", detalle: "Ordenamos la información contigo y ves cómo va a quedar." },
  { titulo: "Construcción", detalle: "La armamos, la probamos en celular y computadora, y nos dices qué ajustar." },
  { titulo: "Publicación", detalle: "La ponemos en línea y le avisamos a Google que ya existe." },
];

const PREGUNTAS = [
  ["¿Cuánto cuesta una página web?", "Depende de cuántas secciones lleve y de si vas a vender en línea. Te damos el costo por escrito antes de empezar. Se paga la mitad para arrancar y la otra mitad al entregar."],
  ["¿Cuánto tarda?", "Depende del tamaño y de qué tan pronto tengamos tus textos y fotos. La fecha de entrega va en la propuesta."],
  ["¿Qué necesitan de mí?", "Fotos de tu negocio, tu logotipo si ya lo tienes y una plática para entender qué vendes. Si no tienes textos, los escribimos contigo."],
  ["¿Voy a salir en Google?", "La dejamos preparada para que Google la lea y la muestre. El lugar no lo puede garantizar nadie. Ayuda mucho tener completo tu perfil de Google."],
  ["¿Y si ya tengo una página?", "Mándanos el enlace. La revisamos y te decimos si conviene arreglarla o hacerla de nuevo."],
  ["¿Trabajan fuera de Los Mochis?", "Sí. En Los Mochis podemos vernos en persona. Con negocios de otras ciudades trabajamos por videollamada."],
];

const enlace = "font-semibold underline underline-offset-4";

const Web = () => (
  <div className="bg-ink-0">
    <Seo
      title="Páginas web en Los Mochis, Sinaloa | CodeMaster"
      description={DESCRIPCION}
      path={PATH}
      jsonLd={datosServicio({ nombre: "Páginas web", descripcion: DESCRIPCION, path: PATH })}
    />

    <section className="contenedor portadilla grid items-center gap-[clamp(40px,6vw,72px)] lg:grid-cols-2">
      <div className="relative z-10">
        <Titulo as="h1" inmediato className="titulo-pagina">
          Páginas web que explican <span className="text-brand">lo que vendes</span>
        </Titulo>
        <p data-efecto="sube" data-inmediato="" style={{ "--i": 4 }} className="entrada mt-7 max-w-[32em] text-fg-muted">
          Hacemos páginas web y tiendas en línea para negocios de Los Mochis y todo Sinaloa. Que tu
          cliente entienda qué haces, cuánto cuesta y cómo pedirlo, sin tener que preguntarte.
        </p>
        <div data-efecto="sube" data-inmediato="" style={{ "--i": 6 }} className="mt-9 flex flex-wrap gap-3.5">
          <BotonEnlace href={WHATSAPP_URL}>Cotiza tu página</BotonEnlace>
          <BotonEnlace href="#tipos" tono="claro">
            Ver qué te conviene
          </BotonEnlace>
        </div>
      </div>
      <div className="relative flex justify-center py-3">
        <Disco inmediato className="absolute top-1/2 left-1/2 w-[min(100%,520px)] -translate-1/2" />
        <img
          src={caso.movil}
          alt={`Página web de ${caso.nombre}, vista en el celular`}
          width="390"
          height="844"
          fetchPriority="high"
          data-efecto="figura"
          data-inmediato=""
          className="relative h-auto w-[min(78%,270px)] rounded-[40px] border-10 border-ink-0"
        />
      </div>
    </section>

    <section id="tipos" className="corte bg-claro text-ink-0">
      <div className="contenedor seccion">
        <Titulo className="titulo-seccion text-balance">¿Cuál te conviene?</Titulo>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {TIPOS.map(([titulo, texto, puntos, tono], indice) => (
            <article key={titulo} data-efecto="carta" style={{ "--i": indice }} className={`tarjeta elevable ${tono}`}>
              <h3 className="subtitulo">{titulo}</h3>
              <p className="mt-4">{texto}</p>
              <ul className="lista mt-5">{puntos.map((punto) => <li key={punto}>{punto}</li>)}</ul>
            </article>
          ))}
        </div>
        <h2 className="subtitulo mt-18">Lo que llevan todas</h2>
        <dl className="mt-8">
          {BASE.map(([titulo, texto]) => (
            <div key={titulo} className="fila traza py-6.5" data-efecto="traza">
              <dt className="text-[clamp(21px,1.9vw,26px)] leading-tight font-bold">{titulo}</dt>
              <dd>{texto}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>

    <Etapas titulo="Cómo hacemos tu página" etapas={PASOS} />

    <section className="contenedor seccion grid items-center gap-[clamp(40px,6vw,72px)] lg:grid-cols-2">
      <div>
        <Titulo className="titulo-seccion text-balance">
          Una que <span className="text-brand">ya está en línea</span>
        </Titulo>
        <p data-efecto="sube" style={{ "--i": 3 }} className="entrada mt-7 text-fg-muted">
          {caso.nombre}. {caso.reto} {caso.cambio}
        </p>
        <BotonEnlace to={`/casos/${slug}`} className="mt-8">
          Ver el caso completo
        </BotonEnlace>
        <p className="mt-9 text-fg-muted">
          ¿Ya tienes página y nadie la visita? Mira{" "}
          <Link to="/servicios/marketing-digital" className={enlace}>
            marketing digital
          </Link>
          . ¿Se cae seguido? Mira{" "}
          <Link to="/servicios/hosting-cloud" className={enlace}>
            hosting y nube
          </Link>
          .
        </p>
      </div>
      <img
        {...captura(imagen)}
        sizes="(min-width: 1024px) 540px, 90vw"
        width="1707"
        height="932"
        loading="lazy"
        alt={`Página web de ${caso.nombre}, vista en computadora`}
        data-efecto="sube"
        className="h-auto w-full rounded-card border-b-8 border-brand"
      />
    </section>

    <Preguntas titulo="Antes de pedir tu página" preguntas={PREGUNTAS} />

    <Llamada
      titulo="¿Qué debería saber tu cliente antes de llamarte?"
      accion="Mandar por WhatsApp"
      texto="Escríbenos eso y de ahí sale tu página."
    />
  </div>
);

export default Web;
