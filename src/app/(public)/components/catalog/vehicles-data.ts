import {
  createVehicleFeatures,
  type VehicleFeature,
  type VehicleFeatureInput,
} from "./vehicle-features";

export type Vehicle = {
  // Identificación
  id: number;
  slug: string;

  // Información principal
  brand: string;
  model: string;
  version: string;
  year: number;
  description: string;

  // Información económica
  mileage: number;
  price: number;
  currency: "ARS" | "USD";

  // Categoría e imágenes
  category: string;
  image: string;
  images: string[];

  // Publicación
  featured: boolean;
  status: "available" | "reserved" | "sold";
  publishedAt: string;

  // Características dinámicas
  features: VehicleFeature[];

  // Datos comerciales
  commercialInfo: {
    acceptsTradeIn: boolean;
    priceNegotiable: boolean;
    financingAvailable: boolean;
    immediateDelivery: boolean;
    acceptsUsedVehicle: boolean;
    warrantyAvailable: boolean;
    documentationUpToDate: boolean;
    transferIncluded: boolean;
    commercialNotes: string | null;
  };

  // Solo para los datos de demostración del preview.
  demoFeatures?: Record<string, VehicleFeatureInput>;
};

type VehicleSeed = Pick<
  Vehicle,
  | "id"
  | "brand"
  | "model"
  | "version"
  | "year"
  | "mileage"
  | "price"
  | "category"
  | "image"
>;

const demoFeatures = {
  combustible: "Nafta",
  transmision: "CVT",
  motor: "2.0",
  carroceria: "Sedán",
  puertas: 4,
  traccion: "Delantera",
  color: "Blanco",

  "airbag-conductor": true,
  "airbag-acompanante": true,
  "airbags-laterales": true,
  "airbags-cortina": true,
  abs: true,
  "control-estabilidad": true,
  "control-traccion": true,
  "camara-retroceso": true,
  "isofix": true,

  cilindrada: 1987,
  potencia: 170,
  torque: 200,
  "cantidad-cilindros": 4,
  aspiracion: "Natural",
  "capacidad-tanque": 50,
  "consumo-mixto": 7.0,

  bluetooth: true,
  "android-auto": true,
  "apple-carplay": true,
  gps: false,
  "puertos-usb": 2,

  "aire-acondicionado": true,
  climatizador: "Automático",
  "direccion-asistida": true,
  "control-crucero": true,
  "levantavidrios-electricos": true,
  "cierre-centralizado": true,

  "tipo-iluminacion": "LED",
  "faros-antiniebla": true,
  "espejos-electricos": true,
  "llantas-aleacion": true,
  "tamano-llantas": 17,

  tapizado: "Cuero",
  "volante-multifuncion": true,
  "asientos-traseros-abatibles": true,
};

const vehicleSeeds: VehicleSeed[] = [
  {
    id: 1,
    brand: "Toyota",
    model: "Corolla",
    version: "2.0 XEI CVT",
    year: 2023,
    mileage: 18500,
    price: 28500000,
    category: "Sedán",
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 2,
    brand: "Volkswagen",
    model: "T-Cross",
    version: "1.0 Comfortline",
    year: 2022,
    mileage: 32000,
    price: 26500000,
    category: "SUV",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 3,
    brand: "Ford",
    model: "Ranger",
    version: "3.2 Limited 4x4",
    year: 2021,
    mileage: 58000,
    price: 39800000,
    category: "Pickup",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 4,
    brand: "Chevrolet",
    model: "Cruze",
    version: "1.4 LTZ AT",
    year: 2020,
    mileage: 64000,
    price: 19800000,
    category: "Sedán",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 5,
    brand: "Jeep",
    model: "Renegade",
    version: "1.8 Sport AT",
    year: 2022,
    mileage: 27000,
    price: 24900000,
    category: "SUV",
    image: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 6,
    brand: "Peugeot",
    model: "208",
    version: "1.6 Allure",
    year: 2023,
    mileage: 14000,
    price: 21900000,
    category: "Hatchback",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 7,
    brand: "Fiat",
    model: "Cronos",
    version: "1.3 Precision",
    year: 2021,
    mileage: 49000,
    price: 16900000,
    category: "Sedán",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 8,
    brand: "Renault",
    model: "Duster",
    version: "1.6 Intens",
    year: 2022,
    mileage: 36000,
    price: 22500000,
    category: "SUV",
    image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 9,
    brand: "Honda",
    model: "Civic",
    version: "2.0 EXL",
    year: 2019,
    mileage: 72000,
    price: 23500000,
    category: "Sedán",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 10,
    brand: "Nissan",
    model: "Kicks",
    version: "1.6 Advance",
    year: 2023,
    mileage: 12000,
    price: 27800000,
    category: "SUV",
    image: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 11,
    brand: "Volkswagen",
    model: "Amarok",
    version: "2.0 Trendline 4x2",
    year: 2020,
    mileage: 81000,
    price: 31500000,
    category: "Pickup",
    image: "https://images.unsplash.com/photo-1551830820-330a71b99659?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 12,
    brand: "Toyota",
    model: "Hilux",
    version: "2.8 SRX 4x4",
    year: 2022,
    mileage: 42000,
    price: 45500000,
    category: "Pickup",
    image: "https://images.unsplash.com/photo-1566933293069-b55c7f326dd4?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 13,
    brand: "Chevrolet",
    model: "Tracker",
    version: "1.2 Premier",
    year: 2023,
    mileage: 16000,
    price: 28900000,
    category: "SUV",
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 14,
    brand: "Ford",
    model: "Territory",
    version: "1.5 Titanium",
    year: 2022,
    mileage: 29000,
    price: 34200000,
    category: "SUV",
    image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 15,
    brand: "Fiat",
    model: "Pulse",
    version: "1.3 Drive",
    year: 2023,
    mileage: 11000,
    price: 20500000,
    category: "SUV",
    image: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 16,
    brand: "Renault",
    model: "Kangoo",
    version: "1.6 Express",
    year: 2021,
    mileage: 53000,
    price: 18500000,
    category: "Utilitario",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=85",
  },
];

const defaultCommercialInfo: Vehicle["commercialInfo"] = {
  acceptsTradeIn: false,
  priceNegotiable: false,
  financingAvailable: false,
  immediateDelivery: false,
  acceptsUsedVehicle: false,
  warrantyAvailable: false,
  documentationUpToDate: false,
  transferIncluded: false,
  commercialNotes: null,
};

export const vehicles: Vehicle[] = vehicleSeeds.map((vehicle) => {
  const currentDemoFeatures =
    vehicle.id === 1 ? demoFeatures : {};

  const completeVehicle: Vehicle = {
    ...vehicle,

    slug: getVehicleSlug({
      ...vehicle,
      slug: "",
      description: "",
      currency: "ARS",
      images: [],
      featured: false,
      status: "available",
      publishedAt: "2026-12-30",
      features: [],
      commercialInfo: defaultCommercialInfo,
    }),

    description: `${vehicle.brand} ${vehicle.model} ${vehicle.version}. Vehículo de demostración para el comparador.`,

    currency: "ARS",

    images: [vehicle.image],

    featured: vehicle.id === 1,

    status: "available",

    publishedAt: "2026-12-30",

    features: createVehicleFeatures(currentDemoFeatures),

    commercialInfo: { ...defaultCommercialInfo },

    demoFeatures: currentDemoFeatures,
  };

  return completeVehicle;
});

export function getVehicleSlug(vehicle: Vehicle): string {
  const persistedSlug = vehicle.slug?.trim();

  if (persistedSlug) {
    return persistedSlug
      .replace(/^\/+/, "")
      .replace(/^vehicles\//, "");
  }

  const name = [
    vehicle.brand,
    vehicle.model,
    vehicle.version,
    vehicle.year,
  ]
    .join("-")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return `${name}-${vehicle.id}`;
}

export function getVehicleHref(vehicle: Vehicle): string {
  return `/vehicles/${getVehicleSlug(vehicle)}`;
}

export function getVehicleBySlug(slug: string): Vehicle | undefined {
  const normalizedSlug = slug
    .replace(/^\/+/, "")
    .replace(/^vehicles\//, "");

  return vehicles.find(
    (vehicle) => getVehicleSlug(vehicle) === normalizedSlug,
  );
}

export function formatVehiclePrice(price: number) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatVehicleMileage(mileage: number) {
  return new Intl.NumberFormat("es-AR").format(mileage);
}