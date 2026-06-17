import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import Footer from "../components/Footer";
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import { useAccessibility } from "../context/useAccessibility";
import { useUser } from "../context/useUser";
import { findLevelById, getLevelStatus } from "../data/levels";

export default function Level() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { styles } = useAccessibility();
  const { user, completedLevelIds, concludeLevel } = useUser();
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [finishMessage, setFinishMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const level = findLevelById(id);
  const status = useMemo(
    () => (level ? getLevelStatus(level.id, completedLevelIds) : "locked"),
    [level, completedLevelIds]
  );

  if (!level) {
    return (
      <div className={`min-h-screen ${styles.page}`}>
        <Header />
        <main className="mx-auto max-w-md px-4 py-8">
          <div className={`rounded-2xl border ${styles.border} ${styles.panel} p-5`}>
            <h1 className="text-2xl font-black">Nível não encontrado</h1>
            <Link className={`mt-4 inline-block font-bold ${styles.focus}`} to="/">
              Voltar para a trilha
            </Link>
          </div>
        </main>
        <Footer />
        <Navbar />
      </div>
    );
  }

  const answered = selectedAnswer !== null;
  const correct = selectedAnswer === level.correctAnswer;
  const completed = status === "completed";

  async function handleConclusion() {
    if (!answered || !user) {
      return;
    }

    setSaving(true);
    setFinishMessage("");

    try {
      const result = await concludeLevel({
        nivelId: level.id,
        pontuacao: level.score
      });

      setFinishMessage(
        result.pontuacaoSomada > 0
          ? `Nível concluído! Você ganhou ${result.pontuacaoSomada} pontos e liberou a próxima fase.`
          : "Nível já concluído anteriormente. Sua pontuação foi preservada."
      );
    } finally {
      setSaving(false);
    }
  }

  if (status === "locked") {
    return (
      <div className={`min-h-screen ${styles.page}`}>
        <Header />
        <main className="mx-auto max-w-md px-4 py-8">
          <div className={`rounded-2xl border ${styles.border} ${styles.panel} p-5 shadow-lg`}>
            <p className={`inline-flex rounded-full border px-3 py-1 text-sm font-black ${styles.locked}`}>
              🔒 Bloqueado
            </p>
            <h1 className="mt-3 text-2xl font-black">{level.title}</h1>
            <p className={`mt-2 ${styles.muted}`}>
              Conclua o nível anterior para liberar esta fase.
            </p>
            <button
              type="button"
              onClick={() => navigate("/")}
              className={`mt-5 rounded-xl border-b-4 px-5 py-3 font-black ${styles.primary} ${styles.focus}`}
            >
              Voltar para a trilha
            </button>
          </div>
        </main>
        <Footer />
        <Navbar />
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-colors duration-500 ${styles.page}`}>
      <Header />

      <main className="mx-auto max-w-md px-4 py-8">
        <div className={`rounded-2xl border ${styles.border} ${styles.panel} p-5 shadow-lg`}>
          <div className="flex flex-wrap items-center gap-2">
            <p className={`rounded-full border px-3 py-1 text-sm font-black ${completed ? styles.completed : styles.available}`}>
              {completed ? "✓ Concluído" : "▶ Disponível"}
            </p>
            <p className={`rounded-full border px-3 py-1 text-sm font-black ${styles.subtlePanel} ${styles.border}`}>
              Nível {level.number} · {level.score} pontos
            </p>
          </div>

          <h1 className="mt-4 text-3xl font-black">{level.title}</h1>
          <p className={`mt-2 ${styles.muted}`}>{level.description}</p>

          <div className={`mt-6 rounded-2xl border ${styles.border} ${styles.subtlePanel} p-4`}>
            <h2 className="font-black">Conteúdo rápido</h2>
            <p className="mt-2 text-sm leading-relaxed">{level.content}</p>
          </div>

          <div className="mt-6">
            <h2 className="text-lg font-black">{level.question}</h2>
            <div className="mt-4 grid gap-3">
              {level.alternatives.map((alternative, index) => {
                const selected = selectedAnswer === index;
                const showCorrect = answered && index === level.correctAnswer;
                const showWrong = selected && !correct;

                return (
                  <button
                    key={alternative}
                    type="button"
                    onClick={() => setSelectedAnswer(index)}
                    className={`rounded-xl border px-4 py-3 text-left font-bold transition ${styles.focus} ${
                      showCorrect
                        ? styles.success
                        : showWrong
                          ? styles.danger
                          : selected
                            ? styles.warning
                            : `${styles.border} ${styles.subtlePanel}`
                    }`}
                  >
                    <span className="flex items-start gap-3">
                      <span aria-hidden="true" className="font-black">
                        {showCorrect ? "✓" : showWrong ? "!" : selected ? "●" : "○"}
                      </span>
                      <span>
                        <span>{alternative}</span>
                        {showCorrect && <span className="mt-1 block text-xs uppercase">Resposta correta</span>}
                        {showWrong && <span className="mt-1 block text-xs uppercase">Resposta escolhida</span>}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {answered && (
            <div className={`mt-5 rounded-xl border p-4 text-sm font-bold ${correct ? styles.success : styles.danger}`}>
              <p>{correct ? "Resposta correta!" : "Ainda não foi dessa vez."}</p>
              <p className="mt-2 font-normal">{level.explanation}</p>
            </div>
          )}

          {finishMessage && (
            <div className={`mt-5 rounded-xl border p-4 text-sm font-bold ${styles.primarySoft}`}>
              {finishMessage}
            </div>
          )}

          <div className="mt-6 grid gap-3">
            <button
              type="button"
              disabled={!answered || !user || saving}
              onClick={handleConclusion}
              className={`rounded-xl border-b-4 py-3 font-black transition hover:brightness-110 active:translate-y-1 active:border-b-2 disabled:cursor-not-allowed disabled:opacity-50 ${styles.primary} ${styles.focus}`}
            >
              {saving ? "Salvando..." : "Concluir nível"}
            </button>
            <button
              type="button"
              onClick={() => navigate("/")}
              className={`rounded-xl px-5 py-3 font-black ${styles.button} ${styles.focus}`}
            >
              Voltar à trilha
            </button>
          </div>
        </div>
      </main>

      <Footer />
      <Navbar />
    </div>
  );
}
