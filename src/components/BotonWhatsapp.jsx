import { MessageCircle } from "lucide-react";

const BotonWhatsapp = () => (
  <a
    href="https://wa.me/526681316931"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Escríbenos por WhatsApp"
    className="fixed right-4 bottom-4 z-40 grid h-14 w-14 place-items-center bg-white text-ink-0 shadow-[0_0_0_3px_#000] transition-colors hover:bg-ink-0 hover:text-fg"
  >
    <MessageCircle className="h-7 w-7" aria-hidden="true" />
  </a>
);

export default BotonWhatsapp;
