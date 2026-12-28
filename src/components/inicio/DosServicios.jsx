import { Link } from "react-router-dom";
import BotonEnlace from "../BotonEnlace";
import Titulo from "../../motion/Titulo";

const DosServicios = () => (
  <section id="servicios" className="contenedor seccion">
    <Titulo className="titulo-seccion max-w-[15em] text-balance">
      Que trabajes en orden y que <span className="text-brand">te encuentren</span>
    </Titulo>
    <div className="mt-12 grid gap-6 lg:grid-cols-[1.9fr_1fr]">
      <article data-efecto="carta" style={{ "--lado": -1 }} className="elevable grid overflow-hidden rounded-panel bg-card md:grid-cols-[1.15fr_1fr]">
        <div className="order-2 flex flex-col gap-4.5 p-[clamp(28px,3.4vw,44px)] md:order-1">
          <h3 className="subtitulo">
            <Link to="/servicios/sistemas-medida" className="hover:underline">
              Sistemas a la medida
            </Link>
          </h3>
          <p className="text-fg-muted">Un sistema que sigue tu forma de trabajar, no al revés.</p>
          <ul className="grid list-disc gap-2 pl-5 text-fg-muted">
            <li>Ventas, inventario y cobranza</li>
            <li>Órdenes, entregas y personal</li>
            <li>Reportes para decidir a tiempo</li>
          </ul>
          <BotonEnlace to="/servicios/sistemas-medida" className="mt-auto self-start">
            Conoce los sistemas
          </BotonEnlace>
        </div>
        <div data-efecto="cortina" className="order-1 h-[clamp(300px,34vw,460px)] md:order-2 md:h-full md:min-h-[clamp(300px,34vw,460px)]">
        <img
          src="/img/inicio/bodega-tableta.jpg"
          alt="Trabajador de bodega con chaleco naranja revisa una tableta"
          width="900"
          height="1200"
          loading="lazy"
          className="h-full w-full object-cover object-[50%_30%]"
        />
        </div>
      </article>
      <article
        id="marketing"
        data-efecto="carta"
        style={{ "--i": 1 }}
        className="elevable flex flex-col gap-4.5 rounded-panel bg-claro p-[clamp(28px,3.4vw,44px)] text-ink-0"
      >
        <h3 className="subtitulo">
          <Link to="/servicios/marketing-digital" className="hover:underline">
            Marketing digital
          </Link>
        </h3>
        <p>Que te encuentren en Google Maps, en redes y en tu propio sitio.</p>
        <ul className="grid list-disc gap-2 pl-5">
          <li>Redes sociales</li>
          <li>Perfil de Google</li>
          <li>
            <Link to="/servicios/desarrollo-web" className="underline underline-offset-4">
              Página web
            </Link>
          </li>
        </ul>
        <BotonEnlace to="/servicios/marketing-digital" tono="oscuro" className="mt-auto self-start">
          Conoce el servicio
        </BotonEnlace>
      </article>
    </div>
  </section>
);

export default DosServicios;
