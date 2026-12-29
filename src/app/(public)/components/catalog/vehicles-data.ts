export type Vehicle = {
  id: number;
  brand: string;
  model: string;
  version: string;
  year: number;
  mileage: number;
  price: number;
  category: string;
  image: string;
  featured?: boolean;
};

export const vehicles: Vehicle[] = [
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
    featured: true,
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

export function getVehicleSlug(vehicle: Vehicle) {
  const name = `${vehicle.brand}-${vehicle.model}-${vehicle.version}-${vehicle.year}`
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return `${name}-${vehicle.id}`;
}

export function getVehicleBySlug(slug: string) {
  return vehicles.find((vehicle) => getVehicleSlug(vehicle) === slug);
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