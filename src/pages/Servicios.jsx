import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import BotonEnlace from "../components/BotonEnlace";
import { WHATSAPP_URL } from "../data/contacto";
import Titulo from "../motion/Titulo";

const OTROS = [
  ["hosting-cloud", "Hosting y nube", "Que tu página o tu sistema esté siempre disponible.", "Hosting web, servidores en la nube, respaldos y cambio desde tu proveedor actual."],
  ["licencias-microsoft", "Licencias Microsoft", "Licencias oficiales, para empresas y particulares.", "Microsoft 365, Windows y Azure, con ayuda para instalarlas."],
  ["consultoria-it", "Consultoría", "Alguien que revise lo que ya tienes antes de comprar más.", "Revisión de equipos y programas, seguridad y un plan de qué arreglar primero."],
  ["diseno-grafico", "Diseño gráfico", "Que tu negocio se reconozca en todos lados.", "Logotipo, identidad y material impreso o para redes."],
];

const enlace = "font-bold underline underline-offset-4";

const Servicios = () => (
  <div className="bg-ink-0">
    <Seo
      title="Hosting, licencias y diseño en Los Mochis | CodeMaster"
      description="Hosting y nube, licencias Microsoft, consultoría y diseño gráfico. Servicios que acompañan a un sistema o a una página, también por separado."
      path="/servicios"
    />
    <section className="contenedor portadilla">
      <Titulo as="h1" inmediato className="titulo-pagina max-w-[13em]">
        Lo demás que <span className="text-brand">también resolvemos</span>
      </Titulo>
      <p data-efecto="sube" data-inmediato="" style={{ "--i": 4 }} className="entrada mt-7 max-w-[32em] text-fg-muted">
        Servicios para negocios de Los Mochis que acompañan a un sistema o a una página. También los
        puedes pedir por separado.
      </p>
    </section>

    <section className="corte bg-claro text-ink-0">
      <div className="contenedor seccion">
        {OTROS.map(([slug, titulo, frase, detalle]) => (
          <article key={slug} className="fila traza py-9" data-efecto="traza">
            <h2 className="subtitulo">
              <Link to={`/servicios/${slug}`} className="hover:underline">
                {titulo}
              </Link>
            </h2>
            <div>
              <p className="font-semibold">{frase}</p>
              <p className="mt-2.5">{detalle}</p>
            </div>
          </article>
        ))}
        <div data-efecto="traza" className="traza border-t-2 pt-10">
          <BotonEnlace href={WHATSAPP_URL} tono="oscuro">
            Pregunta por un servicio
          </BotonEnlace>
        </div>
      </div>
    </section>

    <section className="contenedor seccion">
      <Titulo className="titulo-seccion max-w-[14em] text-balance">¿Buscabas uno de los principales?</Titulo>
      <div className="mt-11 grid gap-6 md:grid-cols-2">
        <div data-efecto="carta" style={{ "--lado": -1 }} className="tarjeta elevable bg-brand text-sobre-marca">
          <h3 className="subtitulo">Sistemas a la medida</h3>
          <p className="texto-marca mt-3 mb-6.5">
            También{" "}
            <Link to="/servicios/apps-moviles" className={enlace}>
              aplicaciones para celular
            </Link>
            .
          </p>
          <BotonEnlace to="/servicios/sistemas-medida" tono="oscuro">
            Ver sistemas
          </BotonEnlace>
        </div>
        <div data-efecto="carta" style={{ "--i": 1 }} className="tarjeta elevable bg-claro text-ink-0">
          <h3 className="subtitulo">Marketing digital</h3>
          <p className="mt-3 mb-6.5">
            También{" "}
            <Link to="/servicios/desarrollo-web" className={enlace}>
              páginas web y tiendas en línea
            </Link>
            .
          </p>
          <BotonEnlace to="/servicios/marketing-digital" tono="oscuro">
            Ver marketing
          </BotonEnlace>
        </div>
      </div>
    </section>
  </div>
);

export default Servicios;
