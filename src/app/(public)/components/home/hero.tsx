"use client";

import { useMemo, useState, type FormEvent } from "react";

const modelsByBrand: Record<string, string[]> = {
  Fiat: ["Argo", "Cronos", "Mobi", "Palio", "Toro"],
  Chevrolet: ["Cruze", "Onix", "S10", "Spin", "Tracker"],
  Volkswagen: ["Amarok", "Gol", "Polo", "T-Cross", "Vento"],
  Ford: ["EcoSport", "Ka", "Ranger", "Territory"],
  Toyota: ["Corolla", "Etios", "Hilux", "Yaris"],
  Peugeot: ["208", "2008", "308", "408", "Partner"],
};

const years = Array.from({ length: 37 }, (_, index) => String(2026 - index));

export default function HomeHero() {
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const models = useMemo(() => (brand ? modelsByBrand[brand] ?? [] : []), [brand]);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (brand) params.set("brand", brand);
    if (model) params.set("model", model);
    if (year) params.set("year", year);
    window.location.href = `/vehicles?${params.toString()}`;
  }

  return (
    <section className="relative overflow-hidden bg-[#191b18] px-[22px] py-[55px] pb-16 text-[#fffefa] sm:px-8 sm:py-[58px] sm:pb-[52px] lg:px-[8vw] lg:py-[66px] lg:pb-[58px]" id="inicio">
      <div className="mx-auto w-full max-w-[1320px]">
        <div className="grid grid-cols-1 items-center gap-[30px] sm:gap-[35px] lg:grid-cols-[minmax(0,1.08fr)_minmax(330px,.78fr)] lg:gap-[clamp(35px,8vw,120px)]">
          <div className="max-w-[610px]">
            <p className="m-0 flex items-center gap-[11px] text-[9px] font-bold tracking-[.18em] text-[#c6c6c0]">
              <span className="h-0.5 w-5 bg-[#f5c400]" /> VIRTUAL CARS · BY TITO BECERRA
            </p>
            <h1 className="mb-0 mt-[23px] max-w-[650px] text-[clamp(49px,12vw,68px)] font-medium leading-[.99] tracking-[-.075em] sm:mt-[27px] sm:text-[clamp(48px,6.3vw,68px)] lg:text-[clamp(53px,6.3vw,88px)]">
              Encontrá tu próximo
              <em className="block font-serif font-normal text-[#f5c400]"> vehículo.</em>
            </h1>
            <p className="mt-[17px] max-w-[455px] text-[12px] leading-[1.9] text-[#c6c6c0] sm:text-[13px]">
              Explorá nuestra selección y encontrá ese vehículo que estás buscando.
              Información clara y atención directa para ayudarte a elegir.
            </p>
            <div className="mt-[27px] inline-flex items-center gap-[17px] border-t border-white/20 pt-4 sm:mt-[39px] sm:pt-5">
              <span className="text-[37px] font-medium leading-none tracking-[-.07em] text-[#f5c400] sm:text-[42px]">03</span>
              <span className="flex flex-col gap-[5px]">
                <strong className="text-[11px] font-bold text-[#fffefa]">Autos disponibles</strong>
                <small className="text-[9px] text-[#c6c6c0]">Conocé nuestra selección actual</small>
              </span>
            </div>
          </div>

          <div className="relative aspect-[.88] w-full overflow-hidden bg-[#292b27] lg:justify-self-end lg:max-w-[440px]">
            <img
              className="h-full w-full object-cover object-center saturate-[.72] transition-transform duration-700 hover:scale-[1.035] motion-reduce:transition-none"
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85"
              alt="Automóvil deportivo visto de frente"
            />
            <div className="absolute inset-x-0 bottom-0 top-[35%] bg-[linear-gradient(180deg,transparent,rgba(12,14,12,.78))]" />
            <div className="absolute bottom-[18px] left-[18px] z-10 flex flex-col items-start gap-3 sm:bottom-[23px] sm:left-6">
              <span className="text-[8px] font-bold tracking-[.16em] text-[#c6c6c0]">ENCONTRÁ TU PRÓXIMO VEHÍCULO</span>
              <a className="inline-flex min-h-[43px] items-center justify-between gap-7 bg-[#f5c400] px-[15px] text-[10px] font-bold text-[#151613] transition hover:-translate-y-0.5 hover:bg-[#ffda36] motion-reduce:transition-none" href="/vehicles">
                Explorar catálogo <span className="text-[15px]" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-[25px] grid grid-cols-1 items-center gap-[17px] bg-[#f2f1ed] p-[21px_18px] text-[#151613] sm:p-[23px_27px] lg:mt-11 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-[clamp(22px,4vw,58px)]">
          <div className="flex items-center gap-3 whitespace-nowrap">
            <span className="grid h-[39px] w-[39px] shrink-0 place-items-center rounded-full bg-[#f5c400] text-[27px] leading-none" aria-hidden="true">⌕</span>
            <div>
              <p className="mb-1 mt-0 text-[8px] font-bold tracking-[.15em] text-[#85877e]">BUSCÁ POR</p>
              <h2 className="m-0 text-base font-semibold tracking-[-.04em]">Encontrá el indicado</h2>
            </div>
          </div>

          <form className="grid grid-cols-2 items-end gap-x-2.5 gap-y-[13px] sm:grid-cols-2 lg:grid-cols-[repeat(3,minmax(0,1fr))_minmax(155px,.9fr)] lg:gap-3" onSubmit={handleSearch}>
            <label className="grid min-w-0 gap-[7px]">
              <span className="text-[9px] font-bold text-[#696b63]">Marca</span>
              <select className="h-11 min-w-0 w-full rounded-[3px] border border-[#151613]/15 bg-[#fffefa] px-[11px] text-[10px] text-[#151613] outline-none focus:border-[#a28a19] focus:ring-2 focus:ring-[#f5c400]/20 disabled:cursor-not-allowed disabled:bg-[#eeede8] disabled:text-[#a0a197] lg:h-[45px]" value={brand} onChange={(event) => { setBrand(event.target.value); setModel(""); }}>
                <option value="">Todas las marcas</option>
                {Object.keys(modelsByBrand).map((item) => <option value={item} key={item}>{item}</option>)}
              </select>
            </label>
            <label className="grid min-w-0 gap-[7px]">
              <span className="text-[9px] font-bold text-[#696b63]">Modelo</span>
              <select className="h-11 min-w-0 w-full rounded-[3px] border border-[#151613]/15 bg-[#fffefa] px-[11px] text-[10px] text-[#151613] outline-none focus:border-[#a28a19] focus:ring-2 focus:ring-[#f5c400]/20 disabled:cursor-not-allowed disabled:bg-[#eeede8] disabled:text-[#a0a197] lg:h-[45px]" value={model} onChange={(event) => setModel(event.target.value)} disabled={!brand}>
                <option value="">{brand ? "Todos los modelos" : "Primero elegí una marca"}</option>
                {models.map((item) => <option value={item} key={item}>{item}</option>)}
              </select>
            </label>
            <label className="grid min-w-0 gap-[7px]">
              <span className="text-[9px] font-bold text-[#696b63]">Año</span>
              <select className="h-11 min-w-0 w-full rounded-[3px] border border-[#151613]/15 bg-[#fffefa] px-[11px] text-[10px] text-[#151613] outline-none focus:border-[#a28a19] focus:ring-2 focus:ring-[#f5c400]/20 lg:h-[45px]" value={year} onChange={(event) => setYear(event.target.value)}>
                <option value="">Cualquier año</option>
                {years.map((item) => <option value={item} key={item}>{item}</option>)}
              </select>
            </label>
            <button className="col-span-2 flex min-h-[45px] items-center justify-between rounded-[3px] bg-[#f5c400] px-[14px] text-[10px] font-bold text-[#151613] transition hover:-translate-y-px hover:bg-[#ffda36] sm:col-span-2 lg:col-span-1 motion-reduce:transition-none" type="submit">
              Buscar vehículos <span className="text-base" aria-hidden="true">↗</span>
            </button>
          </form>
          <p className="m-0 text-[8px] leading-[1.5] text-[#85877e] lg:col-start-2">Elegí una marca para ver sus modelos disponibles.</p>
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-[25px] right-[max(3vw,18px)] hidden text-[8px] tracking-[.17em] text-[#c6c6c0] [writing-mode:vertical-rl] sm:block">
        SAN SALVADOR DE JUJUY · ARGENTINA
      </div>
    </section>
  );
}