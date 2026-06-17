import { useAccessibility } from "../context/useAccessibility";

export default function PhaseIntro({ phase, onStudy, onStart }) {
  const { styles } = useAccessibility();

  return (
    <section className={`rounded-2xl border ${styles.border} ${styles.panel} p-5 shadow-lg`}>
      <p className={`inline-flex rounded-full border px-3 py-1 text-xs font-black ${styles.primarySoft}`}>
        📘 Fase {phase.order}
      </p>
      <h1 className="mt-4 text-3xl font-black">{phase.title}</h1>
      <p className={`mt-2 text-sm ${styles.muted}`}>{phase.shortDescription}</p>

      <div className={`mt-5 rounded-2xl border ${styles.border} ${styles.subtlePanel} p-4`}>
        <h2 className="font-black">Resumo rápido</h2>
        <p className="mt-2 text-sm leading-relaxed">{phase.summary.quick}</p>
      </div>

      <div className="mt-6 grid gap-3">
        <button
          type="button"
          aria-label="Estudar resumo da fase"
          onClick={onStudy}
          className={`rounded-xl border px-4 py-3 font-black ${styles.button} ${styles.border} ${styles.focus}`}
        >
          Estudar resumo
        </button>
        <button
          type="button"
          aria-label="Começar perguntas da fase"
          onClick={onStart}
          className={`rounded-xl border-b-4 py-3 font-black ${styles.primary} ${styles.focus}`}
        >
          Começar perguntas
        </button>
      </div>
    </section>
  );
}
