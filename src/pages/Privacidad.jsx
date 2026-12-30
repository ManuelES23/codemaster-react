import { Link } from "react-router-dom";
import PaginaLegal, { Clausula, enlaceLegal } from "../components/PaginaLegal";

const Privacidad = () => (
  <PaginaLegal
    tituloSeo="Aviso de privacidad | CodeMaster"
    descripcion="Conoce cómo CodeMaster recopila, usa y protege tus datos personales al navegar y contactarnos."
    path="/privacidad"
    encabezado={<>Aviso de <span className="text-brand">privacidad</span></>}
    bajada="En CodeMaster nos comprometemos a proteger tu privacidad y tus datos personales."
    fecha="30 de diciembre de 2026"
  >
    <Clausula titulo="1. Información que recopilamos">
      <p>En CodeMaster recopilamos la siguiente información:</p>
      <ul className="lista">
        <li>
          <strong>Información de contacto:</strong> Nombre, número de WhatsApp,
          el tema que elijas y lo que nos escribas en el formulario
          de contacto.
        </li>
        <li>
          <strong>Información técnica:</strong> Dirección IP, tipo
          de navegador y páginas solicitadas, que registra el
          servidor donde está alojado el sitio.
        </li>
        <li>
          <strong>Información de proyectos:</strong> Detalles sobre
          los servicios solicitados y requisitos específicos de tu
          proyecto.
        </li>
      </ul>
    </Clausula>

    <Clausula titulo="2. Cómo utilizamos tu información">
      <p>Utilizamos la información recopilada para:</p>
      <ul className="lista">
        <li>
          Responder a tus consultas y solicitudes de servicios
        </li>
        <li>
          Proporcionar cotizaciones y propuestas personalizadas
        </li>
        <li>Desarrollar y entregar los proyectos contratados</li>
        <li>Mejorar nuestros servicios y experiencia de usuario</li>
        <li>Enviar comunicaciones relacionadas con tu proyecto</li>
        <li>Cumplir con obligaciones legales y fiscales</li>
      </ul>
    </Clausula>

    <Clausula titulo="3. Protección de tus datos">
      <p>
        Implementamos medidas de seguridad técnicas y organizativas
        para proteger tus datos personales:
      </p>
      <ul className="lista">
        <li>Encriptación SSL/TLS en todas las comunicaciones</li>
        <li>
          Servidores seguros con certificados de seguridad
          actualizados
        </li>
        <li>
          Acceso restringido a datos personales solo a personal
          autorizado
        </li>
        <li>Copias de seguridad regulares de la información</li>
        <li>Monitoreo continuo de sistemas de seguridad</li>
        <li>
          Cumplimiento con estándares internacionales de protección
          de datos
        </li>
      </ul>
    </Clausula>

    <Clausula titulo="4. Compartir información">
      <p>
        No vendemos, alquilamos ni compartimos tu información personal
        con terceros, excepto en los siguientes casos:
      </p>
      <ul className="lista">
        <li>
          <strong>Proveedores de servicios:</strong> Compartimos
          información con proveedores que nos ayudan a operar nuestro
          negocio. Netlify aloja este sitio y recibe lo que envías en
          el formulario.
        </li>
        <li>
          <strong>Requisitos legales:</strong> Podemos divulgar
          información cuando sea requerido por ley o para proteger
          nuestros derechos.
        </li>
        <li>
          <strong>Transferencia de negocio:</strong> En caso de fusión,
          adquisición o venta de activos, tu información puede ser
          transferida.
        </li>
      </ul>
    </Clausula>

    <Clausula titulo="5. Tus derechos (LFPDPPP - México)">
      <p>
        De acuerdo con la Ley Federal de Protección de Datos Personales
        en Posesión de los Particulares (LFPDPPP), tienes derecho a:
      </p>
      <ul className="lista">
        <li>
          <strong>Acceso (ARCO):</strong> Conocer qué datos personales
          tenemos sobre ti
        </li>
        <li>
          <strong>Rectificación:</strong> Solicitar la corrección de
          datos incorrectos o incompletos
        </li>
        <li>
          <strong>Cancelación:</strong> Solicitar la eliminación de tus
          datos personales
        </li>
        <li>
          <strong>Oposición:</strong> Oponerte al tratamiento de tus
          datos para fines específicos
        </li>
        <li>
          <strong>Revocación del consentimiento:</strong> Retirar tu
          consentimiento en cualquier momento
        </li>
        <li>
          <strong>Limitación de uso:</strong> Solicitar que limitemos el
          uso de tus datos
        </li>
      </ul>
      <p>
        Para ejercer estos derechos, contáctanos en:{" "}
        <a
          href="mailto:manuel@codemaster.com.mx"
          className={enlaceLegal}
        >
          manuel@codemaster.com.mx
        </a>
      </p>
    </Clausula>

    <Clausula titulo="6. Cookies y tecnologías similares">
      <p>
        Este sitio no usa cookies. Lo explicamos en nuestra{" "}
        <Link
          to="/cookies"
          className={enlaceLegal}
        >
          Política de cookies
        </Link>
        .
      </p>
    </Clausula>

    <Clausula titulo="7. Retención de datos">
      <p>
        Conservamos tus datos personales durante el tiempo necesario
        para:
      </p>
      <ul className="lista">
        <li>Cumplir con los fines para los que fueron recopilados</li>
        <li>
          Cumplir con obligaciones legales y fiscales (mínimo 5 años
          según legislación mexicana)
        </li>
        <li>Resolver disputas y hacer cumplir nuestros acuerdos</li>
      </ul>
      <p>
        Una vez que los datos ya no sean necesarios, serán eliminados o
        anonimizados de forma segura.
      </p>
    </Clausula>

    <Clausula titulo="8. Menores de edad">
      <p>
        Nuestros servicios no están dirigidos a menores de 18 años. No
        recopilamos intencionalmente información personal de menores. Si
        eres padre o tutor y crees que tu hijo nos ha proporcionado
        información personal, contáctanos para eliminarla.
      </p>
    </Clausula>

    <Clausula titulo="9. Cambios a este aviso">
      <p>
        Podemos actualizar este aviso de privacidad ocasionalmente.
        Te notificaremos sobre cambios significativos publicando el
        nuevo aviso en esta página y actualizando la fecha de "última
        actualización".
      </p>
    </Clausula>

    <Clausula titulo="10. Contacto">
      <p>
        Si tienes preguntas sobre este aviso de privacidad o deseas
        ejercer tus derechos ARCO, contáctanos:
      </p>
      <p>
        <strong>CodeMaster</strong>
      </p>
      <p>
        Email:{" "}
        <a
          href="mailto:manuel@codemaster.com.mx"
          className={enlaceLegal}
        >
          manuel@codemaster.com.mx
        </a>
      </p>
      <p>
        Teléfono:{" "}
        <a
          href="tel:+526682361072"
          className={enlaceLegal}
        >
          +52 668 236 1072
        </a>
      </p>
      <p>Ubicación: Los Mochis, Ahome, Sinaloa, México</p>
    </Clausula>
  </PaginaLegal>
);

export default Privacidad;
