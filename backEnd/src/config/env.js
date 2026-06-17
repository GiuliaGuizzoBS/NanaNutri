import dotenv from "dotenv";

dotenv.config({ quiet: true });

const requiredVariables = ["DATABASE_URL"];

for (const variable of requiredVariables) {
  if (!process.env[variable]) {
    throw new Error(`Variavel de ambiente obrigatoria ausente: ${variable}`);
  }
}

function parsePort(value) {
  const port = Number(value || 3333);

  if (!Number.isInteger(port) || port <= 0) {
    return 3333;
  }

  return port;
}

const PORT = parsePort(process.env.PORT);

export const env = {
  PORT,
  port: PORT,
  databaseUrl: process.env.DATABASE_URL
};
