# NanaNutri API

Backend MVP do NanaNutri, um software educacional gamificado sobre nutricao.

## Tecnologias

- Node.js
- Express
- Prisma
- PostgreSQL local
- CORS
- dotenv
- nodemon

## Como o banco funciona

O banco e administrado pelo Prisma.

Neste projeto, o PostgreSQL local precisa estar instalado e rodando, mas quem cria e atualiza a estrutura usada pela API e o Prisma Migrate.

O `DATABASE_URL` padrao aponta para o banco local `postgres` e usa um schema proprio chamado `nananutri`:

```env
DATABASE_URL="postgresql://postgres:SENHA@localhost:5432/postgres?schema=nananutri"
```

Com isso, nao e necessario criar manualmente um banco chamado `nananutri`. O Prisma usa o banco `postgres` existente e administra as tabelas dentro do schema `nananutri`.

## Primeira execucao depois de clonar

1. Instale o PostgreSQL localmente e deixe o servico rodando.
2. Instale as dependencias do backend:

```bash
npm install
```

3. Crie o `.env`:

```bash
cp .env.example .env
```

No Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

4. Ajuste o `DATABASE_URL` no `.env` se seu usuario, senha ou porta do PostgreSQL forem diferentes.

5. Deixe o Prisma preparar o banco. No terminal aberto na pasta `backEnd`, rode:

```bash
npx prisma migrate dev
npx prisma generate
```

O `npx prisma migrate dev` aplica as migrations, cria o schema/tabelas necessarios e registra o estado do banco.

O `npx prisma generate` gera o Prisma Client usado pela API.

6. Inicie a API:

```bash
npm start
```

API padrao: `http://localhost:3333/api`.

## Configurar ambiente

Arquivo `.env.example`:

Formato da URL:

```env
DATABASE_URL="postgresql://USUARIO:SENHA@HOST:PORTA/BANCO_EXISTENTE?schema=SCHEMA_DO_PROJETO"
```

Exemplos:

```env
DATABASE_URL="postgresql://postgres:minha_senha@localhost:5432/postgres?schema=nananutri"
DATABASE_URL="postgresql://postgres:123456@localhost:5432/postgres?schema=nananutri"
```

## Scripts

- `npm run dev`: inicia o backend com nodemon.
- `npm start`: inicia o backend com Node.
- `npx prisma migrate dev`: aplica/cria migrations em desenvolvimento.
- `npx prisma generate`: gera o Prisma Client.
- `npx prisma studio`: abre o Prisma Studio.
- `npm run prisma:migrate`: atalho para `npx prisma migrate dev`.
- `npm run prisma:generate`: atalho para `npx prisma generate`.
- `npm run prisma:studio`: atalho para `npx prisma studio`.
- `npm run db:seed`: executa o seed, se necessario.

## Problemas comuns

### Erro de senha no Prisma

Atualize a senha no `DATABASE_URL` do `.env`.

### Erro de conexao no Prisma

Confira se o PostgreSQL local esta rodando e se a porta esta correta. A porta padrao e `5432`.

### Outra pessoa usa uma senha diferente

Ela deve copiar `.env.example` para `.env` e alterar somente o `DATABASE_URL`.

### Preciso ver os dados

Use:

```bash
npx prisma studio
```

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
  "nivelId": "fase-1",
  "pontuacao": 10
}
```

- `GET /api/progresso/:usuarioId`

### Ranking

- `GET /api/ranking`

Retorna os 10 usuarios com maior `pontuacaoTotal`.
