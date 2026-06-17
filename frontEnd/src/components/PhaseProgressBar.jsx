import { useAccessibility } from "../context/useAccessibility";

export default function PhaseProgressBar({ current, total }) {
  const { styles } = useAccessibility();
  const percent = Math.round((current / total) * 100);

  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm font-bold">
        <span>Pergunta {current} de {total}</span>
        <span>{percent}%</span>
      </div>
      <div className={`h-4 overflow-hidden rounded-full border ${styles.border} bg-black/20`}>
        <div
          className={`h-full rounded-full ${styles.progress} transition-all duration-500`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
