import { levels } from "../data/levels";

export default function ProgressBar({ completedLevelIds }) {
  const completed = completedLevelIds.length;
  const percent = Math.round((completed / levels.length) * 100);

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between text-sm font-bold">
        <span>Progresso da trilha</span>
        <span>
          {completed}/{levels.length}
        </span>
      </div>
      <div className="h-4 overflow-hidden rounded-full bg-zinc-700/40">
        <div
          className="h-full rounded-full bg-green-500 transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
