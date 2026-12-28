import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import "@fontsource/poppins/latin-400.css";
import "@fontsource/poppins/latin-500.css";
import "@fontsource/poppins/latin-600.css";
import "@fontsource/poppins/latin-700.css";
import "@fontsource/bebas-neue/latin-400.css";
import './index.css'
import App from './App.jsx'

const raiz = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// En producción el HTML ya viene prerenderizado: se conserva, para que las
// animaciones de entrada no empiecen dos veces. En desarrollo llega vacío, y con
// movimiento reducido PageTransition pinta otra estructura: ahí se monta de cero.
const reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches
if (raiz.hasChildNodes() && !reducido) hydrateRoot(raiz, app)
else createRoot(raiz).render(app)
