# NanaNutri API

Backend MVP do NanaNutri, um software educacional gamificado sobre nutricao.

## Tecnologias

- Node.js
- Express
- Prisma
- PostgreSQL
- Docker Compose
- CORS
- dotenv
- nodemon

## Instalar dependencias

```bash
npm install
```

## Configurar ambiente

Crie o arquivo `.env` a partir do exemplo:

```bash
cp .env.example .env
```

No Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Valor padrao:

```env
PORT=3333
DATABASE_URL="postgresql://nananutri:nananutri@localhost:5435/nananutri?schema=public"
```

## Subir banco com Docker

```bash
docker compose up -d
```

O PostgreSQL fica disponivel em `localhost:5435`.

## Rodar migrations

```bash
npm run prisma:migrate
```

## Gerar Prisma Client

```bash
npm run prisma:generate
```

## Iniciar servidor

Desenvolvimento:

```bash
npm run dev
```

Producao/local simples:

```bash
npm start
```

API padrao: `http://localhost:3333/api`.

## Endpoints

### Health

- `GET /api/health`

### Usuarios

- `POST /api/usuarios`

Body:

```json
{
  "nome": "Samuel"
}
```

- `GET /api/usuarios/:id`
- `PATCH /api/usuarios/:id/acessibilidade`

Body:

```json
{
  "temaAcessibilidade": "deuteranopia"
}
```

Temas aceitos: `light`, `dark`, `protanopia`, `deuteranopia`, `tritanopia`, `achromatopsia`.

### Progresso

- `POST /api/progresso/concluir`

Body:

```json
{
  "usuarioId": "...",
  "nivelId": "nivel-1",
  "pontuacao": 10
}
```

- `GET /api/progresso/:usuarioId`

### Ranking

- `GET /api/ranking`

Retorna os 10 usuarios com maior `pontuacaoTotal`.
