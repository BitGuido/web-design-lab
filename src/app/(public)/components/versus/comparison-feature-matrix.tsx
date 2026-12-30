import type { Vehicle } from "../catalog/vehicles-data";

type FeatureStatus = {
  label: string;
  status: "yes" | "no" | "unknown" | "value";
};

const GROUPS = [
  { slug: "seguridad", label: "Seguridad", description: "Protección y asistencia al conductor" },
  { slug: "entretenimiento", label: "Tecnología", description: "Conectividad y multimedia" },
  { slug: "confort", label: "Confort", description: "Comodidad y experiencia de uso" },
  { slug: "exterior", label: "Exterior", description: "Diseño y equipamiento exterior" },
  { slug: "interior", label: "Interior", description: "Terminaciones y equipamiento interior" },
];

function getStatus(vehicle: Vehicle, slug: string): FeatureStatus {
  const feature = vehicle.features.find((item) => item.slug === slug);

  if (!feature) {
    return { label: "Sin datos", status: "unknown" };
  }

  if (feature.dataType === "BOOLEAN") {
    if (feature.booleanValue === true) {
      return { label: "Sí", status: "yes" };
    }

    if (feature.booleanValue === false) {
      return { label: "No", status: "no" };
    }

    return { label: "Sin datos", status: "unknown" };
  }

  if (feature.dataType === "SELECT") {
    return feature.selectedOption
      ? { label: feature.selectedOption.label, status: "value" }
      : { label: "Sin datos", status: "unknown" };
  }

  if (feature.dataType === "MULTI_SELECT") {
    return feature.selectedOptions.length
      ? {
          label: feature.selectedOptions.map((option) => option.label).join(", "),
          status: "value",
        }
      : { label: "Sin datos", status: "unknown" };
  }

  const rawValue =
    feature.dataType === "TEXT"
      ? feature.textValue
      : feature.dataType === "NUMBER"
        ? feature.numberValue
        : feature.decimalValue;

  if (rawValue === null || rawValue === "") {
    return { label: "Sin datos", status: "unknown" };
  }

  return {
    label: `${rawValue}${feature.unit ? ` ${feature.unit}` : ""}`,
    status: "value",
  };
}

function Status({ item }: { item: FeatureStatus }) {
  const styles = {
    yes: "bg-[#e6eee8] text-[#496b54]",
    no: "bg-[#f1e8e5] text-[#9a6256]",
    unknown: "bg-[#efeee9] text-[#929187]",
    value: "bg-[#e9edf0] text-[#526b7b]",
  };

  const symbols = {
    yes: "✓",
    no: "✕",
    unknown: "—",
    value: "•",
  };

  return (
    <span
      className={`inline-flex max-w-full items-center gap-1.5 rounded-sm px-2 py-1 text-[9px] font-semibold ${styles[item.status]}`}
      title={item.label}
    >
      <span aria-hidden="true">{symbols[item.status]}</span>
      <span className="truncate">{item.label}</span>
    </span>
  );
}

export default function ComparisonFeatureMatrix({
  vehicles,
}: {
  vehicles: Vehicle[];
}) {
  if (vehicles.length < 2) return null;

  const availableGroups = GROUPS.map((group) => {
    const features = new Map<
      string,
      { slug: string; name: string }
    >();

    for (const vehicle of vehicles) {
      for (const feature of vehicle.features) {
        if (feature.group.slug === group.slug) {
          features.set(feature.slug, {
            slug: feature.slug,
            name: feature.name,
          });
        }
      }
    }

    return {
      ...group,
      features: Array.from(features.values()).sort((a, b) =>
        a.name.localeCompare(b.name, "es"),
      ),
    };
  }).filter((group) => group.features.length > 0);

  if (availableGroups.length === 0) return null;

  return (
    <section className="mt-10">
      <div className="mb-6">
        <p className="mb-2 text-[9px] font-bold tracking-[.17em] text-[#85877e]">
          EQUIPAMIENTO DETALLADO
        </p>

        <h2 className="m-0 text-[25px] font-semibold tracking-[-.055em] text-[#20221e]">
          ¿Qué trae cada vehículo?
        </h2>

        <p className="mb-0 mt-2 max-w-[620px] text-[11px] leading-6 text-[#77796f]">
          Compará características concretas de cada unidad. Los estados
          distinguen entre equipamiento confirmado, ausencia confirmada
          e información que todavía no fue cargada.
        </p>
      </div>

      <div className="mb-5 flex flex-wrap gap-2">
        <Status item={{ label: "Sí", status: "yes" }} />
        <Status item={{ label: "No", status: "no" }} />
        <Status item={{ label: "Sin datos", status: "unknown" }} />
        <Status item={{ label: "Valor específico", status: "value" }} />
      </div>

      <div className="space-y-4">
        {availableGroups.map((group) => (
          <article
            key={group.slug}
            className="overflow-hidden border border-[#151613]/10 bg-[#fffefa]"
          >
            <div className="border-b border-[#151613]/10 bg-[#f0efe9] px-5 py-4">
              <h3 className="m-0 text-[13px] font-semibold text-[#20221e]">
                {group.label}
              </h3>
              <p className="mb-0 mt-1 text-[9px] text-[#85877e]">
                {group.description}
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#151613]/10">
                    <th className="w-[190px] px-5 py-3 text-[9px] font-bold tracking-[.1em] text-[#85877e]">
                      CARACTERÍSTICA
                    </th>

                    {vehicles.map((vehicle) => (
                      <th
                        key={vehicle.id}
                        className="min-w-[145px] px-4 py-3 text-[10px] font-semibold text-[#55574f]"
                      >
                        {vehicle.brand} {vehicle.model}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {group.features.map((feature, index) => (
                    <tr
                      key={feature.slug}
                      className={
                        index % 2 === 0
                          ? "bg-white"
                          : "bg-[#f8f7f3]"
                      }
                    >
                      <th
                        scope="row"
                        className="px-5 py-3 text-[10px] font-medium text-[#55574f]"
                      >
                        {feature.name}
                      </th>

                      {vehicles.map((vehicle) => (
                        <td
                          key={`${vehicle.id}-${feature.slug}`}
                          className="px-4 py-3"
                        >
                          <Status
                            item={getStatus(vehicle, feature.slug)}
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}