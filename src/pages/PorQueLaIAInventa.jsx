import { Link } from "react-router-dom";
import Articulo, { Apartado, Lista } from "../components/Articulo";
import { Robot } from "../components/DibujosAprende";

const EJEMPLOS = [
  ["Gracias por su", "compra", "Lo ha visto miles de veces. Es muy probable que atine."],
  ["Nuestro local abre los sábados a las", "nueve", "Suena normal, pero nadie le dijo tu horario. Lo adivinó."],
];

const CUIDADO = [
  ["Datos de tu negocio.", "Precios, horarios, existencias y políticas, si no se los diste."],
  ["Números y cuentas.", "Puede sumar mal o cambiar una cifra al resumir."],
  ["Leyes, impuestos y trámites.", "Cambian, y puede mezclar reglas viejas o de otro país."],
  ["Nombres, fechas y citas.", "Puede darte un libro, una sentencia o un enlace que no existe."],
];

const PEDIR = [
  ["Dale la información", "Pega tu lista de precios o tu política y pídele que conteste solo con eso."],
  ["Dale permiso de no saber", "Escribe: “Si no está en el texto, dime no lo sé”. Ayuda, aunque no siempre hace caso."],
  ["Pídele de dónde lo sacó", "Y abre la fuente. Que ponga un enlace no quiere decir que ahí diga eso."],
  ["Revisa antes de usarlo", "Sobre todo lo que lleve un número, un nombre, una fecha o una promesa a un cliente."],
];

const USOS = [
  ["Úsala con confianza", "para ideas, borradores, mejorar un texto o resumir algo que ya leíste."],
  ["Revisa siempre", "lo que vas a mandar a un cliente, publicar o meter en tus cuentas."],
  ["No la dejes decidir sola", "en contratos, impuestos, salud, sueldos o despidos. Ahí pregunta a un profesional."],
];

const enlace = "font-semibold underline underline-offset-4 hover:no-underline";

const Fuente = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={enlace}>
    {children}
    <span className="sr-only"> (se abre en otra pestaña)</span>
  </a>
);

const PorQueLaIAInventa = () => (
  <Articulo
    titulo="¿Por qué la IA a veces inventa?"
    tituloSeo="¿Por qué la IA a veces inventa? | CodeMaster"
    encabezado={<>¿Por qué la IA <span className="text-brand">a veces inventa?</span></>}
    bajada="Por qué contesta tan segura algo que no es cierto, y cómo usarla en tu negocio sin llevarte un susto."
    descripcion="Por qué ChatGPT y otras IA contestan con seguridad cosas que no son ciertas, en qué temas tener más cuidado y cómo usarlas en tu negocio sin problemas."
    path="/aprende/por-que-la-ia-inventa"
    fecha="2026-12-30"
    dibujo={<Robot loading="eager" />}
    seguir={["nube", "excel-o-sistema"]}
    cierre={{
      titulo: "¿Quieres usar IA en tu negocio?",
      texto: "Cuéntanos para qué y te decimos si te ayuda, qué habría que revisar y qué es mejor no dejarle.",
    }}
  >
    <p className="text-[clamp(21px,1.9vw,26px)] leading-normal font-medium">
      Porque está hecha para escribir algo que suene bien, no para comprobar que sea cierto. Casi
      siempre las dos cosas coinciden. Cuando no, te contesta con la misma seguridad.
    </p>

    <Apartado titulo="Calcula qué palabra sigue">
      <p className="mt-3.5">
        Herramientas como ChatGPT, Gemini o Claude aprendieron leyendo muchísimos textos. Con eso
        calculan qué palabra sigue, luego la que sigue de esa, y así hasta terminar. Mira la
        diferencia entre estas dos frases:
      </p>
      <div className="mt-6 grid gap-3.5">
        {EJEMPLOS.map(([frase, palabra, detalle], indice) => (
          <div key={frase} data-efecto="carta" style={{ "--lado": indice % 2 ? 1 : -1 }} className="rounded-[22px] bg-white px-6.5 py-5.5">
            <p className="text-xl leading-snug font-bold">
              “{frase} <span className="text-[#c23d00] underline decoration-dashed underline-offset-6">{palabra}</span>”
            </p>
            <p className="mt-1.5">{detalle}</p>
          </div>
        ))}
      </div>
      <p className="mt-8">
        Algunas también buscan en internet o leen tus archivos antes de contestar. Eso ayuda
        mucho, pero pueden encontrar una página equivocada o entender mal una correcta.
      </p>
    </Apartado>

    <Apartado titulo="¿Y por qué no dice “no lo sé”?">
      <p className="mt-3.5">
        Imagina un examen donde dejar la pregunta en blanco vale cero y equivocarse también. Te
        conviene adivinar. Según{" "}
        <Fuente href="https://openai.com/index/why-language-models-hallucinate/">
          una explicación de OpenAI
        </Fuente>
        , la empresa que hace ChatGPT, a estos programas se les entrena y se les califica de una
        forma parecida: se premia más atinarle que reconocer una duda.
      </p>
      <p className="mt-5">
        No te está mintiendo a propósito. Tampoco se da cuenta siempre de que le falta un dato. Por
        eso el tono seguro no te dice nada sobre si la respuesta es correcta.
      </p>
    </Apartado>

    <Apartado titulo="Lo que promete tu chat te puede tocar pagarlo">
      <p className="mt-3.5">
        En Canadá, el chat automático de la aerolínea Air Canada le dijo a un cliente que podía
        pedir un descuento por luto después de comprar su boleto. La política real decía que no. El
        cliente reclamó y en 2024 un tribunal decidió que la empresa era responsable de lo que
        decía su chat, y le ordenó pagar la diferencia. Puedes leer{" "}
        <Fuente href="https://en.wikipedia.org/wiki/Moffatt_v._Air_Canada">
          el resumen del caso, en inglés
        </Fuente>
        .
      </p>
      <p className="mt-5">
        Fue en otro país y con otras leyes, pero la lección sirve en cualquier negocio: para tu
        cliente, lo que dice tu chat lo dijiste tú.
      </p>
    </Apartado>

    <Apartado titulo="Dónde tener más cuidado">
      <Lista puntos={CUIDADO} />
    </Apartado>

    <Apartado titulo="Cómo pedirle las cosas para que invente menos">
      <ol className="mt-6 grid gap-3.5">
        {PEDIR.map(([paso, detalle], indice) => (
          <li key={paso} data-efecto="carta" style={{ "--lado": indice % 2 ? 1 : -1 }} className="grid grid-cols-[40px_1fr] gap-x-2.5 rounded-[22px] bg-white px-6.5 py-5.5">
            <span className="text-[32px] leading-tight font-bold text-[#c23d00]" aria-hidden="true">
              {indice + 1}
            </span>
            <div>
              <h3 className="text-xl leading-snug font-bold">{paso}</h3>
              <p className="mt-1.5">{detalle}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-8">
        Y cuida lo que le pegas. No pongas contraseñas, datos de tus clientes ni información de tu
        personal sin revisar antes qué hace esa herramienta con lo que escribes.
      </p>
    </Apartado>

    <Apartado titulo="Entonces, ¿la uso o no?">
      <p className="mt-3.5">
        Sí. Trátala como a un ayudante nuevo: rápido y con ganas, pero que no conoce tu negocio y a
        veces contesta por no quedarse callado.
      </p>
      <Lista puntos={USOS} />
      <p className="mt-5">
        En CodeMaster también la usamos, y una persona revisa lo que entrega. Si quieres ponerla a
        trabajar en tu negocio, en Los Mochis o en cualquier parte de Sinaloa, en{" "}
        <Link to="/servicios/consultoria-it" className={enlace}>
          una consultoría
        </Link>{" "}
        vemos contigo en qué te ayuda y en qué no.
      </p>
    </Apartado>
  </Articulo>
);

export default PorQueLaIAInventa;
