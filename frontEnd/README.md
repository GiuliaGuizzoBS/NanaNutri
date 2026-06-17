# NanaNutri Frontend

Frontend do NanaNutri, um software educacional gamificado sobre nutrição com trilha de fases inspirada no fluxo do Duolingo.

## Tecnologias

- React
- Vite
- Tailwind CSS
- React Router DOM
- Axios

## Instalar dependências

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

Valor padrão:

```env
VITE_API_URL=http://localhost:3333/api
```

## Rodar o backend

O frontend consome a API do NanaNutri. Use um PostgreSQL local rodando e deixe o Prisma configurar a estrutura do banco.

Na pasta `backEnd`, rode:

```bash
npm install
cp .env.example .env
npx prisma migrate dev
npx prisma generate
npm start
```

Se sua senha do PostgreSQL for diferente, ajuste o `DATABASE_URL` no `.env` do backend antes de rodar `npx prisma migrate dev`.

Se a API estiver indisponível, o app mantém uma sessão local para testes, mas ranking e sincronização online dependem do backend.

## Iniciar o frontend

```bash
npm run dev
```

URL padrão do Vite:

```text
http://localhost:5173
```

## Scripts

- `npm run dev`: inicia o servidor de desenvolvimento.
- `npm run build`: gera a versão de produção.
- `npm run lint`: executa ESLint.
- `npm run preview`: serve o build localmente.

## Fases e Aprendizagem

O NanaNutri agora possui:

- 3 seções de conteúdo.
- 9 fases no total.
- 10 perguntas por fase.
- 90 perguntas educativas.
- Perguntas fáceis, médias e difíceis em cada fase.
- Perguntas e alternativas embaralhadas a cada tentativa.

Cada fase começa com uma introdução e um resumo educativo. O usuário pode escolher estudar o resumo completo ou começar direto as perguntas.

## Bananas de Vida

Cada fase começa com 3 bananas de vida.

- Cada erro remove 1 banana.
- Ao perder as 3 bananas, a fase termina em derrota.
- Ao perder a fase, o jogador precisa tentar novamente.
- A próxima fase só desbloqueia quando a fase atual é concluída.
- Ao concluir uma fase, o app mostra acertos, erros, tempo total e pontuação.

## Progresso

As fases desbloqueiam em sequência global:

- fase 1 libera fase 2;
- fase 2 libera fase 3;
- e assim por diante até a fase 9.

Ao concluir uma fase, o progresso é enviado para o backend pelo endpoint atual de conclusão.

## Acessibilidade visual

O NanaNutri possui modos visuais para melhorar a experiência de pessoas com diferentes percepções de cor.

Modos disponíveis:

- Claro
- Escuro
- Daltonismo: Protanopia
- Daltonismo: Deuteranopia
- Daltonismo: Tritanopia
- Alto contraste / Tons de cinza

A escolha fica salva no `localStorage`. Quando há usuário criado e a API está disponível, a preferência também é sincronizada no backend pelo campo `temaAcessibilidade`.

Os estados da trilha não dependem apenas de cor: as fases exibem ícones, labels e textos como `Concluído`, `Disponível` e `Bloqueado`.
