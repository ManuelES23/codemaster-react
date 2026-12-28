import { Link } from "react-router-dom";
import { EMAIL } from "../data/contacto";

const ENLACES = [
  { to: "/aprende", label: "Aprende" },
  { to: "/servicios", label: "Otros servicios" },
  { to: "/contacto", label: "Contacto" },
  { to: "/privacidad", label: "Aviso de privacidad" },
  { to: "/terminos", label: "Términos" },
  { to: "/cookies", label: "Cookies" },
];

const Footer = () => (
  <footer className="bg-ink-0">
    <div className="contenedor flex flex-wrap items-center justify-between gap-x-10 gap-y-5 pt-12 pb-24 md:pb-12">
      <p className="font-[Bebas_Neue] text-[clamp(20px,2vw,24px)] leading-tight tracking-[0.02em] whitespace-nowrap text-fg">
        @CODEMASTERMEX{" "}
        <span className="px-2.5 text-brand" aria-hidden="true">
          |
        </span>{" "}
        CODEMASTER.COM.MX
      </p>
      <nav aria-label="Pie de página" className="flex flex-wrap gap-x-7 gap-y-1 text-base text-fg-muted">
        {ENLACES.map((enlace) => (
          <Link key={enlace.to} to={enlace.to} className="py-2.5 hover:text-fg hover:underline">
            {enlace.label}
          </Link>
        ))}
        <a href={`mailto:${EMAIL}`} className="py-2.5 hover:text-fg hover:underline">
          {EMAIL}
        </a>
      </nav>
      <p className="w-full text-[15px] text-fg-subtle">
        &copy; {new Date().getFullYear()} CodeMaster. Los Mochis, Sinaloa.
      </p>
    </div>
  </footer>
);

export default Footer;
