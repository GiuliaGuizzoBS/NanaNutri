import dotenv from "dotenv";

dotenv.config({ quiet: true });

const requiredVariables = ["DATABASE_URL"];

for (const variable of requiredVariables) {
  if (!process.env[variable]) {
    throw new Error(`Variavel de ambiente obrigatoria ausente: ${variable}`);
  }
}

export const env = {
  port: Number(process.env.PORT || 3333),
  databaseUrl: process.env.DATABASE_URL
};
