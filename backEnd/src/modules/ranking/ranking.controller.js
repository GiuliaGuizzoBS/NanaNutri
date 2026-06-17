import * as rankingService from "./ranking.service.js";

export async function listarRanking(request, response, next) {
  try {
    const ranking = await rankingService.listarRanking();

    return response.json(ranking);
  } catch (error) {
    return next(error);
  }
}
