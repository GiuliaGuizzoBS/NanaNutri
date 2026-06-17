import { useAccessibility } from "../context/useAccessibility";
import { levels } from "../data/levels";

export default function ProgressBar({ completedLevelIds }) {
  const { styles } = useAccessibility();
  const completedSet = new Set(completedLevelIds);
  const completed = levels.filter((level) => completedSet.has(level.id)).length;
  const percent = Math.round((completed / levels.length) * 100);

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between text-sm font-bold">
        <span>Progresso da trilha</span>
        <span>
          {completed}/{levels.length}
        </span>
      </div>
      <div className={`h-4 overflow-hidden rounded-full border ${styles.border} bg-black/20`}>
        <div
          className={`h-full rounded-full ${styles.progress} transition-all duration-500`}
          style={{ width: `${percent}%` }}
          aria-label={`${percent}% da trilha concluída`}
        />
      </div>
    </div>
  );
}
