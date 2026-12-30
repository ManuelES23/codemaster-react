import { Link } from "react-router-dom";
import Articulo, { Apartado, Lista } from "../components/Articulo";
import { Hoja } from "../components/DibujosAprende";

const BASTA = [
  ["Lo usan una o dos personas.", "Y las dos saben qué se puede mover y qué no."],
  ["Lo consultas de vez en cuando.", "Un presupuesto, una lista de precios o las cuentas del mes."],
  ["Un error se nota y se corrige rápido.", "Nadie se queda sin su pedido ni sin su pago."],
];

const SENALES = [
  ["Hay varias versiones del mismo archivo.", "“Inventario final”, “final 2” y “el bueno”. Antes de trabajar hay que averiguar cuál sirve."],
  ["Capturan lo mismo dos veces.", "La venta se anota en una hoja, luego en la de cobranza y luego en la de inventario."],
  ["Una sola persona le entiende.", "Si se enferma o se va, nadie se atreve a tocar las fórmulas."],
  ["Todos pueden ver todo.", "Para que alguien consulte un precio, también le enseñas los costos y los sueldos."],
  ["No sabes quién cambió un dato.", "Aparece un número distinto y nadie recuerda haberlo movido."],
  ["Te enteras tarde.", "Que faltaba material o que un cliente debía lo descubres cuando alguien abre el archivo."],
];

const DIFERENCIAS = [
  ["Registrar una venta", "la anotas, y luego alguien descuenta el inventario.", "la registras una vez y el inventario se mueve solo."],
  ["Cuidar quién ve qué", "puedes proteger hojas, pero es fácil compartir de más.", "cada persona entra con su cuenta y ve lo que le toca."],
  ["Enterarte de un pendiente", "tienes que acordarte de revisar.", "te puede avisar antes de que se pase la fecha."],
  ["Cambiar algo", "agregas una columna tú mismo, en un momento.", "hay que pedirlo y puede costar. Aquí gana Excel."],
];

const ORDENAR = [
  ["Deja un solo archivo.", "Guárdalo en la nube, para que todos abran el mismo, y archiva las versiones viejas."],
  ["Escribe todo igual.", "“Ferretería López” y “Ferr. Lopez” son dos clientes para la computadora."],
  ["Un dato por columna.", "El nombre en una, el teléfono en otra y la fecha en otra."],
  ["Nombra a un responsable.", "Los demás consultan o capturan, pero solo una persona cambia la estructura."],
  ["Haz un respaldo.", "Guarda una copia en otro lugar y revisa que sí se pueda abrir."],
];

const enlace = "font-semibold underline underline-offset-4 hover:no-underline";

const ExcelOSistema = () => (
  <Articulo
    titulo="¿Excel o un sistema?"
    tituloSeo="¿Excel o un sistema? Cuándo cambiar | CodeMaster"
    encabezado={<>¿Excel o <span className="text-brand">un sistema?</span></>}
    bajada="Cuándo te basta con tu hoja de cálculo y cómo saber que ya te quedó chica."
    descripcion="Cuándo te basta con Excel para llevar tu negocio, seis señales de que ya te quedó chico, qué cambia con un sistema y cómo ordenar tus hojas antes de cambiar."
    path="/aprende/excel-o-un-sistema"
    fecha="2026-12-29"
    dibujo={<Hoja />}
    seguir={["costo-sistema", "costo-desorden"]}
    cierre={{
      titulo: "¿Cuál es el archivo que nadie se atreve a tocar?",
      texto: "Cuéntanos para qué lo usas y te decimos si conviene ordenarlo o cambiarlo.",
    }}
  >
    <p className="text-[clamp(21px,1.9vw,26px)] leading-normal font-medium">
      Si Excel te funciona, quédate con Excel. Ya lo conoces y sirve para más de lo que parece. El
      problema empieza cuando todo tu negocio depende de un archivo.
    </p>

    <Apartado titulo="Excel te basta si…">
      <Lista puntos={BASTA} />
      <p className="mt-5">
        Si ese es tu caso, no gastes en un sistema. Más abajo te decimos cómo ordenar tus hojas
        para que te duren más.
      </p>
    </Apartado>

    <Apartado titulo="Seis señales de que ya te quedó chico">
      <div className="mt-6 grid gap-3.5">
        {SENALES.map(([senal, detalle], indice) => (
          <div key={senal} data-efecto="carta" style={{ "--lado": indice % 2 ? 1 : -1 }} className="rounded-[22px] bg-white px-6.5 py-5.5">
            <h3 className="text-xl leading-snug font-bold">{senal}</h3>
            <p className="mt-1.5">{detalle}</p>
          </div>
        ))}
      </div>
      <p className="mt-8">
        Una sola señal muchas veces se arregla ordenando el archivo. Si reconoces tres o más, ya
        vale la pena revisar otras opciones.
      </p>
    </Apartado>

    <Apartado titulo="Qué cambia en el día a día">
      <dl className="mt-6 grid gap-3.5">
        {DIFERENCIAS.map(([tarea, excel, sistema], indice) => (
          <div key={tarea} data-efecto="carta" style={{ "--lado": indice % 2 ? 1 : -1 }} className="rounded-[22px] bg-white px-6.5 py-5.5">
            <dt className="text-xl leading-snug font-bold">{tarea}</dt>
            <dd className="mt-3 grid gap-x-8 gap-y-3 text-[18px] leading-[1.55] sm:grid-cols-2">
              <p>
                <strong className="font-bold">En Excel</strong> {excel}
              </p>
              <p>
                <strong className="font-bold text-[#c23d00]">En un sistema</strong> {sistema}
              </p>
            </dd>
          </div>
        ))}
      </dl>
    </Apartado>

    <Apartado titulo="Antes de cambiar, ordena lo que tienes">
      <p className="mt-3.5">
        Un sistema no arregla información desordenada, solo la muestra más rápido. Esto te sirve
        aunque decidas quedarte con Excel:
      </p>
      <Lista puntos={ORDENAR} />
      <p className="mt-5">
        Si después pasas a un sistema, este trabajo ya está hecho y ayuda a{" "}
        <Link to="/aprende/cuanto-cuesta-un-sistema" className={enlace}>
          bajar lo que cuesta
        </Link>
        .
      </p>
    </Apartado>

    <Apartado titulo="No tienes que cambiar todo de golpe">
      <p className="mt-3.5">
        Pasa primero lo que más problemas te da, por ejemplo el inventario o la cobranza, y deja lo
        demás como está. Muchos negocios usan un sistema para el trabajo diario y Excel para hacer
        cuentas aparte. Por eso conviene pedir que el sistema te deje bajar tu información a Excel.
      </p>
      <p className="mt-5">
        Tampoco tiene que ser un sistema nuevo. Primero busca un programa ya hecho que resuelva tu
        caso. Si ninguno se adapta a tu forma de trabajar, entonces piensa en uno hecho{" "}
        <Link to="/servicios/sistemas-medida" className={enlace}>
          a la medida
        </Link>
        . En CodeMaster los hacemos para negocios de Los Mochis y todo Sinaloa, y si todavía no te
        conviene, también te lo decimos.
      </p>
    </Apartado>
  </Articulo>
);

export default ExcelOSistema;
