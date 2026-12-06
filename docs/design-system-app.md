# Design system do app (Tzolkin Studio) — fase 0

> Em código: `packages/ui/src/tokens.css` (marca, compartilhado com o site) + `packages/ui/src/app.css` (camada do app) + componentes em `apps/app/src/components`. Vitrine viva: `apps/app` → `/design-system` (`pnpm dev:app`, porta 3100).

## Referências reais (vistas em 2026-12-05)
- **Mercury (dashboard bancário):** número grande com centavos discretos, listas pautadas rótulo | valor, uma ação primária. **Herdado:** a leitura de "saldo" nos números grandes e as listas sem cartão. **Recusado:** índigo, botões em pílula, gráfico com preenchimento em gradiente, grade de painéis iguais.
- **Linear (app):** densidade, sidebar texto-primeiro, filetes no lugar de sombra. **Herdado:** densidade de 13–14px e a anatomia da sidebar. **Recusado:** a cara genérica de Inter e os ícones em todo item.

## Decisões travadas
| Tema | Decisão |
|---|---|
| Cor | Canvas preto; o branco é o único acento (ação primária = branco invertido). O criativo do cliente é a única área grande de cor. |
| Estado | positivo, negativo e atenção, sempre como palavra ou número sobre fundo tingido de 12%. Sem pontos, nada pulsando. |
| Plataformas | Quadrado de 8px ao lado do nome. Sem logos decorativos. |
| Tipo | Outfit 200/300/400 em números e títulos; Source Sans 3 em todo o resto. Sem mono; caixa alta espaçada só no wordmark. |
| Números | `null` vira "—" com o motivo; todo número mostra a fonte e o horário; dado velho aparece como "Stale" em atenção; a direção vem em palavras ("Up 12.4%"), com a cor dizendo se é bom para o cliente. |
| Raio | 2px em controles e pills (o raio cortante da marca); 4px em mídia, painéis e chat. |
| Profundidade | Nenhuma sombra. Tom de superfície mais filete de 1px. A única exceção futura é o bottom sheet. |
| Movimento | Só mudança de estado, de 120 a 180ms, ease-out; desligado com reduced motion. |
| Celular | Tab bar só com texto (5 itens), alvos de 44px, inputs de 16px em telas de toque, safe areas, `100dvh`, hover só em ponteiro com hover. |
| PWA | `app/manifest.ts`, ícones PNG gerados de `/pwa-icon/[size]` (versão maskable com `?maskable=1`), `theme-color` preto, `black-translucent` no iOS. |

## Componentes
`Button` · `StatusPill` · `PlatformKey` · `SourceStamp` · `Figure` · `Segmented` · `Field` · `AccountRow` + `PlatformGroupHeader` · `CreativeTile` · `ChatMessage` (cliente, equipe, IA como rascunho, sistema) · `AppShell` (sidebar a partir de lg, top bar e tab bar no celular).

## Verificado
- Capturas em tamanho real em 1440, 1024 e 390, só no tema escuro (o app não tem tema claro); console limpo; sem rolagem horizontal; typecheck e build do app e do site passando.
- Auditoria anti-clichê: sem gradientes, orbs, sombras, emoji, ícones decorativos ou cartões aninhados. Mantidos de propósito: a grade de criativos 9:16 (é a forma real da biblioteca) e o cabeçalho de seção repetido da página de documentação.

## Não verificado ou pendente
- Instalação real do PWA num iPhone/Android (só o manifest e os ícones foram conferidos por HTTP).
- Contraste do `--ink-faint` (3,4:1): usado só em desabilitado, de propósito.
- Bottom sheet, skeletons, estados vazios e gráfico de série temporal: entram com as telas da fase 1.
