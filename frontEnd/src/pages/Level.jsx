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
            <Link className="mt-4 inline-block font-bold text-green-400" to="/">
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
          ? `Nível concluído! Você ganhou ${result.pontuacaoSomada} pontos.`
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
            <p className="text-sm font-black text-yellow-300">Nível bloqueado</p>
            <h1 className="mt-2 text-2xl font-black">{level.title}</h1>
            <p className={`mt-2 ${styles.muted}`}>
              Conclua o nível anterior para liberar esta fase.
            </p>
            <button
              type="button"
              onClick={() => navigate("/")}
              className="mt-5 rounded-xl border-b-4 border-green-700 bg-green-500 px-5 py-3 font-black text-white"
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
          <p className="text-sm font-black text-green-400">
            Nível {level.number} · {level.score} pontos
          </p>
          <h1 className="mt-2 text-3xl font-black">{level.title}</h1>
          <p className={`mt-2 ${styles.muted}`}>{level.description}</p>

          <div className={`mt-6 rounded-2xl ${styles.subtlePanel} p-4`}>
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
                    className={`rounded-xl border px-4 py-3 text-left font-bold transition ${
                      showCorrect
                        ? "border-green-500 bg-green-500 text-white"
                        : showWrong
                          ? "border-red-500 bg-red-500 text-white"
                          : selected
                            ? "border-yellow-400 bg-yellow-400 text-zinc-950"
                            : `${styles.border} ${styles.subtlePanel}`
                    }`}
                  >
                    {alternative}
                  </button>
                );
              })}
            </div>
          </div>

          {answered && (
            <div
              className={`mt-5 rounded-xl p-4 text-sm font-bold ${
                correct ? "bg-green-500/15 text-green-300" : "bg-red-500/15 text-red-300"
              }`}
            >
              <p>{correct ? "Resposta correta!" : "Ainda não foi dessa vez."}</p>
              <p className="mt-2 font-normal">{level.explanation}</p>
            </div>
          )}

          {finishMessage && (
            <div className="mt-5 rounded-xl bg-blue-500/15 p-4 text-sm font-bold text-blue-300">
              {finishMessage}
            </div>
          )}

          <div className="mt-6 grid gap-3">
            <button
              type="button"
              disabled={!answered || !user || saving}
              onClick={handleConclusion}
              className="rounded-xl border-b-4 border-green-700 bg-green-500 py-3 font-black text-white transition hover:brightness-110 active:translate-y-1 active:border-b-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? "Salvando..." : "Concluir nível"}
            </button>
            <button
              type="button"
              onClick={() => navigate("/")}
              className={`rounded-xl px-5 py-3 font-black ${styles.button}`}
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
