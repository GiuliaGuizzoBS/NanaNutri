import { Router } from "express";

import { listarRanking } from "./ranking.controller.js";

export const rankingRoutes = Router();

rankingRoutes.get("/", listarRanking);
