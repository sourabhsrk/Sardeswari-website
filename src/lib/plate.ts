"use client";
import { useSyncExternalStore } from "react";

// "My plate": the dishes a guest has picked, kept on their own device.
// Only ids and counts are stored; names and prices always come from the current menu.
type Plate = Record<string, number>;

const KEY = "sardeswari-plate";
const EMPTY: Plate = {};
const MAX_PER_DISH = 50;

let plate: Plate = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function read(): Plate {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) ?? "{}");
    if (!parsed || typeof parsed !== "object") return EMPTY;
    return Object.fromEntries(
      Object.entries(parsed).filter(([, n]) => Number.isInteger(n) && n > 0 && n <= MAX_PER_DISH),
    );
  } catch {
    return EMPTY; // storage blocked or corrupted
  }
}

function emit() {
  listeners.forEach((l) => l());
}

function onStorage(e: StorageEvent) {
  if (e.key !== KEY && e.key !== null) return;
  plate = read();
  emit();
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) window.addEventListener("storage", onStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

function snapshot() {
  if (!loaded) {
    plate = read();
    loaded = true;
  }
  return plate;
}

function commit(next: Plate) {
  plate = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* private mode: the plate still works until the page closes */
  }
  emit();
}

export function changePlate(id: string, by: number) {
  const current = snapshot();
  const count = Math.min(MAX_PER_DISH, Math.max(0, (current[id] ?? 0) + by));
  const next = { ...current };
  if (count === 0) delete next[id];
  else next[id] = count;
  if (by > 0) navigator.vibrate?.(12);
  commit(next);
}

export const clearPlate = () => commit(EMPTY);

export const usePlate = () => useSyncExternalStore(subscribe, snapshot, () => EMPTY);

export const usePlateCount = () => Object.values(usePlate()).reduce((sum, n) => sum + n, 0);

export const OPEN_PLATE = "open-plate";
export const openPlate = () => window.dispatchEvent(new Event(OPEN_PLATE));
