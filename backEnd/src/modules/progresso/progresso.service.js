import { prisma } from "../../lib/prisma.js";
import { AppError } from "../../utils/AppError.js";

function validarConclusao({ usuarioId, nivelId, pontuacao }) {
  if (!usuarioId) {
    throw new AppError("usuarioId e obrigatorio", 400);
  }

  if (!nivelId || typeof nivelId !== "string") {
    throw new AppError("nivelId e obrigatorio", 400);
  }

  if (pontuacao === undefined || pontuacao === null) {
    throw new AppError("Pontuacao e obrigatoria", 400);
  }

  if (!Number.isInteger(pontuacao)) {
    throw new AppError("Pontuacao deve ser um numero inteiro", 400);
  }

  if (pontuacao < 0) {
    throw new AppError("Pontuacao nao pode ser negativa", 400);
  }
}

export async function concluirNivel(dados) {
  validarConclusao(dados);

  const { usuarioId, nivelId, pontuacao } = dados;

  const usuario = await prisma.usuario.findUnique({
    where: { id: usuarioId }
  });

  if (!usuario) {
    throw new AppError("Usuario nao encontrado", 404);
  }

  return prisma.$transaction(async (tx) => {
    const progressoExistente = await tx.progressoNivel.findUnique({
      where: {
        usuarioId_nivelId: {
          usuarioId,
          nivelId
        }
      }
    });

    if (progressoExistente?.concluido) {
      return {
        progresso: progressoExistente,
        pontuacaoSomada: 0,
        usuario: await tx.usuario.findUnique({ where: { id: usuarioId } })
      };
    }

    const progresso = progressoExistente
      ? await tx.progressoNivel.update({
          where: { id: progressoExistente.id },
          data: {
            concluido: true,
            pontuacaoObtida: pontuacao
          }
        })
      : await tx.progressoNivel.create({
          data: {
            usuarioId,
            nivelId,
            concluido: true,
            pontuacaoObtida: pontuacao
          }
        });

    const usuarioAtualizado = await tx.usuario.update({
      where: { id: usuarioId },
      data: {
        pontuacaoTotal: {
          increment: pontuacao
        }
      }
    });

    return {
      progresso,
      pontuacaoSomada: pontuacao,
      usuario: usuarioAtualizado
    };
  });
}

export async function listarProgressoPorUsuario(usuarioId) {
  const usuario = await prisma.usuario.findUnique({
    where: { id: usuarioId }
  });

  if (!usuario) {
    throw new AppError("Usuario nao encontrado", 404);
  }

  return prisma.progressoNivel.findMany({
    where: {
      usuarioId,
      concluido: true
    },
    orderBy: {
      createdAt: "asc"
    }
  });
}
