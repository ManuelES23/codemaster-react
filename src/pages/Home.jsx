import Seo from "../components/Seo";
import Hero from "../components/Hero";
import TeSuena from "../components/inicio/TeSuena";
import DosServicios from "../components/inicio/DosServicios";
import ComoTrabajamos from "../components/inicio/ComoTrabajamos";
import ConIA from "../components/inicio/ConIA";
import Casos from "../components/inicio/Casos";
import LogosClientes from "../components/LogosClientes";
import Detras from "../components/inicio/Detras";
import Preguntas from "../components/inicio/Preguntas";
import ContactoRapido from "../components/inicio/ContactoRapido";

const Home = () => (
  <div className="bg-ink-0">
    <Seo
      title="Sistemas a la medida, páginas web y marketing digital | CodeMaster"
      description="Sistemas a la medida, páginas web y marketing digital para empresas. CodeMaster, en Los Mochis, Sinaloa. Cuéntanos tu proyecto y recibe una propuesta por escrito."
      path="/"
    />
    <Hero />
    <TeSuena />
    <DosServicios />
    <ComoTrabajamos />
    <ConIA />
    <Casos />
    <LogosClientes />
    <Detras />
    <Preguntas />
    <ContactoRapido />
  </div>
);

export default Home;
