import BotonEnlace from "./BotonEnlace";
import { WHATSAPP_URL } from "../data/contacto";
import Titulo from "../motion/Titulo";

// Cierre de página: un bloque naranja con una sola acción. Sin `to`, el
// botón abre WhatsApp.
const Llamada = ({ titulo, texto, accion = "Platiquemos por WhatsApp", to }) => (
  <section className="corte corte-inverso bg-brand text-sobre-marca">
    <div className="contenedor seccion">
      <Titulo className="titulo-pagina max-w-[13em]">{titulo}</Titulo>
      <div data-efecto="sube" style={{ "--i": 3 }} className="mt-8 flex flex-wrap items-center gap-x-12 gap-y-6">
        <BotonEnlace {...(to ? { to } : { href: WHATSAPP_URL })} tono="oscuro">
          {accion}
        </BotonEnlace>
        {texto && <p className="max-w-[28em] font-semibold">{texto}</p>}
      </div>
    </div>
  </section>
);

export default Llamada;
