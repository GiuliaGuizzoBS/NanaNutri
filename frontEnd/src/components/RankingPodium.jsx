import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { useAccessibility } from "../context/useAccessibility";
import { rankingService } from "../services/rankingService";

export default function RankingPodium({ compact = false }) {
  const { styles } = useAccessibility();
  const [ranking, setRanking] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadRanking() {
      try {
        const data = await rankingService.listarRanking();
        setRanking(data);
        setError("");
      } catch {
        setError("Ranking online indisponível no momento.");
      } finally {
        setLoading(false);
      }
    }

    loadRanking();
  }, []);

  const podium = ranking.slice(0, 3);

  return (
    <section className={`w-full rounded-2xl border ${styles.border} ${styles.panel} p-4 shadow-lg`}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-black">Pódio NanaNutri</h2>
          <p className={`text-xs ${styles.muted}`}>Top 10 por pontuação</p>
        </div>
        {compact && (
          <Link
            to="/ranking"
            className="rounded-xl bg-green-500 px-3 py-2 text-xs font-black text-white"
          >
            Ver ranking
          </Link>
        )}
      </div>

      {loading && <p className={`text-sm ${styles.muted}`}>Carregando ranking...</p>}
      {error && <p className="rounded-xl bg-yellow-500/15 p-3 text-sm font-bold text-yellow-300">{error}</p>}

      {!loading && !error && ranking.length === 0 && (
        <p className={`text-sm ${styles.muted}`}>Conclua níveis para aparecer aqui.</p>
      )}

      {podium.length > 0 && (
        <div className="mb-4 grid grid-cols-3 items-end gap-2">
          {podium.map((user, index) => (
            <div
              key={user.id}
              className={`rounded-xl border ${styles.border} p-3 text-center ${
                index === 0 ? "min-h-32 bg-green-500 text-white" : "min-h-24 bg-zinc-700/30"
              }`}
            >
              <p className="text-xl font-black">{index + 1}</p>
              <p className="truncate text-sm font-bold">{user.nome}</p>
              <p className="text-xs font-bold">{user.pontuacaoTotal} pts</p>
            </div>
          ))}
        </div>
      )}

      {!compact && ranking.length > 0 && (
        <ol className="space-y-2">
          {ranking.map((user, index) => (
            <li
              key={user.id}
              className={`flex items-center justify-between rounded-xl ${styles.subtlePanel} px-3 py-2 text-sm`}
            >
              <span className="font-bold">
                {index + 1}. {user.nome}
              </span>
              <span className="font-black">{user.pontuacaoTotal} pts</span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
