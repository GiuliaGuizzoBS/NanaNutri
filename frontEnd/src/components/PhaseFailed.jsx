import { useAccessibility } from "../context/useAccessibility";

export default function PhaseFailed({ correctCount, wrongCount, onRetry, onHome }) {
  const { styles } = useAccessibility();

  return (
    <section className={`rounded-2xl border ${styles.border} ${styles.panel} p-5 text-center shadow-lg`}>
      <p className="text-5xl" aria-hidden="true">🍌</p>
      <h1 className="mt-4 text-3xl font-black">Suas bananas acabaram</h1>
      <p className={`mt-2 text-sm leading-relaxed ${styles.muted}`}>
        Tudo bem, aprender também é tentar de novo. Refaça esta fase quando quiser.
      </p>
      <div className={`mt-5 rounded-2xl border ${styles.border} ${styles.subtlePanel} p-4 text-sm`}>
        <p><strong>Acertos:</strong> {correctCount}</p>
        <p><strong>Erros:</strong> {wrongCount}</p>
      </div>
      <div className="mt-6 grid gap-3">
        <button
          type="button"
          onClick={onRetry}
          className={`w-full rounded-xl border-b-4 py-3 font-black ${styles.primary} ${styles.focus}`}
        >
          Tentar novamente
        </button>
        <button
          type="button"
          onClick={onHome}
          className={`w-full rounded-xl border px-4 py-3 font-black ${styles.button} ${styles.border} ${styles.focus}`}
        >
          Voltar à trilha
        </button>
      </div>
    </section>
  );
}
