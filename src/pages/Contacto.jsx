import Seo from "../components/Seo";
import FormularioContacto from "../components/FormularioContacto";
import { EMAIL, TELEFONO, WHATSAPP_URL } from "../data/contacto";
import Titulo from "../motion/Titulo";

const DESPUES = [
  ["Te contestamos", "En menos de 24 horas entre semana, por WhatsApp."],
  ["Platicamos", "Una llamada o visita para entender cómo trabajas. Sin tecnicismos."],
  ["Te decimos qué conviene", "Con alcance, tiempo y costo por escrito. Si no te conviene un sistema, también te lo decimos."],
];

const Dato = ({ titulo, children }) => (
  <div data-efecto="traza" className="traza border-t-[3px] py-4 [--grosor:3px]">
    <dt className="font-bold">{titulo}</dt>
    <dd className="mt-0.5 font-semibold">{children}</dd>
  </div>
);

const Contacto = () => (
  <div className="bg-ink-0 pt-20">
    <Seo
      title="Contacto: cuéntanos cómo trabajas hoy | CodeMaster"
      description={`Escríbenos por WhatsApp al ${TELEFONO} o llena el formulario. Te contestamos en menos de 24 horas entre semana. Los Mochis, Sinaloa.`}
      path="/contacto"
    />
    <section className="bg-brand text-sobre-marca">
      <div className="contenedor seccion grid items-start gap-x-18 gap-y-12 lg:grid-cols-2">
        <div>
          <Titulo as="h1" inmediato className="titulo-pagina">Cuéntanos cómo trabajas hoy</Titulo>
          <p data-efecto="sube" data-inmediato="" style={{ "--i": 4 }} className="entrada mt-7 max-w-[32em] font-semibold">
            No necesitas saber qué sistema quieres. Con que nos digas qué te está costando trabajo,
            basta.
          </p>
          <dl className="mt-10">
            <Dato titulo="WhatsApp">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="underline">
                {TELEFONO.replace("+52 ", "")}
              </a>
            </Dato>
            <Dato titulo="Correo">
              <a href={`mailto:${EMAIL}`} className="break-all underline">
                {EMAIL}
              </a>
            </Dato>
            <Dato titulo="Horario">Lunes a viernes, de 9:00 a 18:00</Dato>
            <Dato titulo="Dónde estamos">Los Mochis, Ahome, Sinaloa</Dato>
          </dl>
        </div>
        <FormularioContacto conTema />
      </div>
    </section>

    <section className="contenedor seccion">
      <Titulo className="titulo-seccion">Qué pasa después</Titulo>
      <ol className="mt-12 grid gap-x-8 gap-y-9 md:grid-cols-3">
        {DESPUES.map(([titulo, texto], indice) => (
          <li
            key={titulo}
            data-efecto="traza"
            style={{ "--i": indice }}
            className="traza border-t-4 [--grosor:4px] [--linea:var(--color-brand)] [--paso:220ms] pt-4.5">
            <h3 className="text-2xl leading-tight font-bold">{titulo}</h3>
            <p className="mt-2 text-fg-muted">{texto}</p>
          </li>
        ))}
      </ol>
    </section>
  </div>
);

export default Contacto;
