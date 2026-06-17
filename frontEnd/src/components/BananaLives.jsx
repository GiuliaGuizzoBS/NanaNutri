import { useAccessibility } from "../context/useAccessibility";

export default function BananaLives({ lives }) {
  const { styles } = useAccessibility();

  return (
    <div className={`rounded-xl border ${styles.border} ${styles.subtlePanel} px-3 py-2`}>
      <p className="text-xs font-black uppercase">Bananas de vida</p>
      <p className="mt-1 text-2xl" aria-label={`${lives} bananas de vida restantes`}>
        {"🍌 ".repeat(Math.max(lives, 0)).trim() || "Sem bananas"}
      </p>
    </div>
  );
}
