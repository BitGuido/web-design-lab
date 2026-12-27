"use client";

import { useRef } from "react";

const vehicles = [
  { id: "01", brand: "Toyota", model: "Corolla", version: "XEI", year: "2022", mileage: "42.000 km", image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1000&q=85", tag: "Ingreso reciente" },
  { id: "02", brand: "Volkswagen", model: "Polo", version: "Comfortline", year: "2021", mileage: "51.000 km", image: "https://images.unsplash.com/photo-1611859266238-4b98091d9d9b?auto=format&fit=crop&w=1000&q=85", tag: "Ingreso reciente" },
  { id: "03", brand: "Ford", model: "Ranger", version: "XLT", year: "2020", mileage: "78.000 km", image: "https://images.unsplash.com/photo-1605893477799-b99e3b8b93fe?auto=format&fit=crop&w=1000&q=85", tag: "Ingreso reciente" },
  { id: "04", brand: "Chevrolet", model: "Cruze", version: "LTZ", year: "2019", mileage: "69.000 km", image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=85", tag: "Ingreso reciente" },
  { id: "05", brand: "Renault", model: "Duster", version: "Privilege", year: "2021", mileage: "47.000 km", image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85", tag: "Ingreso reciente" },
  { id: "06", brand: "Peugeot", model: "208", version: "Allure", year: "2022", mileage: "36.000 km", image: "https://images.unsplash.com/photo-1502161254066-6c74afbf07aa?auto=format&fit=crop&w=1000&q=85", tag: "Ingreso reciente" },
  { id: "07", brand: "Fiat", model: "Cronos", version: "Precision", year: "2020", mileage: "63.000 km", image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1000&q=85", tag: "Ingreso reciente" },
  { id: "08", brand: "Nissan", model: "Kicks", version: "Advance", year: "2021", mileage: "54.000 km", image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1000&q=85", tag: "Ingreso reciente" },
  { id: "09", brand: "Honda", model: "Civic", version: "EX", year: "2018", mileage: "82.000 km", image: "https://images.unsplash.com/photo-1555353540-64580b51c258?auto=format&fit=crop&w=1000&q=85", tag: "Ingreso reciente" },
  { id: "10", brand: "Jeep", model: "Renegade", version: "Longitude", year: "2020", mileage: "59.000 km", image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=85", tag: "Ingreso reciente" },
];

export default function LatestVehicles() {
  const trackRef = useRef<HTMLDivElement>(null);

  const move = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>(".vc-latest-card");
    const distance = card ? card.offsetWidth + 20 : track.clientWidth * 0.8;
    track.scrollBy({ left: direction * distance, behavior: "smooth" });
  };

  return (
    <section className="vc-latest section-wrap" id="vehiculos">
      <div className="vc-latest-heading">
        <div>
          <p className="eyebrow dark-eyebrow"><span /> RECIÉN LLEGADOS</p>
          <h2>Los últimos <em>ingresos.</em></h2>
        </div>
        <a className="vc-latest-catalog-link" href="#catalogo">
          Ver todo el catálogo <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="vc-latest-carousel">
        <button className="vc-latest-arrow vc-latest-arrow--previous" type="button" onClick={() => move(-1)} aria-label="Ver vehículos anteriores">
          <span aria-hidden="true">←</span>
        </button>
        <div className="vc-latest-track" ref={trackRef} aria-label="Los 10 vehículos más recientes">
          {vehicles.map((vehicle) => (
            <article className="vc-latest-card vehicle-card" key={vehicle.id}>
              <div className="vehicle-photo">
                <img src={vehicle.image} alt={`${vehicle.brand} ${vehicle.model}`} loading="lazy" />
                <span className="vehicle-tag">{vehicle.tag}</span>
                <span className="vehicle-number">{vehicle.id} / 10</span>
              </div>
              <div className="vehicle-info">
                <div className="vehicle-title-row">
                  <div>
                    <p className="vehicle-brand">{vehicle.brand}</p>
                    <h3>{vehicle.model}</h3>
                    <p className="vehicle-version">{vehicle.version}</p>
                  </div>
                  <span className="vehicle-year">{vehicle.year}</span>
                </div>
                <div className="vehicle-meta">
                  <span><i className="meta-icon">↗</i>{vehicle.mileage}</span>
                  <span><i className="meta-icon">◷</i>Consultar detalles</span>
                </div>
                <a className="vehicle-link" href="#contacto">
                  Consultar vehículo <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
        <button className="vc-latest-arrow vc-latest-arrow--next" type="button" onClick={() => move(1)} aria-label="Ver vehículos siguientes">
          <span aria-hidden="true">→</span>
        </button>
      </div>
      <p className="vc-latest-note">Deslizá para descubrir los últimos vehículos incorporados.</p>
    </section>
  );
}
