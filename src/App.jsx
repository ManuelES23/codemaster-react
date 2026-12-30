import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { useEffect, useRef } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { ESPERA_CORTINA, useEfectos } from "./motion/useEfectos";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BotonWhatsapp from "./components/BotonWhatsapp";
import PageTransition from "./components/PageTransition";
import Home from "./pages/Home";
import Servicios from "./pages/Servicios";
import ServicioDetalle from "./pages/ServicioDetalle";
import Sistemas from "./pages/Sistemas";
import Marketing from "./pages/Marketing";
import Web from "./pages/Web";
import Casos from "./pages/Casos";
import Caso from "./pages/Caso";
import Aprende from "./pages/Aprende";
import QueEsLaNube from "./pages/QueEsLaNube";
import CuantoCuestaUnSistema from "./pages/CuantoCuestaUnSistema";
import ExcelOSistema from "./pages/ExcelOSistema";
import CostoDesorden from "./pages/CostoDesorden";
import PorQueLaIAInventa from "./pages/PorQueLaIAInventa";
import About from "./pages/About";
import Contacto from "./pages/Contacto";
import Privacidad from "./pages/Privacidad";
import Terminos from "./pages/Terminos";
import Cookies from "./pages/Cookies";
import NoEncontrada from "./pages/NoEncontrada";

// Se vuelve arriba cuando la página anterior ya salió y la pantalla está
// cubierta, para que nadie vea el salto.
// Si el enlace apunta a una sección (/#preguntas), se baja hasta ella en cuanto
// la página nueva está montada.
const volverArriba = () => {
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  const id = window.location.hash.slice(1);
  if (id) setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "instant" }), 50);
};

function AppContent() {
  const location = useLocation();
  const primeraRuta = useRef(location.pathname);
  useEfectos();

  // Al navegar, la portada espera a que la cortina empiece a abrirse.
  useEffect(() => {
    if (location.pathname === primeraRuta.current) return;
    primeraRuta.current = null;
    document.documentElement.style.setProperty("--espera", `${ESPERA_CORTINA}ms`);
  }, [location.pathname]);

  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-white focus:px-5 focus:py-3 focus:font-bold focus:text-ink-0"
      >
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido" tabIndex={-1} className="overflow-x-clip outline-none">
        <AnimatePresence mode="wait" initial={false} onExitComplete={volverArriba}>
          <PageTransition key={location.pathname}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/servicios" element={<Servicios />} />
              <Route path="/servicios/sistemas-medida" element={<Sistemas />} />
              <Route path="/servicios/marketing-digital" element={<Marketing />} />
              <Route path="/servicios/desarrollo-web" element={<Web />} />
              <Route path="/servicios/:id" element={<ServicioDetalle />} />
              <Route path="/casos" element={<Casos />} />
              <Route path="/casos/:slug" element={<Caso />} />
              <Route path="/aprende" element={<Aprende />} />
              <Route path="/aprende/que-es-la-nube" element={<QueEsLaNube />} />
              <Route path="/aprende/cuanto-cuesta-un-sistema" element={<CuantoCuestaUnSistema />} />
              <Route path="/aprende/excel-o-un-sistema" element={<ExcelOSistema />} />
              <Route path="/aprende/cuanto-cuesta-el-desorden" element={<CostoDesorden />} />
              <Route path="/aprende/por-que-la-ia-inventa" element={<PorQueLaIAInventa />} />
              <Route path="/nosotros" element={<About />} />
              <Route path="/contacto" element={<Contacto />} />
              <Route path="/privacidad" element={<Privacidad />} />
              <Route path="/terminos" element={<Terminos />} />
              <Route path="/cookies" element={<Cookies />} />
              <Route path="*" element={<NoEncontrada />} />
            </Routes>
          </PageTransition>
        </AnimatePresence>
      </main>
      <Footer />
      <BotonWhatsapp />
    </>
  );
}

// Todo lo que va dentro del router: lo comparten el navegador y el
// prerenderizado (entry-server.jsx).
export function AppShell() {
  return (
    <MotionConfig reducedMotion="user">
      <AppContent />
    </MotionConfig>
  );
}

function App() {
  return (
    <Router>
      <AppShell />
    </Router>
  );
}

export default App;
