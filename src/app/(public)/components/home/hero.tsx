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
    <section className="vc-home-hero" id="inicio">
      <picture className="vc-home-hero__image" aria-hidden="true">
        <source
          media="(max-width: 700px)"
          srcSet="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=80"
        />
        <img
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2200&q=85"
          alt=""
        />
      </picture>
      <div className="vc-home-hero__veil" aria-hidden="true" />

      <div className="vc-home-hero__inner">
        <div className="vc-home-hero__intro">
          <p className="vc-home-hero__eyebrow"><span /> VIRTUAL CARS · BY TITO BECERRA</p>
          <h1>
            Encontrá tu próximo
            <em> vehículo.</em>
          </h1>
          <p className="vc-home-hero__description">
            Explorá nuestra selección y encontrá ese vehículo que estás buscando.
            Información clara y atención directa para ayudarte a elegir.
          </p>

          <div className="vc-home-hero__stat">
            <span className="vc-home-hero__stat-number">03</span>
            <span className="vc-home-hero__stat-copy">
              <strong>Autos disponibles</strong>
              <small>Conocé nuestra selección actual</small>
            </span>
          </div>
        </div>

        <div className="vc-home-hero__search">
          <div className="vc-home-hero__search-heading">
            <span className="vc-home-hero__search-icon" aria-hidden="true">⌕</span>
            <div>
              <p>ENCONTRÁ LO QUE BUSCÁS</p>
              <h2>Buscá tu próximo auto</h2>
            </div>
          </div>

          <form onSubmit={handleSearch}>
            <label className="vc-home-hero__field">
              <span>Marca</span>
              <select
                value={brand}
                onChange={(event) => {
                  setBrand(event.target.value);
                  setModel("");
                }}
              >
                <option value="">Todas las marcas</option>
                {Object.keys(modelsByBrand).map((item) => (
                  <option value={item} key={item}>{item}</option>
                ))}
              </select>
            </label>

            <label className="vc-home-hero__field">
              <span>Modelo</span>
              <select
                value={model}
                onChange={(event) => setModel(event.target.value)}
                disabled={!brand}
              >
                <option value="">{brand ? "Todos los modelos" : "Primero elegí una marca"}</option>
                {models.map((item) => (
                  <option value={item} key={item}>{item}</option>
                ))}
              </select>
            </label>

            <label className="vc-home-hero__field">
              <span>Año</span>
              <select value={year} onChange={(event) => setYear(event.target.value)}>
                <option value="">Cualquier año</option>
                {years.map((item) => (
                  <option value={item} key={item}>{item}</option>
                ))}
              </select>
            </label>

            <button className="vc-home-hero__submit" type="submit">
              Buscar vehículos <span aria-hidden="true">↗</span>
            </button>
          </form>
          <p className="vc-home-hero__search-note">Elegí una marca para ver sus modelos disponibles.</p>
        </div>
      </div>

      <div className="vc-home-hero__location">SAN SALVADOR DE JUJUY · ARGENTINA</div>
    </section>
  );
}
