export default function Hero() {
  return (
    <section
      className="overflow-hidden px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:px-[max(7vw,48px)] lg:pb-24 lg:pt-[75px]"
      aria-labelledby="about-hero-title"
    >
      <div className="mx-auto grid w-full max-w-[1380px] grid-cols-1 items-center gap-10 sm:gap-14 lg:grid-cols-[.92fr_1.08fr] lg:gap-[clamp(55px,8vw,120px)]">
        {/* TEXTO */}
        <div className="relative z-[1] flex flex-col items-start">
          <p className="mb-0 flex items-center gap-2.5 text-[9px] font-bold tracking-[.2em] text-[#77796f] sm:text-[10px]">
            <span className="h-0.5 w-[21px] bg-[#f5c400]" />
            CONOCÉ EL DETRAS DE VIRTUAL CARS
          </p>

          <h1
            id="about-hero-title"
            className="mb-0 mt-6 max-w-[650px] text-[clamp(47px,8vw,76px)] font-medium leading-[.98] tracking-[-.075em] lg:mt-8"
          >
            Detrás de cada vehículo,{" "}
            <em className="font-serif font-normal text-[#85877e]">
              hay una historia.
            </em>
          </h1>

          <p className="mb-0 mt-6 max-w-[490px] text-[12px] leading-[2] text-[#73756c] sm:mt-8 sm:text-[13px]">
            En Virtual Cars creemos que encontrar un vehículo es mucho más que
            elegir un modelo. Se trata de encontrar una opción que acompañe tus
            proyectos, tus necesidades y tu próximo camino.
          </p>

          <p className="mb-0 mt-4 max-w-[490px] text-[12px] leading-[2] text-[#73756c] sm:text-[13px]">
            Por eso buscamos ofrecerte una experiencia cercana, clara y
            personalizada, acompañándote durante cada paso de tu búsqueda.
          </p>

          <div className="mt-8 flex w-full flex-col gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:items-center sm:gap-5">
            <a
              href="/vehicles"
              className="inline-flex min-h-[49px] items-center justify-center gap-7 bg-[#f5c400] px-6 text-[10px] font-bold text-[#151613] transition hover:-translate-y-0.5 hover:bg-[#ffda36] motion-reduce:transition-none"
            >
              Explorar vehículos
              <span aria-hidden="true">↗</span>
            </a>

            <a
              href="#contacto"
              className="inline-flex min-h-[49px] items-center justify-center gap-5 border border-[#151613]/20 px-6 text-[10px] font-bold text-[#151613] transition hover:border-[#151613] hover:bg-[#151613] hover:text-white motion-reduce:transition-none"
            >
              Ponete en contacto
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="mt-10 flex w-full max-w-[490px] items-center gap-4 border-t border-[#151613]/15 pt-5 sm:mt-14">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#151613]/25 font-serif text-[13px] tracking-[-.08em]">
              VC
            </span>
            <div className="flex flex-col gap-1">
              <span className="text-[9px] font-bold tracking-[.16em]">
                VIRTUAL CARS
              </span>
              <span className="text-[8px] tracking-[.13em] text-[#85877e]">
                BY TITO BECERRA
              </span>
            </div>
          </div>
        </div>

        {/* IMAGEN */}
        <div className="relative mx-auto w-full max-w-[620px] lg:ml-auto">
          <div className="absolute -right-3 -top-3 h-[75%] w-[72%] border border-[#f5c400] sm:-right-5 sm:-top-5" />

          <div className="relative aspect-[.88] w-full overflow-hidden bg-[#d7d6ce] sm:aspect-[.95] lg:aspect-[.86]">
            <img
              src="https://www.pastor-thieler.de/assets/scripts/php/imagescript/image.php?dpr=2&h=404&src=https%3A%2F%2Fwww.pastor-thieler.de%2Fuploads%2Fimages%2FBilder%2Fpastor-thieler.jpg&w=335"
              alt="Fotografía de referencia de un hombre junto a un automóvil"
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.025] motion-reduce:transition-none"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#151613]/55 via-transparent to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 p-5 text-white sm:p-7">
              <div>
                <p className="mb-2 text-[8px] font-bold tracking-[.2em] text-white/70">
                  VIRTUAL CARS
                </p>
                <p className="m-0 font-serif text-[23px] leading-none sm:text-[29px]">
                  Una atención más cercana.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}