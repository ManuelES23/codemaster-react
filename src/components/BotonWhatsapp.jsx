import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "../data/contacto";

const BotonWhatsapp = () => (
  <aside aria-label="Contacto rápido">
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="fixed right-4 bottom-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-brand text-sobre-marca shadow-[0_0_0_3px_var(--color-ink-0)] transition-colors hover:bg-brand-hover lg:hidden"
    >
      <MessageCircle className="h-7 w-7" aria-hidden="true" />
    </a>
  </aside>
);

export default BotonWhatsapp;
