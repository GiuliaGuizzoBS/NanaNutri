import { useAccessibility } from "../context/useAccessibility";

export default function QuestionFeedback({ isCorrect, explanation, lostLife, onContinue }) {
  const { styles } = useAccessibility();

  return (
    <section className={`rounded-2xl border p-5 shadow-lg ${isCorrect ? styles.success : styles.danger}`}>
      <p className="text-xl font-black">
        {isCorrect ? "✅ Resposta correta" : "Resposta incorreta"}
      </p>
      {lostLife && <p className="mt-2 text-sm font-black">Você perdeu uma banana 🍌</p>}
      <p className="mt-3 text-sm leading-relaxed">{explanation}</p>
      <button
        type="button"
        onClick={onContinue}
        className={`mt-5 w-full rounded-xl border-b-4 py-3 font-black ${styles.primary} ${styles.focus}`}
      >
        Continuar
      </button>
    </section>
  );
}
