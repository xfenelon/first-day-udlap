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
  "food-comedor-humanidades": require("../../assets/images/places/new-img-7967.jpg"),
  "food-mosto-2": require("../../assets/images/places/new-img-7969.jpg"),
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
  "building-social": require("../../assets/images/places/building-business.jpg"),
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
const STUDENT_CENTER_1 = require("../../assets/images/places/new-img-7934.jpg");
const STUDENT_CENTER_2 = require("../../assets/images/places/ce.jpg");
// 🗺️ Lugares del Ágora (cerca de Lumen)
const AGORA_1 = require("../../assets/images/places/new-img-7964.jpg");
const AGORA_2 = require("../../assets/images/places/new-img-7966.jpg");
const IN_AGORA = [
  "food-comedor-humanidades",
  "food-chipogrill",
  "food-flautan",
  "food-karma-bagel",
  "food-fast-fruit-2",
];

const IN_CENTRO_SOCIAL = [
  "food-american-cafeteria",
  "food-small-cafeteria",
  "food-papa-johns",
  "food-yuka-pioca",
  "food-fast-fruit-1",
  "food-circle-k",
  "food-mosto",
  "food-king-kebab",
  "food-madison",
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
  const steps: RouteStep[] = !photo
    ? []
    : inCentroSocial
      ? [
          {
            map: CENTRO_SOCIAL_MAP,
            photo: STUDENT_CENTER_1,
            instruction: "Go to the Student Center (Centro Estudiantil), highlighted on the map. This is how it looks from the garden.",
            phase: "building",
          },
          {
            photo: STUDENT_CENTER_2,
            instruction: "This is the entrance of the Student Center.",
            phase: "building",
          },
          {
            photo,
            instruction:
              id === "food-king-kebab"
                ? "King Kebab is outside the Comedor Américas. This is what it looks like."
                : id === "food-madison"
                  ? "Madison Fast Grill is outside the Comedor Américas, on the side of the lake. This is what it looks like."
                  : `Inside, look for ${name}. This is what it looks like.`,
            phase: "class",
          },
        ]
      : IN_AGORA.includes(id)
        ? [
            {
              photo: AGORA_1,
              instruction: "Coming from the Science & Engineering building, you will reach the Ágora, next to Lumen.",
              phase: "building",
            },
            {
              photo: AGORA_2,
              instruction: "From there, walk to this entrance, next to the big tree.",
              phase: "building",
            },
            {
              photo,
              instruction: `Look for ${name}. This is what it looks like.`,
              phase: "class",
            },
          ]
        : [{ photo, instruction: `Look for ${name}. This is what it looks like.`, phase: "class" }];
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
  place("building-social", "Social Sciences Building", "buildings", "people-outline", "School of Social Sciences · same building as Business"),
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
  {
    ...place("food-mosto-2", "MOSTO 2 (Humanities)", "food", "cafe-outline", "Coffee and drinks · Humanities building"),
    steps: [
      {
        photo: AGORA_1,
        instruction: "Coming from the Science & Engineering building, you will reach the Ágora, next to Lumen.",
        phase: "building",
      },
      {
        photo: require("../../assets/images/places/new-img-7968.jpg"),
        instruction: "Keep walking until you reach the entrance of the Humanities building (HU). Turn left and go up the stairs.",
        phase: "building",
      },
      {
        photo: photos["food-mosto-2"],
        instruction: "At the top of the stairs you will see MOSTO 2. This is what it looks like.",
        phase: "class",
      },
    ],
  },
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
  place("sports-football-field", "Football Field", "sports", "american-football-outline", "American football field"),
    place("sports-tennis", "Tennis Courts", "sports", "tennisball-outline", "Tennis courts", TENNIS_MORE),
  place("sports-outdoor-courts", "Outdoor Volleyball & Basketball Courts", "sports", "basketball-outline", "In front of the GB building"),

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

// 🏟️ Ruta de deportes: todos salen del Centro Estudiantil
const img = {
  path1: require("../../assets/images/places/new-img-7938.jpg"),
  lake: require("../../assets/images/places/new-img-7941.jpg"),
  templo: require("../../assets/images/places/new-img-7945.jpg"),
  moe1: require("../../assets/images/places/new-img-7947.jpg"),
  moe2: require("../../assets/images/places/new-img-7948.jpg"),
  afterMoe: require("../../assets/images/places/new-img-7949.jpg"),
  parking1: require("../../assets/images/places/new-img-7953.jpg"),
  parking2: require("../../assets/images/places/new-img-7952.jpg"),
  fields: require("../../assets/images/places/new-img-7946.jpg"),
};

const SPORTS_PATH: RouteStep[] = [
  /* 0 */ { map: CENTRO_SOCIAL_MAP, photo: STUDENT_CENTER_2, instruction: "Start at the Student Center (Centro Estudiantil). Walk along its left side and keep going straight.", phase: "building" },
  /* 1 */ { photo: img.path1, instruction: "Keep walking straight ahead along this path.", phase: "building" },
  /* 2 */ { photo: img.lake, instruction: "You will pass next to the lake. Keep going straight.", phase: "building" },
  /* 3 */ { photo: img.templo, instruction: "This is the fence of Templo del Dolor, the football stadium. Its entrance is on your right, along this path. To continue, keep walking straight.", phase: "building" },
  /* 4 */ { photo: img.moe1, instruction: "Keep walking: you will reach the Morris \"Moe\" Williams Gym.", phase: "building" },
  /* 5 */ { photo: img.moe2, instruction: "Use this plaza as a reference: the Moe Williams Gym is here.", phase: "building" },
  /* 6 */ { photo: img.afterMoe, instruction: "Walk straight ahead past the Moe Williams Gym along this path.", phase: "building" },
  /* 7 */ { photo: photos["sports-pool"], instruction: "Keep walking straight past the swimming pool.", phase: "building" },
  /* 8 */ { photo: photos["sports-weight-gym"], instruction: "The Luis \"Luison\" Gómez López Weight Gym is on your left. Turn right here.", phase: "building" },
  /* 9 */ { photo: img.parking1, instruction: "Walk past the parking lot.", phase: "building" },
  /* 10 */ { photo: img.parking2, instruction: "Keep going along the parking lot until you reach the running track.", phase: "building" },
  /* 11 */ { photo: photos["sports-track"], instruction: "This is the Tartan track. The soccer fields are all around it.", phase: "building" },
  /* 12 */ { photo: img.fields, instruction: "Walk around the track to find the soccer fields.", phase: "building" },
];

// Toma el camino hasta cierto paso y termina en la foto del lugar
function sportsRoute(upTo: number, id: string, text: string): RouteStep[] {
  return [...SPORTS_PATH.slice(0, upTo), { photo: photos[id], instruction: text, phase: "class" }];
}

const SPORTS_ROUTES: Record<string, RouteStep[]> = {
  "sports-templo-del-dolor": sportsRoute(4, "sports-templo-del-dolor", "This is Templo del Dolor. The entrance is on your right, along the path."),
  "sports-moe-williams": sportsRoute(6, "sports-moe-williams", "This is the Morris \"Moe\" Williams Gym."),
  "sports-pool": sportsRoute(7, "sports-pool", "Right after the Moe Williams Gym you will find the swimming pool."),
  "sports-weight-gym": sportsRoute(8, "sports-weight-gym", "Keep walking straight: the Luis \"Luison\" Gómez López Weight Gym is on your left."),
  "sports-track": [
    ...SPORTS_PATH.slice(0, 6),
    { photo: img.parking1, instruction: "From the Moe Williams Gym, turn right. You will see the parking lots.", phase: "building" },
    { photo: img.parking2, instruction: "Walk past the parking lots: the Tartan track is at the far end.", phase: "building" },
    { photo: photos["sports-track"], instruction: "This is the Tartan running track.", phase: "class" },
  ],
  "sports-soccer-fields": sportsRoute(4, "sports-soccer-fields", "In front of Templo del Dolor you will find these soccer fields."),
  "sports-throwing-field": sportsRoute(4, "sports-throwing-field", "In front of Templo del Dolor you will find the throwing field."),
  "sports-football-field": sportsRoute(4, "sports-football-field", "In front of Templo del Dolor you will find the American football field."),
  "sports-outdoor-courts": [
    ...SPORTS_PATH.slice(0, 6),
    { photo: photos["sports-outdoor-courts"], instruction: "From the Moe Williams Gym, turn left toward the parking lot. You will find the outdoor volleyball and basketball courts.", phase: "class" },
  ],
  "res-cain-murray": [
    { map: CENTRO_SOCIAL_MAP, photo: STUDENT_CENTER_2, instruction: "Start at the Student Center (Centro Estudiantil) and turn left.", phase: "building" },
    { photo: require("../../assets/images/places/new-img-7955.jpg"), instruction: "After leaving the Student Center, use this view as a reference.", phase: "building" },
    { photo: require("../../assets/images/places/new-img-7962.jpg"), instruction: "Keep walking toward the Library.", phase: "building" },

    { photo: photos["rest-couple-garden"], instruction: "On the left side of the Library you will find the Couple Garden.", phase: "building" },
    { photo: photos["res-cain-murray"], instruction: "Colegio Cain-Murray is right in front of the Couple Garden.", phase: "class" },
  ],
  "res-ray-lindley": [
    { map: CENTRO_SOCIAL_MAP, photo: STUDENT_CENTER_2, instruction: "Start at the Student Center (Centro Estudiantil) and walk along the main path.", phase: "building" },
    { photo: require("../../assets/images/places/new-img-7939.jpg"), instruction: "From the Student Center entrance, take this path on the left side.", phase: "building" },
    { photo: photos["rest-lake"], instruction: "Walk past the lake.", phase: "building" },
    { photo: photos["services-medical-center"], instruction: "You will reach the Medical Center.", phase: "building" },
    { photo: photos["res-ray-lindley"], instruction: "Colegio Ray Lindley is right next to the Medical Center, on the left side, in front of the lake.", phase: "class" },
  ],
  "building-health": [
    { map: CENTRO_SOCIAL_MAP, photo: STUDENT_CENTER_2, instruction: "Start at the Student Center (Centro Estudiantil) and walk along the main path.", phase: "building" },
    { photo: require("../../assets/images/places/new-img-7939.jpg"), instruction: "From the Student Center entrance, take this path on the left side.", phase: "building" },
    { photo: photos["rest-lake"], instruction: "Walk past the lake.", phase: "building" },
    { photo: photos["services-medical-center"], instruction: "Keep going past the Medical Center.", phase: "building" },
    { photo: photos["building-health"], instruction: "This is the Health Sciences building, in front of Templo del Dolor.", phase: "class" },
  ],
  "building-business": [
    { map: CENTRO_SOCIAL_MAP, photo: STUDENT_CENTER_2, instruction: "Start at the Student Center (Centro Estudiantil) and turn left.", phase: "building" },
    { photo: require("../../assets/images/places/new-img-7935.jpg"), instruction: "Walk along this path.", phase: "building" },
    { photo: photos["building-business"], instruction: "This is the Business building, on the other side of the Auditorium.", phase: "class" },
  ],
  "building-social": [
    { map: CENTRO_SOCIAL_MAP, photo: STUDENT_CENTER_2, instruction: "Start at the Student Center (Centro Estudiantil) and turn left.", phase: "building" },
    { photo: require("../../assets/images/places/new-img-7935.jpg"), instruction: "Walk along this path.", phase: "building" },
    { photo: photos["building-social"], instruction: "This is the Social Sciences building, on the other side of the Auditorium. It shares the building with the School of Business.", phase: "class" },
  ],
  "building-ia": [
    { map: CENTRO_SOCIAL_MAP, photo: STUDENT_CENTER_2, instruction: "Start at the Student Center (Centro Estudiantil).", phase: "building" },
    { photo: require("../../assets/images/places/new-img-7961.jpg"), instruction: "Walk past the Library.", phase: "building" },
    { photo: require("../../assets/images/campus/cn-building.jpg"), instruction: "Walk past the Plaza de las Banderas (the plaza with the flags).", phase: "building" },
    { map: require("../../assets/images/campus/map-ia.jpeg"), photo: photos["building-ia"], instruction: "In front of the Auditorium you will find the Science & Engineering building. The Engineering (IA) side is highlighted on the map.", phase: "class" },
  ],
  "building-cn": [
    { map: CENTRO_SOCIAL_MAP, photo: STUDENT_CENTER_2, instruction: "Start at the Student Center (Centro Estudiantil).", phase: "building" },
    { photo: require("../../assets/images/places/new-img-7961.jpg"), instruction: "Walk past the Library.", phase: "building" },
    { photo: require("../../assets/images/campus/cn-building.jpg"), instruction: "Walk past the Plaza de las Banderas (the plaza with the flags).", phase: "building" },
    { map: require("../../assets/images/campus/map-cn.jpeg"), photo: photos["building-cn"], instruction: "In front of the Auditorium you will find the Science & Engineering building. The Sciences (CN) side is highlighted on the map.", phase: "class" },
  ],
  "rest-central-fountain": [
    { map: CENTRO_SOCIAL_MAP, photo: STUDENT_CENTER_2, instruction: "Go to the Student Center (Centro Estudiantil).", phase: "building" },
    { photo: photos["rest-central-fountain"], instruction: "The Central Fountain is right in front of the Student Center and in front of the Auditorium.", phase: "class" },
  ],
  "rest-couple-garden": [
    { map: CENTRO_SOCIAL_MAP, photo: STUDENT_CENTER_2, instruction: "Start at the Student Center (Centro Estudiantil) and turn left.", phase: "building" },
    { photo: require("../../assets/images/places/new-img-7955.jpg"), instruction: "After leaving the Student Center, use this view as a reference.", phase: "building" },
    { photo: require("../../assets/images/places/new-img-7962.jpg"), instruction: "Keep walking toward the Library.", phase: "building" },
    { photo: require("../../assets/images/places/new-img-7961.jpg"), instruction: "You will reach the entrance of the Library.", phase: "building" },
    { photo: photos["rest-couple-garden"], instruction: "Looking from the Library entrance, the Couple Garden is on the left side of the Library, next to Colegio Cain-Murray.", phase: "class" },
  ],
  "services-medical-center": [
    { map: CENTRO_SOCIAL_MAP, photo: STUDENT_CENTER_1, instruction: "Go to the Student Center (Centro Estudiantil), highlighted on the map.", phase: "building" },
    { photo: STUDENT_CENTER_2, instruction: "This is the entrance of the Student Center.", phase: "building" },
    { photo: photos["food-american-cafeteria"], instruction: "Walk past the Comedor Américas.", phase: "building" },
    { photo: photos["rest-lake"], instruction: "Right outside the Comedor Américas you will find the lake.", phase: "building" },
    { photo: photos["services-medical-center"], instruction: "In front of the lake you will find the Medical Center.", phase: "class" },
  ],
  "rest-lake": [
    { map: CENTRO_SOCIAL_MAP, photo: STUDENT_CENTER_1, instruction: "Go to the Student Center (Centro Estudiantil), highlighted on the map.", phase: "building" },
    { photo: STUDENT_CENTER_2, instruction: "This is the entrance of the Student Center.", phase: "building" },
    { photo: photos["food-american-cafeteria"], instruction: "Walk past the Comedor Américas.", phase: "building" },
    { photo: photos["rest-lake"], instruction: "Right outside the Comedor Américas you will find the lake.", phase: "class" },
  ],
  "rest-library": [
    { map: CENTRO_SOCIAL_MAP, photo: STUDENT_CENTER_2, instruction: "Start at the Student Center (Centro Estudiantil) and turn left.", phase: "building" },
    { photo: require("../../assets/images/places/new-img-7962.jpg"), instruction: "Use this view as a reference and keep walking.", phase: "building" },
    { photo: require("../../assets/images/places/new-img-7961.jpg"), instruction: "You will reach the entrance of the Library. Go inside.", phase: "building" },
    { photo: photos["rest-library"], instruction: "Go up to the 3rd floor. The break zone is at the far end.", phase: "class" },
  ],
  "food-dominica": [
    ...SPORTS_PATH.slice(0, 6),
    { photo: photos["sports-outdoor-courts"], instruction: "From the Moe Williams Gym, turn left toward the parking lot. You will reach the volleyball courts.", phase: "building" },
    { photo: photos["food-dominica"], instruction: "Dominica is right there, next to the volleyball courts. This is what it looks like.", phase: "class" },
  ],
  "sports-tennis": [
    ...SPORTS_PATH.slice(0, 6),
    { photo: photos["sports-outdoor-courts"], instruction: "From the Moe Williams Gym, turn left toward the parking lot. First you will pass the volleyball courts.", phase: "building" },
    { photo: photos["sports-tennis"], instruction: "Right after the volleyball courts you will find the tennis courts.", phase: "class" },
  ],
};

// Aplica las rutas de deportes
for (const p of places) {
  const route = SPORTS_ROUTES[p.id];
  if (route) p.steps = route;
}