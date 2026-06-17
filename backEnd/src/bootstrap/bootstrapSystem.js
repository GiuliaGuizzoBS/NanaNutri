import { prisma } from "../lib/prisma.js";

export async function bootstrapSystem() {
  await prisma.$connect();
  console.log("Sistema NanaNutri sincronizado com sucesso");
}
