// Personalización del oso: el usuario escoge su oso y se guarda en el celular
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

export type BearId = "brown" | "brown-bow" | "purple" | "purple-bow" | "green" | "green-bow";

export const BEARS: { id: BearId; label: string; image: any }[] = [
  { id: "brown", label: "Brown", image: require("../../assets/images/bear.png") },
  { id: "brown-bow", label: "Brown with bow", image: require("../../assets/images/bears/bear-brown-bow.png") },
  { id: "purple", label: "Purple", image: require("../../assets/images/bears/bear-purple.png") },
  { id: "purple-bow", label: "Purple with bow", image: require("../../assets/images/bears/bear-purple-bow.png") },
  { id: "green", label: "Green", image: require("../../assets/images/bears/bear-green.png") },
  { id: "green-bow", label: "Green with bow", image: require("../../assets/images/bears/bear-green-bow.png") },
];

const STORAGE_KEY = "first-day-udlap:bear";
let current: BearId = "brown";
let loaded = false;
const listeners = new Set<(id: BearId) => void>();

async function loadBear() {
  if (loaded) return;
  loaded = true;
  try {
    const saved = await AsyncStorage.getItem(STORAGE_KEY);
    if (saved && BEARS.some((b) => b.id === saved)) {
      current = saved as BearId;
      listeners.forEach((l) => l(current));
    }
  } catch {
    // Si falla, se queda el oso café
  }
}

// Cambia el oso en toda la app y lo guarda
export async function setBear(id: BearId) {
  current = id;
  listeners.forEach((l) => l(id));
  try {
    await AsyncStorage.setItem(STORAGE_KEY, id);
  } catch {
    // Si falla, la app sigue funcionando
  }
}

// Devuelve el oso escogido y se actualiza cuando cambia
export function useBear(): BearId {
  const [id, setId] = useState<BearId>(current);
  useEffect(() => {
    listeners.add(setId);
    loadBear();
    return () => {
      listeners.delete(setId);
    };
  }, []);
  return id;
}