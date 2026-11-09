import { Ionicons } from "@expo/vector-icons";
import { campusRooms, roomFromQuery } from "./campus";

type IconName = keyof typeof Ionicons.glyphMap;

// Un paso de la ruta: mapa + foto + instrucción
export type RouteStep = {
  map?: any;
  photo?: any;
  instruction: string;
  phase: "building" | "class"; // "building" = llegando al edificio, "class" = dentro del edificio
};

export type Category = "food" | "sports" | "rest" | "buildings" | "residential" | "classroom" | "services";

// Galería extra de un lugar (menú de comida, reglamento de la alberca...)
export type Gallery = { label: string; images: any[] };

export type Place = {
  id: string;
  name: string;
  description: string;
  icon: IconName;
  category: Category;
  floor?: string;
  steps: RouteStep[];
  gallery?: Gallery;
};

// Títulos de cada categoría
export const CATEGORIES: Record<Category, { title: string; intro: string; icon: IconName }> = {
  food: { title: "FOOD ON CAMPUS", intro: "Hungry? Here's where you can eat.", icon: "fast-food-outline" },
  sports: { title: "SPORTS", intro: "Stay active between classes!", icon: "football-outline" },
  rest: { title: "REST ZONES", intro: "Take a break and recharge.", icon: "leaf-outline" },
  buildings: { title: "BUILDINGS", intro: "Get to know the main academic buildings.", icon: "business-outline" },
  residential: { title: "RESIDENTIAL COLLEGES", intro: "Where students live on campus.", icon: "home-outline" },
  classroom: { title: "CLASSROOMS", intro: "Find your classroom.", icon: "school-outline" },
  services: { title: "SERVICES", intro: "Useful places for your daily life on campus.", icon: "medkit-outline" },
};

// 📸 FOTOS: la foto principal de cada lugar (por id).
// Las que tienen // todavía no tienen foto: quiten las // cuando la tengan en assets/images/places
export const photos: Record<string, any> = {
  // ---- Food ----
  "food-american-cafeteria": require("../../assets/images/places/food-american-cafeteria.jpg"),
  "food-small-cafeteria": require("../../assets/images/places/food-smallcafeteria.jpg"),
  "food-madison": require("../../assets/images/places/food-madison-fastgrill.jpg"),
  "food-chipogrill": require("../../assets/images/places/food-chipogrill.jpg"),
  "food-king-kebab": require("../../assets/images/places/food-king-kebab.jpg"),
  "food-flautan": require("../../assets/images/places/food-flautan.jpg"),
  "food-papa-johns": require("../../assets/images/places/food-papajohn.jpg"),
  "food-karma-bagel": require("../../assets/images/places/food-karmabagel.jpg"),
  "food-mosto": require("../../assets/images/places/food-mosto.jpg"),
  "food-yuka-pioca": require("../../assets/images/places/food-yuka-pioca.jpg"),
  "food-fast-fruit-1": require("../../assets/images/places/food-fastfruitfactory-1.jpg"),
  "food-fast-fruit-2": require("../../assets/images/places/food-fastfruitfactory-2.jpg"),
  "food-circle-k": require("../../assets/images/places/food-circlek-1.jpg"),
  "food-dominica": require("../../assets/images/places/food-dominica.jpg"),
  "sports-tennis": require("../../assets/images/places/sports-tennis-court.jpg"),
  "sports-football-field": require("../../assets/images/places/sports-american-football-training-court.jpg"),
  // ---- Sports ----
  "sports-pool": require("../../assets/images/places/sports-swimmingpool.jpg"),
  "sports-track": require("../../assets/images/places/sports-pista.jpg"),
  "sports-weight-gym": require("../../assets/images/places/sports-gymnasioluis.jpg"),
  "sports-moe-williams": require("../../assets/images/places/sports-gymnasiomorris.jpg"),
  "sports-outdoor-courts": require("../../assets/images/places/sports-20261107-124018.jpg"),
  "sports-throwing-field": require("../../assets/images/places/sports-20261107-123530.jpg"),
  "sports-soccer-fields": require("../../assets/images/places/sports-20261107-124139.jpg"),
  "sports-templo-del-dolor": require("../../assets/images/places/sports-20261107-171432.jpg"),
  // ---- Services ----
  "services-medical-center": require("../../assets/images/places/other-medicalcenter.jpg"),
  "services-lost-found": require("../../assets/images/places/other-lostobject.jpg"),
  "services-atm": require("../../assets/images/places/other-atm-main-cafeteria.jpg"),
  // ---- Buildings ----
  "building-ia": require("../../assets/images/places/building-ia.jpg"),
  "building-cn": require("../../assets/images/campus/center-building.jpg"),
  "building-business": require("../../assets/images/places/building-business.jpg"),
  "building-health": require("../../assets/images/places/building-health.jpg"),
  "building-humanities": require("../../assets/images/places/building-humanities.jpg"),
  // ---- Rest zones ----
  "rest-library": require("../../assets/images/places/rest-library.jpg"),
  "rest-lake": require("../../assets/images/places/rest-lake.jpg"),
  "rest-couple-garden": require("../../assets/images/places/rest-couple-garden.jpg"),
  "rest-bonfire-garden": require("../../assets/images/places/rest-bonfire-garden.jpg"),
  "rest-meditation-garden": require("../../assets/images/places/rest-meditation-garden.jpg"),
  "rest-central-fountain": require("../../assets/images/places/rest-central-fountain.jpg"),

  // ---- Residential colleges ----
  "res-cain-murray": require("../../assets/images/places/res-cain-murray.jpg"),
  "res-ray-lindley": require("../../assets/images/places/res-ray-lindley.jpg"),
  "res-ignacio-bernal": require("../../assets/images/places/res-ignacio-bernal.jpg"),
  "res-jose-gaos": require("../../assets/images/places/res-jose-gaos.jpg"),
};

// Menús y reglamentos (se ven con el botón de cada tarjeta)
const MENUS_SMALL: Gallery = {
  label: "Know the menu",
  images: [
    require("../../assets/images/places/food-menu-desayunos.jpg"),
    require("../../assets/images/places/food-menu-plaquetesdedesayunos.jpg"),
    require("../../assets/images/places/food-menu-comidas.jpg"),
    require("../../assets/images/places/food-menu-tododeldia.jpg"),
    require("../../assets/images/places/food-menu-lineaverde.jpg"),
    require("../../assets/images/places/food-menu-lineaverde-2.jpg"),
  ],
};
const POOL_RULES: Gallery = {
  label: "See pool rules",
  images: [require("../../assets/images/places/sports-reglementation-swimmingpool.jpg")],
};
const TRACK_RULES: Gallery = {
  label: "See track rules",
  images: [require("../../assets/images/places/sports-reglementation-pista.jpg")],
};
const TEMPLO_MORE: Gallery = {
  label: "See more photos",
  images: [require("../../assets/images/places/sports-20261107-170928.jpg")],
};
const MENUS_CHIPOGRILL: Gallery = {
  label: "Know the menu",
  images: [
    require("../../assets/images/places/food-menu-chipogrill.jpg"),
    require("../../assets/images/places/food-menu-chipogrill-2.jpg"),
  ],
};
const MENUS_DOMINICA: Gallery = {
  label: "Know the menu",
  images: [
    require("../../assets/images/places/food-menu-dominica.jpg"),
    require("../../assets/images/places/food-menu-dominica-2.jpg"),
  ],
};
const MENUS_KARMA: Gallery = {
  label: "Know the menu",
  images: [require("../../assets/images/places/food-menu-karmabagel.jpg")],
};
const MOSTO_MORE: Gallery = {
  label: "See more photos",
  images: [require("../../assets/images/places/food-baker-mosto.jpg")],
};
const PAPA_JOHNS_MORE: Gallery = {
  label: "See more photos",
  images: [require("../../assets/images/places/food-papajohns-2.jpg")],
};
const CIRCLE_K_MORE: Gallery = {
  label: "See more photos",
  images: [
    require("../../assets/images/places/food-circlek-1-bis.jpg"),
    require("../../assets/images/places/food-circlek-2.jpg"),
  ],
};
const TENNIS_MORE: Gallery = {
  label: "See court & rules",
  images: [
    require("../../assets/images/places/sports-tennis-court-2.jpg"),
    require("../../assets/images/places/sports-tennis-reglement.jpg"),
    require("../../assets/images/places/sports-tenis-reglement-2.jpg"),
  ],
};
const LOST_FOUND_MORE: Gallery = {
  label: "See more",
  images: [require("../../assets/images/places/other-lostobject-2.jpg")],
};

// 🗺️ Lugares dentro del Centro Social: muestran este mapa en su ruta
const CENTRO_SOCIAL_MAP = require("../../assets/images/places/map-centro-social.jpeg");
const IN_CENTRO_SOCIAL = [
  "food-fast-fruit-1",
  "food-mosto",
  "food-papa-johns",
  "food-small-cafeteria",
  "food-american-cafeteria",
  "food-yuka-pioca",
  "food-king-kebab",
  "services-atm",
];

// Atajo para crear lugares que todavía no tienen ruta
function place(
  id: string,
  name: string,
  category: Category,
  icon: IconName,
  description: string,
  gallery?: Gallery
): Place {
  // Si ya tiene foto, la "ruta" es esa foto para reconocer el lugar
  // Si ya tiene foto, la "ruta" es esa foto para reconocer el lugar
  const photo = photos[id];
  const inCentroSocial = IN_CENTRO_SOCIAL.includes(id);
  const steps: RouteStep[] = photo
    ? [
        {
          map: inCentroSocial ? CENTRO_SOCIAL_MAP : undefined,
          photo,
          instruction: inCentroSocial
            ? `${name} is in the Student Center (Centro Social), highlighted on the map. This is what it looks like.`
            : `Look for ${name}. This is what it looks like.`,
          phase: "class",
        },
      ]
    : [];
  return { id, name, category, icon, description, steps, gallery };
}

export const places: Place[] = [
  // ---- Classrooms: edificio de Ciencias e Ingeniería ----
  ...campusRooms,

  // ---- Buildings ----
  {
    ...place("building-ia", "Engineering Building (IA)", "buildings", "construct-outline", "School of Engineering · shares classrooms with CN"),
    steps: [
      {
        map: require("../../assets/images/campus/map-ia.jpeg"),
        photo: photos["building-ia"],
        instruction: "This is the Engineering building (IA). It's the highlighted part on the map.",
        phase: "class",
      },
    ],
  },
  {
    ...place("building-cn", "Sciences Building (CN)", "buildings", "flask-outline", "School of Sciences · shares classrooms with IA"),
    steps: [
      {
        map: require("../../assets/images/campus/map-cn.jpeg"),
        photo: photos["building-cn"],
        instruction: "This is the Sciences building (CN). Look for the central garden with the metal sculpture.",
        phase: "class",
      },
    ],
  },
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
  place("food-american-cafeteria", "American Cafeteria (Comedor Américas)", "food", "restaurant-outline", "Main cafeteria"),
  place("food-small-cafeteria", "Small Cafeteria", "food", "cafe-outline", "Breakfast, meals & green line", MENUS_SMALL),
  place("food-comedor-humanidades", "Comedor Humanidades", "food", "restaurant-outline", "Dining hall"),
  place("food-madison", "Madison Fast Grill", "food", "fast-food-outline", "Burgers and grill"),
  place("food-chipogrill", "ChipoGrill", "food", "fast-food-outline", "Grill", MENUS_CHIPOGRILL),
  place("food-king-kebab", "King Kebab", "food", "fast-food-outline", "Kebabs"),
  place("food-flautan", "Flautan", "food", "restaurant-outline", "Mexican food"),
    place("food-papa-johns", "Papa John's", "food", "pizza-outline", "Pizza", PAPA_JOHNS_MORE),
    place("food-karma-bagel", "Karma Bagel", "food", "cafe-outline", "Bagels and coffee", MENUS_KARMA),
    place("food-mosto", "MOSTO", "food", "cafe-outline", "Coffee and drinks", MOSTO_MORE),
  place("food-yuka-pioca", "Yuka Pioca", "food", "cafe-outline", "Bubble tea and snacks"),
  place("food-dominica", "Dominica", "food", "restaurant-outline", "Food and drinks", MENUS_DOMINICA),
  place("food-fast-fruit-1", "Fast Fruit Factory (1)", "food", "nutrition-outline", "Fruit, juices and snacks"),
  place("food-fast-fruit-2", "Fast Fruit Factory (2)", "food", "nutrition-outline", "Fruit, juices and snacks"),
    place("food-circle-k", "Circle K", "food", "cart-outline", "Convenience store", CIRCLE_K_MORE),

  // ---- Sports ----
  place("sports-pool", "Swimming Pool", "sports", "water-outline", "Pool for swimming", POOL_RULES),
  place("sports-track", "Tartan Track", "sports", "walk-outline", "Running track", TRACK_RULES),
  place("sports-weight-gym", "Luis \"Luison\" Gómez López Weight Gym", "sports", "barbell-outline", "Weight training gym"),
  place("sports-moe-williams", "Morris \"Moe\" Williams Gym", "sports", "basketball-outline", "Court for basketball and volleyball games"),
  place("sports-throwing-field", "Throwing Field", "sports", "baseball-outline", "Field for throwing sports"),
  place("sports-soccer-fields", "Soccer Fields", "sports", "football-outline", "Soccer fields"),
  place("sports-soccer-7", "Soccer 7 Field", "sports", "football-outline", "7-a-side soccer field"),
  place("sports-football-field", "Football Field", "sports", "american-football-outline", "American football field"),
    place("sports-tennis", "Tennis Courts", "sports", "tennisball-outline", "Tennis courts", TENNIS_MORE),
  place("sports-outdoor-courts", "Outdoor Volleyball & Basketball Courts", "sports", "basketball-outline", "In front of the GB building"),
  place("sports-futsal", "Futsal Court", "sports", "football-outline", "Fast soccer court"),
  place("sports-templo-del-dolor", "Templo del Dolor", "sports", "american-football-outline", "Stadium for the Aztecas football games", TEMPLO_MORE),

  // ---- Services ----
  place("services-medical-center", "Medical Center", "services", "medkit-outline", "First aid and health care on campus"),
  place("services-lost-found", "Lost & Found", "services", "search-outline", "Lost something? Ask here", LOST_FOUND_MORE),
  place("services-atm", "ATM", "services", "card-outline", "Cash machine at the main cafeteria"),
];

// Busca un lugar por su id (sin importar mayúsculas)
export function findPlace(id: string): Place | undefined {
  return places.find((p) => p.id.toLowerCase() === id.toLowerCase()) ?? roomFromQuery(id);
}