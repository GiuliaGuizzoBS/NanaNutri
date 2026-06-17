import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAccessibility } from "../context/useAccessibility";

const stateText = {
  completed: {
    icon: "✅",
    label: "Concluído",
    action: "Revisar"
  },
  unlocked: {
    icon: "▶",
    label: "Disponível",
    action: "Iniciar"
  },
  locked: {
    icon: "🔒",
    label: "Bloqueado",
    action: "Bloqueado"
  }
};

export default function SectionCard({ title, description, levels, onBlockedLevel }) {
  const levelRefs = useRef({});
  const [activeLevel, setActiveLevel] = useState(null);
  const navigate = useNavigate();
  const { styles } = useAccessibility();

  useEffect(() => {
    function handlePointerDown(event) {
      const activeElement = levelRefs.current[activeLevel];

      if (activeElement && !activeElement.contains(event.target)) {
        setActiveLevel(null);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setActiveLevel(null);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeLevel]);

  function getStateClass(status) {
    if (status === "completed") {
      return styles.completed;
    }

    if (status === "locked") {
      return styles.locked;
    }

    return styles.available;
  }

  return (
    <section className="mb-16 flex w-full flex-col items-center">
      <div className="mb-8 text-center">
        <h2 className="text-xl font-black">{title}</h2>
        {description && <p className={`mt-2 text-sm ${styles.muted}`}>{description}</p>}
      </div>

      <div className="flex flex-col items-center gap-6">
        {levels.map((level, index) => {
          const visual = stateText[level.status] || stateText.unlocked;
          const disabled = level.status === "locked";

          return (
            <div
              key={level.id}
              ref={(element) => {
                levelRefs.current[level.id] = element;
              }}
              className="relative flex flex-col items-center"
            >
              <button
                type="button"
                aria-label={`Fase ${level.number}: ${level.title}. ${visual.label}.`}
                onClick={() => {
                  if (disabled) {
                    setActiveLevel(null);
                    onBlockedLevel(level);
                    return;
                  }

                  setActiveLevel(activeLevel === level.id ? null : level.id);
                }}
                className={`
                  flex h-24 w-24 flex-col items-center justify-center rounded-full border-b-8 text-center shadow-lg
                  transition-all duration-150 hover:brightness-110 active:translate-y-2 active:border-b-2 ${styles.focus}
                  ${index % 3 === 0 ? "-translate-x-7" : index % 3 === 1 ? "translate-x-7" : ""}
                  ${getStateClass(level.status)}
                `}
              >
                <span aria-hidden="true" className="text-4xl font-black leading-none">
                  {visual.icon}
                </span>
              </button>

              <div
                className={`
                  absolute left-1/2 top-28 z-30 w-[90vw] max-w-xs -translate-x-1/2 overflow-hidden
                  rounded-2xl border shadow-xl transition-all duration-300 ease-out md:left-32 md:top-1/2
                  md:w-72 md:max-w-none md:translate-x-0 md:-translate-y-1/2
                  ${activeLevel === level.id ? "scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0"}
                  ${styles.panel} ${styles.border}
                `}
              >
                <div className={`px-4 py-3 font-bold ${styles.subtlePanel}`}>
                  Fase {level.number}: {level.title}
                </div>

                <div className={`px-4 py-3 text-sm ${styles.panel}`}>
                  <p>{level.description}</p>
                  <p className="mt-2 font-bold">{level.score} pontos possíveis</p>
                  <button
                    type="button"
                    disabled={disabled}
                    onClick={() => navigate(`/nivel/${level.id}`)}
                    className={`mt-4 w-full rounded-xl border-b-4 px-4 py-2 font-black transition-all duration-150 hover:brightness-110 active:translate-y-1 active:border-b-2 disabled:cursor-not-allowed disabled:opacity-60 ${styles.primary} ${styles.focus}`}
                  >
                    {visual.action}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
