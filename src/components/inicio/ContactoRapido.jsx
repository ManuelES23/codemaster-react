import BotonEnlace from "../BotonEnlace";
import FormularioContacto from "../FormularioContacto";
import { TELEFONO, WHATSAPP_URL } from "../../data/contacto";
import Titulo from "../../motion/Titulo";

const ContactoRapido = () => (
  <section id="contacto" className="corte corte-inverso bg-brand text-sobre-marca">
    <div className="contenedor seccion grid items-center gap-x-18 gap-y-12 lg:grid-cols-2">
      <div>
        <Titulo className="titulo-pagina">Cuéntanos cómo trabajas hoy</Titulo>
        <p data-efecto="sube" style={{ "--i": 3 }} className="entrada mt-6 font-semibold">
          Con eso basta para empezar. Si no te conviene un sistema, también te lo decimos.
        </p>
        <BotonEnlace href={WHATSAPP_URL} tono="oscuro" className="mt-8">
          WhatsApp {TELEFONO.replace("+52 ", "")}
        </BotonEnlace>
      </div>
      <FormularioContacto />
    </div>
  </section>
);

export default ContactoRapido;
