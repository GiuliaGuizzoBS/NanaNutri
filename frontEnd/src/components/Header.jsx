import NanaNutriLogo from "../assets/NanaNutriLogo.png";
import { useAccessibility } from "../context/useAccessibility";
import { useUser } from "../context/useUser";
import AccessibilityMenu from "./AccessibilityMenu";

export default function Header() {
  const { theme, setTheme, styles } = useAccessibility();
  const { user } = useUser();
  const isDark = theme !== "light";

  return (
    <header className={`sticky top-0 z-50 border-b transition-colors duration-500 ${styles.header}`}>
      <div className="mx-auto flex max-w-md flex-wrap items-center justify-between gap-3 px-4 py-4">
        <div className="flex items-center gap-2">
          <img
            src={NanaNutriLogo}
            alt="Logo NanaNutri"
            className="h-12 w-12 object-contain"
          />

          <div>
            <h1 className="text-xl font-bold">NanaNutri</h1>
            <p className={`text-xs ${styles.muted}`}>
              {user ? `Olá, ${user.nome}` : "Aprenda nutrição brincando"}
            </p>
            {user && (
              <p className={`mt-1 inline-flex rounded-full border px-2 py-0.5 text-xs font-black ${styles.primarySoft}`}>
                {user.pontuacaoTotal || 0} pontos
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <AccessibilityMenu />
          <button
            type="button"
            aria-label="Alternar tema claro e escuro"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className={`h-10 w-10 rounded-full text-lg font-black transition-all ${styles.button} ${styles.focus}`}
          >
            {isDark ? "☀" : "☾"}
          </button>
        </div>
      </div>
    </header>
  );
}
