import Navbar from "./(public)/components/layout/navbar";
import Footer from "./(public)/components/layout/footer";
import HomeHero from "./(public)/components/home/hero";
import LatestVehicles from "./(public)/components/home/latest-vehicles";
import Testimonials from "./(public)/components/home/testimonials";
import WhatWeDo from "./(public)/components/home/what-we-do";

export default function Home() {
  return (
    <main className="pt-[140px]">
      <Navbar />
      <HomeHero />
      <LatestVehicles />
      <WhatWeDo />
      <Testimonials />

      <section className="bg-[#fffefa] px-[23px] py-[75px] sm:px-10 sm:py-[clamp(85px,9vw,125px)] lg:px-[max(8vw,32px)]" id="nosotros" aria-labelledby="vc-about-title">
        <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-[34px] sm:gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)] lg:gap-[clamp(45px,7vw,105px)]">
          <div className="relative aspect-[.98] overflow-hidden bg-[#d8d8d2] sm:aspect-auto sm:min-h-[490px] lg:min-h-[570px]">
            <img
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-[1.035] motion-reduce:transition-none"
              src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1500&q=88"
              alt="Automóvil en un entorno urbano"
              loading="lazy"
            />
            <div className="absolute inset-x-0 bottom-0 top-[45%] bg-[linear-gradient(transparent,rgba(0,0,0,.38))]" />
            <span className="absolute left-[22px] top-[22px] z-[1] bg-[#fffefa] px-3 py-2.5 text-[8px] font-bold tracking-[.14em] text-[#151613]">UNA MIRADA MÁS CERCANA</span>
            <div className="absolute bottom-0 right-0 z-[2] flex h-[118px] w-[118px] flex-col items-center justify-center gap-[5px] bg-[#f5c400] text-[#151613] sm:h-[145px] sm:w-[145px]">
              <strong className="font-serif text-[36px] font-normal tracking-[-.1em] sm:text-[43px]">VC</strong>
              <span className="text-center text-[8px] leading-[1.5] tracking-[.16em]">VIRTUAL<br />CARS</span>
            </div>
            <p className="absolute bottom-[25px] left-[25px] z-[1] m-0 text-[8px] font-bold tracking-[.16em] text-white">TU PRÓXIMO CAMINO EMPIEZA ACÁ.</p>
          </div>

          <div className="py-0 sm:py-[30px]">
            <p className="m-0 flex items-center gap-2.5 text-[9px] font-bold tracking-[.18em] text-[#77796f]"><span className="h-0.5 w-[19px] bg-[#f5c400]" /> CONOCÉ VIRTUAL CARS</p>
            <h2 id="vc-about-title" className="mt-5 max-w-[570px] text-[clamp(43px,11vw,57px)] font-medium leading-[1.02] tracking-[-.075em] lg:mt-[25px] lg:text-[clamp(42px,4.8vw,64px)]">
              Encontrar tu próximo vehículo puede ser <em className="font-serif font-normal text-[#8b8d80]">más simple.</em>
            </h2>
            <p className="mb-[23px] mt-5 max-w-[480px] text-xs leading-[1.95] text-[#73756c] lg:mb-[27px] lg:mt-[25px] lg:text-[13px]">
              Creamos un espacio para que puedas explorar opciones con claridad,
              conocer cada vehículo y dar el siguiente paso con acompañamiento
              personalizado. La experiencia empieza acá, pero continúa en una
              conversación real con nuestro equipo.
            </p>
            <a className="inline-flex items-center gap-6 border-b border-[#f5c400] pb-[11px] text-[11px] font-bold" href="#contacto">
              Hablemos de lo que estás buscando <span className="text-[#a28a19] transition-transform hover:translate-x-[3px] hover:-translate-y-[3px]" aria-hidden="true">↗</span>
            </a>
            <div className="mt-[38px] flex flex-col gap-[7px] border-t border-[#151613]/15 pt-[18px] text-[#85877e] sm:mt-[55px]">
              <span className="text-[9px] font-bold tracking-[.18em] text-[#151613]">VIRTUAL CARS</span>
              <span className="text-[7px] tracking-[.15em]">VEHÍCULOS · PERSONAS · NUEVOS CAMINOS</span>
            </div>
          </div>
        </div>
      </section>

      <section className="relative flex justify-center overflow-hidden bg-[#151613] px-[23px] py-[83px] text-center text-[#fffefa] sm:px-7 sm:py-[clamp(95px,11vw,145px)]" id="contacto">
        <div className="pointer-events-none absolute -bottom-[.36em] right-[4%] font-serif text-[clamp(220px,34vw,470px)] leading-none tracking-[-.14em] text-white/[.035]" aria-hidden="true">VC</div>
        <div className="relative z-[1] flex w-full max-w-[850px] flex-col items-center">
          <p className="m-0 flex items-center justify-center gap-2.5 text-[9px] font-bold tracking-[.18em] text-white/55"><span className="h-0.5 w-[19px] bg-[#f5c400]" /> EL PRÓXIMO PASO ES TUYO</p>
          <h2 className="mt-[22px] text-[clamp(43px,11.5vw,59px)] font-medium leading-[.99] tracking-[-.08em] sm:mt-[27px] sm:text-[clamp(45px,6.3vw,80px)]">
            ¿Listo para encontrar<br /><em className="font-serif font-normal text-[#f5c400]">tu próximo vehículo?</em>
          </h2>
          <p className="mt-5 max-w-[620px] text-xs leading-[1.95] text-white/65 sm:mt-[25px] sm:text-[13px]">
            Explorá las opciones disponibles o conocé un poco más sobre
            Virtual Cars. Estamos para ayudarte a dar el próximo paso.
          </p>
          <div className="mt-[29px] flex w-full flex-col items-center gap-[11px] sm:mt-[35px] sm:w-auto sm:flex-row sm:gap-[13px]">
            <a className="inline-flex min-h-[49px] w-full max-w-[340px] items-center justify-center gap-[30px] bg-[#f5c400] px-5 text-[11px] font-bold text-[#151613] transition hover:-translate-y-0.5 hover:bg-[#ffda36] sm:min-w-[205px] motion-reduce:transition-none" href="#vehiculos">
              Explorar vehículos <span aria-hidden="true">↗</span>
            </a>
            <a className="inline-flex min-h-[49px] w-full max-w-[340px] items-center justify-center gap-[30px] border border-white/35 px-5 text-[11px] font-bold text-[#fffefa] transition hover:bg-[#fffefa] hover:text-[#151613] sm:min-w-[205px] motion-reduce:transition-none" href="#nosotros">
              Conocé Virtual Cars <span aria-hidden="true">↗</span>
            </a>
          </div>
          <span className="mt-[43px] border-t border-white/15 pt-[17px] text-[6px] tracking-[.2em] text-white/35 sm:mt-[58px] sm:text-[7px]">VIRTUAL CARS · ENCONTRÁ TU PRÓXIMO CAMINO</span>
        </div>
      </section>
      <Footer />
    </main>
  );
}
