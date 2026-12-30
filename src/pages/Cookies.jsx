import PaginaLegal, { Clausula, enlaceLegal } from "../components/PaginaLegal";
import { EMAIL, TELEFONO } from "../data/contacto";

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
        className={enlaceLegal}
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
      <a href={`mailto:${EMAIL}`} className={enlaceLegal}>
        {EMAIL}
      </a>{" "}
      o llámanos al{" "}
      <a href={`tel:${TELEFONO.replaceAll(" ", "")}`} className={enlaceLegal}>
        {TELEFONO}
      </a>
      .
    </>,
  ],
];

const Cookies = () => (
  <PaginaLegal
    tituloSeo="Política de Cookies | CodeMaster"
    descripcion="El sitio de CodeMaster no usa cookies ni herramientas de seguimiento. Aquí te explicamos qué significa y qué pasa cuando sales a WhatsApp."
    path="/cookies"
    encabezado={<>Política de <span className="text-brand">cookies</span></>}
    bajada="Este sitio no usa cookies."
    fecha="28 de diciembre de 2026"
  >
    {APARTADOS.map(([titulo, texto]) => (
      <Clausula key={titulo} titulo={titulo}>
        <p>{texto}</p>
      </Clausula>
    ))}
  </PaginaLegal>
);

export default Cookies;
