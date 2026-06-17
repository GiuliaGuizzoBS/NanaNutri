# NanaNutri Frontend

Frontend do NanaNutri, um software educacional gamificado sobre nutrição com trilha de níveis inspirada no fluxo do Duolingo.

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

O frontend consome a API do NanaNutri. Na pasta `backEnd`, suba o banco e o servidor:

```bash
docker compose up -d
npm run prisma:migrate
npm start
```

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

## Fluxo implementado

- Criação simples de usuário pelo nome.
- Persistência do usuário no `localStorage`.
- Trilha com 8 níveis de nutrição.
- Desbloqueio sequencial dos níveis.
- Página de nível com conteúdo, pergunta, alternativas e feedback.
- Conclusão de nível integrada ao backend.
- Atualização de pontuação e progresso.
- Ranking/pódio com os 10 melhores usuários.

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

Os estados da trilha não dependem apenas de cor: os níveis exibem ícones, labels e textos como `Concluído`, `Disponível` e `Bloqueado`.
