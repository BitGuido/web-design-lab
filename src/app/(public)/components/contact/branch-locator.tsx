"use client";

import { useCallback, useMemo, useState } from "react";
import { branches } from "./branches-data";
import dynamic from "next/dynamic";

const BranchMap = dynamic(() => import("./branch-map"), {
  ssr: false,
  loading: () => (
    <div className="min-h-[390px] w-full animate-pulse bg-[#e8e7e1] lg:min-h-[650px]" />
  ),
});

export default function BranchLocator() {
  const initialBranch = branches[0];

  const [selectedBranchId, setSelectedBranchId] = useState(
    initialBranch?.id ?? ""
  );
  const [selectedProvince, setSelectedProvince] = useState(
    initialBranch?.province ?? ""
  );
  const [selectedCity, setSelectedCity] = useState(
    initialBranch?.city ?? ""
  );

  const provinces = useMemo(
    () => [...new Set(branches.map((branch) => branch.province))],
    []
  );

  const cities = useMemo(
    () =>
      [
        ...new Set(
          branches
            .filter((branch) => branch.province === selectedProvince)
            .map((branch) => branch.city)
        ),
      ],
    [selectedProvince]
  );

  const availableBranches = useMemo(
    () =>
      branches.filter(
        (branch) =>
          branch.province === selectedProvince &&
          branch.city === selectedCity
      ),
    [selectedProvince, selectedCity]
  );

  const selectedBranch =
    branches.find((branch) => branch.id === selectedBranchId) ??
    availableBranches[0];

  const handleSelectBranch = useCallback((id: string) => {
    const branch = branches.find((item) => item.id === id);
    if (!branch) return;

    setSelectedBranchId(branch.id);
    setSelectedProvince(branch.province);
    setSelectedCity(branch.city);
  }, []);

  const handleProvinceChange = (province: string) => {
    const firstBranch = branches.find(
      (branch) => branch.province === province
    );

    setSelectedProvince(province);

    if (firstBranch) {
      setSelectedCity(firstBranch.city);
      setSelectedBranchId(firstBranch.id);
    }
  };

  const handleCityChange = (city: string) => {
    const firstBranch = branches.find(
      (branch) =>
        branch.province === selectedProvince && branch.city === city
    );

    setSelectedCity(city);

    if (firstBranch) {
      setSelectedBranchId(firstBranch.id);
    }
  };

  const mapsUrl = selectedBranch
    ? selectedBranch.coordinates
      ? `https://www.google.com/maps/dir/?api=1&destination=${selectedBranch.coordinates[1]},${selectedBranch.coordinates[0]}`
      : selectedBranch.address !== "Dirección pendiente de cargar"
        ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
            `${selectedBranch.address}, ${selectedBranch.city}, ${selectedBranch.province}, Argentina`
          )}`
        : undefined
    : undefined;

  const phoneNumber = selectedBranch?.phone.replace(/\D/g, "");
  const whatsappUrl = phoneNumber
    ? `https://wa.me/${phoneNumber}`
    : undefined;

  return (
    <section
      id="sucursales"
      className="bg-[#fffefa] px-5 py-20 sm:px-8 sm:py-24 lg:px-[max(7vw,48px)] lg:py-[115px]"
      aria-labelledby="branch-locator-title"
    >
      <div className="mx-auto grid w-full max-w-[1380px] grid-cols-1 items-stretch gap-12 lg:grid-cols-[.82fr_1.18fr] lg:gap-[clamp(45px,6vw,90px)]">
        {/* INFORMACIÓN */}
        <div className="flex flex-col items-start justify-center">
          <p className="mb-0 flex items-center gap-2.5 text-[9px] font-bold tracking-[.2em] text-[#85877e] sm:text-[10px]">
            <span className="h-0.5 w-[21px] bg-[#f5c400]" />
            NUESTRAS UBICACIONES
          </p>

          <h2
            id="branch-locator-title"
            className="mb-0 mt-6 max-w-[500px] text-[clamp(42px,5vw,64px)] font-medium leading-[1.02] tracking-[-.075em]"
          >
            Encontranos
            <em className="block font-serif font-normal text-[#85877e]">
              cerca tuyo.
            </em>
          </h2>

          <p className="mb-0 mt-6 max-w-[430px] text-[12px] leading-[2] text-[#73756c] sm:text-[13px]">
            Conocé nuestra casa central y descubrí todas las sucursales de
            Virtual Cars. Encontrá la más cercana y acercate a visitarnos.
          </p>

          {/* BUSCADOR */}
          <div className="mt-9 grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-2">
              <span className="text-[9px] font-bold tracking-[.14em] text-[#85877e]">
                PROVINCIA
              </span>

              <select
                value={selectedProvince}
                onChange={(event) =>
                  handleProvinceChange(event.target.value)
                }
                className="h-12 w-full appearance-none border border-[#151613]/15 bg-[#f2f1ed] px-4 text-[11px] text-[#151613] outline-none transition-colors focus:border-[#f5c400]"
              >
                {provinces.map((province) => (
                  <option key={province} value={province}>
                    {province}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-[9px] font-bold tracking-[.14em] text-[#85877e]">
                CIUDAD
              </span>

              <select
                value={selectedCity}
                onChange={(event) => handleCityChange(event.target.value)}
                className="h-12 w-full appearance-none border border-[#151613]/15 bg-[#f2f1ed] px-4 text-[11px] text-[#151613] outline-none transition-colors focus:border-[#f5c400]"
              >
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* SELECCIÓN DE SUCURSAL */}
          {availableBranches.length > 1 && (
            <label className="mt-5 flex w-full flex-col gap-2">
              <span className="text-[9px] font-bold tracking-[.14em] text-[#85877e]">
                SUCURSAL
              </span>

              <select
                value={selectedBranchId}
                onChange={(event) =>
                  handleSelectBranch(event.target.value)
                }
                className="h-12 w-full appearance-none border border-[#151613]/15 bg-[#f2f1ed] px-4 text-[11px] text-[#151613] outline-none focus:border-[#f5c400]"
              >
                {availableBranches.map((branch) => (
                  <option key={branch.id} value={branch.id}>
                    {branch.name}
                  </option>
                ))}
              </select>
            </label>
          )}

          {/* DATOS DE LA SUCURSAL */}
          {selectedBranch && (
            <div className="mt-9 w-full border-t border-[#151613]/10 pt-7">
              {selectedBranch.isHeadquarters && (
                <span className="mb-5 inline-flex items-center gap-2 bg-[#f5c400]/20 px-3 py-2 text-[9px] font-bold tracking-[.12em] text-[#151613]">
                  <span className="text-[13px]">★</span>
                  NUESTRA CASA CENTRAL
                </span>
              )}

              <h3 className="mb-0 text-[27px] font-medium tracking-[-.055em]">
                {selectedBranch.name}
              </h3>

              <div className="mt-6 flex flex-col gap-5">
                {/* DIRECCIÓN */}
                <div className="flex gap-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center bg-[#f2f1ed] text-[15px]">
                    ↗
                  </span>

                  <div className="flex flex-col gap-1">
                    <span className="text-[9px] font-bold tracking-[.13em] text-[#85877e]">
                      DIRECCIÓN
                    </span>
                    <p className="m-0 text-[11px] leading-[1.8] text-[#55574f]">
                      {selectedBranch.address}
                      {selectedBranch.address ===
                        "Dirección pendiente de cargar" && (
                        <span className="block text-[9px] text-[#a09f95]">
                          Pendiente de completar
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                {/* HORARIOS */}
                <div className="flex gap-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center bg-[#f2f1ed] text-[15px]">
                    ◷
                  </span>

                  <div className="flex flex-col gap-1">
                    <span className="text-[9px] font-bold tracking-[.13em] text-[#85877e]">
                      HORARIOS DE ATENCIÓN
                    </span>

                    {selectedBranch.schedule.map((schedule) => (
                      <p
                        key={schedule}
                        className="m-0 text-[11px] leading-[1.8] text-[#55574f]"
                      >
                        {schedule}
                      </p>
                    ))}
                  </div>
                </div>

                {/* TELÉFONO */}
                <div className="flex gap-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center bg-[#f2f1ed] text-[15px]">
                    ☎
                  </span>

                  <div className="flex flex-col gap-1">
                    <span className="text-[9px] font-bold tracking-[.13em] text-[#85877e]">
                      TELÉFONO
                    </span>

                    <p className="m-0 text-[11px] text-[#55574f]">
                      {selectedBranch.phone || "Pendiente de cargar"}
                    </p>
                  </div>
                </div>
              </div>

              {/* ACCIONES */}
              <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-disabled={!mapsUrl}
                  tabIndex={mapsUrl ? 0 : -1}
                  className={`flex h-[49px] flex-1 items-center justify-center gap-3 bg-[#f5c400] px-5 text-[10px] font-bold tracking-[.08em] text-[#151613] transition-colors hover:bg-[#e5b800] ${
                    !mapsUrl ? "pointer-events-none opacity-40" : ""
                  }`}
                >
                  CÓMO LLEGAR
                  <span className="text-[15px]">↗</span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-disabled={!whatsappUrl}
                  tabIndex={whatsappUrl ? 0 : -1}
                  className={`flex h-[49px] flex-1 items-center justify-center gap-3 border border-[#151613]/20 px-5 text-[10px] font-bold tracking-[.08em] text-[#151613] transition-colors hover:border-[#151613] hover:bg-[#151613] hover:text-white ${
                    !whatsappUrl ? "pointer-events-none opacity-40" : ""
                  }`}
                >
                  CONTACTAR SUCURSAL
                  <span className="text-[15px]">↗</span>
                </a>
              </div>
            </div>
          )}
        </div>

        {/* MAPA */}
        <div className="relative min-h-[390px] overflow-hidden lg:min-h-[650px]">
          <BranchMap
            branches={branches}
            selectedBranchId={selectedBranchId}
            onSelect={handleSelectBranch}
          />
        </div>
      </div>
    </section>
  );
}