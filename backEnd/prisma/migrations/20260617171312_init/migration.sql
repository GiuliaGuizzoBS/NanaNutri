-- CreateEnum
CREATE TYPE "TemaAcessibilidade" AS ENUM ('light', 'dark', 'protanopia', 'deuteranopia', 'tritanopia', 'achromatopsia');

-- CreateTable
CREATE TABLE "Usuario" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "pontuacaoTotal" INTEGER NOT NULL DEFAULT 0,
    "temaAcessibilidade" "TemaAcessibilidade" NOT NULL DEFAULT 'dark',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Usuario_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProgressoNivel" (
    "id" TEXT NOT NULL,
    "usuarioId" TEXT NOT NULL,
    "nivelId" TEXT NOT NULL,
    "concluido" BOOLEAN NOT NULL DEFAULT false,
    "pontuacaoObtida" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ProgressoNivel_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Usuario_nome_key" ON "Usuario"("nome");

-- CreateIndex
CREATE INDEX "ProgressoNivel_usuarioId_idx" ON "ProgressoNivel"("usuarioId");

-- CreateIndex
CREATE UNIQUE INDEX "ProgressoNivel_usuarioId_nivelId_key" ON "ProgressoNivel"("usuarioId", "nivelId");

-- AddForeignKey
ALTER TABLE "ProgressoNivel" ADD CONSTRAINT "ProgressoNivel_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "Usuario"("id") ON DELETE CASCADE ON UPDATE CASCADE;
