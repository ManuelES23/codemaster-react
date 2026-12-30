import { Link, NavLink } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import LogoMarca from "./LogoMarca";
import BotonEnlace from "./BotonEnlace";
import { WHATSAPP_URL } from "../data/contacto";

const enlaces = [
  { to: "/servicios/sistemas-medida", label: "Sistemas a la medida" },
  { to: "/servicios/marketing-digital", label: "Marketing digital" },
  { to: "/casos", label: "Casos" },
  { to: "/aprende", label: "Aprende" },
  { to: "/nosotros", label: "Nosotros" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const botonMenu = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = ({ key }) => {
      if (key !== "Escape") return;
      setIsMenuOpen(false);
      botonMenu.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  const linkClass = ({ isActive }) =>
    `enlace-menu py-3 text-base font-medium transition-colors ${
      isActive ? "active text-brand" : "text-fg hover:text-brand"
    }`;

  return (
    <nav
      aria-label="Principal"
      className={`fixed top-0 z-50 w-full transition-colors duration-300 ${
        scrolled ? "border-b border-line bg-ink-0/90 backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="contenedor">
        <div className="flex h-20 items-center justify-between">
          <Link to="/" aria-label="CodeMaster, ir al inicio" className="py-3">
            <LogoMarca variante="vertical" className="h-7" />
          </Link>

          <div className="hidden items-center gap-5 min-[1100px]:flex xl:gap-8">
            {enlaces.map((enlace) => (
              <NavLink key={enlace.to} to={enlace.to} className={linkClass}>
                {enlace.label}
              </NavLink>
            ))}
            <BotonEnlace href={WHATSAPP_URL} className="min-h-12! text-base">
              WhatsApp
            </BotonEnlace>
          </div>

          <button
            ref={botonMenu}
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isMenuOpen}
            className="grid h-12 w-12 place-items-center rounded-[14px] bg-card-hover text-fg transition-colors hover:text-brand min-[1100px]:hidden"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="menu-movil mx-5 rounded-card bg-card-hover px-4 py-3 min-[1100px]:hidden">
          <div className="grid text-[19px]">
            {enlaces.map((enlace) => (
              <NavLink
                key={enlace.to}
                to={enlace.to}
                onClick={() => setIsMenuOpen(false)}
                className="block px-2 py-3 font-semibold text-fg transition-colors hover:text-brand"
              >
                {enlace.label}
              </NavLink>
            ))}
            <Link
              to="/contacto"
              onClick={() => setIsMenuOpen(false)}
              className="px-2 py-3 font-semibold text-fg transition-colors hover:text-brand"
            >
              Contacto
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
