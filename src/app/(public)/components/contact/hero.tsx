export default function ContactHero() {
  return (
    <section
      className="overflow-hidden px-5 pb-20 pt-12 sm:px-8 sm:pb-24 sm:pt-16 lg:px-[max(7vw,48px)] lg:pb-[115px] lg:pt-[75px]"
      aria-labelledby="contact-hero-title"
    >
      <div className="mx-auto grid w-full max-w-[1380px] grid-cols-1 items-center gap-12 sm:gap-16 lg:grid-cols-[.92fr_1.08fr] lg:gap-[clamp(55px,8vw,120px)]">
        {/* TEXTO */}
        <div className="relative z-[1] flex flex-col items-start">
          <p className="mb-0 flex items-center gap-2.5 text-[9px] font-bold tracking-[.2em] text-[#77796f] sm:text-[10px]">
            <span className="h-0.5 w-[21px] bg-[#f5c400]" />
            VIRTUAL CARS · ESTAMOS PARA AYUDARTE
          </p>

          <h1
            id="contact-hero-title"
            className="mb-0 mt-6 max-w-[650px] text-[clamp(52px,8vw,80px)] font-medium leading-[.98] tracking-[-.075em] lg:mt-8"
          >
            Hablemos de tu
            <em className="block font-serif font-normal text-[#85877e]">
              próximo camino.
            </em>
          </h1>

          <p className="mb-0 mt-6 max-w-[470px] text-[12px] leading-[2] text-[#73756c] sm:mt-8 sm:text-[13px]">
            Estamos para escucharte. Ya sea que estés buscando un vehículo,
            quieras vender el tuyo o simplemente tengas alguna consulta,
            queremos ayudarte a encontrar el mejor camino.
          </p>
        </div>

        {/* REPRESENTACIÓN VISUAL */}
        <div className="relative mx-auto flex aspect-[1.08] w-full max-w-[590px] items-center justify-center overflow-hidden bg-[#e8e7e1] lg:ml-auto">
          {/* Elementos decorativos */}
          <div className="absolute -right-16 -top-20 h-[290px] w-[290px] rounded-full border border-[#151613]/10 sm:h-[370px] sm:w-[370px]" />
          <div className="absolute -bottom-32 -left-20 h-[330px] w-[330px] rounded-full border border-[#151613]/10 sm:h-[420px] sm:w-[420px]" />
          <div className="absolute right-[13%] top-[14%] h-3 w-3 bg-[#f5c400]" />
          <div className="absolute bottom-[16%] left-[15%] h-2 w-2 rounded-full bg-[#85877e]" />

          {/* Tarjeta principal */}
          <div className="relative z-[1] w-[75%] max-w-[360px] bg-[#fffefa] p-5 shadow-[0_25px_70px_rgba(21,22,19,.10)] sm:p-7">
            <div className="flex items-center justify-between border-b border-[#151613]/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center bg-[#f5c400] text-[12px] font-bold tracking-[-.08em]">
                  VC
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] font-bold tracking-[.12em]">
                    VIRTUAL CARS
                  </span>
                  <span className="text-[8px] text-[#85877e]">
                    Estamos para ayudarte
                  </span>
                </div>
              </div>
              <span className="h-2 w-2 rounded-full bg-[#8caa83]" />
            </div>

            <div className="flex flex-col gap-3 py-6">
              <div className="max-w-[85%] bg-[#f2f1ed] p-3">
                <p className="m-0 text-[9px] leading-[1.7] text-[#55574f]">
                  ¡Hola! ¿En qué podemos ayudarte?
                </p>
              </div>

              <div className="ml-auto max-w-[80%] bg-[#f5c400] p-3">
                <p className="m-0 text-[9px] leading-[1.7] text-[#151613]">
                  Quisiera consultar por un vehículo.
                </p>
              </div>

              <div className="max-w-[85%] bg-[#f2f1ed] p-3">
                <p className="m-0 text-[9px] leading-[1.7] text-[#55574f]">
                  ¡Claro! Estamos para acompañarte.
                </p>
              </div>
            </div>

            <div className="flex h-10 items-center justify-between border border-[#151613]/10 px-3">
              <span className="text-[8px] text-[#a0a197]">
                Escribí tu mensaje...
              </span>
              <span className="grid h-7 w-7 place-items-center bg-[#151613] text-[13px] text-[#f5c400]">
                ↗
              </span>
            </div>
          </div>

          {/* Etiqueta flotante */}
          <div className="absolute bottom-[9%] right-[7%] z-[2] flex items-center gap-3 bg-[#151613] px-4 py-3 text-[#fffefa] sm:right-[9%]">
            <span className="grid h-8 w-8 place-items-center border border-white/20 text-[15px] text-[#f5c400]">
              ↗
            </span>
            <div className="flex flex-col gap-1">
              <span className="text-[8px] font-bold tracking-[.12em]">
                UNA ATENCIÓN CERCANA
              </span>
              <span className="text-[8px] text-[#c6c6c0]">
                Cada consulta importa.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}