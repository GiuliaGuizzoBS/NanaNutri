import { Router } from "express";

import { usuariosRoutes } from "../modules/usuarios/usuarios.routes.js";
import { progressoRoutes } from "../modules/progresso/progresso.routes.js";
import { rankingRoutes } from "../modules/ranking/ranking.routes.js";

export const routes = Router();

routes.get("/health", (request, response) => {
  return response.json({
    status: "ok",
    service: "NanaNutri API"
  });
});

routes.use("/usuarios", usuariosRoutes);
routes.use("/progresso", progressoRoutes);
routes.use("/ranking", rankingRoutes);
