import { useAccessibility } from "../context/useAccessibility";

export default function QuestionCard({ question, selectedOption, locked, onSelect }) {
  const { styles } = useAccessibility();

  return (
    <section className={`rounded-2xl border ${styles.border} ${styles.panel} p-5 shadow-lg`}>
      <h2 className="text-xl font-black">{question.question}</h2>
      <div className="mt-5 grid gap-3">
        {question.options.map((option) => {
          const selected = selectedOption === option;

          return (
            <button
              key={option}
              type="button"
              disabled={locked}
              aria-pressed={selected}
              onClick={() => onSelect(option)}
              className={`rounded-xl border px-4 py-3 text-left font-bold transition ${styles.focus} ${
                selected ? styles.warning : `${styles.subtlePanel} ${styles.border}`
              } disabled:cursor-not-allowed disabled:opacity-80`}
            >
              <span className="mr-2" aria-hidden="true">{selected ? "●" : "○"}</span>
              {option}
            </button>
          );
        })}
      </div>
    </section>
  );
}
