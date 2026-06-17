import { useAccessibility } from "../context/useAccessibility";

export default function PhaseResult({
  correctCount,
  wrongCount,
  elapsedTime,
  score,
  saveMessage,
  nextLevel,
  onHome,
  onNext
}) {
  const { styles } = useAccessibility();

  return (
    <section className={`rounded-2xl border ${styles.border} ${styles.panel} p-5 shadow-lg`}>
      <p className={`inline-flex rounded-full border px-3 py-1 text-xs font-black ${styles.completed}`}>
        ⭐ Fase concluída
      </p>
      <h1 className="mt-4 text-3xl font-black">Mandou bem!</h1>
      <p className={`mt-2 text-sm leading-relaxed ${styles.muted}`}>
        Você concluiu a fase, somou pontos e está pronto para continuar a trilha.
      </p>
      <div className={`mt-5 grid gap-2 rounded-2xl border ${styles.border} ${styles.subtlePanel} p-4 text-sm`}>
        <p><strong>Acertos:</strong> {correctCount}</p>
        <p><strong>Erros:</strong> {wrongCount}</p>
        <p><strong>Tempo:</strong> {elapsedTime}</p>
        <p><strong>Pontuação obtida:</strong> {score}</p>
      </div>
      {saveMessage && <p className={`mt-4 rounded-xl border p-3 text-sm font-bold ${styles.warning}`}>{saveMessage}</p>}
      <div className="mt-6 grid gap-3">
        {nextLevel && (
          <button
            type="button"
            onClick={onNext}
            className={`rounded-xl border-b-4 py-3 font-black ${styles.primary} ${styles.focus}`}
          >
            Ir para a próxima fase
          </button>
        )}
        <button
          type="button"
          onClick={onHome}
          className={`rounded-xl border px-4 py-3 font-black ${styles.button} ${styles.border} ${styles.focus}`}
        >
          Voltar à trilha
        </button>
      </div>
    </section>
  );
}
