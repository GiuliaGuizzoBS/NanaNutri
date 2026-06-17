import { useAccessibility } from "../context/useAccessibility";

export default function PhaseStudy({ phase, onStart, onBack }) {
  const { styles } = useAccessibility();

  return (
    <section className={`rounded-2xl border ${styles.border} ${styles.panel} p-5 shadow-lg`}>
      <p className={`inline-flex rounded-full border px-3 py-1 text-xs font-black ${styles.primarySoft}`}>
        📘 Resumo da fase
      </p>
      <h1 className="mt-4 text-3xl font-black">{phase.title}</h1>
      <div className={`mt-5 rounded-2xl border ${styles.border} ${styles.subtlePanel} p-4`}>
        <p className="text-sm leading-relaxed">{phase.summary.full}</p>
      </div>

      <div className="mt-6 grid gap-3">
        <button
          type="button"
          onClick={onStart}
          className={`rounded-xl border-b-4 py-3 font-black ${styles.primary} ${styles.focus}`}
        >
          Começar perguntas
        </button>
        <button
          type="button"
          onClick={onBack}
          className={`rounded-xl border px-4 py-3 font-black ${styles.button} ${styles.border} ${styles.focus}`}
        >
          Voltar à introdução
        </button>
      </div>
    </section>
  );
}
