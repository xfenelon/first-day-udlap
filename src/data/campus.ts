// Rutas del complejo de Ciencias e Ingeniería (alas CN, IA y LA)
// Fotos: assets/images/campus (tomadas por Sarah, 5 nov 2026)
import type { Place, RouteStep } from "./places";

// 📸 Solo las fotos que usa la app
const P: Record<string, any> = {
  "cnentrya": require("../../assets/images/campus/cnentrya.jpg"),
  "walk-20261122_120432": require("../../assets/images/campus/walk-20261122_120432.jpg"),
  "walk-20261122_120542": require("../../assets/images/campus/walk-20261122_120542.jpg"),
  "walk-20261122_120129": require("../../assets/images/campus/walk-20261122_120129.jpg"),
  "walk-20261122_120146": require("../../assets/images/campus/walk-20261122_120146.jpg"),
  "walk-20261122_120139": require("../../assets/images/campus/walk-20261122_120139.jpg"),
  "walk-20261122_120242": require("../../assets/images/campus/walk-20261122_120242.jpg"),
  "walk-20261122_121138": require("../../assets/images/campus/walk-20261122_121138.jpg"),
  "walk-20261122_120806": require("../../assets/images/campus/walk-20261122_120806.jpg"),
  "walk-20261122_120642": require("../../assets/images/campus/walk-20261122_120642.jpg"),
  "walk-20261122_121436": require("../../assets/images/campus/walk-20261122_121436.jpg"),
  "walk-20261122_121315": require("../../assets/images/campus/walk-20261122_121315.jpg"),
  "walk-20261122_121401": require("../../assets/images/campus/walk-20261122_121401.jpg"),
  "walk-20261122_120536": require("../../assets/images/campus/walk-20261122_120536.jpg"),
  "walk-20261122_120539": require("../../assets/images/campus/walk-20261122_120539.jpg"),
  "cnentryb": require("../../assets/images/campus/cnentryb.jpg"),
  "cnentryc": require("../../assets/images/campus/cnentryc.jpg"),
  "cnentryd": require("../../assets/images/campus/cnentryd.jpg"),
  "cnentrye": require("../../assets/images/campus/cnentrye.jpg"),
  "cn-entrance": require("../../assets/images/campus/cn-entrance.jpeg"),
  "map-cn": require("../../assets/images/campus/map-cn.jpeg"),
  "map-ia": require("../../assets/images/campus/map-ia.jpeg"),
  "walk-20261105_110736": require("../../assets/images/campus/walk-20261105_110736.jpg"),
  "walk-20261105_110822": require("../../assets/images/campus/walk-20261105_110822.jpg"),
  "walk-20261105_110917": require("../../assets/images/campus/walk-20261105_110917.jpg"),
  "walk-20261105_110922": require("../../assets/images/campus/walk-20261105_110922.jpg"),
  "walk-20261105_110928": require("../../assets/images/campus/walk-20261105_110928.jpg"),
  "walk-20261105_111020": require("../../assets/images/campus/walk-20261105_111020.jpg"),
  "walk-20261105_111038": require("../../assets/images/campus/walk-20261105_111038.jpg"),
  "walk-20261105_111055": require("../../assets/images/campus/walk-20261105_111055.jpg"),
  "walk-20261105_111126": require("../../assets/images/campus/walk-20261105_111126.jpg"),
  "walk-20261105_111749": require("../../assets/images/campus/walk-20261105_111749.jpg"),
  "cn101": require("../../assets/images/campus/cn101.jpg"),
  "cn102": require("../../assets/images/campus/cn102.jpg"),
  "cn103": require("../../assets/images/campus/cn103.jpg"),
  "cn104": require("../../assets/images/campus/cn104.jpg"),
  "cn108": require("../../assets/images/campus/cn108.jpg"),
  "cn109": require("../../assets/images/campus/cn109.jpg"),
  "cn110": require("../../assets/images/campus/cn110.jpg"),
  "cn114": require("../../assets/images/campus/cn114.jpg"),
  "cn115": require("../../assets/images/campus/cn115.jpg"),
  "cn116": require("../../assets/images/campus/cn116.jpg"),
  "cn117": require("../../assets/images/campus/cn117.jpg"),
  "cn118": require("../../assets/images/campus/cn118.jpg"),
  "cn119": require("../../assets/images/campus/cn119.jpg"),
  "cn120": require("../../assets/images/campus/cn120.jpg"),
  "cn121": require("../../assets/images/campus/cn121.jpg"),
  "cn121a": require("../../assets/images/campus/cn121a.jpg"),
  "cn122": require("../../assets/images/campus/cn122.jpg"),
  "cn124": require("../../assets/images/campus/cn124.jpg"),
  "cn201": require("../../assets/images/campus/cn201.jpg"),
  "cn218": require("../../assets/images/campus/cn218.jpg"),
  "cn220": require("../../assets/images/campus/cn220.jpg"),
  "cn221": require("../../assets/images/campus/cn221.jpg"),
  "cn223": require("../../assets/images/campus/cn223.jpg"),
  "cn225": require("../../assets/images/campus/cn225.jpg"),
  "cn237": require("../../assets/images/campus/cn237.jpg"),
  "center-building": require("../../assets/images/campus/center-building.jpg"),
  "corridor-ia-2": require("../../assets/images/campus/corridor-ia-2.jpg"),
  "corridor-ia": require("../../assets/images/campus/corridor-ia.jpg"),
  "ia102": require("../../assets/images/campus/ia102.jpg"),
  "ia103": require("../../assets/images/campus/ia103.jpg"),
  "ia103-2": require("../../assets/images/campus/ia103-2.jpg"),
  "ia105": require("../../assets/images/campus/ia105.jpg"),
  "ia108": require("../../assets/images/campus/ia108.jpg"),
  "ia111": require("../../assets/images/campus/ia111.jpg"),
  "ia120": require("../../assets/images/campus/ia120.jpg"),
  "ia120-2": require("../../assets/images/campus/ia120-2.jpg"),
  "ia121": require("../../assets/images/campus/ia121.jpg"),
  "ia121-2": require("../../assets/images/campus/ia121-2.jpg"),
  "ia205-5": require("../../assets/images/campus/ia205-5.jpg"),
  "ia206": require("../../assets/images/campus/ia206.jpg"),
  "ia207": require("../../assets/images/campus/ia207.jpg"),
  "ia209": require("../../assets/images/campus/ia209.jpg"),
  "ia210": require("../../assets/images/campus/ia210.jpg"),
  "ia211": require("../../assets/images/campus/ia211.jpg"),
  "ia212": require("../../assets/images/campus/ia212.jpg"),
  "ia213": require("../../assets/images/campus/ia213.jpg"),
  "ia214": require("../../assets/images/campus/ia214.jpg"),
  "ia215": require("../../assets/images/campus/ia215.jpg"),
  "ia219": require("../../assets/images/campus/ia219.jpg"),
  "ia234": require("../../assets/images/campus/ia234.jpg"),
  "ia235": require("../../assets/images/campus/ia235.jpg"),
  "ia236": require("../../assets/images/campus/ia236.jpg"),
  "ia237": require("../../assets/images/campus/ia237.jpg"),
  "ia238": require("../../assets/images/campus/ia238.jpg"),
  "ia239": require("../../assets/images/campus/ia239.jpg"),
  "ia240": require("../../assets/images/campus/ia240.jpg"),
  "ia241": require("../../assets/images/campus/ia241.jpg"),
  "ia242": require("../../assets/images/campus/ia242.jpg"),
  "ia243": require("../../assets/images/campus/ia243.jpg"),
  "ia244": require("../../assets/images/campus/ia244.jpg"),
  "ia245": require("../../assets/images/campus/ia245.jpg"),
  "ia253": require("../../assets/images/campus/ia253.jpg"),
  "la-laboratorio-de-ingeniera-civil": require("../../assets/images/campus/la-laboratorio-de-ingeniera-civil.jpg"),
  "la101": require("../../assets/images/campus/la101.jpg"),
  "la102": require("../../assets/images/campus/la102.jpg"),
  "la103": require("../../assets/images/campus/la103.jpg"),
  "la104": require("../../assets/images/campus/la104.jpg"),
  "la104-2": require("../../assets/images/campus/la104-2.jpg"),
  "la110": require("../../assets/images/campus/la110.jpg"),
  "la114": require("../../assets/images/campus/la114.jpg"),
  "la115": require("../../assets/images/campus/la115.jpg"),
  "la117": require("../../assets/images/campus/la117.jpg"),
  "la118": require("../../assets/images/campus/la118.jpg"),
  "la209": require("../../assets/images/campus/la209.jpg"),
  "la212": require("../../assets/images/campus/la212.jpg"),
  "la213": require("../../assets/images/campus/la213.jpg"),
  "la216": require("../../assets/images/campus/la216.jpg"),
};

type Wing = "cn" | "ia" | "la";

const WINGS: Record<Wing, { label: string; photo: any; instruction: string }> = {
  cn: {
    label: "CN wing (Sciences)",
    photo: P.cn102,
    instruction: "Head to the CN building, right next to the Auditorium (AU). Look for the orange “MAT” letters on the brick wall.",
  },
  ia: {
    label: "IA wing (Engineering)",
    photo: P["ia103-2"],
    instruction: "Go to the IA building, between LA and TI. There’s a cafeteria right in front of it.",
  },
  la: {
    label: "LA wing (Engineering labs)",
    photo: P["la104-2"],
    instruction: "Go to the LA building, next to AG and the cafeteria. Follow the round arches to the labs.",
  },
};

// ---- Las 4 entradas a la planta baja del edificio de Ciencias e Ingeniería ----
// Entrada 1 · Principal (la de la rampa)
// Entrada 2 · Junto a TI → llega al jardín central (escultura)
// Entrada 3 · Esquina, viniendo desde HU → labs de CN (izq.) y labs de LA (de frente)
// Entrada 4 · Andador principal, con las banderas a la izquierda → labs de física
type Group = "ia-ramp" | "cn-main" | "ia-main"| "ia-ti" | "cn-center" | "cn-labs" | "cn-front" | "cn-front-right" | "physics" | "la-labs";

function groundRoute(group: Group): RouteStep[] {
  switch (group) {
    case "ia-ramp":
      return [
        {
          photo: P.cnentryd,
          instruction: "Enter through the main entrance of the Science & Engineering building and go up the ramp.",
          phase: "building",
        },
        {
          photo: P["walk-20261122_120129"],
          instruction: "At the top of the ramp you will see this corridor: the IA classrooms start here.",
          phase: "class",
        },
        {
          photo: P["walk-20261122_120146"],
          instruction: "Use this corridor as a reference to find your way. Follow the room numbers on the doors.",
          phase: "class",
        },
      ];
    case "cn-main":
      return [
        {
          photo: P.cnentrya,
          instruction: "Walk along the main walkway with the flags on your left and enter through the main entrance of the CN building, the one with the stone tower. When you reach the vending machines, turn left.",
          phase: "building",
        },
        {
          photo: P["walk-20261122_120242"],
          instruction: "Use this corridor as a reference. You will pass, in this order, the Computer Classroom (CN103), the Mathematics Learning Center (CEMAT, CN102) and the Computer Lab (CN101).",
          phase: "class",
        },
      ];
    case "ia-main":
      return [{
        photo: P.cnentryd,
        instruction: "Enter through the main entrance of the Science & Engineering building, the one with the ramp, and turn left. The first IA classrooms start here, and the room numbers go up as you walk.",
        phase: "building",
      }];
    case "ia-ti":
      return [
        {
          photo: P.cnentrya,
          instruction: "Walk along the main walkway with the flags on your left and enter through the main entrance of the CN building, the one with the stone tower. Walk straight ahead until you reach the vending machines.",
          phase: "building",
        },
        {
          photo: P["center-building"],
          instruction: "From the central garden, turn right: the IA room numbers go up this way. If you turn left, they go down (IA105, IA104, IA103).",
          phase: "building",
        },
      ];
    case "cn-center":
      return [
        {
          photo: P.cnentrya,
          instruction: "Use the entrance next to the TI building. Walk straight ahead until you reach the vending machines.",
          phase: "building",
        },
        {
          photo: P["center-building"],
          instruction: "From the vending machines you will see the metal sculpture in the central garden. Turn right: classrooms CN108 to CN110 are along this corridor.",
          phase: "building",
        },
      ];
    case "cn-labs":
      return [{
        photo: P.cnentryc,
        instruction: "Use the corner entrance that you find coming from the Humanities building (HU), with HU on your right. Turn left: the CN labs (Electronics, Computer Systems, Renewable Energy, Optoelectronics and Optics) are along this corridor.",
        phase: "building",
      }];
    case "cn-front":
      return [{
        photo: P.cnentrya,
        instruction: "Walk along the main walkway with the flags on your left and enter through the main entrance of the CN building, the one with the stone tower. The labs are along the corridor inside.",
        phase: "building",
      }];
    case "cn-front-right":
      return [{
        photo: P.cnentrya,
        instruction: "Walk along the main walkway with the flags on your left and enter through the main entrance of the CN building, the one with the stone tower. These classrooms are at the far right end of the corridor, right next to the labs.",
        phase: "building",
      }];
    case "physics":
      return [{
        photo: P.cnentryb,
        instruction: "Walk along the main walkway with the flags on your left and use this entrance, just to the left of the Pavement Lab. The Physics labs are on your left.",
        phase: "building",
      }];
    case "la-labs":
      return [...LA_ROUTE_1];
  }
}

// Qué entrada le toca a cada salón de planta baja
function groupFor(wing: Wing, n: number): Group {
  if (wing === "la") return "la-labs";
  if (wing === "ia" && [102, 103, 105, 108, 111].includes(n)) return "ia-ramp";
  if (wing === "ia") return n <= 104 ? "ia-main" : "ia-ti";
  if (n <= 104) return "cn-main";
  if (n <= 111) return "cn-center";
  if (n >= 122) return "cn-front-right";
  if (n >= 117) return "cn-front";
  return "cn-labs";
}

// Punto de inicio del 2° piso (vista del jardín desde arriba)
const START_2: RouteStep = {
  photo: P["walk-20261105_111055"],
  instruction: "Go up to the 2nd floor. From the balcony you will see the central garden below.",
  phase: "building",
};

// 2° piso de CN: desde el balcón solo hay que caminar de frente
const START_2_CN: RouteStep = {
  photo: P["walk-20261105_111055"],
  instruction: "Go up to the 2nd floor. From this point, walk straight ahead along the corridor: the CN classrooms are on this side.",
  phase: "building",
};

// 2° piso de CN (CN220 en adelante): entrada A → escaleras principales → derecha o izquierda
function cn2Route(n: number): RouteStep[] | null {
  if (n < 200) return null;
  const direction =
    n >= 235
      ? "turn left: classrooms CN235 and CN237 are on that side."
      : n >= 220
        ? "turn right: classrooms CN220 to CN223 are on that side."
        : "turn right and keep walking past CN220: the room numbers go down until CN218 and CN201.";
  return [
    {
      photo: P.cnentrya,
      instruction: "Walk along the main walkway with the flags on your left and enter through the main entrance of the CN building, the one with the stone tower.",
      phase: "building",
    },
    {
      photo: P["walk-20261122_120432"],
      instruction: `Go up the main stairs to the 2nd floor. At the top, ${direction}`,
      phase: "class",
    },
  ];
}
// ---- Edificio LA: misma entrada para planta baja y 2° piso ----
const LA_ENTRY: RouteStep[] = [
  {
    photo: P["walk-20261122_121436"],
    instruction: "Coming from the Humanities building (HU), you will see the Science & Engineering building. The LA entrance is at the right corner.",
    phase: "building",
  },
];
const LA_ROUTE_1: RouteStep[] = [
  ...LA_ENTRY,
  {
    photo: P["walk-20261122_121315"],
    instruction: "This is the main entrance of the LA building. All the LA1xx labs are on your left.",
    phase: "building",
  },
  {
    photo: P["walk-20261122_121401"],
    instruction: "Use this corridor as a reference and look at the room numbers on the doors.",
    phase: "class",
  },
];
const LA_ROUTE_2: RouteStep[] = [
  ...LA_ENTRY,
  {
    photo: P["walk-20261122_121315"],
    instruction: "This is the main entrance of the LA building. Go up the stairs to the 2nd floor.",
    phase: "building",
  },
  {
    photo: P["walk-20261122_120542"],
    instruction: "At the top of the stairs you will reach this corridor.",
    phase: "class",
  },
  {
    photo: P["walk-20261122_120536"],
    instruction: "Walk to the right and you will see this corridor. Keep walking and look for the room number of your classroom.",
    phase: "class",
  },
];

// 2° piso de IA: entrada IA → escaleras → derecha → pasillo
const IA2_ROUTE: RouteStep[] = [
  {
    photo: P["walk-20261122_121138"],
    instruction: "Go to this entrance of the IA building. Go up the stairs to the 2nd floor and turn right.",
    phase: "building",
  },
  {
    photo: P["walk-20261122_120806"],
    instruction: "You will see this corridor. Walk along it and follow the room numbers on the doors: from here you reach IA232, IA231 and the next ones in order.",
    phase: "class",
  },
  {
    photo: P["walk-20261122_120642"],
    instruction: "This is the view from the other end of the corridor. On this side you will find the lower IA numbers of the 2nd floor.",
    phase: "class",
  },
];

const HALL_2: RouteStep = {
  photo: P["walk-20261105_110928"],
  instruction: "On the 2nd floor, follow the inner hallway. Room numbers are on the frosted glass doors.",
  phase: "class",
};

// Pasillo del ala IA en el 2° piso (dos vistas)
const IA_CORRIDOR_FROM_201: RouteStep = {
  photo: P["corridor-ia"],
  instruction: "If you are coming from CN201, walk straight into the IA corridor.",
  phase: "class",
};
const IA_CORRIDOR_FROM_220: RouteStep = {
  photo: P["corridor-ia-2"],
  instruction: "If you are coming from CN220, this is the view of the IA corridor from that side.",
  phase: "class",
};

type RoomOptions = {
  door?: any; // foto de la puerta
  approach?: any; // foto extra antes de la puerta (vista del edificio)
  reference?: any; // foto de referencia del pasillo justo antes de la puerta
  name?: string;
  id?: string;
  lab?: boolean;
  floor?: 1 | 2;
  kind?: string; // "Office", "Lab"... (por defecto Classroom o Lab)
  extra?: string; // dato extra en la descripción (horario, etc.)
};

// Arma la ruta completa de un salón
export function makeRoom(code: string, wing: Wing, opts: RoomOptions = {}): Place {
  const num = code.replace(/^[A-Za-z]+/, "");
  const floor = opts.floor ?? (num.startsWith("2") ? 2 : 1);
  const floorLabel = floor === 2 ? "2nd Floor" : "Ground floor";
  const w = WINGS[wing];

  // 2° piso: empieza en el balcón del jardín. Planta baja: la entrada que le toca
  const n = Number(num.replace(/\D/g, ""));
  const steps: RouteStep[] =
    floor === 2
      ? wing === "ia"
        ? [...IA2_ROUTE]
        : wing === "cn"
          ? (cn2Route(n) ?? [START_2_CN])
          : wing === "la"
            ? [...LA_ROUTE_2]
            : [START_2, HALL_2]
      : groundRoute(groupFor(wing, n));
  if (opts.approach && floor === 1) {
    steps.push({ photo: opts.approach, instruction: `Look for this side of the building: ${code} is here.`, phase: "building" });
  }

  if (opts.reference) {
    steps.push({
      photo: opts.reference,
      instruction: "This classroom is on a smaller corridor in the middle of the building. Use this corridor as a reference.",
      phase: "class",
    });
  }

  if (opts.door) {
    steps.push({ photo: opts.door, instruction: `This is ${code}. Check the number on the door sign.`, phase: "class" });
  } else {
    // Sin foto de la puerta todavía: la ruta + un mockup
    steps.push({
      instruction: `${code} is on the ${floor === 2 ? "2nd floor" : "ground floor"} of the ${w.label}. Check the number on each door. (Photo coming soon)`,
      phase: "class",
    });
  }

  // Mapa satelital del edificio arriba del primer paso
  const map = wing === "ia" ? P["map-ia"] : wing === "cn" ? P["map-cn"] : undefined;
  if (map) steps[0] = { ...steps[0], map };

  return {
    id: opts.id ?? code,
    name: opts.name ? `${code} · ${opts.name}` : code,
    description:
      `${opts.kind ?? (opts.lab ? "Lab" : "Classroom")} · ` +
      (floor === 2 ? floorLabel : `${w.label}, ${floorLabel}`) +
      (opts.extra ? ` · ${opts.extra}` : ""),
    icon: opts.lab ? "flask-outline" : "school-outline",
    category: "classroom",
    floor: floorLabel,
    steps,
  };
}

// Si alguien busca un salón sin foto (por ejemplo "CN 111"), se genera su ruta
export function roomFromQuery(query: string): Place | undefined {
  const m = query.trim().match(/^(cn|ia|la)\s*-?\s*(\d{3}[a-z]?)$/i);
  if (!m) return undefined;
  return makeRoom(m[1].toUpperCase() + m[2].toUpperCase(), m[1].toLowerCase() as Wing);
}

const allRooms: Place[] = [
  // ---- CN wing (Sciences), ground floor ----
  makeRoom("CN101", "cn", { door: P.cn101, name: "Computer Lab", lab: true }),
  makeRoom("CN102", "cn", { door: P.cn102, name: "Mathematics Learning Center (CEMAT)" }),
  makeRoom("CN103", "cn", { door: P.cn103, name: "Computer Classroom" }),
  makeRoom("CN104", "cn", { door: P.cn104, name: "Communications Rooms" }),
  makeRoom("CN114", "cn", { door: P.cn114, name: "Electronics Lab", lab: true }),
  makeRoom("CN115", "cn", { door: P.cn115, name: "Computer Systems Lab", lab: true }),
  makeRoom("CN116", "cn", { door: P.cn116, name: "Renewable Energy Lab", lab: true }),
  makeRoom("CN117", "cn", { door: P.cn117, name: "Optoelectronics Lab", lab: true }),
  makeRoom("CN118", "cn", { door: P.cn118, name: "Advanced Optics Lab", lab: true }),
  makeRoom("CN119", "cn", { door: P.cn119, name: "Modern Physics Lab", lab: true }),
  makeRoom("CN120", "cn", { door: P.cn120, name: "General Physics Lab II", lab: true }),
  makeRoom("CN121", "cn", { door: P.cn121, name: "General Physics Lab I", lab: true }),
  makeRoom("CN121A", "cn", { door: P.cn121a, name: "X-Ray Lab", lab: true }),
  makeRoom("CN122", "cn", { door: P.cn122 }),
  makeRoom("CN124", "cn", { door: P.cn124 }),
  // Salones del Anexo 1 sin foto de puerta (foto 1 del piso + mockup)
  makeRoom("CN108", "cn", { door: P.cn108 }),
  makeRoom("CN109", "cn", { door: P.cn109 }),
  makeRoom("CN110", "cn", { door: P.cn110 }),
  makeRoom("CN201", "cn", { door: P.cn201 }),
  makeRoom("CN218", "cn", { door: P.cn218 }),
  makeRoom("CN220", "cn", { door: P.cn220 }),
  makeRoom("CN221", "cn", { door: P.cn221 }),
  makeRoom("CN223", "cn", { door: P.cn223 }),
 
  makeRoom("CN237", "cn", { door: P.cn237 }),
  makeRoom("CN235", "cn", { door: P.cn225 }), // la foto se llama cn225 pero es CN235

  {
    ...makeRoom("Biomedical Systems Lab", "cn", { id: "biomedical-lab", lab: true, floor: 2 }),
    steps: [
      {
        map: P["map-cn"],
        photo: P.cnentryc,
        instruction: "Use the corner entrance that you find coming from the Humanities building (HU), and go up the stairs to the 2nd floor.",
        phase: "building",
      },
      {
        photo: P["walk-20261122_120542"],
        instruction: "On the 2nd floor you will reach this main corridor.",
        phase: "class",
      },
      {
        photo: P["walk-20261122_120539"],
        instruction: "Use this corridor as a reference to find your way.",
        phase: "class",
      },
      {
        photo: P["walk-20261105_111126"],
        instruction: "This is the Biomedical Systems Lab. Check the sign next to the door.",
        phase: "class",
      },
    ],
  },

  // ---- IA wing (Engineering) ----
  // Salones del Anexo 1 sin foto de puerta


  makeRoom("IA102", "ia", { door: P.ia102 }),
  makeRoom("IA111", "ia", { door: P.ia111 }),
  makeRoom("IA206", "ia", { door: P.ia206 }),
  makeRoom("IA207", "ia", { door: P.ia207 }),
  makeRoom("IA209", "ia", { door: P.ia209 }),
  makeRoom("IA210", "ia", { door: P.ia210 }),
  makeRoom("IA211", "ia", { door: P.ia211 }),
  makeRoom("IA212", "ia", { door: P.ia212 }),
  makeRoom("IA213", "ia", { door: P.ia213 }),
  makeRoom("IA214", "ia", { door: P.ia214 }),
  makeRoom("IA234", "ia", { door: P.ia234 }),
  makeRoom("IA235", "ia", { door: P.ia235 }),
  makeRoom("IA236", "ia", { door: P.ia236 }),
  makeRoom("IA237", "ia", { door: P.ia237 }),
  makeRoom("IA238", "ia", { door: P.ia238 }),
  makeRoom("IA239", "ia", { door: P.ia239 }),
  makeRoom("IA240", "ia", { door: P.ia240 }),
  makeRoom("IA241", "ia", { door: P.ia241 }),
  makeRoom("IA242", "ia", { door: P.ia242 }),
  makeRoom("IA243", "ia", { door: P.ia243 }),
  makeRoom("IA244", "ia", { door: P.ia244 }),
  makeRoom("IA245", "ia", { door: P.ia245 }),
  makeRoom("IA205", "ia", {
    door: P["ia205-5"],
    name: "School of Engineering (Escuela de Ingeniería)",
    kind: "Office",
  }),
  makeRoom("IA253", "ia", { door: P.ia253, name: "Research & Development Lab", lab: true }),
  makeRoom("IA103", "ia", { door: P.ia103 }),
  makeRoom("IA105", "ia", { door: P.ia105 }),
  makeRoom("IA108", "ia", { door: P.ia108 }),
  makeRoom("IA120", "ia", { door: P.ia120, approach: P["ia120-2"], reference: P["walk-20261122_120139"] }),
  makeRoom("IA121", "ia", { door: P.ia121, approach: P["ia121-2"], reference: P["walk-20261122_120139"] }),
  makeRoom("IA215", "ia", { door: P.ia215 }),
  makeRoom("IA216", "ia", {
    door: P["walk-20261105_111038"],
    name: "Dean of Sciences (Decanato de Ciencias)",
    kind: "Office",
    extra: "Mon–Fri 8:00–14:00 & 15:00–17:00",
  }),
  makeRoom("IA217", "ia", { door: P["walk-20261105_111020"] }),
  makeRoom("IA219", "ia", { door: P.ia219 }),
  makeRoom("IA220", "ia", { door: P["walk-20261105_110922"] }),
  makeRoom("IA221", "ia", { door: P["walk-20261105_110917"] }),
  makeRoom("IA225", "ia", {
    door: P["walk-20261105_110736"],
    name: "Industrial, Mechanical & Logistics Engineering Dept.",
    kind: "Office",
  }),
  makeRoom("IA224", "ia", {
    door: P["walk-20261105_110822"],
    name: "Civil & Environmental Engineering Dept.",
    kind: "Office",
  }),

  // ---- LA wing (Engineering labs) ----
  makeRoom("LA101", "la", { door: P.la101, name: "Structures & Mechanisms Lab", lab: true }),
  makeRoom("LA102", "la", { door: P.la102, name: "Metrology Lab", lab: true }),
  makeRoom("LA103", "la", { door: P.la103, name: "Vibration Lab", lab: true }),
  makeRoom("LA104", "la", { door: P.la104, name: "Cutting Area", lab: true }),
  makeRoom("LA110", "la", { door: P.la110, name: "Pavement Lab", lab: true }),
  makeRoom("LA114", "la", { door: P.la114, lab: true }),
  makeRoom("LA115-116", "la", { id: "LA115", door: P.la115, lab: true, extra: "LA115 & LA116" }),
  makeRoom("LA117", "la", { door: P.la117, name: "Electrical & Electronics Competency Center", lab: true }),
  makeRoom("LA118", "la", { door: P.la118, name: "Geotechnics Lab", lab: true }),

  makeRoom("LA209", "la", { door: P.la209 }),
  makeRoom("LA212", "la", { door: P.la212 }),
  makeRoom("LA213", "la", { door: P.la213 }),
  makeRoom("LA216", "la", { door: P.la216, name: "Coatings Lab", lab: true }),
  makeRoom("Civil Engineering Lab", "la", { id: "civil-lab", door: P["la-laboratorio-de-ingeniera-civil"], lab: true, floor: 1 }),
];

// Orden: CN planta baja → CN 2° piso → IA planta baja → IA 2° piso → LA
function sortKey(p: Place): number {
  const id = String(p.id).toUpperCase();
  const wing = id.startsWith("IA") ? 2 : id.startsWith("LA") || id.startsWith("CIVIL") ? 3 : 1;
  const floor = p.floor === "2nd Floor" ? 1 : 0;
  const num = parseInt(id.replace(/\D/g, ""), 10) || 999;
  return wing * 10000 + floor * 1000 + num;
}

export const campusRooms: Place[] = [...allRooms].sort((a, b) => sortKey(a) - sortKey(b));