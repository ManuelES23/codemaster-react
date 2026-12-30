import { Link } from "react-router-dom";
import Articulo, { Apartado, Lista } from "../components/Articulo";
import CalculadoraHoras from "../components/CalculadoraHoras";
import { Reloj } from "../components/DibujosAprende";

const FUGAS = [
  ["Buscar.", "La nota, la factura, el archivo o la llave de la bodega."],
  ["Preguntar.", "“¿Ya salió el pedido?”, “¿quién quedó de llamarle?”. Se detiene el que pregunta y también el que contesta."],
  ["Repetir.", "Pasar a la computadora lo que ya estaba escrito en la libreta."],
  ["Corregir.", "El precio equivocado, el producto que no era, la dirección incompleta."],
  ["Esperar.", "A que llegue la única persona que sabe o que puede autorizar."],
];

const MEDIR = [
  ["Elige una semana normal", "Que no sea la más floja ni la de más trabajo del año."],
  ["Pide a cada quien que lo anote", "Una raya cada vez que tenga que buscar, preguntar o repetir algo, y los minutos que le tomó. Explica que no es para regañar a nadie."],
  ["Suma y pon el promedio en la calculadora", "Fíjate también en qué se repite más. Por ahí conviene empezar."],
];

const APARTE = [
  ["Clientes que se cansan de esperar.", "Preguntaron un precio y nadie les contestó."],
  ["Compras de más.", "Pediste material que sí había, pero nadie lo encontró."],
  ["Cobros que se quedan en el aire.", "Si nadie lleva la cuenta, nadie cobra a tiempo."],
];

const enlace = "font-semibold underline underline-offset-4 hover:no-underline";

const CostoDesorden = () => (
  <Articulo
    titulo="¿Cuánto te cuesta no tener orden?"
    tituloSeo="¿Cuánto te cuesta no tener orden? Calcúlalo | CodeMaster"
    encabezado={<>¿Cuánto te cuesta <span className="text-brand">no tener orden?</span></>}
    bajada="Calcula cuántas horas al año pierde tu equipo buscando, preguntando y repitiendo."
    descripcion="Calcula cuántas horas al año pierde tu equipo buscando, preguntando y repitiendo cosas. De dónde sale ese tiempo, cómo medirlo y qué arreglar primero."
    path="/aprende/cuanto-cuesta-el-desorden"
    fecha="2026-12-29"
    dibujo={<Reloj />}
    seguir={["excel-o-sistema", "costo-sistema"]}
    cierre={{
      titulo: "¿Qué es lo que más buscan en tu negocio?",
      texto: "Mándanos el número que te salió y te decimos por dónde empezaríamos.",
    }}
  >
    <p className="text-[clamp(21px,1.9vw,26px)] leading-normal font-medium">
      Más de lo que parece, porque se va de a poquito. Cinco minutos buscando una nota no se
      sienten. Media hora diaria de cada persona, todo el año, sí.
    </p>

    <CalculadoraHoras />
    <p className="mt-5">
      La cuenta es: personas por minutos, por días, por 52 semanas. No descuenta vacaciones ni días
      festivos, así que tómala como una idea del tamaño del problema y no como un dato exacto. Lo
      que escribes aquí no se guarda ni se nos envía.
    </p>

    <Apartado titulo="¿En qué se va ese tiempo?">
      <Lista puntos={FUGAS} />
    </Apartado>

    <Apartado titulo="Cómo medirlo sin adivinar">
      <ol className="mt-6 grid gap-3.5">
        {MEDIR.map(([paso, detalle], indice) => (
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
    </Apartado>

    <Apartado titulo="¿Y en dinero?">
      <p className="mt-3.5">
        Multiplica las horas por lo que te cuesta una hora de trabajo en tu negocio. Eso sí, no vas
        a recuperarlas todas: siempre habrá algo que buscar o que preguntar. Haz la cuenta otra vez
        con la mitad de los minutos y compara. Esa diferencia es una meta más realista.
      </p>
      <p className="mt-5">Y hay cosas que la calculadora no ve:</p>
      <Lista puntos={APARTE} />
    </Apartado>

    <Apartado titulo="Qué arreglar primero">
      <p className="mt-3.5">
        Empieza por lo que no cuesta. Decide un solo lugar para cada cosa, escribe quién se encarga
        de qué y deja de usar tres grupos de WhatsApp para lo mismo. Muchas veces con eso baja el
        número.
      </p>
      <p className="mt-5">
        Si llevas todo en hojas de cálculo, revisa{" "}
        <Link to="/aprende/excel-o-un-sistema" className={enlace}>
          si Excel todavía te alcanza
        </Link>
        . Y si ya ordenaste y el tiempo se sigue yendo, puede que te convenga un{" "}
        <Link to="/servicios/sistemas-medida" className={enlace}>
          sistema a la medida
        </Link>
        . Antes de decidir, mira{" "}
        <Link to="/aprende/cuanto-cuesta-un-sistema" className={enlace}>
          qué hace que cueste más o menos
        </Link>{" "}
        y compáralo con lo que pierdes hoy.
      </p>
      <p className="mt-5">
        En CodeMaster ayudamos a negocios de Los Mochis y todo Sinaloa a encontrar por dónde se les
        va el tiempo, antes de hablar de programas.
      </p>
    </Apartado>
  </Articulo>
);

export default CostoDesorden;
