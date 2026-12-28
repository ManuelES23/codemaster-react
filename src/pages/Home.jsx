import Seo from "../components/Seo";
import Hero from "../components/Hero";
import LogosClientes from "../components/LogosClientes";
import { Otros } from "../components/ServiciosPiezas";
import TrabajoSeleccionado from "../components/TrabajoSeleccionado";
import ProcesoPiezas from "../components/ProcesoPiezas";
import BentoGrid from "../components/BentoGrid";
import BentoCard from "../components/BentoCard";
import Llamada from "../components/Llamada";

const diferenciadores = [
  { icono: "Zap", titulo: "Rapidez y eficiencia", texto: "Entregas parciales desde el principio, para que avances sin esperar al final.", tono: "blanco" },
  { icono: "Target", titulo: "Enfoque personalizado", texto: "Cada proyecto parte de tu operación real, no de una plantilla que adaptamos." },
  { icono: "Lightbulb", titulo: "Innovación constante", texto: "Construimos nuestros propios productos con la misma tecnología que usamos en los tuyos.", tono: "naranja" },
  { icono: "LifeBuoy", titulo: "Soporte continuo", texto: "Seguimos disponibles después del lanzamiento, con mantenimiento y actualizaciones." },
  { icono: "Wallet", titulo: "Precios competitivos", texto: "Presupuesto por escrito antes de empezar. Sin costos que aparecen a medio camino.", tono: "naranja" },
  { icono: "TrendingUp", titulo: "Resultados medibles", texto: "Acordamos contigo qué debe mejorar y lo revisamos juntos.", tono: "blanco" },
];

const Titulo = ({ children }) => (
  <h2 className="mb-12 max-w-4xl font-display text-4xl leading-[1.02] font-extrabold tracking-[-0.03em] text-balance text-fg md:text-6xl">
    {children}
  </h2>
);

const Home = () => (
  <div className="bg-ink-0">
    <Seo
      title="Sistemas a la medida, páginas web y marketing digital | CodeMaster"
      description="Sistemas a la medida, páginas web y marketing digital para empresas. CodeMaster, en Los Mochis, Sinaloa. Cuéntanos tu proyecto y recibe una propuesta por escrito."
      path="/"
    />
    <Hero />
    <LogosClientes />

    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Titulo>Y lo que hace falta alrededor</Titulo>
        <Otros />
      </div>
    </section>

    <TrabajoSeleccionado limite={3} />
    <ProcesoPiezas />

    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Titulo>Por qué nosotros</Titulo>
        <BentoGrid columnas={3}>
          {diferenciadores.map((item) => (
            <BentoCard
              key={item.titulo}
              icono={item.icono}
              titulo={item.titulo}
              descripcion={item.texto}
              tono={item.tono}
            />
          ))}
        </BentoGrid>
      </div>
    </section>

    <Llamada titulo="¿Qué pieza te falta?" texto="Cuéntanos qué hace tu negocio y dónde te duele hoy." />
  </div>
);

export default Home;
