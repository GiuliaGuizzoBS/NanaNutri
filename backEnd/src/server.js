import { app } from "./app.js";
import { bootstrapSystem } from "./bootstrap/bootstrapSystem.js";
import { env } from "./config/env.js";

async function startServer() {
  try {
    await bootstrapSystem();

    app.listen(env.PORT, "0.0.0.0", () => {
      console.log(`Listening on port ${env.PORT}`);
    });
  } catch (error) {
    console.error("Erro ao inicializar o sistema NanaNutri", error);
    process.exit(1);
  }
}

startServer();
