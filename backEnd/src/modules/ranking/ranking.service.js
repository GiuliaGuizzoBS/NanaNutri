import { prisma } from "../../lib/prisma.js";

export async function listarRanking() {
  return prisma.usuario.findMany({
    orderBy: [
      {
        pontuacaoTotal: "desc"
      },
      {
        createdAt: "asc"
      }
    ],
    take: 10,
    select: {
      id: true,
      nome: true,
      pontuacaoTotal: true,
      temaAcessibilidade: true,
      createdAt: true,
      updatedAt: true
    }
  });
}
