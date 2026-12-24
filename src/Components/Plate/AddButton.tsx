"use client";
import { changePlate, usePlate } from "@/lib/plate";
import styles from "./Plate.module.css";

type Props = { id: string; name: string; compact?: boolean };

/** "Add" that turns into a – 2 + stepper once the dish is on the plate. */
export default function AddButton({ id, name, compact }: Props) {
  const count = usePlate()[id] ?? 0;
  if (count === 0) {
    return (
      <button type="button" className={`${styles.add} ${compact ? styles.compact : ""}`} onClick={() => changePlate(id, 1)} aria-label={`Add ${name} to my plate`}>
        {compact ? "+" : "Add"}
      </button>
    );
  }
  return (
    <span className={styles.stepper} role="group" aria-label={`${name} on my plate`}>
      <button type="button" onClick={() => changePlate(id, -1)} aria-label={`One less ${name}`}>−</button>
      <output>{count}</output>
      <button type="button" onClick={() => changePlate(id, 1)} aria-label={`One more ${name}`}>+</button>
    </span>
  );
}
