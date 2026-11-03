import { Ionicons } from "@expo/vector-icons";

type IconName = keyof typeof Ionicons.glyphMap;

// Un paso de la ruta: mapa + foto + instrucción
export type RouteStep = {
  map: any;
  photo: any;
  instruction: string;
  phase: "building" | "class";
};

export type Category = "food" | "sports" | "rest" | "buildings" | "residential" | "classroom";

export type Place = {
  id: string;
  name: string;
  description: string;
  icon: IconName;
  category: Category;
  floor?: string;
  steps: RouteStep[];
};

// Títulos de cada categoría
export const CATEGORIES: Record<Category, { title: string; intro: string; icon: IconName }> = {
  food: { title: "FOOD ON CAMPUS", intro: "Hungry? Here's where you can eat.", icon: "fast-food-outline" },
  sports: { title: "SPORTS", intro: "Stay active between classes!", icon: "football-outline" },
  rest: { title: "REST ZONES", intro: "Take a break and recharge.", icon: "leaf-outline" },
  buildings: { title: "BUILDINGS", intro: "Get to know the main academic buildings.", icon: "business-outline" },
  residential: { title: "RESIDENTIAL COLLEGES", intro: "Where students live on campus.", icon: "home-outline" },
  classroom: { title: "CLASSROOMS", intro: "Find your classroom.", icon: "school-outline" },
};

// 📸 FOTOS: cuando tengan una foto, quiten las // de su línea
// y revisen que el archivo exista en assets/images con ese nombre exacto.
export const photos: Record<string, any> = {
  // ---- Buildings ----
  // "building-ia": require("../../assets/images/building-ia.png"),
  // "building-business": require("../../assets/images/building-business.png"),
  // "building-health": require("../../assets/images/building-health.png"),
  // "building-humanities": require("../../assets/images/building-humanities.png"),
  // ---- Rest zones ----
  // "rest-library": require("../../assets/images/rest-library.png"),
  // "rest-lake": require("../../assets/images/rest-lake.png"),
  // "rest-couple-garden": require("../../assets/images/rest-couple-garden.png"),
  // "rest-bonfire-garden": require("../../assets/images/rest-bonfire-garden.png"),
  // "rest-meditation-garden": require("../../assets/images/rest-meditation-garden.png"),
  // "rest-central-fountain": require("../../assets/images/rest-central-fountain.png"),
  // ---- Residential colleges ----
  // "res-cain-murray": require("../../assets/images/res-cain-murray.png"),
  // "res-ray-lindley": require("../../assets/images/res-ray-lindley.png"),
  // "res-ignacio-bernal": require("../../assets/images/res-ignacio-bernal.png"),
  // "res-jose-gaos": require("../../assets/images/res-jose-gaos.png"),
  // ---- Food ----
  // "food-comedor-americas": require("../../assets/images/food-comedor-americas.png"),
  // "food-comedor-humanidades": require("../../assets/images/food-comedor-humanidades.png"),
  // "food-fast-fruit-1": require("../../assets/images/food-fast-fruit-1.png"),
  // "food-fast-fruit-2": require("../../assets/images/food-fast-fruit-2.png"),
  // "food-madison-grill": require("../../assets/images/food-madison-grill.png"),
  // "food-pizza": require("../../assets/images/food-pizza.png"),
  // "food-circle-k": require("../../assets/images/food-circle-k.png"),
  // "food-mostovoi": require("../../assets/images/food-mostovoi.png"),
  // ---- Sports ----
  // "sports-pool": require("../../assets/images/sports-pool.png"),
  // "sports-throwing-field": require("../../assets/images/sports-throwing-field.png"),
  // "sports-soccer-fields": require("../../assets/images/sports-soccer-fields.png"),
  // "sports-soccer-7": require("../../assets/images/sports-soccer-7.png"),
  // "sports-football-field": require("../../assets/images/sports-football-field.png"),
  // "sports-tennis": require("../../assets/images/sports-tennis.png"),
  // "sports-outdoor-courts": require("../../assets/images/sports-outdoor-courts.png"),
  // "sports-futsal": require("../../assets/images/sports-futsal.png"),
  // "sports-track": require("../../assets/images/sports-track.png"),
  // "sports-templo-del-dolor": require("../../assets/images/sports-templo-del-dolor.png"),
  // "sports-weight-gym": require("../../assets/images/sports-weight-gym.png"),
  // "sports-moe-williams": require("../../assets/images/sports-moe-williams.png"),
};

// Atajo para crear lugares que todavía no tienen ruta
function place(id: string, name: string, category: Category, icon: IconName, description: string): Place {
  return { id, name, category, icon, description, steps: [] };
}

export const places: Place[] = [
  // ---- Classrooms (con ruta completa) ----
  {
    id: "CN220",
    name: "CN220",
    description: "Classroom · CN building, 2nd floor",
    icon: "school-outline",
    category: "classroom",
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
  place("LA114", "LA114", "classroom", "school-outline", "Classroom · LA building"),

  // ---- Buildings ----
  place("building-ia", "IA Building", "buildings", "business-outline", "Academic building"),
  place("building-business", "Business Building", "buildings", "business-outline", "School of Business and Economics"),
  place("building-health", "Health Sciences Building", "buildings", "medkit-outline", "School of Health Sciences"),
  place("building-humanities", "Humanities Building", "buildings", "library-outline", "School of Arts and Humanities"),

  // ---- Rest zones ----
  place("rest-library", "Library Break Zone", "rest", "book-outline", "Study cubicles and quiet spaces"),
  place("rest-lake", "The Lake", "rest", "water-outline", "A favorite spot to relax outdoors"),
  place("rest-couple-garden", "Couple Garden", "rest", "leaf-outline", "Green area to rest and meet friends"),
  place("rest-bonfire-garden", "Bonfire Garden", "rest", "flame-outline", "Green area to rest and meet friends"),
  place("rest-meditation-garden", "Meditation Garden", "rest", "flower-outline", "A calm place to take a break"),
  place("rest-central-fountain", "Central Fountain", "rest", "water-outline", "A meeting point in the heart of campus"),

  // ---- Residential colleges ----
  place("res-cain-murray", "Colegio Cain-Murray", "residential", "home-outline", "Residential college"),
  place("res-ray-lindley", "Colegio Ray Lindley", "residential", "home-outline", "Residential college"),
  place("res-ignacio-bernal", "Colegio Ignacio Bernal", "residential", "home-outline", "Residential college"),
  place("res-jose-gaos", "Colegio José Gaos", "residential", "home-outline", "Residential college"),

  // ---- Food ----
  place("food-comedor-americas", "Comedor Américas", "food", "restaurant-outline", "Dining hall"),
  place("food-comedor-humanidades", "Comedor Humanidades", "food", "restaurant-outline", "Dining hall"),
  place("food-fast-fruit-1", "Fast Fruit (1)", "food", "nutrition-outline", "Fruit, juices and snacks"),
  place("food-fast-fruit-2", "Fast Fruit (2)", "food", "nutrition-outline", "Fruit, juices and snacks"),
  place("food-madison-grill", "Madison Grill", "food", "fast-food-outline", "Grill"),
  place("food-pizza", "Pizza", "food", "pizza-outline", "Pizza"),
  place("food-circle-k", "Circle K", "food", "cart-outline", "Convenience store"),
  place("food-mostovoi", "Mostovoi", "food", "cafe-outline", "Details coming soon"),

  // ---- Sports ----
  place("sports-pool", "Swimming Pool", "sports", "water-outline", "Pool for swimming"),
  place("sports-throwing-field", "Throwing Field", "sports", "baseball-outline", "Field for throwing sports"),
  place("sports-soccer-fields", "Soccer Fields", "sports", "football-outline", "Soccer fields"),
  place("sports-soccer-7", "Soccer 7 Field", "sports", "football-outline", "7-a-side soccer field"),
  place("sports-football-field", "Football Field", "sports", "american-football-outline", "American football field"),
  place("sports-tennis", "Tennis Courts", "sports", "tennisball-outline", "Tennis courts"),
  place("sports-outdoor-courts", "Outdoor Volleyball & Basketball Courts", "sports", "basketball-outline", "In front of the GB building"),
  place("sports-futsal", "Futsal Court", "sports", "football-outline", "Fast soccer court"),
  place("sports-track", "Tartan Track", "sports", "walk-outline", "Running track"),
  place("sports-templo-del-dolor", "Templo del Dolor", "sports", "american-football-outline", "Stadium for the Aztecas football games"),
  place("sports-weight-gym", "Luis \"Luison\" Gómez López Weight Gym", "sports", "barbell-outline", "Weight training gym"),
  place("sports-moe-williams", "Morris \"Moe\" Williams Gym", "sports", "basketball-outline", "Court for basketball and volleyball games"),
];

// Busca un lugar por su id (sin importar mayúsculas)
export function findPlace(id: string): Place | undefined {
  return places.find((p) => p.id.toLowerCase() === id.toLowerCase());
}