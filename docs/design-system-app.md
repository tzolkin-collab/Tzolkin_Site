# Design system do app (Tzolkin Studio) — fase 0

> Em código: `packages/ui/src/tokens.css` (marca, compartilhado com o site) + `packages/ui/src/app.css` (camada do app) + componentes em `apps/app/src/components`. Vitrine viva: `apps/app` → `/design-system` (`pnpm dev:app`, porta 3100).

## Direção (revista em 2026-12-05, depois do feedback do Gustavo)
A primeira versão seguiu o Mercury e foi rejeitada. A direção que vale:
- **Nubank, Inter e C6** para a sensação de produto: celular primeiro, número principal grande, olho que oculta valores, atalhos redondos, avisos que pedem ação, seções separadas por filete. As telas desses apps não foram capturadas (o site do C6 bloqueia automação; o do Nubank só mostra marketing): o padrão foi seguido de memória.
- **Linear** para o desktop (conferido em captura real): sidebar discreta com ícones e o conteúdo dentro de uma moldura.
- **Marca Tzolkin:** preto e branco; a cor fica nos criativos e nos estados.

Tela de referência da composição: `apps/app` → `/home`. Capturas em `docs/telas/`.

## Decisões travadas
| Tema | Decisão |
|---|---|
| Cor | Canvas preto; branco é o único acento (ação primária = pílula branca). Cards em um tom de preto mais claro (`--panel`). |
| Estado | positivo, negativo e atenção como palavra ou número. Sem pontos, nada pulsando. |
| Plataformas | Quadrado de 8px ao lado do nome. |
| Tipo | Outfit 500 em números, títulos e botões; Source Sans 3 no texto. UI em 15px, metadado em 13px. |
| Números | `null` vira "—" com o motivo; fonte e horário visíveis; dado velho marcado como "Stale". Totais da tela têm que fechar entre si. |
| Raio | Pílula em botões e chips; 12px em inputs; 14px em criativos; 20px em cards; 12px na moldura do desktop. |
| Movimento | Só mudança de estado (120–180ms). A exceção é o vídeo do criativo em destaque, que toca mudo; some com reduced motion. |
| Celular | Tab bar com ícone e rótulo (5 itens), alvos de 44px, inputs de 16px, safe areas, carrosséis com snap. |
| PWA | `app/manifest.ts`, ícones PNG de `/pwa-icon/[size]`, `theme-color` preto. |

## Componentes
`Icon` · `PrivacyToggle` · `TrendChart` · `CompareBars` · `Button` · `StatusPill` · `PlatformKey` · `SourceStamp` · `Figure` · `Segmented` · `Field` · `AccountRow` + `PlatformGroupHeader` · `CreativeTile` · `ChatMessage` (cliente, equipe, IA como rascunho, sistema) · `AppShell` (no celular, conta + olho + tab bar; no desktop, sidebar e moldura).

## Verificado
- Capturas em tamanho real em 1440, 1024 e 390, só no tema escuro (o app não tem tema claro); console limpo; sem rolagem horizontal; typecheck e build do app e do site passando.
- Auditoria anti-clichê: sem gradientes, orbs, sombras, emoji, ícones decorativos ou cartões aninhados. Mantidos de propósito: a grade de criativos 9:16 (é a forma real da biblioteca) e o cabeçalho de seção repetido da página de documentação.

## Não verificado ou pendente
- Instalação real do PWA num iPhone/Android (só o manifest e os ícones foram conferidos por HTTP).
- Contraste do `--ink-faint` (3,4:1): usado só em desabilitado, de propósito.
- Bottom sheet, skeletons, estados vazios e gráfico de série temporal: entram com as telas da fase 1.

## Paridade entre celular e desktop (regra)

Pedido do Gustavo em 2026-12-05: o celular e o desktop fazem as mesmas coisas; só muda a forma.

- **Mesmas funções.** Nada existe só em um tamanho. Destinos que não cabem nas cinco abas do celular ficam na aba More (folha inferior). Sino, olho de ocultar valores e sair existem na barra superior do celular e na barra lateral do desktop.
- **Mesmos dados.** Uma coluna da tabela do desktop não some no celular: vira uma linha a mais no item da lista.
- **Forma adaptada.** O desktop usa a largura para mostrar contexto ao lado (pedidos ao lado do chat, cliente ao lado da conversa). O celular mostra o mesmo contexto como uma faixa ou um link de um toque.
- **Conferir sempre em 390, 1024 e 1440** antes de mostrar uma tela.
