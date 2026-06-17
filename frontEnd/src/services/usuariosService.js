import { api } from "../api/axios";

export const usuariosService = {
  async criarOuBuscarUsuario(nome) {
    const { data } = await api.post("/usuarios", { nome });
    return data;
  },

  async buscarUsuario(id) {
    const { data } = await api.get(`/usuarios/${id}`);
    return data;
  },

  async atualizarAcessibilidade(id, temaAcessibilidade) {
    const { data } = await api.patch(`/usuarios/${id}/acessibilidade`, {
      temaAcessibilidade
    });
    return data;
  }
};
