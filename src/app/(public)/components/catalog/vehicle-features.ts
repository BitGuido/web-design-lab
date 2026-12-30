export type FeatureDataType =
  | "TEXT"
  | "NUMBER"
  | "DECIMAL"
  | "BOOLEAN"
  | "SELECT"
  | "MULTI_SELECT";

export type FeatureGroupDefinition = {
  name: string;
  slug: string;
  position: number;
};

export type FeatureDefinition = {
  name: string;
  slug: string;
  dataType: FeatureDataType;
  unit: string | null;
  group: FeatureGroupDefinition;
  options?: readonly string[];
};

const groups = {
  general: {
    name: "General",
    slug: "general",
    position: 0,
  },
  seguridad: {
    name: "Seguridad",
    slug: "seguridad",
    position: 1,
  },
  rendimiento: {
    name: "Rendimiento",
    slug: "rendimiento",
    position: 2,
  },
  entretenimiento: {
    name: "Entretenimiento y conectividad",
    slug: "entretenimiento",
    position: 3,
  },
  confort: {
    name: "Confort",
    slug: "confort",
    position: 4,
  },
  exterior: {
    name: "Exterior",
    slug: "exterior",
    position: 5,
  },
  interior: {
    name: "Interior",
    slug: "interior",
    position: 6,
  },
} satisfies Record<string, FeatureGroupDefinition>;

export const vehicleFeatureDefinitions: FeatureDefinition[] = [
  // GENERAL
  {
    name: "Combustible",
    slug: "combustible",
    dataType: "SELECT",
    unit: null,
    group: groups.general,
    options: ["Nafta", "Diésel", "GNC", "Eléctrico", "Híbrido", "Otro"],
  },
  {
    name: "Transmisión",
    slug: "transmision",
    dataType: "SELECT",
    unit: null,
    group: groups.general,
    options: ["Manual", "Automática", "CVT", "Otra"],
  },
  {
    name: "Motor",
    slug: "motor",
    dataType: "TEXT",
    unit: null,
    group: groups.general,
  },
  {
    name: "Carrocería",
    slug: "carroceria",
    dataType: "SELECT",
    unit: null,
    group: groups.general,
    options: [
      "Sedán",
      "Hatchback",
      "SUV",
      "Pickup",
      "Coupé",
      "Cabriolet",
      "Rural",
      "Otro",
    ],
  },
  {
    name: "Puertas",
    slug: "puertas",
    dataType: "NUMBER",
    unit: null,
    group: groups.general,
  },
  {
    name: "Tracción",
    slug: "traccion",
    dataType: "SELECT",
    unit: null,
    group: groups.general,
    options: ["Delantera", "Trasera", "Integral", "4x4"],
  },
  {
    name: "Color",
    slug: "color",
    dataType: "TEXT",
    unit: null,
    group: groups.general,
  },

  // SEGURIDAD
  {
    name: "Airbag del conductor",
    slug: "airbag-conductor",
    dataType: "BOOLEAN",
    unit: null,
    group: groups.seguridad,
  },
  {
    name: "Airbag del acompañante",
    slug: "airbag-acompanante",
    dataType: "BOOLEAN",
    unit: null,
    group: groups.seguridad,
  },
  {
    name: "Airbags laterales",
    slug: "airbags-laterales",
    dataType: "BOOLEAN",
    unit: null,
    group: groups.seguridad,
  },
  {
    name: "Airbags de cortina",
    slug: "airbags-cortina",
    dataType: "BOOLEAN",
    unit: null,
    group: groups.seguridad,
  },
  {
    name: "Frenos ABS",
    slug: "abs",
    dataType: "BOOLEAN",
    unit: null,
    group: groups.seguridad,
  },
  {
    name: "Control de estabilidad",
    slug: "control-estabilidad",
    dataType: "BOOLEAN",
    unit: null,
    group: groups.seguridad,
  },
  {
    name: "Control de tracción",
    slug: "control-traccion",
    dataType: "BOOLEAN",
    unit: null,
    group: groups.seguridad,
  },
  {
    name: "Cámara de retroceso",
    slug: "camara-retroceso",
    dataType: "BOOLEAN",
    unit: null,
    group: groups.seguridad,
  },
  {
    name: "Sensores de estacionamiento",
    slug: "sensores-estacionamiento",
    dataType: "SELECT",
    unit: null,
    group: groups.seguridad,
    options: ["Delanteros", "Traseros", "Delanteros y traseros"],
  },
  {
    name: "Anclajes ISOFIX",
    slug: "isofix",
    dataType: "BOOLEAN",
    unit: null,
    group: groups.seguridad,
  },

  // RENDIMIENTO
  {
    name: "Cilindrada",
    slug: "cilindrada",
    dataType: "NUMBER",
    unit: "cc",
    group: groups.rendimiento,
  },
  {
    name: "Potencia",
    slug: "potencia",
    dataType: "NUMBER",
    unit: "CV",
    group: groups.rendimiento,
  },
  {
    name: "Torque",
    slug: "torque",
    dataType: "NUMBER",
    unit: "Nm",
    group: groups.rendimiento,
  },
  {
    name: "Cantidad de cilindros",
    slug: "cantidad-cilindros",
    dataType: "NUMBER",
    unit: null,
    group: groups.rendimiento,
  },
  {
    name: "Tipo de aspiración",
    slug: "aspiracion",
    dataType: "SELECT",
    unit: null,
    group: groups.rendimiento,
    options: ["Natural", "Turbo", "Biturbo", "Supercargado"],
  },
  {
    name: "Capacidad del tanque",
    slug: "capacidad-tanque",
    dataType: "NUMBER",
    unit: "litros",
    group: groups.rendimiento,
  },
  {
    name: "Consumo mixto",
    slug: "consumo-mixto",
    dataType: "DECIMAL",
    unit: "L/100 km",
    group: groups.rendimiento,
  },

  // ENTRETENIMIENTO Y CONECTIVIDAD
  {
    name: "Pantalla multimedia",
    slug: "pantalla-multimedia",
    dataType: "BOOLEAN",
    unit: null,
    group: groups.entretenimiento,
  },
  {
    name: "Bluetooth",
    slug: "bluetooth",
    dataType: "BOOLEAN",
    unit: null,
    group: groups.entretenimiento,
  },
  {
    name: "Android Auto",
    slug: "android-auto",
    dataType: "BOOLEAN",
    unit: null,
    group: groups.entretenimiento,
  },
  {
    name: "Apple CarPlay",
    slug: "apple-carplay",
    dataType: "BOOLEAN",
    unit: null,
    group: groups.entretenimiento,
  },
  {
    name: "GPS integrado",
    slug: "gps",
    dataType: "BOOLEAN",
    unit: null,
    group: groups.entretenimiento,
  },
  {
    name: "Puertos USB",
    slug: "puertos-usb",
    dataType: "NUMBER",
    unit: null,
    group: groups.entretenimiento,
  },
  {
    name: "Cantidad de parlantes",
    slug: "cantidad-parlantes",
    dataType: "NUMBER",
    unit: null,
    group: groups.entretenimiento,
  },

  // CONFORT
  {
    name: "Aire acondicionado",
    slug: "aire-acondicionado",
    dataType: "BOOLEAN",
    unit: null,
    group: groups.confort,
  },
  {
    name: "Climatizador",
    slug: "climatizador",
    dataType: "SELECT",
    unit: null,
    group: groups.confort,
    options: ["Manual", "Automático", "Bizona"],
  },
  {
    name: "Dirección asistida",
    slug: "direccion-asistida",
    dataType: "BOOLEAN",
    unit: null,
    group: groups.confort,
  },
  {
    name: "Control de crucero",
    slug: "control-crucero",
    dataType: "BOOLEAN",
    unit: null,
    group: groups.confort,
  },
  {
    name: "Levantavidrios eléctricos",
    slug: "levantavidrios-electricos",
    dataType: "BOOLEAN",
    unit: null,
    group: groups.confort,
  },
  {
    name: "Cierre centralizado",
    slug: "cierre-centralizado",
    dataType: "BOOLEAN",
    unit: null,
    group: groups.confort,
  },
  {
    name: "Techo solar",
    slug: "techo-solar",
    dataType: "BOOLEAN",
    unit: null,
    group: groups.confort,
  },
  {
    name: "Asientos eléctricos",
    slug: "asientos-electricos",
    dataType: "BOOLEAN",
    unit: null,
    group: groups.confort,
  },

  // EXTERIOR
  {
    name: "Tipo de iluminación",
    slug: "tipo-iluminacion",
    dataType: "SELECT",
    unit: null,
    group: groups.exterior,
    options: ["Halógena", "LED", "Xenón"],
  },
  {
    name: "Faros antiniebla",
    slug: "faros-antiniebla",
    dataType: "BOOLEAN",
    unit: null,
    group: groups.exterior,
  },
  {
    name: "Espejos eléctricos",
    slug: "espejos-electricos",
    dataType: "BOOLEAN",
    unit: null,
    group: groups.exterior,
  },
  {
    name: "Llantas de aleación",
    slug: "llantas-aleacion",
    dataType: "BOOLEAN",
    unit: null,
    group: groups.exterior,
  },
  {
    name: "Tamaño de llantas",
    slug: "tamano-llantas",
    dataType: "NUMBER",
    unit: "pulgadas",
    group: groups.exterior,
  },
  {
    name: "Barras de techo",
    slug: "barras-techo",
    dataType: "BOOLEAN",
    unit: null,
    group: groups.exterior,
  },

  // INTERIOR
  {
    name: "Tapizado",
    slug: "tapizado",
    dataType: "SELECT",
    unit: null,
    group: groups.interior,
    options: ["Tela", "Cuero", "Cuero sintético", "Alcántara"],
  },
  {
    name: "Volante multifunción",
    slug: "volante-multifuncion",
    dataType: "BOOLEAN",
    unit: null,
    group: groups.interior,
  },
  {
    name: "Asientos traseros abatibles",
    slug: "asientos-traseros-abatibles",
    dataType: "BOOLEAN",
    unit: null,
    group: groups.interior,
  },
  {
    name: "Iluminación ambiental",
    slug: "iluminacion-ambiental",
    dataType: "BOOLEAN",
    unit: null,
    group: groups.interior,
  },
];

export type VehicleFeature = {
  id: string;
  definitionId: string;
  name: string;
  slug: string;
  dataType: FeatureDataType;
  unit: string | null;
  group: FeatureGroupDefinition;
  textValue: string | null;
  numberValue: number | null;
  decimalValue: number | null;
  booleanValue: boolean | null;
  selectedOption: {
    id: string;
    label: string;
    value: string;
  } | null;
  selectedOptions: {
    id: string;
    label: string;
    value: string;
  }[];
};

export type VehicleFeatureInput =
  | string
  | number
  | boolean
  | string[]
  | null
  | undefined;


export function createVehicleFeatures(
  values: Record<string, VehicleFeatureInput>,
): VehicleFeature[] {
  const result: VehicleFeature[] = [];

  for (const definition of vehicleFeatureDefinitions) {
    const rawValue = values[definition.slug];

    if (
      rawValue === null ||
      rawValue === undefined ||
      rawValue === ""
    ) {
      continue;
    }

    const base: VehicleFeature = {
      id: `demo-${definition.slug}`,
      definitionId: definition.slug,
      name: definition.name,
      slug: definition.slug,
      dataType: definition.dataType,
      unit: definition.unit,
      group: definition.group,
      textValue: null,
      numberValue: null,
      decimalValue: null,
      booleanValue: null,
      selectedOption: null,
      selectedOptions: [],
    };

    switch (definition.dataType) {
      case "TEXT": {
        if (typeof rawValue !== "string") break;

        result.push({
          ...base,
          textValue: rawValue,
        });

        break;
      }

      case "NUMBER": {
        if (
          typeof rawValue !== "number" ||
          !Number.isFinite(rawValue)
        ) {
          break;
        }

        result.push({
          ...base,
          numberValue: rawValue,
        });

        break;
      }

      case "DECIMAL": {
        if (
          typeof rawValue !== "number" ||
          !Number.isFinite(rawValue)
        ) {
          break;
        }

        result.push({
          ...base,
          decimalValue: rawValue,
        });

        break;
      }

      case "BOOLEAN": {
        if (typeof rawValue !== "boolean") break;

        result.push({
          ...base,
          booleanValue: rawValue,
        });

        break;
      }

      case "SELECT": {
        if (
          typeof rawValue !== "string" ||
          !definition.options?.includes(rawValue)
        ) {
          break;
        }

        result.push({
          ...base,
          selectedOption: {
            id: `${definition.slug}-${rawValue}`,
            label: rawValue,
            value: rawValue,
          },
        });

        break;
      }

      case "MULTI_SELECT": {
        if (
          !Array.isArray(rawValue) ||
          !definition.options
        ) {
          break;
        }

        const validValues = rawValue.filter(
          (value): value is string =>
            typeof value === "string" &&
            definition.options!.includes(value),
        );

        if (validValues.length === 0) break;

        result.push({
          ...base,
          selectedOptions: validValues.map((value) => ({
            id: `${definition.slug}-${value}`,
            label: value,
            value,
          })),
        });

        break;
      }
    }
  }

  return result;
}


export function getFeatureDisplayValue(feature: VehicleFeature): string {
  let value = "";

  switch (feature.dataType) {
    case "TEXT":
      value = feature.textValue ?? "";
      break;
    case "NUMBER":
      value = feature.numberValue?.toString() ?? "";
      break;
    case "DECIMAL":
      value = feature.decimalValue?.toString() ?? "";
      break;
    case "BOOLEAN":
      value =
        feature.booleanValue === null
          ? ""
          : feature.booleanValue
            ? "Sí"
            : "No";
      break;
    case "SELECT":
      value = feature.selectedOption?.label ?? "";
      break;
    case "MULTI_SELECT":
      value = feature.selectedOptions.map((option) => option.label).join(", ");
      break;
  }

  if (value && feature.unit && ["NUMBER", "DECIMAL"].includes(feature.dataType)) {
    return `${value} ${feature.unit}`;
  }

  return value;
}