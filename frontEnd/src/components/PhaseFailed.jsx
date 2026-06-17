import { useAccessibility } from "../context/useAccessibility";

export default function PhaseFailed({ correctCount, wrongCount, onHome }) {
  const { styles } = useAccessibility();

  return (
    <section className={`rounded-2xl border ${styles.border} ${styles.panel} p-5 text-center shadow-lg`}>
      <p className="text-5xl" aria-hidden="true">🍌</p>
      <h1 className="mt-4 text-3xl font-black">Suas bananas acabaram</h1>
      <p className={`mt-2 text-sm leading-relaxed ${styles.muted}`}>
        Tudo bem, aprender também é tentar de novo. Volte para a trilha e refaça esta fase quando quiser.
      </p>
      <div className={`mt-5 rounded-2xl border ${styles.border} ${styles.subtlePanel} p-4 text-sm`}>
        <p><strong>Acertos:</strong> {correctCount}</p>
        <p><strong>Erros:</strong> {wrongCount}</p>
      </div>
      <button
        type="button"
        onClick={onHome}
        className={`mt-6 w-full rounded-xl border-b-4 py-3 font-black ${styles.primary} ${styles.focus}`}
      >
        Voltar à trilha
      </button>
    </section>
  );
}
