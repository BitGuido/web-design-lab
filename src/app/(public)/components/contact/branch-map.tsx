"use client";

import { useEffect, useRef } from "react";
import {
  Map,
  Marker,
  NavigationControl,
  setWorkerUrl,
} from "maplibre-gl";
import type { Branch } from "./branches-data";

setWorkerUrl(
  new URL(
    "maplibre-gl/dist/maplibre-gl-worker.mjs",
    import.meta.url
  ).toString()
);

type BranchMapProps = {
  branches: Branch[];
  selectedBranchId: string;
  onSelect: (id: string) => void;
};

export default function BranchMap({
  branches,
  selectedBranchId,
  onSelect,
}: BranchMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<Map | null>(null);
  const markersRef = useRef<Marker[]>([]);

  // Inicialización del mapa
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = new Map({
      container: containerRef.current,
      style: "https://tiles.openfreemap.org/styles/liberty",
      center: [-65.3, -24.18],
      zoom: 12
    });

    map.addControl(
      new NavigationControl({
        showCompass: false,
        visualizePitch: false,
      }),
      "top-right"
    );

    mapRef.current = map;

    return () => {
      markersRef.current.forEach((marker) => marker.remove());
      markersRef.current = [];

      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Marcadores de sucursales
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current = [];

    branches.forEach((branch) => {
      if (!branch.coordinates) return;

      const markerElement = document.createElement("button");

      markerElement.type = "button";
      markerElement.className = [
        "vc-branch-marker",
        branch.isHeadquarters ? "vc-branch-marker--main" : "",
        branch.id === selectedBranchId ? "vc-branch-marker--active" : "",
      ]
        .filter(Boolean)
        .join(" ");

      markerElement.setAttribute(
        "aria-label",
        `Seleccionar ${branch.name}`
      );

      markerElement.innerHTML = `
        <span class="vc-branch-marker__inner">
          ${branch.isHeadquarters ? "★" : ""}
        </span>
      `;

      markerElement.addEventListener("click", () => {
        onSelect(branch.id);
      });

      const marker = new Marker({
        element: markerElement,
        anchor: "bottom",
      })
        .setLngLat(branch.coordinates)
        .addTo(map);

      markersRef.current.push(marker);
    });

    const selectedBranch = branches.find(
      (branch) => branch.id === selectedBranchId
    );

    if (selectedBranch?.coordinates) {
      map.flyTo({
        center: selectedBranch.coordinates,
        zoom: 15,
        speed: 1.1,
        curve: 1.4,
        essential: true,
      });
    }
  }, [branches, selectedBranchId, onSelect]);

  return (
    <div className="relative h-full min-h-[390px] w-full overflow-hidden bg-[#e8e7e1] lg:min-h-[650px]">
      <div ref={containerRef} className="absolute inset-0" />

      <div className="pointer-events-none absolute bottom-5 left-5 z-[2] flex items-center gap-3 bg-[#fffefa] px-4 py-3 shadow-[0_8px_30px_rgba(21,22,19,.08)]">
        <span className="grid h-8 w-8 place-items-center bg-[#f5c400] text-[13px]">
          ★
        </span>

        <div className="flex flex-col gap-1">
          <span className="text-[9px] font-bold tracking-[.13em] text-[#151613]">
            CASA CENTRAL
          </span>

          <span className="text-[9px] text-[#85877e]">
            Virtual Cars · Jujuy
          </span>
        </div>
      </div>
    </div>
  );
}