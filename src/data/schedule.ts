// Así se ve una clase del horario
export type ClassItem = {
  id: string;
  code: string;
  name: string;
  days: number[]; // 0 = lunes, 1 = martes, 2 = miércoles, 3 = jueves, 4 = viernes
  start: number;  // hora en decimal: 10.5 = 10:30
  end: number;
  room: string;
  professor: string;
  email: string;
  office: string;
  color: string;
};

export const DAY_LABELS = ["MO", "TU", "WE", "TH", "FR"];
export const DAY_NAMES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

// Horario de prueba de Miguel (profesores ficticios)
export const classes: ClassItem[] = [
  {
    id: "lis3032",
    code: "LIS3032",
    name: "Human-Computer Interaction",
    days: [0, 2],
    start: 10,
    end: 11.5,
    room: "CN220",
    professor: "Prof. Ana López",
    email: "ana.lopez@example.com",
    office: "NE-205",
    color: "#88CCEE",
  },
  {
    id: "fis1012",
    code: "FIS1012",
    name: "Physics I",
    days: [0, 2],
    start: 13,
    end: 14.5,
    room: "LA114",
    professor: "Prof. Carlos Ruiz",
    email: "carlos.ruiz@example.com",
    office: "LA-110",
    color: "#A8E0C8",
  },
  {
    id: "mat1022",
    code: "MAT1022",
    name: "Calculus II",
    days: [1, 3],
    start: 15,
    end: 16.25,
    room: "CN220",
    professor: "Prof. Laura Méndez",
    email: "laura.mendez@example.com",
    office: "CN-301",
    color: "#F2A3AF",
  },
  {
    id: "lis2052",
    code: "LIS2052",
    name: "Databases",
    days: [4],
    start: 9,
    end: 11,
    room: "CN104",
    professor: "Prof. Jorge Torres",
    email: "jorge.torres@example.com",
    office: "NE-112",
    color: "#F7D488",
  },
];

// Convierte 10.5 en "10:30"
export function formatTime(hour: number): string {
  const h = Math.floor(hour);
  const m = Math.round((hour - h) * 60);
  return `${h}:${m.toString().padStart(2, "0")}`;
}