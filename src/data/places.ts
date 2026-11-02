import { Ionicons } from "@expo/vector-icons";

// Un paso de la ruta: mapa + foto + instrucción
export type RouteStep = {
  map: any;
  photo: any;
  instruction: string;
  phase: "building" | "class"; // "building" = llegando al edificio, "class" = dentro del edificio
};

export type Place = {
  id: string;
  name: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  floor?: string;
  steps: RouteStep[];
};

export const places: Place[] = [
  {
    id: "CN220",
    name: "CN220",
    description: "Classroom · CN building, 2nd floor",
    icon: "school-outline",
    floor: "2nd Floor",
    steps: [
      {
        map: require("../../assets/images/cn220-map-1.png"),
        photo: require("../../assets/images/cn220-step-1.png"),
        instruction: "Walk past the flags toward the long brick building.",
        phase: "building",
      },
      {
        map: require("../../assets/images/cn220-map-2.png"),
        photo: require("../../assets/images/cn220-step-2.png"),
        instruction: "Keep the garden on your right until you reach the CN entrance.",
        phase: "building",
      },
      {
        map: require("../../assets/images/cn220-map-3.png"),
        photo: require("../../assets/images/cn220-step-3.png"),
        instruction: "Go up to the 2nd floor. CN220 is the door marked in green.",
        phase: "class",
      },
    ],
  },
  // Lugares sin ruta todavía (steps vacío): se agregan cuando tengan fotos
  { id: "LA114", name: "LA114", description: "Classroom · LA building", icon: "school-outline", steps: [] },
  { id: "library", name: "Library", description: "Study spaces and books", icon: "library-outline", steps: [] },
  { id: "cain-murray", name: "Colegio Cain Murray", description: "Residential college", icon: "home-outline", steps: [] },
];

// Busca un lugar por su id (sin importar mayúsculas)
export function findPlace(id: string): Place | undefined {
  return places.find((p) => p.id.toLowerCase() === id.toLowerCase());
}