"use client";

import { useState } from "react";
import type { Vehicle } from "../../vehicles-data";

export default function VehicleGallery({
  vehicle,
}: {
  vehicle: Vehicle;
}) {
  const [activeImage, setActiveImage] = useState(0);

  // Por ahora cada vehículo de prueba tiene una sola fotografía.
  // Más adelante este array recibirá todas las imágenes del vehículo.
  const images = [vehicle.image];

  return (
    <section className="min-w-0">
      <div className="relative aspect-[1.25] overflow-hidden bg-[#e4e3dd] sm:aspect-[1.55]">
        <img
          src={images[activeImage]}
          alt={`${vehicle.brand} ${vehicle.model} - fotografía ${activeImage + 1}`}
          className="h-full w-full object-cover"
        />

        {vehicle.featured && (
          <span className="absolute left-4 top-4 bg-[#f5c400] px-3 py-2 text-[8px] font-bold tracking-[.1em] text-[#151613]">
            VEHÍCULO DESTACADO
          </span>
        )}

        <span className="absolute bottom-4 right-4 bg-[#151613]/80 px-3 py-2 text-[9px] font-medium text-white">
          {activeImage + 1} / {images.length}
        </span>
      </div>

      <div className="mt-3 flex gap-2">
        {images.map((image, index) => (
          <button
            key={`${image}-${index}`}
            type="button"
            onClick={() => setActiveImage(index)}
            aria-label={`Ver fotografía ${index + 1}`}
            aria-pressed={activeImage === index}
            className={`h-[65px] w-[85px] shrink-0 overflow-hidden border-2 transition ${
              activeImage === index
                ? "border-[#f5c400]"
                : "border-transparent opacity-65 hover:opacity-100"
            }`}
          >
            <img src={image} alt="" className="h-full w-full object-cover" />
          </button>
        ))}

        <div className="flex items-center px-2 text-[9px] text-[#85877e]">
          {images.length} fotografía disponible
        </div>
      </div>
    </section>
  );
}