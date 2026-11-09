import AsyncStorage from "@react-native-async-storage/async-storage";

// Así se ve una tarea
export type Task = {
  id: string;
  title: string;
  subject: string;
  due: string; // "Today", "Tomorrow" o "This week"
  done: boolean;
};

// Nombre con el que se guardan en el celular
const STORAGE_KEY = "first-day-udlap:tasks";

// Tareas de ejemplo (las mismas del prototipo de Figma)
const defaultTasks: Task[] = [
  { id: "1", title: "Icebreaker activity", subject: "Physics", due: "Today", done: false },
  { id: "2", title: "Reply to Julia about the presentation", subject: "HCI", due: "Tomorrow", done: false },
  { id: "3", title: "Go to the gym at least once this week", subject: "Personal", due: "This week", done: false },
];

// Lee las tareas guardadas. Si no hay, usa las de ejemplo
export async function loadTasks(): Promise<Task[]> {
  try {
    const saved = await AsyncStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : defaultTasks;
  } catch {
    return defaultTasks;
  }
}

// Borra las tareas guardadas (para empezar de cero con cada participante)
export async function resetTasks(): Promise<void> {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch {
    // Si falla, no pasa nada
  }
}

// Guarda la lista completa de tareas
export async function saveTasks(tasks: Task[]): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Si falla, la app sigue funcionando sin guardar
  }
}