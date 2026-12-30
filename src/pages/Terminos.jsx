import PaginaLegal, { Clausula, enlaceLegal } from "../components/PaginaLegal";

const Terminos = () => (
  <PaginaLegal
    tituloSeo="Términos y Condiciones | CodeMaster"
    descripcion="Términos y condiciones de uso de los servicios de desarrollo web, apps y soluciones digitales de CodeMaster."
    path="/terminos"
    encabezado={<>Términos y <span className="text-brand">condiciones</span></>}
    bajada="Condiciones generales de uso y contratación de servicios de CodeMaster."
    fecha="18 de diciembre de 2025"
  >
    <Clausula titulo="1. Aceptación de los términos">
      <p>
        Al acceder y utilizar el sitio web{" "}
        <strong>codemaster.com.mx</strong> y contratar nuestros
        servicios, aceptas estar legalmente vinculado por estos
        Términos y Condiciones. Si no estás de acuerdo con alguno de
        estos términos, no utilices nuestros servicios.
      </p>
      <p>
        Estos términos constituyen un acuerdo legal entre tú (el
        "Cliente") y CodeMaster (el "Proveedor").
      </p>
    </Clausula>

    <Clausula titulo="2. Servicios ofrecidos">
      <p>CodeMaster ofrece los siguientes servicios:</p>
      <ul className="lista">
        <li>
          Desarrollo de sitios web y aplicaciones web personalizadas
        </li>
        <li>Desarrollo de aplicaciones móviles (iOS y Android)</li>
        <li>Gestión de redes sociales y marketing digital</li>
        <li>Desarrollo de sistemas a medida</li>
        <li>Licencias de Microsoft (Office 365, Azure, etc.)</li>
        <li>Consultoría IT y soluciones tecnológicas</li>
        <li>Diseño gráfico y branding</li>
        <li>Servicios de hosting y cloud</li>
      </ul>
      <p>
        Los detalles específicos de cada proyecto se acordarán
        mediante cotización y contrato individual.
      </p>
    </Clausula>

    <Clausula titulo="3. Proceso de contratación">
      <p>
        <strong>3.1 Cotización:</strong> El proceso inicia con una
        solicitud de cotización donde el Cliente proporciona detalles
        del proyecto requerido.
      </p>
      <p>
        <strong>3.2 Propuesta:</strong> CodeMaster elaborará una
        propuesta detallada incluyendo alcance, tiempos de entrega y
        costos.
      </p>
      <p>
        <strong>3.3 Aceptación:</strong> La aceptación de la propuesta
        por parte del Cliente constituye un acuerdo vinculante.
      </p>
      <p>
        <strong>3.4 Anticipo:</strong> Se requiere un anticipo del 50%
        del valor total del proyecto para iniciar el desarrollo.
      </p>
      <p>
        <strong>3.5 Desarrollo:</strong> CodeMaster desarrollará el
        proyecto según las especificaciones acordadas.
      </p>
      <p>
        <strong>3.6 Revisiones:</strong> El Cliente tendrá derecho a un
        número acordado de revisiones incluidas en la cotización.
      </p>
      <p>
        <strong>3.7 Entrega:</strong> El proyecto será entregado al
        completar el pago del 50% restante.
      </p>
    </Clausula>

    <Clausula titulo="4. Precios y pagos">
      <p>
        <strong>4.1 Precios:</strong> Todos los precios están expresados
        en pesos mexicanos (MXN) y no incluyen IVA, salvo que se indique
        lo contrario.
      </p>
      <p>
        <strong>4.2 Forma de pago:</strong> Aceptamos transferencias
        bancarias, depósitos y pagos en línea mediante plataformas
        autorizadas.
      </p>
      <p>
        <strong>4.3 Facturación:</strong> Emitimos facturas fiscales
        válidas en México (CFDI).
      </p>
      <p>
        <strong>4.4 Retrasos en el pago:</strong> Los retrasos en los
        pagos pueden resultar en la suspensión del proyecto hasta que se
        regularice el pago.
      </p>
      <p>
        <strong>4.5 Servicios recurrentes:</strong> Para servicios de
        hosting, mantenimiento o gestión de redes sociales, los pagos
        son mensuales o según lo acordado en el contrato.
      </p>
    </Clausula>

    <Clausula titulo="5. Propiedad intelectual">
      <p>
        <strong>5.1 Derechos del Cliente:</strong> Una vez completado el
        pago total, el Cliente adquiere los derechos de uso del producto
        final desarrollado.
      </p>
      <p>
        <strong>5.2 Código fuente:</strong> La entrega del código fuente
        debe ser especificada en el contrato. En su ausencia, CodeMaster
        retiene la propiedad del código.
      </p>
      <p>
        <strong>5.3 Recursos de terceros:</strong> Algunos elementos
        (plantillas, librerías, imágenes de stock) pueden estar sujetos
        a licencias de terceros.
      </p>
      <p>
        <strong>5.4 Portfolio:</strong> CodeMaster se reserva el derecho
        de incluir el proyecto en su portfolio y materiales de
        marketing, salvo acuerdo de confidencialidad.
      </p>
      <p>
        <strong>5.5 Marca CodeMaster:</strong> El Cliente no puede
        utilizar el nombre, logotipo o marca CodeMaster sin autorización
        previa por escrito.
      </p>
    </Clausula>

    <Clausula titulo="6. Garantías y soporte">
      <p>
        <strong>6.1 Período de garantía:</strong> CodeMaster ofrece 30
        días de garantía para corrección de errores posteriores a la
        entrega final.
      </p>
      <p>
        <strong>6.2 Alcance de la garantía:</strong> La garantía cubre
        únicamente errores de funcionamiento según las especificaciones
        acordadas.
      </p>
      <p>
        <strong>6.3 Exclusiones:</strong> No están cubiertos cambios en
        los requisitos, nuevas funcionalidades, problemas causados por
        terceros o el Cliente.
      </p>
      <p>
        <strong>6.4 Soporte extendido:</strong> El soporte técnico más
        allá del período de garantía está disponible mediante contrato
        de mantenimiento.
      </p>
    </Clausula>

    <Clausula titulo="7. Responsabilidades del cliente">
      <p>El Cliente se compromete a:</p>
      <ul className="lista">
        <li>
          Proporcionar información completa y precisa sobre los
          requisitos del proyecto
        </li>
        <li>
          Facilitar accesos necesarios (hosting, dominios, APIs) cuando
          sea requerido
        </li>
        <li>
          Proporcionar contenido (textos, imágenes, videos) en tiempo y
          forma
        </li>
        <li>Realizar pagos según lo acordado</li>
        <li>
          Responder a solicitudes de revisión dentro de plazos
          razonables
        </li>
        <li>
          Contar con los derechos y licencias de cualquier material
          proporcionado
        </li>
      </ul>
    </Clausula>

    <Clausula titulo="8. Limitación de responsabilidad">
      <p>
        <strong>8.1 Exclusión de garantías:</strong> Los servicios
        se proporcionan "tal cual" sin garantías implícitas de
        comerciabilidad o idoneidad para un propósito particular.
      </p>
      <p>
        <strong>8.2 Limitación de daños:</strong> CodeMaster no será
        responsable por daños indirectos, incidentales, especiales o
        consecuentes.
      </p>
      <p>
        <strong>8.3 Monto máximo:</strong> La responsabilidad total
        de CodeMaster no excederá el monto pagado por el Cliente por
        el servicio específico.
      </p>
      <p>
        <strong>8.4 Fuerza mayor:</strong> CodeMaster no será
        responsable por incumplimientos debidos a causas fuera de su
        control razonable.
      </p>
    </Clausula>

    <Clausula titulo="9. Cancelación y reembolsos">
      <p>
        <strong>9.1 Cancelación por el Cliente:</strong> El Cliente
        puede cancelar el proyecto notificando por escrito. El anticipo
        pagado no será reembolsable si el desarrollo ya ha iniciado.
      </p>
      <p>
        <strong>9.2 Cancelación por CodeMaster:</strong> CodeMaster
        puede cancelar el proyecto si el Cliente incumple sus
        obligaciones, con reembolso del anticipo menos los costos
        incurridos.
      </p>
      <p>
        <strong>9.3 Servicios recurrentes:</strong> Pueden cancelarse
        con 30 días de anticipación. No hay reembolsos por períodos
        parciales ya pagados.
      </p>
    </Clausula>

    <Clausula titulo="10. Confidencialidad">
      <p>
        Ambas partes acuerdan mantener confidencial toda información
        compartida durante el proyecto, excepto información que:
      </p>
      <ul className="lista">
        <li>Sea de dominio público</li>
        <li>Deba ser revelada por requisitos legales</li>
        <li>
          Sea necesaria para completar el proyecto con subcontratistas
        </li>
      </ul>
    </Clausula>

    <Clausula titulo="11. Jurisdicción y ley aplicable">
      <p>
        Estos Términos y Condiciones se rigen por las leyes de México.
        Cualquier disputa será resuelta en los tribunales de Los Mochis,
        Sinaloa, México, renunciando las partes a cualquier otra
        jurisdicción que pudiera corresponderles.
      </p>
    </Clausula>

    <Clausula titulo="12. Modificaciones">
      <p>
        CodeMaster se reserva el derecho de modificar estos Términos y
        Condiciones en cualquier momento. Los cambios serán efectivos al
        publicarse en el sitio web. El uso continuado de nuestros
        servicios después de las modificaciones constituye la aceptación
        de los nuevos términos.
      </p>
    </Clausula>

    <Clausula titulo="13. Contacto">
      <p>
        Para preguntas sobre estos Términos y Condiciones, contáctanos:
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
      <p>
        Sitio web:{" "}
        <a
          href="https://codemaster.com.mx"
          className={enlaceLegal}
        >
          codemaster.com.mx
        </a>
      </p>
    </Clausula>
  </PaginaLegal>
);

export default Terminos;
