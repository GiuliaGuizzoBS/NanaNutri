import { useState } from "react";

import Footer from "../components/Footer";
import Header from "../components/Header";
import ProgressBar from "../components/ProgressBar";
import RankingPodium from "../components/RankingPodium";
import SectionCard from "../components/SectionCard";
import { useAccessibility } from "../context/useAccessibility";
import { useUser } from "../context/useUser";
import { getLevelStatus, learningSections } from "../data/levels";

export default function Home() {
  const { styles } = useAccessibility();
  const { completedLevelIds, apiAvailable, apiMessage } = useUser();
  const [blockedMessage, setBlockedMessage] = useState("");

  const sectionsWithStatus = learningSections.map((section) => ({
    ...section,
    levels: section.phases.map((phase) => ({
      ...phase,
      number: phase.order,
      section: section.title,
      description: phase.shortDescription,
      content: phase.summary.quick,
      status: getLevelStatus(phase.id, completedLevelIds)
    }))
  }));

  return (
    <div className={`min-h-screen transition-colors duration-500 ${styles.page}`}>
      <Header />

      <main className="mx-auto flex max-w-md flex-col items-center px-4 py-8">
        <div className={`sticky top-36 z-40 mb-6 w-full rounded-2xl border ${styles.border} ${styles.panel} p-4 shadow-lg`}>
          <h1 className="text-2xl font-black">Trilha NanaNutri</h1>
          <p className={`mt-1 text-sm ${styles.muted}`}>
            São 3 seções, 9 fases e 90 perguntas para aprender nutrição brincando.
          </p>
          <div className="mt-4">
            <ProgressBar completedLevelIds={completedLevelIds} />
          </div>
        </div>

        <div className="mb-6 w-full">
          <RankingPodium compact />
        </div>

        {!apiAvailable && apiMessage && (
          <div className={`mb-6 w-full rounded-xl border p-3 text-sm font-bold ${styles.warning}`}>
            {apiMessage}
          </div>
        )}

        {blockedMessage && (
          <div className={`mb-6 flex w-full items-start justify-between gap-3 rounded-xl border p-3 text-sm font-bold ${styles.warning}`}>
            <span>{blockedMessage}</span>
            <button
              type="button"
              aria-label="Fechar mensagem"
              onClick={() => setBlockedMessage("")}
              className={`shrink-0 rounded-lg px-2 py-0.5 text-base leading-none ${styles.focus}`}
            >
              ×
            </button>
          </div>
        )}

        {sectionsWithStatus.map((section) => (
          <SectionCard
            key={section.title}
            title={section.title}
            description={section.description}
            levels={section.levels}
            onBlockedLevel={() =>
              setBlockedMessage("Complete a fase anterior para desbloquear esta banana!")
            }
          />
        ))}
      </main>

      <Footer />
    </div>
  );
}
