import * as progressoService from "./progresso.service.js";

export async function concluirNivel(request, response, next) {
  try {
    const resultado = await progressoService.concluirNivel(request.body);

    return response.status(200).json(resultado);
  } catch (error) {
    return next(error);
  }
}

export async function listarProgressoPorUsuario(request, response, next) {
  try {
    const progresso = await progressoService.listarProgressoPorUsuario(
      request.params.usuarioId
    );

    return response.json(progresso);
  } catch (error) {
    return next(error);
  }
}
