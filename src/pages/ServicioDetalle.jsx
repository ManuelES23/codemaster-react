import { Link, useParams } from "react-router-dom";
import ICONOS from "../components/iconos";
import Seo from "../components/Seo";
import { datosServicio } from "../components/datosServicio";
import Llamada from "../components/Llamada";
import BotonEnlace from "../components/BotonEnlace";
import Etapas from "../components/Etapas";
import Preguntas from "../components/inicio/Preguntas";
import { WHATSAPP_URL } from "../data/contacto";
import { detalles } from "../data/detalles";
import { getServicioBySlug } from "../data/servicios";
import Titulo from "../motion/Titulo";
import Disco from "../motion/Disco";

const NoEncontrado = () => (
  <div className="mx-auto max-w-3xl px-4 pt-40 pb-24 text-center sm:px-6 lg:px-8">
    <Seo
      title="Servicio no encontrado | CodeMaster"
      description="El servicio que buscas no existe o cambió de nombre. Consulta el listado completo de servicios de CodeMaster."
      path="/servicios"
      noIndex
    />
    <Titulo as="h1" inmediato className="font-display text-4xl font-bold tracking-[-0.025em] text-fg">
      No encontramos ese servicio
    </Titulo>
    <p className="mt-4 text-fg-muted">
      Puede que el enlace esté mal escrito o que hayamos cambiado el nombre.
    </p>
    <Link
      to="/servicios"
      className="mt-8 inline-block boton boton-marca rounded-btn bg-marca-texto px-7 py-3.5 font-bold text-fg"
    >
      Ver todos los servicios
    </Link>
  </div>
);

const ServicioDetalle = () => {
  const { id } = useParams();
  const servicio = getServicioBySlug(id);
  const detalle = detalles[id];

  if (!servicio || !detalle) return <NoEncontrado />;

  const Icono = ICONOS[servicio.icono] ?? ICONOS.Circle;
  const path = `/servicios/${servicio.slug}`;
  const { titular, accion, senales, incluye, tituloPasos, pasos, preguntas, relacionados, cierre } = detalle;

  return (
    <div className="bg-ink-0">
      <Seo
        title={`${servicio.tituloSeo} | CodeMaster`}
        description={servicio.seo}
        path={path}
        jsonLd={datosServicio({ nombre: servicio.titulo, descripcion: servicio.seo, path })}
      />

      <section className="contenedor portadilla grid items-center gap-[clamp(40px,6vw,72px)] lg:grid-cols-[1.3fr_1fr]">
        <div className="relative z-10">
          <Titulo as="h1" inmediato className="titulo-pagina">
            {titular[0]} <span className="text-brand">{titular[1]}</span>
          </Titulo>
          <p data-efecto="sube" data-inmediato="" style={{ "--i": 4 }} className="entrada mt-7 max-w-[32em] text-fg-muted">
            {servicio.descripcion}
          </p>
          <div data-efecto="sube" data-inmediato="" style={{ "--i": 6 }} className="mt-9">
            <BotonEnlace href={WHATSAPP_URL}>{accion}</BotonEnlace>
          </div>
        </div>
        <div className="relative mx-auto grid aspect-square w-[min(62%,380px)] place-items-center lg:w-[min(100%,380px)]">
          <Disco inmediato className="absolute inset-0 w-full" />
          <Icono className="relative h-[46%] w-[46%] text-ink-0" strokeWidth={1.5} aria-hidden="true" />
        </div>
      </section>

      <section className="corte bg-claro text-ink-0">
        <div className="contenedor seccion">
          <div className="grid items-start gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div data-efecto="carta" style={{ "--lado": -1 }} className="tarjeta h-full bg-white">
              <h2 className="subtitulo">{senales.titulo}</h2>
              <ul className="lista mt-5">{senales.puntos.map((punto) => <li key={punto}>{punto}</li>)}</ul>
            </div>
            <div data-efecto="carta" style={{ "--i": 1 }} className="tarjeta h-full bg-ink-0 text-fg">
              <h2 className="subtitulo">Quizá no lo necesitas</h2>
              <p className="mt-5">{senales.ojo}</p>
            </div>
          </div>
          <Titulo className="titulo-seccion mt-18">Qué incluye</Titulo>
          <dl className="mt-9">
            {incluye.map(([titulo, texto]) => (
              <div key={titulo} className="fila traza py-6.5" data-efecto="traza">
                <dt className="text-[clamp(21px,1.9vw,26px)] leading-tight font-bold">{titulo}</dt>
                <dd>{texto}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Etapas titulo={tituloPasos} etapas={pasos} />

      <section className="contenedor seccion">
        <Titulo className="titulo-seccion">También te puede servir</Titulo>
        <ul className="mt-11 grid gap-6 md:grid-cols-2">
          {relacionados.map(([to, nombre, frase], indice) => (
            <li key={to} data-efecto="carta" style={{ "--i": indice }} className="tarjeta elevable bg-card">
              <h3 className="subtitulo">
                <Link to={to} className="underline decoration-brand decoration-3 underline-offset-6">
                  {nombre}
                </Link>
              </h3>
              <p className="mt-3 text-fg-muted">{frase}</p>
            </li>
          ))}
        </ul>
      </section>

      <Preguntas titulo="Lo que nos preguntan" preguntas={preguntas} />

      <Llamada titulo={cierre[0]} texto={cierre[1]} accion="Mandar por WhatsApp" />
    </div>
  );
};

export default ServicioDetalle;
