"use client";

import { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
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

const headquartersIcon = L.divIcon({
  className: "vc-leaflet-marker",
  html: `
    <div class="vc-leaflet-marker__main">
      <span>★</span>
    </div>
  `,
  iconSize: [42, 42],
  iconAnchor: [21, 42],
});

const branchIcon = L.divIcon({
  className: "vc-leaflet-marker",
  html: `
    <div class="vc-leaflet-marker__normal"></div>
  `,
  iconSize: [30, 30],
  iconAnchor: [15, 30],
});

const selectedIcon = L.divIcon({
  className: "vc-leaflet-marker",
  html: `
    <div class="vc-leaflet-marker__selected"></div>
  `,
  iconSize: [36, 36],
  iconAnchor: [18, 36],
});

function MapController({
  branch,
}: {
  branch?: Branch;
}) {
  const map = useMap();

  useEffect(() => {
    if (!branch?.coordinates) return;

    map.flyTo(branch.coordinates.slice().reverse() as [number, number], 15, {
      duration: 1.2,
    });
  }, [branch, map]);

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

        {branches.map((branch) => {
          if (!branch.coordinates) return null;

          const position: [number, number] = [
            branch.coordinates[1],
            branch.coordinates[0],
          ];

          const icon = branch.isHeadquarters
            ? headquartersIcon
            : branch.id === selectedBranchId
              ? selectedIcon
              : branchIcon;

          return (
            <Marker
              key={branch.id}
              position={position}
              icon={icon}
              eventHandlers={{
                click: () => onSelect(branch.id),
              }}
            />
          );
        })}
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