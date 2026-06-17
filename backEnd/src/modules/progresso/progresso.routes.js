import { Router } from "express";

import {
  concluirNivel,
  listarProgressoPorUsuario
} from "./progresso.controller.js";

export const progressoRoutes = Router();

progressoRoutes.post("/concluir", concluirNivel);
progressoRoutes.get("/:usuarioId", listarProgressoPorUsuario);
