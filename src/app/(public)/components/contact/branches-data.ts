export type Branch = {
  id: string;
  name: string;
  province: string;
  city: string;
  address: string;
  schedule: string[];
  phone: string;
  coordinates: [number, number] | null; // [longitud, latitud]
  isHeadquarters: boolean;
};

export const branches: Branch[] = [
  {
    id: "casa-central",
    name: "Casa central",
    province: "Jujuy",
    city: "San Salvador de Jujuy",
    address: "Ubicación de demostración · San Salvador de Jujuy",
    schedule: [
      "Lunes a viernes: 09:00 a 18:00",
      "Sábados: 09:00 a 13:00",
    ],
    phone: "3885773215",
    coordinates: [-65.2995, -24.1858],
    isHeadquarters: true,
  },
  {
    id: "sucursal-palpala",
    name: "Sucursal de prueba · Palpalá",
    province: "Jujuy",
    city: "Palpalá",
    address: "Ubicación de demostración · Palpalá",
    schedule: [
      "Lunes a viernes: 09:00 a 17:00",
      "Sábados: 09:00 a 13:00",
    ],
    phone: "",
    coordinates: [-65.2116, -24.2565],
    isHeadquarters: false,
  },
  {
    id: "sucursal-perico",
    name: "Sucursal de prueba · Perico",
    province: "Jujuy",
    city: "Perico",
    address: "Ubicación de demostración · Perico",
    schedule: [
      "Lunes a viernes: 09:00 a 17:00",
      "Sábados: 09:00 a 13:00",
    ],
    phone: "",
    coordinates: [-65.1152, -24.3838],
    isHeadquarters: false,
  },
];