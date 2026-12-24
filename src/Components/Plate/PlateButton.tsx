"use client";
import { openPlate, usePlateCount } from "@/lib/plate";
import { ThaliIcon } from "../Common/Icons";

/** Opens "My plate". The count remounts on change so its little bump replays. */
export default function PlateButton({ className }: { className?: string }) {
  const count = usePlateCount();
  return (
    <button type="button" className={className} onClick={openPlate} aria-label={`My plate, ${count} ${count === 1 ? "item" : "items"}`}>
      <ThaliIcon />
      <span>My plate</span>
      {count > 0 && <b key={count}>{count}</b>}
    </button>
  );
}
