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
    address: "Dirección pendiente de cargar",
    schedule: [
      "Lunes a viernes: horario pendiente",
      "Sábados: horario pendiente",
    ],
    phone: "",
    coordinates: null,
    isHeadquarters: true,
  },
];