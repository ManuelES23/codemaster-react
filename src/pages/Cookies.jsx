import { Cookie } from "lucide-react";
import Seo from "../components/Seo";
import { EMAIL, TELEFONO } from "../data/contacto";

const enlace = "text-brand underline hover:text-fg";

// Si algún día se agrega analítica, publicidad u otro servicio que guarde
// datos en el navegador, esta página y la de privacidad tienen que decirlo.
const APARTADOS = [
  [
    "1. Qué son las cookies",
    "Son archivos pequeños que un sitio guarda en tu computadora o celular para recordar algo de tu visita, como tu idioma o si ya iniciaste sesión.",
  ],
  [
    "2. Qué usa este sitio",
    "El sitio de CodeMaster no usa cookies. Tampoco carga herramientas de análisis, publicidad ni tipografías de otras empresas.",
  ],
  [
    "3. Cuando sales a otro sitio",
    <>
      Los botones de WhatsApp y los enlaces a los sitios de nuestros clientes te llevan fuera de esta
      página. Ahí aplican las reglas de cada sitio. Puedes consultar la{" "}
      <a
        href="https://www.whatsapp.com/legal/privacy-policy"
        target="_blank"
        rel="noopener noreferrer"
        className={enlace}
      >
        política de privacidad de WhatsApp
      </a>
      .
    </>,
  ],
  [
    "4. Si esto cambia",
    "Si más adelante usamos cookies, actualizaremos esta página antes y te pediremos permiso cuando haga falta.",
  ],
  [
    "5. Contacto",
    <>
      ¿Tienes dudas? Escríbenos a{" "}
      <a href={`mailto:${EMAIL}`} className={enlace}>
        {EMAIL}
      </a>{" "}
      o llámanos al{" "}
      <a href={`tel:${TELEFONO.replaceAll(" ", "")}`} className={enlace}>
        {TELEFONO}
      </a>
      .
    </>,
  ],
];

const Cookies = () => (
  <div className="min-h-screen bg-ink-0 text-fg">
    <Seo
      title="Política de Cookies | CodeMaster"
      description="El sitio de CodeMaster no usa cookies ni herramientas de seguimiento. Aquí te explicamos qué significa y qué pasa cuando sales a WhatsApp."
      path="/cookies"
    />
    <section className="bg-linear-to-b from-brand/20 to-transparent px-4 pt-28 pb-14 text-center sm:px-6 md:pt-36 md:pb-20">
      <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand/30 px-4 py-2 text-sm font-medium">
        <Cookie className="h-5 w-5 text-brand" aria-hidden="true" />
        Última actualización: 28 de diciembre de 2026
      </p>
      <h1 className="mb-6 text-4xl font-bold tracking-[-0.02em] md:text-5xl">Política de cookies</h1>
      <p className="mx-auto max-w-3xl text-xl text-fg-muted">Este sitio no usa cookies.</p>
    </section>
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      {APARTADOS.map(([titulo, texto]) => (
        <section key={titulo} className="mb-8 rounded-card border border-card-border bg-card p-8">
          <h2 className="mb-4 text-2xl font-medium">{titulo}</h2>
          <p className="leading-relaxed text-fg-muted">{texto}</p>
        </section>
      ))}
    </div>
  </div>
);

export default Cookies;
