<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Tzolkin — site 2027

Site institucional da Tzolkin, versão 2027 ("TZOLKIN — Synthetic Creative Engineering"), no repositório
`tzolkin-collab/Tzolkin_Site`. Next 16 + React 19 + Tailwind 4, uma home (`src/app/page.tsx`) e uma página de design
system (`/design-system`). Roda em Cloudflare Workers.

## Comandos

Gerenciador: pnpm (`pnpm-lock.yaml`). Rode na raiz.

| Para quê | Comando | Observação |
|---|---|---|
| Instalar | `pnpm install` | |
| Rodar local | `pnpm dev` | `next dev` |
| Testes | não há | não existe suíte de testes neste repositório |
| Build | `pnpm build` | `next build` |
| Tipos | `pnpm typecheck` | `tsc --noEmit` |
| Lint | não há | sem ESLint nem oxlint configurados |

## Deploy

| Parte | Onde roda | Como sobe | Como conferir que subiu |
|---|---|---|---|
| Site | Cloudflare Workers; o nome do worker acompanha o `name` do `package.json` (`tzolkin-site`, corrigido em `5030899`). Não há `wrangler` nem config de deploy no repositório: a configuração está no painel da Cloudflare | a confirmar com o Gustavo: se o build da Cloudflare está ligado ao GitHub e publica sozinho no push em `main` | a confirmar com o Gustavo (domínio de produção); no painel da Cloudflare, o deploy do worker com o hash do último commit |

O que só o dono faz: painel da Cloudflare (worker, build, domínio e DNS).

## Variáveis de ambiente

O código atual não lê nenhuma variável. `.env*` está no `.gitignore`; se surgir alguma, registre aqui só o nome.

## Pronto

Uma tarefa deste projeto só está pronta quando:

1. `pnpm typecheck` e `pnpm build` passam (não há testes nem lint).
2. O commit está em `main` e foi feito o push.
3. O deploy subiu na Cloudflare e a mudança foi conferida no domínio de produção.

Antes disso, a tarefa segue aberta no gestão, com o que falta anotado.

## Regras do projeto

- Não renomeie o `name` do `package.json`: o worker da Cloudflare depende dele, e a troca já quebrou o deploy uma vez.
- `/ferramentas/` (fork local do OpenCut e o UVR) e `/_midia/` (vídeos soltos) são locais e ficam fora do git.
- Referência visual e wireframes da home: `design-systems/tzolkin/` (`index.html`, `wireframe.txt`, `reference.jpg`).
- Há branches de trabalho de agentes (`TzolkinClaudeAgent/*`, em `.claude/worktrees/`). Não apague nem mescle sem o
  Gustavo pedir.
- Mantenha commitado o bloco do Next no topo deste arquivo: o `next dev` o recria se faltar.

## Onde está o resto

- Gestão: projeto "Tzolkin 2027" (há também "Tzolkin 2027 - Rafael" apontando para esta pasta; qual usar, a confirmar
  com o Gustavo).
- Cofre: `Projetos/Tzolkin 2027/`.
- Documentação do repositório: só `design-systems/tzolkin/`.
