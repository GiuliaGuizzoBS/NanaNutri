import { Router } from "express";

import {
  criarOuBuscarUsuario,
  buscarUsuarioPorId,
  atualizarTemaAcessibilidade
} from "./usuarios.controller.js";

export const usuariosRoutes = Router();

usuariosRoutes.post("/", criarOuBuscarUsuario);
usuariosRoutes.get("/:id", buscarUsuarioPorId);
usuariosRoutes.patch("/:id/acessibilidade", atualizarTemaAcessibilidade);
