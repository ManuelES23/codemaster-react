import { clientes } from "../data/clientes";

const LogosClientes = () => {
  if (clientes.length === 0) return null;

  return (
    <section className="bg-ink-0 py-16">
      <div className="contenedor">
        <p className="mb-8 text-xs font-semibold tracking-[0.14em] text-fg-subtle uppercase">
          Confían en nosotros
        </p>
        <div className="h-px w-full bg-line" />
        <div className="grid grid-cols-2 items-center gap-px bg-line sm:grid-cols-3 lg:grid-cols-5">
          {clientes.map((cliente, indice) => (
            <div
              key={cliente.nombre}
              data-efecto="sube"
              style={{ "--i": indice }}
              className="flex items-center justify-center bg-ink-0 px-6 py-10"
            >
              <img
                src={cliente.logo}
                alt={cliente.nombre}
                loading="lazy"
                className="h-8 w-auto object-contain opacity-40 transition-opacity duration-300 hover:opacity-100"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LogosClientes;
