import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import BotonEnlace from "./BotonEnlace";
import { WHATSAPP_URL } from "../data/contacto";

const CAMPO =
  "w-full rounded-[14px] border-2 border-campo bg-white px-4 py-3 font-normal text-ink-0 focus-visible:outline-ink-0";

const TEMAS = ["Un sistema a la medida", "Marketing digital", "Otro servicio", "Todavía no sé"];

// De 10 a 15 dígitos. `soloNumeros` quita lo demás al escribir; aquí se aceptan
// espacios, guiones, paréntesis y + por si el navegador llenó el campo antes de
// que la página estuviera lista. Los paréntesis van escapados porque el
// navegador lo exige en `pattern`.
const DIEZ_DIGITOS = "[+]?(?:[ \\(\\).\\-]*[0-9]){10,15}[ \\(\\).\\-]*";

const avisarTelefono = ({ currentTarget: campo }) => {
  if (campo.validity.patternMismatch) {
    campo.setCustomValidity("Escribe tu número completo, con 10 dígitos. Por ejemplo: 6681234567");
  }
};

const soloNumeros = ({ currentTarget: campo }) => {
  campo.setCustomValidity("");
  const limpio = campo.value.replace(/\D/g, "");
  if (limpio === campo.value) return;
  // Cambiar el valor manda el cursor al final: se regresa a donde estaba.
  const cursor = campo.value.slice(0, campo.selectionStart).replace(/\D/g, "").length;
  campo.value = limpio;
  campo.setSelectionRange(cursor, cursor);
};

// Se envía al formulario "contacto" de Netlify, que se registra en
// public/contact-form.html. Aquí no lleva data-netlify a propósito: Netlify
// detectaría otro formulario con el mismo nombre y campos distintos. Un campo
// nuevo hay que añadirlo también en ese archivo.
const FormularioContacto = ({ conTema = false }) => {
  const [estado, setEstado] = useState("listo");
  const destino = useRef(null);
  const yaEnvio = useRef(false);

  // Al enviar, el formulario se cambia por la confirmación y el foco se
  // perdería. `destino` es lo que toca atender en cada estado.
  useEffect(() => {
    if (estado === "enviando") yaEnvio.current = true;
    else if (yaEnvio.current) destino.current?.focus();
  }, [estado]);

  const enviar = async (evento) => {
    evento.preventDefault();
    const datos = new FormData(evento.currentTarget);
    // Asunto del correo, con el nombre para distinguir un mensaje de otro.
    datos.set("subject", `Nuevo mensaje de ${datos.get("nombre").trim()} desde la página web`);
    setEstado("enviando");
    try {
      const respuesta = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(datos).toString(),
      });
      if (!respuesta.ok) throw new Error(respuesta.status);
      setEstado("enviado");
    } catch {
      setEstado("error");
    }
  };

  if (estado === "enviado") {
    return (
      <div role="status" className="rounded-panel bg-white p-[clamp(28px,4vw,56px)] text-ink-0">
        <h2 ref={destino} tabIndex={-1} className="subtitulo outline-none">Gracias, ya nos llegó</h2>
        <p className="mt-3.5 mb-7">
          Te escribimos por WhatsApp al número que nos dejaste. Si te urge, mándanos mensaje tú.
        </p>
        <BotonEnlace href={WHATSAPP_URL} tono="oscuro">
          Abrir WhatsApp
        </BotonEnlace>
        <button
          type="button"
          onClick={() => setEstado("listo")}
          className="mt-4.5 block py-2.5 font-semibold underline"
        >
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={enviar}
      data-efecto="carta"
      className="grid min-w-0 gap-5 rounded-panel bg-white p-[clamp(24px,3.4vw,44px)] text-ink-0"
    >
      <input type="hidden" name="form-name" value="contacto" />
      <p className="hidden">
        <label>
          No llenes este campo: <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <label className="grid gap-2 font-semibold">
        Tu nombre
        <input ref={estado === "listo" ? destino : undefined} type="text" name="nombre" autoComplete="name" required className={CAMPO} />
      </label>
      <label className="grid gap-2 font-semibold">
        Tu WhatsApp
        <input
          type="tel"
          name="telefono"
          autoComplete="tel"
          required
          pattern={DIEZ_DIGITOS}
          onInvalid={avisarTelefono}
          onInput={soloNumeros}
          className={CAMPO}
        />
      </label>
      {conTema && (
        <label className="grid gap-2 font-semibold">
          ¿Sobre qué quieres platicar?
          <select name="tema" className={`${CAMPO} min-h-14.5`}>
            {TEMAS.map((tema) => (
              <option key={tema}>{tema}</option>
            ))}
          </select>
        </label>
      )}
      <label className="grid gap-2 font-semibold">
        ¿Qué es lo que más se busca, se repite o se pierde en tu negocio?
        <textarea name="mensaje" rows={conTema ? 4 : 3} className={`${CAMPO} resize-y`} />
      </label>
      <p className="text-base">
        Usamos tus datos solo para contestarte. Lee el{" "}
        <Link to="/privacidad" className="font-semibold underline">
          aviso de privacidad
        </Link>
        .
      </p>
      <button
        ref={estado === "error" ? destino : undefined}
        type="submit"
        disabled={estado === "enviando"}
        className="boton boton-oscuro min-h-13 justify-self-start rounded-btn bg-ink-0 px-8 font-bold text-fg disabled:opacity-60"
      >
        {estado === "enviando" ? "Enviando…" : "Enviar"}
      </button>
      <p role="status" className="font-semibold empty:hidden">
        {estado === "error" && "No se pudo enviar. Inténtalo otra vez o escríbenos por WhatsApp."}
      </p>
    </form>
  );
};

export default FormularioContacto;
