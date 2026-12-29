// Contenido de las páginas de los servicios que usan la plantilla
// ServicioDetalle. Sistemas, Páginas web y Marketing tienen página propia.
const MITAD = "Se paga la mitad para arrancar y la otra mitad al entregar.";

export const detalles = {
  "apps-moviles": {
    titular: ["Aplicaciones para", "iPhone y Android"],
    accion: "Cuéntanos tu idea",
    senales: {
      titulo: "Una app te conviene si…",
      puntos: [
        "Tu equipo trabaja en la calle y necesita capturar ahí mismo.",
        "Hace falta usar la cámara, la ubicación o los avisos del teléfono.",
        "Tus clientes te compran o te consultan seguido.",
      ],
      ojo: "Si tus clientes solo entran de vez en cuando, casi siempre basta con una página web que se vea bien en el celular. Cuesta menos y no hay que instalar nada.",
    },
    incluye: [
      ["Para los dos teléfonos", "La misma aplicación en iPhone y en Android."],
      ["Fácil de usar", "Solo las pantallas necesarias, probadas con la gente que la va a usar."],
      ["Conectada a tu sistema", "Lo que se captura en la calle llega a tus pedidos, tu inventario o tus ventas."],
      ["Soporte después de publicarla", "Correcciones y ajustes cuando cambian las versiones de los teléfonos."],
    ],
    tituloPasos: "Cómo hacemos tu aplicación",
    pasos: [
      { titulo: "Platicamos", detalle: "Quién la va a usar, dónde y para qué." },
      { titulo: "Propuesta por escrito", detalle: "Qué hace la aplicación, cuánto tarda y cuánto cuesta." },
      { titulo: "Pantallas", detalle: "Las dibujamos primero. Es más fácil corregir un dibujo que un programa." },
      { titulo: "Construcción", detalle: "Te entregamos avances para que los pruebes en tu propio teléfono." },
      { titulo: "Publicación", detalle: "La subimos a App Store y a Google Play." },
    ],
    preguntas: [
      ["¿Cuánto cuesta una aplicación?", `Depende de cuántas pantallas tenga y de si se conecta con otro sistema. Te damos el costo por escrito antes de empezar. ${MITAD}`],
      ["¿Se puede conectar con el sistema que ya uso?", "Depende de si tu sistema permite conexiones. Lo revisamos antes de cotizar, para que no haya sorpresas."],
      ["¿Funciona sin internet?", "Se puede hacer que guarde la información y la mande cuando vuelva la señal. Dínoslo desde el principio, porque cambia cómo se construye."],
      ["¿Qué necesito para publicarla?", "Una cuenta de desarrollador en Apple y otra en Google. Las dos se pagan directo a ellos: Apple cobra cada año y Google una sola vez. Te ayudamos a abrirlas."],
    ],
    relacionados: [
      ["/servicios/sistemas-medida", "Sistemas a la medida", "Para ordenar primero lo que pasa en la oficina."],
      ["/servicios/desarrollo-web", "Páginas web", "Si lo que buscas es que te encuentren y te escriban."],
    ],
    cierre: ["¿Qué hace tu equipo en la calle que hoy apunta en papel?", "Dinos eso y vemos si necesitas una aplicación."],
  },

  "diseno-grafico": {
    titular: ["Diseño gráfico para", "que te reconozcan"],
    accion: "Pregunta por tu diseño",
    senales: {
      titulo: "Te hace falta si…",
      puntos: [
        "Tu logotipo solo existe en una foto o en una captura de pantalla.",
        "Tu lona, tu tarjeta y tu Facebook parecen de negocios distintos.",
        "Vas a abrir, a cambiar de nombre o a crecer.",
      ],
      ojo: "Si la gente ya reconoce tu logotipo, no conviene cambiarlo. Conviene limpiarlo y usarlo igual en todos lados.",
    },
    incluye: [
      ["Logotipo", "Que se entienda en una lona grande y en un círculo chico de WhatsApp."],
      ["Identidad", "Colores, letras y reglas sencillas para que todo se vea del mismo negocio."],
      ["Material para imprimir", "Tarjetas, volantes, lonas y empaques, listos para mandar a la imprenta."],
      ["Redes sociales", "Portadas, fotos de perfil y plantillas para tus publicaciones."],
    ],
    tituloPasos: "Cómo trabajamos tu diseño",
    pasos: [
      { titulo: "Platicamos", detalle: "Qué vendes, a quién y qué quieres que piensen de ti." },
      { titulo: "Propuesta por escrito", detalle: "Qué piezas incluye, cuántas revisiones, cuánto tarda y cuánto cuesta." },
      { titulo: "Primeras ideas", detalle: "Las ves puestas en cosas reales: una lona, una tarjeta, una publicación." },
      { titulo: "Ajustes", detalle: "Corregimos contigo sobre la idea que elegiste." },
      { titulo: "Entrega", detalle: "Recibes los archivos para imprenta y para pantalla." },
    ],
    preguntas: [
      ["¿Cuánto cuesta un logotipo?", `Depende de si quieres solo el logotipo o también la identidad y el material. Te damos el costo por escrito antes de empezar. ${MITAD}`],
      ["¿Cuántos cambios puedo pedir?", "El número de revisiones va escrito en la propuesta, para que los dos sepamos qué incluye."],
      ["¿Pueden arreglar el logotipo que ya tengo?", "Sí. Lo volvemos a dibujar limpio, para que se vea nítido en cualquier tamaño."],
      ["¿Me entregan los archivos editables?", "Pídelos desde el principio y los dejamos anotados en la propuesta."],
    ],
    relacionados: [
      ["/servicios/marketing-digital", "Marketing digital", "Para que tu imagen nueva salga a buscar clientes."],
      ["/servicios/desarrollo-web", "Páginas web", "Para tener un lugar propio donde usarla."],
    ],
    cierre: ["¿Tu negocio se ve como lo que es?", "Mándanos tu logotipo o una foto de tu lona y te decimos qué mejoraríamos."],
  },

  "consultoria-it": {
    titular: ["Consultoría de TI", "antes de comprar más"],
    accion: "Pide una revisión",
    senales: {
      titulo: "Pide una revisión si…",
      puntos: [
        "Todo está lento y no sabes si es la computadora, el programa o el internet.",
        "Nadie sabe bien quién tiene las contraseñas ni dónde están los respaldos.",
        "Te ofrecieron un sistema y no sabes si te conviene.",
      ],
      ojo: "Si solo falla una computadora, no necesitas consultoría. Necesitas a alguien que la repare, y te va a salir más barato.",
    },
    incluye: [
      ["Equipos y red", "Qué tienes, en qué estado está y qué te está frenando."],
      ["Programas y licencias", "Qué usas, qué pagas y qué te sobra."],
      ["Seguridad y respaldos", "Quién entra a qué, y qué pasaría si mañana se descompone una computadora."],
      ["Un plan por escrito", "Qué arreglar primero, qué puede esperar y qué no vale la pena."],
    ],
    tituloPasos: "Cómo es la revisión",
    pasos: [
      { titulo: "Platicamos", detalle: "Qué te está fallando y qué te preocupa." },
      { titulo: "Propuesta por escrito", detalle: "Qué vamos a revisar, cuánto tarda y cuánto cuesta." },
      { titulo: "Revisión", detalle: "Vemos equipos, programas y accesos con la gente que los usa." },
      { titulo: "Resultados", detalle: "Te explicamos lo que encontramos, sin palabras raras." },
      { titulo: "Plan", detalle: "Te quedas con una lista en orden de importancia." },
    ],
    preguntas: [
      ["¿Cuánto cuesta la consultoría?", "Depende de cuántos equipos y cuántas sucursales haya que revisar. Te damos el costo por escrito antes de empezar."],
      ["¿Me van a querer vender equipo?", "El plan es tuyo. Lo puedes hacer con nosotros, con tu técnico o con quien prefieras."],
      ["¿Tengo que parar de trabajar?", "No todo el negocio. Acordamos contigo a qué hora revisar cada equipo."],
      ["¿Me pueden ayudar a elegir un sistema?", "Sí. Vemos cómo trabajas y te decimos si te conviene uno ya hecho, uno a la medida o ninguno todavía."],
    ],
    relacionados: [
      ["/servicios/licencias-microsoft", "Licencias Microsoft", "Si la revisión muestra que te faltan o te sobran."],
      ["/servicios/sistemas-medida", "Sistemas a la medida", "Si el problema no es el equipo, sino cómo se captura."],
    ],
    cierre: ["¿Estás por comprar equipo o un sistema?", "Cuéntanos qué te ofrecieron antes de pagarlo."],
  },

  "hosting-cloud": {
    titular: ["Hosting y nube", "con quién hablar"],
    accion: "Pregunta por tu hosting",
    senales: {
      titulo: "Te conviene cambiarte si…",
      puntos: [
        "Tu página se cae o tarda mucho en abrir.",
        "No sabes a nombre de quién está tu dominio.",
        "Escribes a tu proveedor y nadie te contesta.",
      ],
      ojo: "Si tu hosting funciona bien y sabes quién lo administra, no hace falta moverlo.",
    },
    incluye: [
      ["Hosting web", "El lugar donde vive tu página, para que abra a cualquier hora."],
      ["Servidores en la nube", "Para sistemas que usan varias personas o varias sucursales."],
      ["Respaldos", "Copias de tu información, cada cuánto lo acordamos contigo."],
      ["Cambio de proveedor", "Movemos tu página o tu sistema desde donde está hoy."],
    ],
    tituloPasos: "Cómo te cambiamos",
    pasos: [
      { titulo: "Revisamos", detalle: "Dónde está tu página, tu dominio y tus correos." },
      { titulo: "Propuesta por escrito", detalle: "Qué necesitas de verdad y cuánto cuesta." },
      { titulo: "Copia", detalle: "Armamos todo en el lugar nuevo mientras el actual sigue funcionando." },
      { titulo: "Cambio", detalle: "Probamos la copia y hasta entonces movemos tu dominio." },
      { titulo: "Al pendiente", detalle: "Si algo falla, nos escribes por WhatsApp." },
    ],
    preguntas: [
      ["¿Cuánto cuesta el hosting?", "Depende de si es una página o un sistema, y de cuánta gente lo usa. Se paga cada mes o como quede en el contrato."],
      ["¿Mi página se va a caer durante el cambio?", "Hacemos el cambio cuando la copia ya funciona, para que se note lo menos posible."],
      ["¿Qué pasa con mis correos?", "Los revisamos antes de mover nada. A veces están en el mismo hosting que la página, y hay que cambiarlos con cuidado."],
      ["¿Necesito la nube o me basta un hosting?", "Para una página, casi siempre basta un hosting. La nube conviene cuando hay un sistema que usan varias personas."],
    ],
    relacionados: [
      ["/aprende/que-es-la-nube", "¿Qué es la nube?", "Explicado fácil, antes de contratar algo."],
      ["/servicios/desarrollo-web", "Páginas web", "Si además tu página ya necesita un cambio."],
    ],
    cierre: ["¿Sabes dónde está guardada tu página?", "Si no estás seguro, mándanos la dirección y lo revisamos."],
  },

  "licencias-microsoft": {
    titular: ["Licencias Microsoft", "oficiales"],
    accion: "Pide tu cotización",
    senales: {
      titulo: "Revísalo si…",
      puntos: [
        "Te sale el aviso de que Windows u Office no está activado.",
        "Sigues pagando licencias de gente que ya no trabaja contigo.",
        "Cada quien guarda los archivos en su propia computadora.",
      ],
      ojo: "Si es para uso personal y solo editas documentos sencillos, prueba primero Word y Excel en internet. Microsoft los ofrece gratis con una cuenta.",
    },
    incluye: [
      ["Microsoft 365", "Word, Excel, Outlook y espacio en la nube para cada persona."],
      ["Windows", "Licencias para equipos nuevos o para los que ya tienes."],
      ["Azure", "La nube de Microsoft, para sistemas y respaldos."],
      ["Instalación y soporte", "Las dejamos funcionando y te ayudamos con las dudas."],
    ],
    tituloPasos: "Cómo las compras",
    pasos: [
      { titulo: "Contamos", detalle: "Cuántas personas y equipos son, y qué usa cada quien." },
      { titulo: "Cotización por escrito", detalle: "Solo lo que necesitas, con el total claro." },
      { titulo: "Instalación", detalle: "Activamos las licencias en cada equipo." },
      { titulo: "Dudas", detalle: "Te ayudamos a entrar, a guardar en la nube y a compartir archivos." },
    ],
    preguntas: [
      ["¿Cuánto cuesta una licencia?", "Depende del producto y de cuántas personas lo van a usar. Te mandamos el total por escrito."],
      ["¿Se paga una vez o cada año?", "Microsoft 365 es una suscripción por persona. También hay versiones de Office de un solo pago, sin los servicios en la nube."],
      ["¿Venden a particulares?", "Sí, a empresas y a particulares."],
      ["¿Qué riesgo hay con una licencia pirata?", "Puede dejar de funcionar sin aviso, y los programas para activarla suelen traer virus."],
    ],
    relacionados: [
      ["/servicios/consultoria-it", "Consultoría de TI", "Para saber qué licencias te faltan y cuáles te sobran."],
      ["/servicios/hosting-cloud", "Hosting y nube", "Para lo que no cabe en una carpeta compartida."],
    ],
    cierre: ["¿Cuántas computadoras tienes?", "Dinos cuántas son y qué programas usan, y te cotizamos."],
  },
};
