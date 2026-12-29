import Articulo, { Apartado } from "../components/Articulo";
import { Nube } from "../components/DibujosAprende";

const PREGUNTAS = [
  ["¿Quién puede ver mi información?", "Pide que te digan quién entra, y si puedes dar y quitar permisos tú mismo."],
  ["¿Cada cuánto la respaldan?", "Pregunta también cuánto tardan en recuperarla si algo falla."],
  ["Si cancelo, ¿me la puedo llevar completa?", "Casi nadie lo pregunta, y es lo que más cuesta cuando llega el momento de cambiar."],
];

const QueEsLaNube = () => (
  <Articulo
    titulo="¿Qué es la nube?"
    tituloSeo="¿Qué es la nube? Explicado fácil | CodeMaster"
    encabezado={<>¿Qué es <span className="text-brand">la nube?</span></>}
    bajada="Y tres preguntas para hacer antes de contratar un sistema."
    descripcion="La nube es una computadora encendida todo el día, pero de otra empresa. En qué te ayuda, qué te toca cuidar y tres preguntas antes de contratar un sistema."
    path="/aprende/que-es-la-nube"
    dibujo={<Nube />}
    seguir={["costo-sistema", "cuatro-dudas"]}
    cierre={{
      titulo: "¿Dudas con un sistema que te están ofreciendo?",
      texto: "Mándanos la propuesta y te ayudamos a entenderla.",
    }}
  >
    <p className="text-[clamp(21px,1.9vw,26px)] leading-normal font-medium">
      La nube es una computadora que está encendida todo el día, pero es de otra empresa. Ahí
      se guarda tu correo, las fotos que respaldas y muchos de los sistemas que usas.
    </p>
    <Apartado titulo="¿Y eso en qué me ayuda?">
      <p className="mt-3.5">
        Si tu computadora se descompone, tu información sigue ahí. Entras desde otra y continúas.
        También puedes abrir lo mismo en la oficina, en la casa o en el celular, sin andar
        pasando archivos en una memoria.
      </p>
    </Apartado>
    <Apartado titulo="¿Qué me toca cuidar?">
      <p className="mt-3.5">
        Tus contraseñas y quién tiene acceso. La empresa cuida sus computadoras, pero si alguien
        que ya no trabaja contigo sigue teniendo la clave, puede entrar igual que tú.
      </p>
    </Apartado>
    <Apartado titulo="Tres preguntas antes de contratar">
      <ol className="mt-6 grid gap-3.5">
        {PREGUNTAS.map(([pregunta, detalle], indice) => (
          <li key={pregunta} data-efecto="carta" style={{ "--lado": indice % 2 ? 1 : -1 }} className="grid grid-cols-[40px_1fr] gap-x-2.5 rounded-[22px] bg-white px-6.5 py-5.5">
            <span className="text-[32px] leading-tight font-bold text-[#c23d00]" aria-hidden="true">
              {indice + 1}
            </span>
            <div>
              <h3 className="text-xl leading-snug font-bold">{pregunta}</h3>
              <p className="mt-1.5">{detalle}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-10">
        Si te contestan las tres con claridad, vas bien. Si le dan vueltas, sigue buscando.
      </p>
    </Apartado>
  </Articulo>
);

export default QueEsLaNube;
