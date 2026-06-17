import {
  accessibilityThemes
} from "../context/accessibilityConfig";
import { useAccessibility } from "../context/useAccessibility";
import { useUser } from "../context/useUser";

export default function AccessibilityMenu() {
  const { theme, styles } = useAccessibility();
  const { updateAccessibility } = useUser();

  return (
    <label className="flex flex-col gap-1 text-xs font-bold">
      <span className={styles.muted}>Tema</span>
      <select
        value={theme}
        onChange={(event) => updateAccessibility(event.target.value)}
        className={`max-w-36 rounded-xl border ${styles.border} ${styles.button} px-3 py-2 text-xs outline-none`}
      >
        {accessibilityThemes.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>
    </label>
  );
}
