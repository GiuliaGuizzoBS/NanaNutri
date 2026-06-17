import * as usuariosService from "./usuarios.service.js";

export async function criarOuBuscarUsuario(request, response, next) {
  try {
    const usuario = await usuariosService.criarOuBuscarUsuario(request.body);

    return response.status(201).json(usuario);
  } catch (error) {
    return next(error);
  }
}

export async function buscarUsuarioPorId(request, response, next) {
  try {
    const usuario = await usuariosService.buscarUsuarioPorId(request.params.id);

    return response.json(usuario);
  } catch (error) {
    return next(error);
  }
}

export async function atualizarTemaAcessibilidade(request, response, next) {
  try {
    const usuario = await usuariosService.atualizarTemaAcessibilidade(
      request.params.id,
      request.body
    );

    return response.json(usuario);
  } catch (error) {
    return next(error);
  }
}
