import { api } from "../api/axios";

export const rankingService = {
  async listarRanking() {
    const { data } = await api.get("/ranking");
    return data;
  }
};
