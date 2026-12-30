export default function VersusHero() {
  return (
    <section className="relative overflow-hidden border-b border-[#151613]/10 bg-[#e8e7e1]">
      <div className="mx-auto grid max-w-[1500px] gap-8 px-5 py-12 sm:px-9 sm:py-16 lg:grid-cols-[1fr_auto] lg:items-end lg:px-[max(5.5vw,28px)] lg:py-[76px]">
        <div className="max-w-[760px]">
          <p className="mb-4 text-[9px] font-bold tracking-[.2em] text-[#77796f]">
            VIRTUAL CARS / COMPARADOR
          </p>

          <h1 className="m-0 text-[clamp(38px,6vw,76px)] font-semibold leading-[.98] tracking-[-.075em] text-[#151613]">
            Dos vehículos.
            <br />
            <span className="text-[#92948a]">Una decisión.</span>
          </h1>

          <p className="mb-0 mt-5 max-w-[570px] text-[13px] leading-[1.9] text-[#696b63] sm:text-[14px]">
            Compará características, precios, rendimiento y equipamiento.
            Encontrá las diferencias y descubrí qué vehículo se adapta mejor
            a lo que estás buscando.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 lg:justify-end">
          {["Datos", "Gráficos", "Diferencias", "Equipamiento"].map(
            (item) => (
              <span
                key={item}
                className="border border-[#151613]/15 bg-[#fffefa]/50 px-3 py-2 text-[9px] font-semibold text-[#55574f]"
              >
                {item}
              </span>
            ),
          )}
        </div>
      </div>
    </section>
  );
}