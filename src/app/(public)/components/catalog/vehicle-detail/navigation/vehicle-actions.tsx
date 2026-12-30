"use client";

import { useState } from "react";
import type { Vehicle } from "../../vehicles-data";

export default function VehicleActions({
  vehicle,
}: {
  vehicle: Vehicle;
}) {
  const [shareMessage, setShareMessage] = useState("");

  async function handleShare() {
    const url = window.location.href;

    try {
      if (navigator.share) {
        await navigator.share({
          title: `${vehicle.brand} ${vehicle.model} ${vehicle.year} | Virtual Cars`,
          url,
        });
        return;
      }

      await navigator.clipboard.writeText(url);
      setShareMessage("Enlace copiado");
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;

      setShareMessage("No se pudo compartir");
    }

    window.setTimeout(() => setShareMessage(""), 2200);
  }

  return (
    <div className="flex shrink-0 items-center gap-2">
      <button
        type="button"
        onClick={handleShare}
        className="inline-flex h-9 items-center gap-2 border border-[#151613]/15 bg-[#fffefa] px-3 text-[10px] font-semibold text-[#55574f] transition hover:border-[#151613]/40 hover:text-[#151613]"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path d="M12 15V3m-4 4 4-4 4 4" />
          <path d="M5 12v8h14v-8" />
        </svg>
        {shareMessage || "Compartir"}
      </button>

      <button
        type="button"
        disabled
        title="Próximamente"
        className="inline-flex h-9 cursor-not-allowed items-center gap-2 border border-[#151613]/15 bg-[#e8e7e1] px-3 text-[10px] font-semibold text-[#85877e] opacity-80"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <rect x="3" y="5" width="8" height="14" rx="1" />
          <rect x="13" y="5" width="8" height="14" rx="1" />
        </svg>
        Comparar
        <span className="text-[8px] font-normal">Próximamente</span>
      </button>
    </div>
  );
}