# Plano — Plataforma de criativos Tzolkin (fase 0)

> Status: **D1 decidido (monorepo); D2–D5 aguardando o Gustavo** · design system do app em código ([design-system-app.md](design-system-app.md)) · 2026-12-05 · branch `TzolkinClaudeAgent/plataforma-criativos-8b2465`
> Brief: [brief-plataforma.md](brief-plataforma.md). Interface do produto em inglês; este documento em pt-BR.
> Claims não validados levam `🟡 HIPÓTESE`. Nada aqui foi construído ainda.

---

## 0. Decisões que dependem do Gustavo

| # | Decisão | Recomendação | Por quê |
|---|---|---|---|
| D1 | Estrutura do repositório | ✅ **Decidido (2026-12-05): monorepo pnpm** com `apps/site`, `apps/app`, `packages/ui` | Ver §1. No merge na `main`, trocar o Root Directory do projeto atual da Vercel para `apps/site` e criar o projeto do app com `apps/app` |
| D2 | Domínio do app | `app.<domínio da Tzolkin>` (separado do site) | Cookie de sessão e service worker isolados do site de marketing |
| D3 | Moeda e mercado das faturas | Definir: BRL, USD ou ambos por cliente | A UI é em inglês; se houver clientes de fora, a fatura precisa de moeda por organização |
| D4 | Projeto Supabase | **Projeto novo** dedicado (`tzolkin-platform`) | Dados de clientes e tokens OAuth não devem dividir banco com outros produtos |
| D5 | Escopo do MVP | Fases 1–2 abaixo (pedidos, faturas, chat, biblioteca, Instagram/Threads/Meta Ads) e Google Ads na fase 4 | O developer token do Google Ads e o App Review da Meta têm prazos que não controlamos |

---

## 1. Estrutura do repositório

### Opção A — monorepo (recomendada)

```
site 2027/
├── apps/
│   ├── site/        ← o site atual, movido sem mudança de comportamento
│   └── app/         ← área do cliente + console interno (PWA)
├── packages/
│   ├── ui/          ← tokens (CSS vars), fontes, Button, Logo, TelemetryTag...
│   └── config/      ← tsconfig base
├── docs/
├── pnpm-workspace.yaml
└── package.json     ← scripts de raiz (dev, build, typecheck por filtro)
```

- **Vercel:** dois projetos apontando para o mesmo repo, com *Root Directory* `apps/site` e `apps/app`. O deploy de um app pula o outro quando nada nele mudou (ignored build step / detecção de workspace da Vercel).
- **Prós:** o site em produção fica isolado de dependências pesadas e de segredos (service role do Supabase, Stripe secret, tokens da Meta); o PWA tem escopo de service worker, manifest e CSP próprios; o app pode quebrar o build sem derrubar o site; o design system vira um pacote compartilhado de verdade.
- **Contras:** um movimento de arquivos (`src/`, `public/`, configs → `apps/site`) e trocar o Root Directory do projeto atual na Vercel no momento do merge. Risco controlável: o diff do site é só *rename*.

### Opção B — app como rota do mesmo Next

- `src/app/(site)/...` e `src/app/(app)/app/...`, com `proxy.ts` (o antigo middleware no Next 16) reescrevendo `app.dominio` para `/app`.
- **Prós:** nada se move; um deploy só.
- **Contras:** segredos e dependências do app no mesmo bundle/projeto do site; um build quebrado do app derruba o site; manifest e service worker do PWA precisam de escopo restrito a `/app`; o design system continua "pasta", não pacote.

**Recomendação: A.** A barra é "banco digital": área autenticada com segredos não divide deploy com a vitrine. **Nenhum arquivo será movido antes do OK do Gustavo.**

---

## 2. Arquitetura e infra

```
                ┌──────────── apps/app (Next 16, Vercel) ────────────┐
 Cliente (PWA) ─┤  Server Components / Server Actions / Route Handlers├──► Supabase Postgres (RLS)
 Equipe        ─┤  /api/webhooks/{stripe,meta,whatsapp,resend}       │      ├─ Auth
                └───────────────────────┬────────────────────────────┘      ├─ Realtime (chat, status)
                                        │                                   ├─ Queues (pgmq) + pg_cron
 Meta / Google APIs ◄── sync workers ◄──┘ (Supabase Edge Functions)         └─ Vault (tokens OAuth)
 Cloudflare R2 ◄── upload direto (URL pré-assinada) ── entregas/criativos
 Stripe ◄── faturas · Resend ◄── e-mail in/out · WhatsApp Cloud API ◄── mensagens
 Claude API ◄── resumos, sugestões, briefing
```

| Camada | Escolha | Notas |
|---|---|---|
| Auth | **Supabase Auth** — magic link + Google; passkeys quando estável | Cookies httpOnly via `@supabase/ssr`; sessão só no domínio do app |
| Banco | **Supabase Postgres** com RLS em toda tabela de tenant | `organization_id` em toda linha; staff com papel próprio |
| Multi-tenant | `organization` (cliente) → `brand` → `connected_account` | Uma conexão OAuth (`connection`) pode trazer várias contas (um login Meta traz N contas de anúncio e N perfis IG) |
| Filas | **Supabase Queues (pgmq) + pg_cron** disparando Edge Functions | Substitui Redis+BullMQ do stack padrão: não exige worker sempre ligado, fica transacional com o banco e entra no backup. Se o volume crescer, migra-se para um worker dedicado sem mudar o modelo |
| Storage | **Cloudflare R2** (originais e renders) | Vídeo pesa e R2 não cobra egresso; upload direto do navegador com URL pré-assinada; thumbnails/posters gerados no upload. `🟡 HIPÓTESE`: Cloudflare Images/Stream para variantes — avaliar custo |
| Tempo real | **Supabase Realtime** (Postgres Changes + Broadcast/Presence) | Chat, "digitando", status de pedido e de sincronização |
| Faturas | **Stripe Invoices** (já é o que a Tzolkin usa) | Pedido confirmado → `stripe.invoices.create` → webhook espelha `paid/void/uncollectible` no banco. O banco nunca marca "pago" sem webhook assinado |
| E-mail | **Resend** (transacional + inbound) | Inbound vira mensagem na caixa única |
| WhatsApp | **WhatsApp Cloud API** (webhook) | Mensagens entram na caixa única; resposta fora da janela de 24 h só com template aprovado |
| IA | **Claude** (`claude-sonnet-5-5` no chat, `claude-opus-5-5` em análises) | Sempre sobre dados já sincronizados; a IA cita números do banco, nunca inventa (ferramentas que consultam métricas, não texto livre) |
| Observabilidade | Logs estruturados + tabela `sync_runs` + Sentry (`🟡 HIPÓTESE`: escolher ferramenta) | Cada número na tela sabe de qual sync veio |

### Princípios "números que não mentem"

1. **Snapshot bruto imutável.** Toda resposta de métrica entra em `metric_snapshot` (append-only) com `fetched_at`, versão da API, janela de atribuição e payload bruto. A tela lê de fatos derivados (`metric_daily`), que podem ser recalculados a partir dos snapshots.
2. **`null` ≠ `0`.** Métrica indisponível aparece como "—" com motivo ("Not provided by Meta for this media type"). A Meta devolve conjunto vazio, não zero, quando não há dado.
3. **Frescor visível.** Todo card mostra "Updated 14:32 · Meta API". Dado com mais de N horas fica marcado como *stale*.
4. **Reconciliação.** Anúncios reprocessam os últimos 28 dias diariamente (conversões e atribuição mudam depois). Nunca somamos métricas de famílias diferentes (orgânico ≠ pago) sem rotular.
5. **Dinheiro em centavos inteiros** com moeda explícita; câmbio só com taxa e data registradas.
6. **Tokens** criptografados no Vault; nenhum segredo chega ao navegador; refresh proativo antes do vencimento e alerta em "Connected accounts" quando a conexão cai.

---

## 3. Realidade das APIs

| Plataforma | O que usamos | Permissões / acesso | Limites e frescor | Status |
|---|---|---|---|---|
| **Instagram** (API with Instagram Login) | Publicar, insights de mídia e conta, DMs para a caixa única | `instagram_business_basic`, `instagram_business_content_publish`, `instagram_business_manage_insights`, `instagram_business_manage_messages` — Advanced Access via **App Review + Business Verification** | Insights orgânicos **excluem interações vindas de anúncio** (docs de jun/2026). `views` substituiu `impressions`/`plays` em 2025. Stories só ficam 24 h: capturar por webhook `story_insights`. Limite de publicação ~100 posts/24 h por conta `🟡 HIPÓTESE` | Docs conferidos; nomes exatos de permissão `🟡 HIPÓTESE` até o App Review |
| **Threads** | Publicar e insights | `threads_basic`, `threads_content_publish`, `threads_manage_insights` (+ App Review) | 250 posts/24 h e 1.000 replies/24 h por perfil; consultar `threads_publishing_limit`. Desde 22/12/2025 posts com mais de 5 links falham | Docs conferidos |
| **Meta Ads** (Marketing API) | Insights por anúncio/criativo; depois, criar anúncios para testes A/B e publicação paga | `ads_read` (só relatório) → `ads_management` (criar). Advanced Access exige App Review, Business Verification e volume mínimo de chamadas (1.500 em 15 ou 30 dias — as páginas da Meta divergem) | Rate limit por *business use case* e tier da conta de anúncio `🟡 HIPÓTESE` nos números. Frescor dos insights e janela de reprocessamento de 28 dias `🟡 HIPÓTESE` | Parcial |
| **Google Ads** | Relatório de campanhas/anúncios; depois, criar anúncios | Developer token de uma conta MCC da Tzolkin. Desde 2026 o nível de acesso fica no **projeto Google Cloud** das credenciais OAuth | Explorer: 2.880 operações/dia (bom para começar). Basic: 15.000/dia. Standard: ilimitado. Recém-aprovados podem tomar `AUTHORIZATION_ERROR` em algumas chamadas de produção (problema conhecido). Frescor ~3 h `🟡 HIPÓTESE` | Docs conferidos; vídeo para Google Ads exige upload no YouTube `🟡 HIPÓTESE` |
| **TikTok** | — | — | — | "Coming soon" na UI |

### Caminho crítico (começar já, fora do código)

1. **Business Verification** da Tzolkin no Meta Business (pré-requisito de todo Advanced Access).
2. App Meta único (Instagram + Threads + Marketing API) com política de privacidade, termos e exclusão de dados publicados no site. Screencast do fluxo real para o App Review: precisamos da tela "Connected accounts" funcionando em modo dev antes de submeter.
3. **Developer token do Google Ads**: criar MCC, pedir Explorer agora e Basic quando o fluxo estiver pronto.
4. WhatsApp: número dedicado à plataforma (ou o atual) e templates de notificação de pedido/fatura.

### Frequência de sincronização (proposta)

| Dado | Frequência | Gatilho extra |
|---|---|---|
| Insights de mídia orgânica (IG/Threads) | a cada 1 h nas primeiras 72 h do post, depois 1x/dia | botão "Refresh" com rate limit por conta |
| Stories | webhook + coleta final antes de 24 h | — |
| Insights de anúncios (Meta/Google) | a cada 3 h no dia corrente; reprocessa 28 dias 1x/dia | — |
| Status de conexão / token | 1x/dia | erro 190/401 em qualquer chamada |

---

## 4. Modelo de dados (primeira versão)

> Todas as tabelas de tenant têm `id uuid`, `organization_id`, `created_at`, `updated_at` e RLS. Nomes em inglês (código); comentários em pt-BR.

**Tenancy e acesso**
- `organization` — o cliente (nome, moeda, `stripe_customer_id`, fuso).
- `member` — usuário ↔ organização (`role`: owner | member | viewer).
- `staff` — usuários da Tzolkin (`role`: admin | producer); acessam todas as organizações via política própria.
- `brand` — marca do cliente (uma organização pode ter várias).

**Contas conectadas**
- `connection` — uma concessão OAuth (`provider`: meta | instagram | threads | google; `scopes[]`, `token_ref` → Vault, `expires_at`, `status`).
- `connected_account` — conta utilizável que veio da conexão (`platform`: instagram | threads | meta_ads | google_ads; `external_id`, `name`, `brand_id`, `currency`, `timezone`, `status`).

**Biblioteca**
- `creative` — a ideia/peça (`brand_id`, `title`, `kind`: ugc | static_ad | product_photo | short_video, `order_id?`, `status`).
- `creative_variant` — versão concreta (formato 9:16/1:1/4:5, duração, hook, `asset_id`); o A/B compara variantes.
- `asset` — arquivo no R2 (`key`, `mime`, `bytes`, `width`, `height`, `duration_ms`, `checksum`, `poster_asset_id`).

**Publicação e testes**
- `publication` — uma variante publicada numa conta (`variant_id`, `connected_account_id`, `kind`: organic | ad, `external_id` (media/ad id), `status`, `published_at`, `scheduled_for`, `error`).
- `publish_batch` — "publicar em várias plataformas e contas ao mesmo tempo": agrupa N `publication`.
- `experiment` — teste A/B (`hypothesis`, `primary_metric`, `starts_at`, `ends_at`, `status`).
- `experiment_arm` — braço = variante; `experiment_placement` = braço × conta (o mesmo criativo em várias contas). Avaliação por placement (isolado) e por braço (agregado, ponderado por exposição, só dentro da mesma família de métrica).

**Métricas**
- `sync_run` — cada execução (conta, tipo, janela, status, chamadas, erro).
- `metric_snapshot` — append-only (`publication_id`, `metric`, `value numeric null`, `period`, `fetched_at`, `sync_run_id`, `raw jsonb`).
- `metric_daily` — fato derivado (`publication_id`, `date`, `metric`, `value`, `source_snapshot_id`).

**Pedidos, faturas, conversas**
- `order` — pedido (`brand_id`, `source_channel`: instagram | whatsapp | email | chat, `source_message_id?`, `brief`, `items`, `status`: draft | confirmed | in_production | delivered | cancelled, `due_at`).
- `order_item` — linha (tipo de criativo, quantidade, preço em centavos).
- `invoice` — espelho da Stripe (`order_id`, `stripe_invoice_id`, `amount_cents`, `currency`, `status`, `hosted_url`, `paid_at`).
- `conversation` — thread (`organization_id?` — pode nascer sem cliente, ex.: DM de um prospect; `channel`, `external_thread_id`, `assignee_staff_id`, `status`).
- `message` — (`conversation_id`, `author_kind`: client | staff | ai | system, `body`, `attachments`, `external_id`, `sent_at`, `read_at`).
- `ai_artifact` — saídas da IA guardadas (`kind`: results_summary | next_creatives | brief_draft, `input_refs`, `content`, `model`, `accepted_by`).

---

## 5. Design system do app

- Parte do **Architectural Monochrome** atual (`src/app/globals.css`, `/design-system`): superfícies void/carbon, hairlines, raio 2px, Outfit + Source Sans 3, escala 8pt.
- Extensões necessárias para um app de dados (a definir com referência real antes de codar, via `design-craft`):
  - **Números tabulares** como cidadãos de primeira classe (`tz-tabular` já existe) e escala de densidade compacta para tabelas.
  - **Cores semânticas mínimas**: positivo, negativo, atenção, e cores por plataforma só em ícones/marcadores — o criativo continua sendo a única cor grande da tela.
  - **Estados**: loading (skeleton com forma real), vazio, erro, *stale*, desconectado.
  - **Componentes**: AppShell (sidebar no desktop, tab bar no celular), MetricCell com fonte e horário, DataTable, Sheet (bottom sheet no celular), ChatThread, AccountRow com status de conexão, CreativeTile, StatusPill.
  - **PWA**: `app/manifest.ts`, ícones maskable, `theme-color` preto, safe areas, `100dvh`, inputs ≥16px (skill `mobile-native`).
- Entrega: tokens em `packages/ui` (ou `src/` se a opção B vencer) + página `/design-system` do app com todos os componentes e estados, verificada no tamanho real (390 px e 1440 px) e auditada com `audit-ai-cliches`.

---

## 6. Fases

| Fase | Entrega | Pronto quando |
|---|---|---|
| **0** (esta) | Brief, este plano, design system do app em código | Gustavo aprova D1–D5 e o DS está no `/design-system` do app |
| 1 | Auth, organizações/marcas, console interno, pedidos, faturas Stripe, chat em tempo real, biblioteca com upload R2 | Equipe cria pedido → fatura sai pela Stripe → entrega aparece na biblioteca do cliente |
| 2 | Connected accounts (Instagram, Threads, Meta Ads), sync de métricas, dashboard | Números batem com o Instagram/Ads Manager no mesmo período (checklist de conferência) |
| 3 | Publicação em lote, testes A/B, caixa única com WhatsApp/Instagram/e-mail, IA (resumo, sugestões, briefing) | Um teste roda em 2+ contas e a avaliação isolada e conjunta aparece |
| 4 | Google Ads, TikTok quando houver API e demanda | — |

---

## Fontes consultadas (2026-12-05)

- [Instagram Media Insights](https://developers.facebook.com/documentation/instagram-platform/reference/instagram-media/insights) · [blog Meta jan/2025 sobre `views`](https://developers.facebook.com/blog/post/2025/01/21/making-it-easier-to-build-integrations-across-the-instagram-api-and-marketing-api/) · [App Review Instagram](https://developers.facebook.com/docs/instagram-platform/app-review)
- [Threads Overview](https://developers.facebook.com/docs/threads/overview) · [Threads Insights](https://developers.facebook.com/docs/threads/insights/) · [Threads Troubleshooting](https://developers.facebook.com/docs/threads/troubleshooting)
- [Marketing API — Authorization](https://developers.facebook.com/docs/marketing-api/get-started/authorization) · [Access Verification](https://developers.facebook.com/docs/development/release/access-verification/)
- [Google Ads API — Access levels](https://developers.google.com/google-ads/api/docs/access-levels) · [Explorer access (out/2025)](https://developers.google.com/ads/blog/posts/2025/10/explorer-access-is-now-available-for) · [Developer token](https://developers.google.com/google-ads/api/docs/first-call/dev-token)
