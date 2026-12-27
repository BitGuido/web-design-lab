
export default function AboutCTA() {
  return (
    <section
      className="relative flex justify-center overflow-hidden bg-[#151613] px-[23px] py-[83px] text-center text-[#fffefa] sm:px-7 sm:py-[clamp(95px,11vw,145px)]"
      aria-labelledby="about-cta-title"
    >
      <div className="relative z-[1] flex w-full max-w-[850px] flex-col items-center">
        <p className="m-0 flex items-center justify-center gap-2.5 text-[9px] font-bold tracking-[.18em] text-white/55">
          <span className="h-0.5 w-[19px] bg-[#f5c400]" />
          VIRTUAL CARS · BY TITO BECERRA
        </p>

        <h2
          id="about-cta-title"
          className="mt-[22px] text-[clamp(43px,11.5vw,59px)] font-medium leading-[.99] tracking-[-.08em] sm:mt-[27px] sm:text-[clamp(45px,6.3vw,80px)]"
        >
          ¿Seguimos el camino
          <br />
          <em className="font-serif font-normal text-[#f5c400]">
            juntos?
          </em>
        </h2>

        <p className="mt-5 max-w-[620px] text-xs leading-[1.95] text-white/65 sm:mt-[25px] sm:text-[13px]">
          Explorá nuestro catálogo y descubrí las opciones disponibles.
          Si tenés alguna consulta, estamos para ayudarte.
        </p>

        <div className="mt-[29px] flex w-full flex-col items-center gap-[11px] sm:mt-[35px] sm:w-auto sm:flex-row sm:gap-[13px]">
          <a
            className="inline-flex min-h-[49px] w-full max-w-[340px] items-center justify-center gap-[30px] bg-[#f5c400] px-5 text-[11px] font-bold text-[#151613] transition hover:-translate-y-0.5 hover:bg-[#ffda36] sm:min-w-[205px] motion-reduce:transition-none"
            href="/vehicles"
          >
            Ver catálogo
            <span aria-hidden="true">↗</span>
          </a>

          <a
            className="inline-flex min-h-[49px] w-full max-w-[340px] items-center justify-center gap-[30px] border border-white/35 px-5 text-[11px] font-bold text-[#fffefa] transition hover:bg-[#fffefa] hover:text-[#151613] sm:min-w-[205px] motion-reduce:transition-none"
            href="#contacto"
          >
            Contactarse
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
