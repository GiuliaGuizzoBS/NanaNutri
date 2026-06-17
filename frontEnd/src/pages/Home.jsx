import { useState } from "react";

import Footer from "../components/Footer";
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import ProgressBar from "../components/ProgressBar";
import RankingPodium from "../components/RankingPodium";
import SectionCard from "../components/SectionCard";
import { useAccessibility } from "../context/useAccessibility";
import { useUser } from "../context/useUser";
import { getLevelStatus, sections } from "../data/levels";

export default function Home() {
  const { styles } = useAccessibility();
  const { completedLevelIds, apiAvailable, apiMessage } = useUser();
  const [blockedMessage, setBlockedMessage] = useState("");

  const sectionsWithStatus = sections.map((section) => ({
    ...section,
    levels: section.levels.map((level) => ({
      ...level,
      status: getLevelStatus(level.id, completedLevelIds)
    }))
  }));

  return (
    <div className={`min-h-screen transition-colors duration-500 ${styles.page}`}>
      <Header />

      <main className="mx-auto flex max-w-md flex-col items-center px-4 py-8">
        <div className={`mb-8 w-full rounded-2xl border ${styles.border} ${styles.panel} p-4 shadow-lg`}>
          <h1 className="text-2xl font-black">Trilha NanaNutri</h1>
          <p className={`mt-1 text-sm ${styles.muted}`}>
            Complete os níveis em sequência e ganhe pontos aprendendo nutrição.
          </p>
          <div className="mt-4">
            <ProgressBar completedLevelIds={completedLevelIds} />
          </div>
        </div>

        {!apiAvailable && apiMessage && (
          <div className="mb-6 w-full rounded-xl bg-yellow-500/15 p-3 text-sm font-bold text-yellow-300">
            {apiMessage}
          </div>
        )}

        {blockedMessage && (
          <div className="mb-6 w-full rounded-xl bg-blue-500/15 p-3 text-sm font-bold text-blue-300">
            {blockedMessage}
          </div>
        )}

        {sectionsWithStatus.map((section) => (
          <SectionCard
            key={section.title}
            title={section.title}
            levels={section.levels}
            onBlockedLevel={(level) =>
              setBlockedMessage(
                `O nível "${level.title}" ainda está bloqueado. Conclua o nível anterior para liberar.`
              )
            }
          />
        ))}

        <RankingPodium compact />
      </main>

      <Footer />
      <Navbar />
    </div>
  );
}
