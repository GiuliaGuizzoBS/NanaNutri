import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAccessibility } from "../context/useAccessibility";

export default function SectionCard({ title, levels, onBlockedLevel }) {
  const [activeLevel, setActiveLevel] = useState(null);
  const navigate = useNavigate();
  const { styles } = useAccessibility();

  return (
    <section className="mb-16 flex flex-col items-center">
      <h2 className="mb-8 text-center text-xl font-bold">{title}</h2>

      <div className="flex flex-col items-center gap-4">
        {levels.map((level, index) => (
          <div key={level.id} className="relative flex flex-col items-center">
            <button
              type="button"
              onClick={() => {
                if (level.status === "locked") {
                  onBlockedLevel(level);
                  return;
                }

                setActiveLevel(activeLevel === level.id ? null : level.id);
              }}
              className={`
                h-20 w-20 rounded-full border-b-8 text-2xl font-bold text-white shadow-lg
                transition-all duration-150 hover:brightness-110 active:translate-y-2 active:border-b-2
                ${index % 3 === 0 ? "-translate-x-6" : index % 3 === 1 ? "translate-x-6" : ""}
                ${
                  level.status === "completed"
                    ? "border-green-700 bg-green-500"
                    : level.status === "locked"
                      ? "border-zinc-700 bg-zinc-500 opacity-70"
                      : "border-yellow-600 bg-yellow-400"
                }
              `}
            >
              {level.status === "completed" ? "✓" : level.status === "locked" ? "!" : level.number}
            </button>

            <div
              className={`
                absolute left-1/2 top-24 z-50 w-[90vw] max-w-xs -translate-x-1/2 overflow-hidden
                rounded-2xl shadow-xl transition-all duration-300 ease-out md:left-28 md:top-1/2
                md:w-72 md:max-w-none md:translate-x-0 md:-translate-y-1/2
                ${activeLevel === level.id ? "scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0"}
                ${styles.panel}
              `}
            >
              <div className={`px-4 py-2 font-bold ${styles.subtlePanel}`}>
                Nível {level.number}: {level.title}
              </div>

              <div className={`px-4 py-3 text-sm ${styles.panel}`}>
                <p>{level.description}</p>
                <p className="mt-2 font-bold text-green-400">{level.score} pontos</p>
                <button
                  type="button"
                  onClick={() => navigate(`/nivel/${level.id}`)}
                  className="mt-4 w-full rounded-xl border-b-4 border-green-700 bg-green-500 py-2 font-bold text-white transition-all duration-150 hover:brightness-110 active:translate-y-1 active:border-b-2"
                >
                  Iniciar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
