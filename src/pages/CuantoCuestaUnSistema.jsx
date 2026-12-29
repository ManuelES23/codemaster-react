import { Link } from "react-router-dom";
import Articulo, { Apartado } from "../components/Articulo";
import { Bloques } from "../components/DibujosAprende";

const FACTORES = [
  ["Cuántas tareas resuelve", "quieres ventas, inventario, cobranza y facturación desde el primer día.", "arrancas con la tarea que más problemas te da."],
  ["Qué tan claras son tus reglas", "cada vendedor da descuentos a su manera y nadie lo tiene escrito.", "ya sabes quién autoriza, cuándo y con qué límite."],
  ["Cuántos tipos de usuario hay", "dueño, cajera, bodega y chofer necesitan ver y hacer cosas distintas.", "todos usan casi las mismas pantallas."],
  ["Con qué se tiene que conectar", "debe hablar con tu facturación, tu banco o tu tienda en línea.", "puede trabajar solo al principio."],
  ["Cómo está tu información hoy", "hay que juntar libretas y varios archivos de Excel que no coinciden.", "tienes una sola lista, limpia y al día."],
  ["Dónde se va a usar", "tu gente anda en la calle y a veces se queda sin internet.", "se usa en la oficina, con conexión."],
];

const DESPUES = [
  ["Dónde vive el sistema.", "El servidor o la nube se paga cada mes o cada año."],
  ["Servicios de otras empresas.", "Por ejemplo, los timbres de las facturas o el envío de mensajes."],
  ["Soporte.", "Pregunta qué cubre, hasta cuándo y qué se cobra aparte."],
  ["Cambios.", "Tu negocio va a cambiar, y el sistema con él. Aparta algo para eso."],
];

const AHORRAR = [
  ["Empieza por un solo problema.", "El que más tiempo o dinero te quita. Lo demás se agrega cuando eso ya funcione."],
  ["Separa lo que necesitas de lo que estaría bien.", "Haz dos listas. La segunda puede esperar."],
  ["Limpia tus listas antes.", "Clientes repetidos y productos que ya no vendes también cuestan trabajo."],
  ["Nombra a una persona que decida.", "Cuando opinan cinco y no decide nadie, las cosas se hacen dos veces."],
];

const COMPARAR = [
  ["¿Qué incluye y qué no?", "Pide la lista de lo que va a hacer el sistema. Lo que no está escrito, no está incluido."],
  ["¿Quién pasa mi información y capacita a mi equipo?", "Son trabajo de verdad. Si no aparecen en la propuesta, pregunta."],
  ["¿Qué pasa si pido un cambio a medio camino?", "Que te digan cómo se cobra antes de que ocurra."],
  ["¿Cuánto voy a pagar cada mes cuando ya esté listo?", "Suma eso al costo de hacerlo. Es la cuenta que sí puedes comparar."],
  ["Si dejamos de trabajar juntos, ¿con qué me quedo?", "Tu información debe poder salir completa. Pregunta también por el código, y que quede por escrito."],
];

const Lista = ({ puntos }) => (
  <ul className="lista mt-5">
    {puntos.map(([punto, detalle]) => (
      <li key={punto}>
        <strong className="font-bold">{punto}</strong> {detalle}
      </li>
    ))}
  </ul>
);

const enlace = "font-semibold underline underline-offset-4 hover:no-underline";

const CuantoCuestaUnSistema = () => (
  <Articulo
    titulo="¿Cuánto cuesta un sistema a la medida?"
    tituloSeo="¿Cuánto cuesta un sistema a la medida? | CodeMaster"
    encabezado={<>¿Cuánto cuesta un <span className="text-brand">sistema a la medida?</span></>}
    bajada="Qué sube el costo, qué lo baja y cómo comparar dos cotizaciones que no se parecen."
    descripcion="Qué hace que un sistema a la medida cueste más o menos, qué se paga después de tenerlo, cómo gastar menos y qué preguntar antes de aceptar una cotización."
    path="/aprende/cuanto-cuesta-un-sistema"
    fecha="2026-12-29"
    dibujo={<Bloques />}
    seguir={["cuatro-dudas", "nube"]}
    cierre={{
      titulo: "¿Quieres saber cuánto costaría el tuyo?",
      texto: "Cuéntanos qué problema quieres resolver primero. Te damos alcance, tiempo y costo por escrito.",
    }}
  >
    <p className="text-[clamp(21px,1.9vw,26px)] leading-normal font-medium">
      Depende de cuánto trabajo tenga que resolver. Es como construir: no cuesta lo mismo un
      cuarto que una casa, y nadie te puede dar el precio sin saber cuál de los dos quieres.
    </p>
    <p className="mt-5">
      Por eso dos negocios del mismo tamaño pueden recibir cotizaciones muy distintas. Lo que sí
      puedes saber desde hoy es qué mueve ese número, y casi todo está en tus manos.
    </p>

    <Apartado titulo="Qué sube el costo y qué lo baja">
      <dl className="mt-6 grid gap-3.5">
        {FACTORES.map(([factor, sube, baja], indice) => (
          <div key={factor} data-efecto="carta" style={{ "--lado": indice % 2 ? 1 : -1 }} className="rounded-[22px] bg-white px-6.5 py-5.5">
            <dt className="text-xl leading-snug font-bold">{factor}</dt>
            <dd className="mt-3 grid gap-x-8 gap-y-3 text-[18px] leading-[1.55] sm:grid-cols-2">
              <p>
                <strong className="font-bold text-[#c23d00]">Sube si</strong> {sube}
              </p>
              <p>
                <strong className="font-bold">Baja si</strong> {baja}
              </p>
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-8">
        El tamaño de tu empresa pesa menos de lo que parece. Un negocio de cinco personas con
        reglas enredadas puede necesitar más trabajo que uno de treinta con todo claro.
      </p>
    </Apartado>

    <Apartado titulo="Lo que se paga después">
      <p className="mt-3.5">
        Hacer el sistema es una parte. Tenerlo funcionando es otra, y conviene conocerla antes de
        firmar.
      </p>
      <Lista puntos={DESPUES} />
    </Apartado>

    <Apartado titulo="Cómo gastar menos sin quedarte corto">
      <Lista puntos={AHORRAR} />
      <p className="mt-5">
        Y revisa si ya existe. Si un programa hecho resuelve tu caso por una mensualidad, casi
        siempre te sale mejor que mandar hacer uno. En{" "}
        <Link to="/servicios/sistemas-medida" className={enlace}>
          Sistemas a la medida
        </Link>{" "}
        te decimos cuándo sí conviene y cuándo todavía no.
      </p>
    </Apartado>

    <Apartado titulo="Cómo comparar dos cotizaciones">
      <p className="mt-3.5">
        Si una cuesta la mitad que la otra, lo más probable es que no incluyan lo mismo. Haz estas
        preguntas a los dos:
      </p>
      <div className="mt-6 grid gap-3.5">
        {COMPARAR.map(([pregunta, detalle], indice) => (
          <div key={pregunta} data-efecto="carta" style={{ "--lado": indice % 2 ? 1 : -1 }} className="rounded-[22px] bg-white px-6.5 py-5.5">
            <h3 className="text-xl leading-snug font-bold">{pregunta}</h3>
            <p className="mt-1.5">{detalle}</p>
          </div>
        ))}
      </div>
      <p className="mt-8">
        Desconfía de quien te da un precio cerrado sin haber preguntado cómo trabajas. O le va a
        faltar algo, o te va a cobrar de más por si acaso.
      </p>
    </Apartado>

    <Apartado titulo="Qué tener listo antes de pedir la tuya">
      <p className="mt-3.5">
        No necesitas un documento técnico. Con esto basta para empezar: qué problema quieres
        quitarte, quiénes lo van a usar, qué usas hoy (libreta, Excel u otro programa) y para
        cuándo lo necesitas.
      </p>
      <p className="mt-5">
        En CodeMaster hacemos sistemas para negocios de Los Mochis y todo Sinaloa. Primero vemos
        cómo trabajas y después te damos alcance, tiempo y costo por escrito, antes de empezar.
      </p>
    </Apartado>
  </Articulo>
);

export default CuantoCuestaUnSistema;
