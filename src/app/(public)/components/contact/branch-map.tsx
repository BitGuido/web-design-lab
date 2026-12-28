"use client";

import { useEffect } from "react";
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


function BranchMarkers({
  branches,
  selectedBranchId,
  onSelect,
}: BranchMapProps) {
  const map = useMap();

  useEffect(() => {
    let cancelled = false;
    let clusterGroup: L.LayerGroup | null = null;

    async function initializeClusters() {
      const { MarkerClusterGroup } = await import("leaflet.markercluster");

      if (cancelled) return;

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

      const clusters = new MarkerClusterGroup({
        maxClusterRadius: 55,
        zoomToBoundsOnClick: true,
        spiderfyOnMaxZoom: true,
        showCoverageOnHover: false,
        animate: true,

        iconCreateFunction: (cluster) => {
          return L.divIcon({
            className: "vc-branch-cluster",
            html: `
              <div class="vc-branch-cluster__inner">
                +${cluster.getChildCount()}
              </div>
            `,
            iconSize: [48, 48],
            iconAnchor: [24, 24],
          });
        },
      });

      branches.forEach((branch) => {
        if (!branch.coordinates) return;

        const position: [number, number] = [
          branch.coordinates[1],
          branch.coordinates[0],
        ];

        const icon = branch.isHeadquarters
          ? headquartersIcon
          : branch.id === selectedBranchId
            ? selectedIcon
            : branchIcon;

        const marker = L.marker(position, { icon });

        marker.on("click", () => onSelect(branch.id));

        clusters.addLayer(marker);
      });

      if (cancelled) {
        clusters.clearLayers();
        return;
      }

      clusterGroup = clusters;
      map.addLayer(clusters);
    }

    initializeClusters().catch((error) => {
      if (!cancelled) {
        console.error("Error inicializando sucursales:", error);
      }
    });

    return () => {
      cancelled = true;

      if (clusterGroup) {
        if (map.hasLayer(clusterGroup)) {
          map.removeLayer(clusterGroup);
        }

        clusterGroup.clearLayers();
        clusterGroup = null;
      }
    };
  }, [map, branches, selectedBranchId, onSelect]);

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