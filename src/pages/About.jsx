import Seo from "../components/Seo";
import BotonEnlace from "../components/BotonEnlace";
import Pieza from "../components/Pieza";
import Encaje from "../motion/Encaje";
import { WHATSAPP_URL } from "../data/contacto";
import Titulo from "../motion/Titulo";

const CREENCIAS = [
  ["La IA ayuda, pero no decide", "La usamos todos los días. Entender tu negocio y decidir qué construir sigue siendo trabajo de personas.", "lg:mr-[18%]", "lg:-rotate-1"],
  ["Un sistema que nadie usa no sirve", "Capacitar y arrancar por etapas es parte del proyecto, no un extra.", "[--lado:1] lg:ml-[18%]", "lg:rotate-[0.8deg]"],
  ["El costo se habla al principio", "Alcance, tiempo y precio por escrito antes de escribir una línea de código.", "lg:mr-[12%] lg:ml-[6%]", "lg:-rotate-[0.7deg]"],
];

const About = () => (
  <div className="bg-ink-0">
    <Seo
      title="Quiénes somos, en Los Mochis, Sinaloa | CodeMaster"
      description="CodeMaster, de Los Mochis, Sinaloa. Sistemas a la medida y marketing digital para negocios. Primero entendemos tu proceso, después programamos."
      path="/nosotros"
    />

    <section className="grid pt-20 lg:grid-cols-2">
      <div className="flex items-center px-[clamp(20px,5vw,72px)] py-[clamp(40px,7vw,112px)] lg:justify-end">
        <div className="w-full max-w-[560px]">
          <Titulo as="h1" inmediato className="titulo-pagina">
            Primero escuchamos, <span className="text-brand">luego programamos</span>
          </Titulo>
          <p data-efecto="sube" data-inmediato="" style={{ "--i": 4 }} className="entrada mt-7 text-fg-muted">
            Somos CodeMaster, de Los Mochis, Sinaloa. Hacemos sistemas a la medida y marketing
            digital para negocios de aquí y de donde haga falta.
          </p>
        </div>
      </div>
      {/* Espacio para la foto de Manuel o del equipo; mientras, el isotipo. */}
      <div className="grid min-h-80 place-items-center border-t-12 border-brand bg-card lg:min-h-[clamp(380px,46vw,640px)] lg:border-t-0 lg:border-l-12">
        <div data-efecto="isotipo" className="relative aspect-[102/120] h-52 text-brand lg:h-80">
          <Pieza lado="izquierda" className="absolute inset-0 h-full w-full overflow-visible" />
          <Pieza lado="derecha" className="absolute inset-0 h-full w-full overflow-visible" />
        </div>
      </div>
    </section>

    <section className="corte bg-claro text-ink-0">
      <div className="contenedor seccion grid items-start gap-x-18 gap-y-10 lg:grid-cols-2">
        <Titulo className="titulo-seccion text-balance">Por qué trabajamos así</Titulo>
        <div className="entrada grid gap-5.5">
          <p data-efecto="sube">
            Soy Manuel, arquitecto de software. He visto sistemas bien programados quedarse sin
            usar. El código funcionaba. Lo que faltó fue preguntarle a la gente cómo trabajaba y
            acompañarla en el cambio.
          </p>
          <p data-efecto="sube">
            Por eso en CodeMaster no empezamos por la computadora. Empezamos por el proceso: qué
            pasa desde que llega un cliente hasta que se le entrega, quién hace cada cosa y dónde se
            atora.
          </p>
          <p data-efecto="sube">
            Después construimos. Y cuando el sistema está listo, seguimos ahí hasta que tu equipo lo
            use.
          </p>
          <p data-efecto="sube" className="font-bold">Manuel, fundador de CodeMaster</p>
        </div>
      </div>
    </section>

    <section className="corte corte-inverso overflow-x-clip bg-brand text-sobre-marca">
      <div className="contenedor seccion">
        <Titulo className="titulo-seccion">Lo que creemos</Titulo>
        <div className="mt-12 grid gap-6">
          {CREENCIAS.map(([titulo, texto, lugar, giro]) => (
            <Encaje key={titulo} className={lugar}>
              <div className={`rounded-[28px] bg-ink-0 p-[clamp(26px,3vw,38px)] text-fg ${giro}`}>
                <h3 className="subtitulo">{titulo}</h3>
                <p className="mt-2.5 text-fg-muted">{texto}</p>
              </div>
            </Encaje>
          ))}
        </div>
      </div>
    </section>

    <section className="corte bg-claro text-ink-0">
      <div className="contenedor seccion grid items-start gap-x-18 gap-y-8 lg:grid-cols-2">
        <Titulo className="titulo-seccion text-balance">Ven a contarnos, o vamos nosotros</Titulo>
        <div>
          <p data-efecto="sube" style={{ "--i": 3 }} className="entrada">
            Estamos en Los Mochis, Ahome, Sinaloa. Atendemos de lunes a viernes, de 9:00 a 18:00. Si
            tu negocio está en otra ciudad, trabajamos por videollamada.
          </p>
          <div data-efecto="sube" style={{ "--i": 4 }} className="mt-7 flex flex-wrap gap-3.5">
            <BotonEnlace href={WHATSAPP_URL}>Platiquemos por WhatsApp</BotonEnlace>
            <BotonEnlace to="/contacto" tono="oscuro">
              Ver contacto
            </BotonEnlace>
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default About;
