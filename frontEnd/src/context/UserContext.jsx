import { useEffect, useMemo, useState } from "react";

import { progressoService } from "../services/progressoService";
import { usuariosService } from "../services/usuariosService";
import { useAccessibility } from "./useAccessibility";
import { UserContext } from "./userContextValue";

const USER_STORAGE_KEY = "nananutri-user";
const PROGRESS_STORAGE_KEY = "nananutri-progress";

function readStoredUser() {
  try {
    const storedUser = localStorage.getItem(USER_STORAGE_KEY);
    return storedUser ? JSON.parse(storedUser) : null;
  } catch {
    return null;
  }
}

function readStoredProgress() {
  try {
    const storedProgress = localStorage.getItem(PROGRESS_STORAGE_KEY);
    return storedProgress ? JSON.parse(storedProgress) : [];
  } catch {
    return [];
  }
}

function storeUser(user) {
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
}

function storeProgress(progress) {
  localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
}

export function UserProvider({ children }) {
  const { setTheme } = useAccessibility();
  const [user, setUser] = useState(() => readStoredUser());
  const [progress, setProgress] = useState(() => readStoredProgress());
  const [loading, setLoading] = useState(true);
  const [apiAvailable, setApiAvailable] = useState(true);
  const [apiMessage, setApiMessage] = useState("");

  const completedLevelIds = useMemo(
    () => progress.filter((item) => item.concluido).map((item) => item.nivelId),
    [progress]
  );

  useEffect(() => {
    async function hydrateUser() {
      if (!user?.id || user.offline) {
        setLoading(false);
        return;
      }

      try {
        const [freshUser, freshProgress] = await Promise.all([
          usuariosService.buscarUsuario(user.id),
          progressoService.buscarProgresso(user.id)
        ]);

        setUser(freshUser);
        setProgress(freshProgress);
        storeUser(freshUser);
        storeProgress(freshProgress);
        setTheme(freshUser.temaAcessibilidade);
        setApiAvailable(true);
        setApiMessage("");
      } catch {
        setApiAvailable(false);
        setApiMessage(
          "Não foi possível conectar à API. Você pode continuar em modo local, mas ranking e sincronização dependem do backend."
        );
      } finally {
        setLoading(false);
      }
    }

    hydrateUser();
  }, [setTheme, user?.id, user?.offline]);

  async function createUser(nome) {
    const normalizedName = nome.trim();

    try {
      const createdUser = await usuariosService.criarOuBuscarUsuario(normalizedName);
      const userProgress = await progressoService.buscarProgresso(createdUser.id);

      setUser(createdUser);
      setProgress(userProgress);
      storeUser(createdUser);
      storeProgress(userProgress);
      setTheme(createdUser.temaAcessibilidade);
      setApiAvailable(true);
      setApiMessage("");

      return createdUser;
    } catch {
      const localUser = {
        id: `local-${Date.now()}`,
        nome: normalizedName,
        pontuacaoTotal: 0,
        temaAcessibilidade: "dark",
        offline: true
      };

      setUser(localUser);
      setProgress([]);
      storeUser(localUser);
      storeProgress([]);
      setApiAvailable(false);
      setApiMessage(
        "Backend indisponível. Criamos uma sessão local para você testar a trilha."
      );

      return localUser;
    }
  }

  async function updateAccessibility(temaAcessibilidade) {
    setTheme(temaAcessibilidade);

    if (!user) {
      return null;
    }

    const optimisticUser = {
      ...user,
      temaAcessibilidade
    };

    setUser(optimisticUser);
    storeUser(optimisticUser);

    if (user.offline) {
      return optimisticUser;
    }

    try {
      const updatedUser = await usuariosService.atualizarAcessibilidade(
        user.id,
        temaAcessibilidade
      );

      setUser(updatedUser);
      storeUser(updatedUser);
      setApiAvailable(true);
      setApiMessage("");
      return updatedUser;
    } catch {
      setApiAvailable(false);
      setApiMessage("Tema salvo localmente. A API não respondeu para sincronizar.");
      return optimisticUser;
    }
  }

  async function concludeLevel({ nivelId, pontuacao }) {
    if (!user) {
      throw new Error("Crie um usuário antes de concluir níveis.");
    }

    const alreadyCompleted = completedLevelIds.includes(nivelId);

    if (user.offline) {
      if (!alreadyCompleted) {
        const nextProgress = [
          ...progress,
          {
            id: `local-progress-${nivelId}`,
            usuarioId: user.id,
            nivelId,
            concluido: true,
            pontuacaoObtida: pontuacao
          }
        ];
        const nextUser = {
          ...user,
          pontuacaoTotal: user.pontuacaoTotal + pontuacao
        };

        setUser(nextUser);
        setProgress(nextProgress);
        storeUser(nextUser);
        storeProgress(nextProgress);
      }

      return { pontuacaoSomada: alreadyCompleted ? 0 : pontuacao };
    }

    try {
      const result = await progressoService.concluirNivel({
        usuarioId: user.id,
        nivelId,
        pontuacao
      });
      const freshProgress = await progressoService.buscarProgresso(user.id);

      setUser(result.usuario);
      setProgress(freshProgress);
      storeUser(result.usuario);
      storeProgress(freshProgress);
      setApiAvailable(true);
      setApiMessage("");

      return result;
    } catch {
      setApiAvailable(false);
      setApiMessage(
        "Não foi possível salvar no backend agora. Mantivemos seu progresso localmente."
      );

      if (!alreadyCompleted) {
        const nextProgress = [
          ...progress,
          {
            id: `local-progress-${nivelId}`,
            usuarioId: user.id,
            nivelId,
            concluido: true,
            pontuacaoObtida: pontuacao
          }
        ];
        const nextUser = {
          ...user,
          offline: true,
          pontuacaoTotal: user.pontuacaoTotal + pontuacao
        };

        setUser(nextUser);
        setProgress(nextProgress);
        storeUser(nextUser);
        storeProgress(nextProgress);
      }

      return { pontuacaoSomada: alreadyCompleted ? 0 : pontuacao };
    }
  }

  function logoutLocalUser() {
    localStorage.removeItem(USER_STORAGE_KEY);
    localStorage.removeItem(PROGRESS_STORAGE_KEY);
    setUser(null);
    setProgress([]);
    setLoading(false);
    setApiAvailable(true);
    setApiMessage("");
  }

  const value = {
    user,
    progress,
    completedLevelIds,
    loading,
    apiAvailable,
    apiMessage,
    createUser,
    updateAccessibility,
    concludeLevel,
    logoutLocalUser
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}
