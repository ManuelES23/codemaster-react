import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { AnimatePresence, MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BotonWhatsapp from "./components/BotonWhatsapp";
import PageTransition from "./components/PageTransition";
import Home from "./pages/Home";
import Servicios from "./pages/Servicios";
import ServicioDetalle from "./pages/ServicioDetalle";
import Portfolio from "./pages/Portfolio";
import About from "./pages/About";
import Contacto from "./pages/Contacto";
import Privacidad from "./pages/Privacidad";
import Terminos from "./pages/Terminos";
import Cookies from "./pages/Cookies";
import NoEncontrada from "./pages/NoEncontrada";

// Se vuelve arriba cuando la página anterior ya salió y la pantalla está
// cubierta, para que nadie vea el salto.
const volverArriba = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });

function AppContent() {
  const location = useLocation();

  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-white focus:px-5 focus:py-3 focus:font-bold focus:text-ink-0"
      >
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido" tabIndex={-1} className="outline-none">
        <AnimatePresence mode="wait" initial={false} onExitComplete={volverArriba}>
          <PageTransition key={location.pathname}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/servicios" element={<Servicios />} />
              <Route path="/servicios/:id" element={<ServicioDetalle />} />
              <Route path="/portfolio" element={<Portfolio />} />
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
