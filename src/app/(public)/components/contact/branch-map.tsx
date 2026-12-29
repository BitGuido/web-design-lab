"use client";

import { useEffect, useRef } from "react";
import {
  MapContainer,
  TileLayer,
  ZoomControl,
  useMap,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

import type { Branch } from "./branches-data";

type BranchMapProps = {
  branches: Branch[];
  selectedBranchId: string;
  onSelect: (id: string) => void;
};

function MapController({ branch }: { branch?: Branch }) {
  const map = useMap();

  useEffect(() => {
    if (!branch?.coordinates) return;

    map.flyTo(
      [branch.coordinates[1], branch.coordinates[0]],
      15,
      { duration: 1.2 }
    );
  }, [branch, map]);

  return null;
}

function createBranchMarkers(
  group: L.MarkerClusterGroup,
  branches: Branch[],
  selectedBranchId: string,
  onSelect: (id: string) => void
) {
  group.clearLayers();

  branches.forEach((branch) => {
    if (!branch.coordinates) return;

    const position: [number, number] = [
      branch.coordinates[1],
      branch.coordinates[0],
    ];

    const isSelected = branch.id === selectedBranchId;

    const icon = L.divIcon({
      className: "vc-leaflet-marker",
      html: branch.isHeadquarters
        ? `<div class="vc-leaflet-marker__main"><span>★</span></div>`
        : isSelected
          ? `<div class="vc-leaflet-marker__selected"></div>`
          : `<div class="vc-leaflet-marker__normal"></div>`,
      iconSize: branch.isHeadquarters
        ? [42, 42]
        : isSelected
          ? [36, 36]
          : [30, 30],
      iconAnchor: branch.isHeadquarters
        ? [21, 42]
        : isSelected
          ? [18, 36]
          : [15, 30],
    });

    const marker = L.marker(position, { icon });

    marker.on("click", () => {
      onSelect(branch.id);
    });

    group.addLayer(marker);
  });
}

function BranchMarkers({
  branches,
  selectedBranchId,
  onSelect,
}: BranchMapProps) {
  const map = useMap();

  const clusterRef = useRef<L.MarkerClusterGroup | null>(null);

  const branchesRef = useRef(branches);
  const selectedIdRef = useRef(selectedBranchId);
  const onSelectRef = useRef(onSelect);

  useEffect(() => {
    branchesRef.current = branches;
    selectedIdRef.current = selectedBranchId;
    onSelectRef.current = onSelect;
  }, [branches, selectedBranchId, onSelect]);

  // Inicializar el grupo de clusters.
  useEffect(() => {
    let cancelled = false;

    async function initializeClusters() {
      // Cargar el plugin antes de utilizar la API de Leaflet.
      await import("leaflet.markercluster");

      if (cancelled) return;

      const clusters = L.markerClusterGroup({
        maxClusterRadius: 55,
        zoomToBoundsOnClick: true,
        spiderfyOnMaxZoom: true,
        showCoverageOnHover: false,
        animate: true,

        iconCreateFunction: (cluster) =>
          L.divIcon({
            className: "vc-branch-cluster",
            html: `
              <div class="vc-branch-cluster__inner">
                +${cluster.getChildCount()}
              </div>
            `,
            iconSize: [48, 48],
            iconAnchor: [24, 24],
          }),
      });

      if (cancelled) {
        clusters.clearLayers();
        return;
      }

      clusterRef.current = clusters;

      // Agregar los marcadores actuales.
      createBranchMarkers(
        clusters,
        branchesRef.current,
        selectedIdRef.current,
        onSelectRef.current
      );

      map.addLayer(clusters);
    }

    initializeClusters().catch((error) => {
      if (!cancelled) {
        console.error("Error inicializando clusters:", error);
      }
    });

    return () => {
      cancelled = true;

      const clusters = clusterRef.current;

      if (clusters) {
        map.removeLayer(clusters);
        clusters.clearLayers();
        clusterRef.current = null;
      }
    };
  }, [map]);

  // Actualizar los marcadores cuando cambian las sucursales.
  useEffect(() => {
    const clusters = clusterRef.current;

    if (!clusters) return;

    createBranchMarkers(
      clusters,
      branches,
      selectedBranchId,
      onSelect
    );
  }, [branches, selectedBranchId, onSelect]);

  return null;
}

export default function BranchMap({
  branches,
  selectedBranchId,
  onSelect,
}: BranchMapProps) {
  const selectedBranch = branches.find(
    (branch) => branch.id === selectedBranchId
  );

  const initialCoordinates: [number, number] =
    selectedBranch?.coordinates
      ? [
          selectedBranch.coordinates[1],
          selectedBranch.coordinates[0],
        ]
      : [-24.1858, -65.2995];

  return (
    <div className="relative h-full min-h-[390px] w-full overflow-hidden bg-[#e8e7e1] lg:min-h-[650px]">
      <MapContainer
        center={initialCoordinates}
        zoom={12}
        scrollWheelZoom
        zoomControl={false}
        className="h-full min-h-[390px] w-full lg:min-h-[650px]"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <ZoomControl position="topright" />

        <MapController branch={selectedBranch} />

        <BranchMarkers
          branches={branches}
          selectedBranchId={selectedBranchId}
          onSelect={onSelect}
        />
      </MapContainer>

      <div className="pointer-events-none absolute bottom-5 left-5 z-[500] flex items-center gap-3 bg-[#fffefa] px-4 py-3 shadow-[0_8px_30px_rgba(21,22,19,.08)]">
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