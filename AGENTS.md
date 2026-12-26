<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Tzolkin — site 2027

Site institucional da Tzolkin, versão 2027, no repositório `tzolkin-collab/Tzolkin_Site`. Monorepo pnpm: o site fica em
`apps/site` (Next 16, React 19, Tailwind 4), a plataforma em `apps/app` e o que é comum em `packages/ui`.
No ar em https://tzolkin.cloud, em Cloudflare Workers.

## Comandos

Rode na raiz.

| Para quê | Comando |
|---|---|
| Instalar | `pnpm install` |
| Rodar local | `pnpm dev:site` |
| Testes | `pnpm --filter @tzolkin/site test` |
| Build | `pnpm build:site` |
| Tipos | `pnpm typecheck` |

## Deploy do site

O pacote da Cloudflare só é montado no Linux: o adaptador (OpenNext) não funciona no Windows. O workflow
`.github/workflows/site-cloudflare.yml` monta, testa e guarda o pacote. Publicar é manual, em `apps/site`:

1. `gh run download <id do run> -n site-cloudflare -D .open-next` (apague o `.open-next` antigo antes)
2. `npx wrangler versions upload`
3. `npx wrangler versions deploy <versão nova>@100% -y`
4. Confira em https://tzolkin.cloud. Para voltar: `npx wrangler rollback`.

Os endereços de teste `*.workers.dev` pedem login (Cloudflare Access). Para testar antes de publicar, ponha a versão nova
em 0% (`versions deploy <atual>@100% <nova>@0% -y`) e mande o cabeçalho
`Cloudflare-Workers-Version-Overrides: tzolkin-site="<nova>"`.

O build automático do painel da Cloudflare ("Workers Builds") falha desde 27/11/2026 e não publica nada.

## Pedidos do formulário

Saem por e-mail pela própria Cloudflare (`LEAD_MAIL` no `wrangler.jsonc`), de `site@tzolkin.cloud` para o endereço no
secret `LEAD_EMAIL_TO` do worker. O destino precisa estar verificado no Email Routing da Cloudflare.

## Site de tecnologia

`sites.tzolkin.cloud` ainda não está no ar. Quando estiver, preencha `TECH_URL` em `apps/site/src/data/contact.ts` e todos
os links passam a levar para lá.

## Pronto

Uma tarefa só está pronta quando os testes, os tipos e o build passam, o commit está em `main` e a mudança foi conferida em
https://tzolkin.cloud. Antes disso, segue aberta no gestão, com o que falta anotado.

## Regras do projeto

- Não renomeie o `name` do `apps/site/wrangler.jsonc` (`tzolkin-site`): o domínio está ligado a esse worker.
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
