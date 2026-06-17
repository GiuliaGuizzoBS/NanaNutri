import { Prisma } from "@prisma/client";

import { prisma } from "../../lib/prisma.js";
import { AppError } from "../../utils/AppError.js";

export const TEMAS_ACESSIBILIDADE = [
  "light",
  "dark",
  "protanopia",
  "deuteranopia",
  "tritanopia",
  "achromatopsia"
];

function normalizarNome(nome) {
  return typeof nome === "string" ? nome.trim() : "";
}

export async function criarOuBuscarUsuario({ nome }) {
  const nomeNormalizado = normalizarNome(nome);

  if (!nomeNormalizado) {
    throw new AppError("Nome do usuario e obrigatorio", 400);
  }

  if (nomeNormalizado.length < 2) {
    throw new AppError("Nome do usuario deve ter no minimo 2 caracteres", 400);
  }

  const usuarioExistente = await prisma.usuario.findUnique({
    where: { nome: nomeNormalizado }
  });

  if (usuarioExistente) {
    return usuarioExistente;
  }

  try {
    return await prisma.usuario.create({
      data: {
        nome: nomeNormalizado
      }
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return prisma.usuario.findUnique({
        where: { nome: nomeNormalizado }
      });
    }

    throw error;
  }
}

export async function buscarUsuarioPorId(id) {
  const usuario = await prisma.usuario.findUnique({
    where: { id },
    include: {
      progresso: {
        orderBy: {
          createdAt: "asc"
        }
      }
    }
  });

  if (!usuario) {
    throw new AppError("Usuario nao encontrado", 404);
  }

  return usuario;
}

export async function atualizarTemaAcessibilidade(id, { temaAcessibilidade }) {
  if (!TEMAS_ACESSIBILIDADE.includes(temaAcessibilidade)) {
    throw new AppError("Tema de acessibilidade invalido", 400);
  }

  try {
    return await prisma.usuario.update({
      where: { id },
      data: { temaAcessibilidade }
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      throw new AppError("Usuario nao encontrado", 404);
    }

    throw error;
  }
}
