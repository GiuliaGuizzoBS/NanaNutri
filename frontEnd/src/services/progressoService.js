import { api } from "../api/axios";

export const progressoService = {
  async buscarProgresso(usuarioId) {
    const { data } = await api.get(`/progresso/${usuarioId}`);
    return data;
  },

  async concluirNivel({ usuarioId, nivelId, pontuacao }) {
    const { data } = await api.post("/progresso/concluir", {
      usuarioId,
      nivelId,
      pontuacao
    });
    return data;
  }
};
