# Brief — Plataforma de criativos Tzolkin

> Brief recebido da sessão de origem em 2026-12-05. Documento interno (pt-BR); a interface do produto é toda em inglês.

## Contexto
A Tzolkin é uma agência de desenvolvimento web, automação e IA, de Gustavo e Lucas. Este repositório (`site 2027`) é o novo site da Tzolkin, já em produção pela Vercel a partir da `main`. A ideia veio de um vídeo sobre vender criativos de IA (Higgsfield): UGC, anúncios estáticos, fotos de produto e canal faceless, com prospecção por amostra pronta (produzir o criativo do negócio antes de abordar). Agora o Gustavo quer transformar isso numa marca forte, com um site e uma área do cliente premium.

Tarefa: desenhar e construir a plataforma de criativos da Tzolkin neste repositório: o site e uma área do cliente (PWA). Planejar antes de construir, decidindo com o Gustavo nos pontos marcados.

## Produto
A Tzolkin vende produção de criativos feita com IA (UGC, anúncios estáticos, fotos de produto, vídeos curtos) para marcas e negócios locais. **Toda a interface do produto é em inglês.** As conversas e a documentação interna são em português.

Área do cliente (PWA instalável, ótima no celular, ver a skill `mobile-native`):
- **Account settings → Connected accounts:** Instagram, Threads, Meta (Ads) e Google (Ads). TikTok aparece como "Coming soon". O cliente pode conectar várias contas de cada plataforma.
- **Dashboard** com os resultados dos criativos do cliente. As métricas têm que ser precisas, vindas das APIs, nunca estimadas.
- **Biblioteca de criativos** própria do cliente: testes A/B que rodam o mesmo criativo em várias contas de cada plataforma, avaliando cada criativo isoladamente e também em conjunto. Também publica um criativo em várias plataformas e contas ao mesmo tempo.
- **Pedidos de criativos** chegam por Instagram, WhatsApp, e-mail ou pelo chat da plataforma (direto com a equipe da Tzolkin). Com o pedido confirmado, a equipe cria o pedido na conta do cliente e a plataforma gera uma fatura.
- **Chat funcional** em tempo real com a equipe, e AI first: resumo de resultados, sugestão de próximos criativos, briefing rascunhado a partir da conversa.
- **Lado interno (equipe):** caixa única com os pedidos de todos os canais, criação de pedidos e faturas e upload das entregas na biblioteca do cliente.

## Barra de qualidade
Marca poderosa: design premium, UX de primeira, sem ai-slop, identidade própria na plataforma. A infra deve ser como a de um banco digital moderno: prática, confiável, com números que não mentem. Antes de qualquer tela, usar `tzolkin-design:design-craft` e `tzolkin-design:human-touch-landing-page`: referência real primeiro, design system travado em código, uma seção por vez, verificação visual no tamanho real e auditoria com `tzolkin-design:audit-ai-cliches`. Partir do design system que já existe (`design-systems/`, `src/app/design-system`) e estendê-lo, em vez de inventar outro.

## O que já existe
- Site em Next.js 16, React 19, Tailwind 4, TS 7 e pnpm. **Ler o `AGENTS.md`**: este Next tem APIs diferentes, e a documentação fica em `node_modules/next/dist/docs/`.
- Ferramentas fora do git, em `D:/Códigos/Tzolkin/Projetos/site 2027/ferramentas`:
  - `opencut`: fork do OpenCut clássico, com agente, geração de vídeo, voz MiniMax e fal.ai. É o editor da equipe. Tem 17 arquivos modificados e não commitados: não mexer nem commitar sem perguntar.
  - `uvr`: separação de áudio, com Python/CUDA em `.venv`.
  - Documentação das duas em `D:/Códigos/Tzolkin/Ofertas/natal-2026/docs/11-edicao-local.md` e `16-tipos-de-producao.md`.
  - O caminho antigo `Ofertas/natal-2026/ferramentas` é uma junção que aponta para cá.
- Vídeos soltos em `site 2027/_midia/` (fora do git).
- Conectores disponíveis: Supabase, Stripe (as faturas da Tzolkin já saem por ele), WhatsApp Business, Resend (e-mail/inbox) e Cloudflare. O Kalidash serve de referência de dashboard de anúncios.

## Primeiros passos (plano antes de codar)
1. **Estrutura do repositório:** monorepo (`apps/site` e `apps/app`) ou o app como rota do mesmo Next, considerando o deploy na Vercel. **Decidir com o Gustavo antes de mover arquivos.**
2. **Arquitetura e infra:** auth, banco, multi-tenant (cliente → marcas → contas conectadas), filas de sincronização de métricas, storage dos criativos, tempo real do chat, faturas.
3. **Realidade das APIs:** App Review e permissões da Meta (Instagram Graph, Threads, Marketing API), developer token do Google Ads, rate limits e frequência de atualização das métricas. O que não estiver validado leva `🟡 HIPÓTESE`.
4. **Modelo de dados:** criativos, variantes, testes A/B, publicações, pedidos, faturas e conversas.
5. **Design system do app** travado em código; depois, as telas uma a uma.

## Regras de trabalho
- Trabalhar na branch própria, nunca na `main`; sem push sem o Gustavo pedir.
- Fase pronta quando o plano (estrutura, arquitetura, APIs, dados) estiver aprovado pelo Gustavo e o design system do app estiver em código.
