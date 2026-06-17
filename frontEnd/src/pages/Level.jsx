import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import BananaLives from "../components/BananaLives";
import Footer from "../components/Footer";
import Header from "../components/Header";
import PhaseFailed from "../components/PhaseFailed";
import PhaseIntro from "../components/PhaseIntro";
import PhaseProgressBar from "../components/PhaseProgressBar";
import PhaseResult from "../components/PhaseResult";
import PhaseStudy from "../components/PhaseStudy";
import QuestionCard from "../components/QuestionCard";
import QuestionFeedback from "../components/QuestionFeedback";
import { useAccessibility } from "../context/useAccessibility";
import { useUser } from "../context/useUser";
import { findLevelById, getLevelStatus, getNextLevel } from "../data/levels";
import { shuffleArray } from "../utils/shuffleArray";

function formatElapsedTime(startedAt, finishedAt) {
  if (!startedAt || !finishedAt) {
    return "0s";
  }

  const totalSeconds = Math.max(0, Math.round((finishedAt - startedAt) / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return minutes > 0 ? `${minutes}min ${seconds}s` : `${seconds}s`;
}

export default function Level() {
  const { id } = useParams();

  return <LevelContent key={id} id={id} />;
}

function LevelContent({ id }) {
  const navigate = useNavigate();
  const { styles } = useAccessibility();
  const { completedLevelIds, concludeLevel } = useUser();
  const [phaseState, setPhaseState] = useState("intro");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questions, setQuestions] = useState([]);
  const [selectedOption, setSelectedOption] = useState("");
  const [isCorrect, setIsCorrect] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [lives, setLives] = useState(3);
  const [startedAt, setStartedAt] = useState(null);
  const [finishedAt, setFinishedAt] = useState(null);
  const [answeredQuestions, setAnsweredQuestions] = useState([]);
  const [score, setScore] = useState(0);
  const [saveMessage, setSaveMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const level = findLevelById(id);
  const status = useMemo(
    () => (level ? getLevelStatus(level.id, completedLevelIds) : "locked"),
    [level, completedLevelIds]
  );
  const nextLevel = level ? getNextLevel(level.id) : null;
  const question = questions[currentQuestionIndex];
  const totalQuestions = questions.length || level?.questions.length || 0;
  const elapsedTime = formatElapsedTime(startedAt, finishedAt);

  if (!level) {
    return (
      <div className={`min-h-screen ${styles.page}`}>
        <Header />
        <main className="mx-auto max-w-md px-4 py-8">
          <div className={`rounded-2xl border ${styles.border} ${styles.panel} p-5`}>
            <h1 className="text-2xl font-black">Fase não encontrada</h1>
            <Link className={`mt-4 inline-block font-bold ${styles.focus}`} to="/trilha">
              Voltar para a trilha
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  function startQuestions() {
    const shuffledQuestions = shuffleArray(
      level.questions.map((phaseQuestion) => ({
        ...phaseQuestion,
        options: shuffleArray(phaseQuestion.options)
      }))
    );

    setQuestions(shuffledQuestions);
    setPhaseState("playing");
    setStartedAt(Date.now());
    setFinishedAt(null);
    setCurrentQuestionIndex(0);
    setSelectedOption("");
    setIsCorrect(false);
    setCorrectCount(0);
    setWrongCount(0);
    setLives(3);
    setAnsweredQuestions([]);
    setScore(0);
    setSaveMessage("");
  }

  function answerQuestion() {
    if (!selectedOption || !question) {
      return;
    }

    const answerIsCorrect = selectedOption === question.correctAnswer;
    const nextWrongCount = answerIsCorrect ? wrongCount : wrongCount + 1;
    const nextCorrectCount = answerIsCorrect ? correctCount + 1 : correctCount;
    const nextLives = answerIsCorrect ? lives : lives - 1;

    setIsCorrect(answerIsCorrect);
    setCorrectCount(nextCorrectCount);
    setWrongCount(nextWrongCount);
    setLives(nextLives);
    setAnsweredQuestions((current) => [
      ...current,
      {
        questionId: question.id,
        selectedOption,
        correct: answerIsCorrect
      }
    ]);
    setPhaseState("feedback");
  }

  async function finishPhase(finalCorrectCount) {
    const finalScore = finalCorrectCount * 10;
    setScore(finalScore);
    setFinishedAt(Date.now());
    setPhaseState("completed");
    setSaving(true);
    setSaveMessage("");

    try {
      await concludeLevel({
        nivelId: level.id,
        pontuacao: finalScore
      });
    } catch {
      setSaveMessage("Não foi possível sincronizar agora. Seu progresso local foi mantido.");
    } finally {
      setSaving(false);
    }
  }

  function continueAfterFeedback() {
    if (lives <= 0) {
      setFinishedAt(Date.now());
      setPhaseState("failed");
      return;
    }

    if (currentQuestionIndex + 1 >= questions.length) {
      finishPhase(correctCount);
      return;
    }

    setCurrentQuestionIndex((current) => current + 1);
    setSelectedOption("");
    setPhaseState("playing");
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
              Complete a fase anterior para desbloquear esta banana!
            </p>
            <button
              type="button"
              onClick={() => navigate("/trilha")}
              className={`mt-5 rounded-xl border-b-4 px-5 py-3 font-black ${styles.primary} ${styles.focus}`}
            >
              Voltar para a trilha
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-colors duration-500 ${styles.page}`}>
      <Header />

      <main className="mx-auto max-w-md px-4 py-8">
        {phaseState === "intro" && (
          <PhaseIntro
            phase={level}
            onStudy={() => setPhaseState("studying")}
            onStart={startQuestions}
          />
        )}

        {phaseState === "studying" && (
          <PhaseStudy
            phase={level}
            onStart={startQuestions}
            onBack={() => setPhaseState("intro")}
          />
        )}

        {(phaseState === "playing" || phaseState === "feedback") && (
          <div className="grid gap-4">
            <div className={`rounded-2xl border ${styles.border} ${styles.panel} p-4 shadow-lg`}>
              <div className="mb-4 flex items-center justify-between gap-3">
                <BananaLives lives={lives} />
                <div className={`rounded-xl border ${styles.border} ${styles.subtlePanel} px-3 py-2 text-right text-xs font-black`}>
                  <p>Acertos: {correctCount}</p>
                  <p>Erros: {wrongCount}</p>
                </div>
              </div>
              <PhaseProgressBar
                current={Math.min(currentQuestionIndex + 1, totalQuestions)}
                total={totalQuestions}
              />
            </div>

            <QuestionCard
              question={question}
              selectedOption={selectedOption}
              locked={phaseState === "feedback"}
              onSelect={setSelectedOption}
            />

            {phaseState === "playing" && (
              <button
                type="button"
                disabled={!selectedOption}
                onClick={answerQuestion}
                aria-label="Responder pergunta atual"
                className={`rounded-xl border-b-4 py-3 font-black transition disabled:cursor-not-allowed disabled:opacity-50 ${styles.primary} ${styles.focus}`}
              >
                Responder
              </button>
            )}

            {phaseState === "feedback" && (
              <QuestionFeedback
                isCorrect={isCorrect}
                explanation={question.explanation}
                lostLife={!isCorrect}
                onContinue={continueAfterFeedback}
              />
            )}
          </div>
        )}

        {phaseState === "failed" && (
          <PhaseFailed
            correctCount={correctCount}
            wrongCount={wrongCount}
            onRetry={startQuestions}
            onHome={() => navigate("/trilha")}
          />
        )}

        {phaseState === "completed" && (
          <PhaseResult
            correctCount={correctCount}
            wrongCount={wrongCount}
            elapsedTime={elapsedTime}
            score={score}
            saveMessage={saving ? "Salvando seu progresso..." : saveMessage}
            nextLevel={nextLevel}
            onHome={() => navigate("/trilha")}
            onNext={() => navigate(`/nivel/${nextLevel.id}`)}
          />
        )}

        {answeredQuestions.length > 0 && phaseState !== "completed" && phaseState !== "failed" && (
          <p className={`mt-4 text-center text-xs ${styles.muted}`}>
            Perguntas respondidas: {answeredQuestions.length}
          </p>
        )}
      </main>

      <Footer />
    </div>
  );
}
