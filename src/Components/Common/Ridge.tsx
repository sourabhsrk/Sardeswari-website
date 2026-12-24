import styles from "./Ridge.module.css";

/** The Badrinath skyline, used where a section meets the next one. `color` is the next section's ground. */
export default function Ridge({ color, far }: { color: string; far?: string }) {
  return (
    <svg className={styles.ridge} viewBox="0 0 1440 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {far && <path fill={far} d="M0 200V128l96-30 74 22 118-78 62 40 44-20 92 58 128-104 58 46 40-26 88 66 104-42 86 48 112-88 70 54 52-28 90 46 126-52v160z" />}
      <path fill={color} d="M0 200v-38l132-40 84 26 96-48 74 40 120-62 90 58 66-24 118 50 124-84 76 46 58-22 104 60 98-38 200 36v40z" />
    </svg>
  );
}
