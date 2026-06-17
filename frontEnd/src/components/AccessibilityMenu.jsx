import { accessibilityThemes } from "../context/accessibilityConfig";
import { useAccessibility } from "../context/useAccessibility";
import { useUser } from "../context/useUser";

export default function AccessibilityMenu() {
  const { theme, styles } = useAccessibility();
  const { updateAccessibility, apiAvailable } = useUser();
  const selectedTheme = accessibilityThemes.find((item) => item.value === theme);

  return (
    <details className="relative">
      <summary
        className={`flex list-none items-center gap-2 rounded-xl border ${styles.border} ${styles.button} ${styles.focus} cursor-pointer px-3 py-2 text-xs font-black [&::-webkit-details-marker]:hidden`}
      >
        <span aria-hidden="true">◐</span>
        <span>Acessibilidade</span>
      </summary>

      <div
        className={`absolute right-0 top-12 z-[80] w-72 rounded-2xl border ${styles.border} ${styles.panel} p-4 shadow-2xl`}
      >
        <div className="mb-3">
          <p className="text-sm font-black">Modo visual</p>
          <p className={`mt-1 text-xs leading-relaxed ${styles.muted}`}>
            O NanaNutri possui modos visuais para melhorar a experiência de pessoas com diferentes percepções de cor.
          </p>
        </div>

        <div className="grid gap-2" role="radiogroup" aria-label="Modo visual">
          {accessibilityThemes.map((item) => {
            const active = item.value === theme;

            return (
              <button
                key={item.value}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => updateAccessibility(item.value)}
                className={`flex items-start gap-3 rounded-xl border px-3 py-2 text-left text-sm font-bold transition ${styles.focus} ${
                  active
                    ? `${styles.primarySoft} border-2`
                    : `${styles.subtlePanel} ${styles.border}`
                }`}
              >
                <span aria-hidden="true" className="mt-0.5">
                  {active ? "●" : "○"}
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <p className={`mt-3 text-xs ${styles.muted}`}>
          Atual: {selectedTheme?.label || "Escuro"}
          {!apiAvailable ? " · salvo localmente" : ""}
        </p>
      </div>
    </details>
  );
}
