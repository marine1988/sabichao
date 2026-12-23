# JGP-53 — Modo TV: ecrã grande com o comando original (setas, OK, Voltar)

**Veredito:** FEITO — o Sabichão ganhou um **modo TV** que liga sozinho em browsers de
televisão (ou com `?tv=1`), com letras e cartões maiores, o início em duas linhas de sete,
navegação espacial pelas setas do comando, OK/Enter como clique, tecla Voltar (webOS
`BrowserBack` 461, Tizen 10009, `Escape`) igual aos botões «Voltar»/«casa» e foco sempre
visível (anel dourado de 5 px) e automático em cada ecrã/ronda. Testado com um comando
emulado em Playwright a 1920×1080 e 1280×720 (**11 testes novos**, incluindo axe) e
**aberto na TV real** (LG 55UJ620V-ZA, 22/Dez): o `tv.js` corre lá (Chromium 38), o
`app.js` não (SyntaxError ES2017) e o ecrã passou a mostrar um aviso legível em vez de um
ecrã vazio; `sw.js` passou a `sabichao-v30` e a cópia da app Android foi sincronizada.

## O que mudou

- **`assets/tv.js`** (novo, carregado antes de `assets/app.js`, 300 linhas):
  - **deteção**: põe `body.tv` com `?tv=1` (`?tv=0` desliga), ou sozinho quando o
    user-agent é de TV (`SmartTV|Tizen|Web0S|webOS|NetCast|HbbTV|GoogleTV|Android TV|AFT…|
    BRAVIA|…`) **e** o ecrã é grande (≥1100×600), ou quando há ecrã grande sem nenhum
    ponteiro (`pointer: none` / `any-pointer: none`);
  - **navegação espacial**: `mover(dir)` escolhe o controlo mais próximo na direção pela
    geometria real (`getBoundingClientRect` dos focáveis visíveis do ecrã atual, ou do
    diálogo aberto — `TRAP.box`): distância no eixo do movimento + penalização do
    desalinhamento no outro eixo; funciona em grelhas (início 7×2, cartas 2×2/3×1/4×2),
    linhas e colunas; nas pontas não faz nada (nem scroll);
  - **teclas**: setas (também por `keyCode` 37–40, para browsers antigos), `Enter`/`Select`
    (13) — se nada estiver focado, acende o 1.º controlo; num `<select>` cima/baixo mudam
    o valor e disparam `change` (esquerda/direita saem); num campo de texto
    esquerda/direita ficam nativas (cursor) e cima/baixo saem para o controlo vizinho;
    `<textarea>` fica todo nativo;
  - **browser antigo** (`appViva()`/`avisoBrowserAntigo()`): se `window.renderHome` não
    existir depois do arranque (o `app.js` não fez parse), mostra `#avisoAntigo` — cartão
    creme com «O browser desta TV é demasiado antigo», o que fazer (TV de 2022+, PC,
    tablet, telemóvel; `sabichao-jogos.vercel.app`) e «(Esta TV tem Chromium N.)» — em
    PT/EN conforme `navigator.language`; só em modo TV;
  - **Voltar**: `BrowserBack`, `GoBack`, `XF86Back`, `Backspace` (fora de campos de texto),
    `Escape` e códigos `461` (webOS), `10009` (Tizen), `27`, `166`, `8`; chama
    `voltarEcra()` (em `app.js`) e consome a tecla quando há mudança;
  - **foco automático**: `TV.mostrar(id)` (chamado por `show()`) põe o foco no 1.º
    controlo útil de cada ecrã (início → 1.º cartão; modo → «Sozinho»; escolha → 1.º
    jogador; menu → 1.º jogo; fim → «Jogar outra vez»; ranking → seletor); em `jogo` espera
    pelas opções; um `MutationObserver` em `#opcoes`/`#cena` foca a 1.ª carta/objeto de
    cada ronda nova quando o foco não está numa opção; se o foco se perder (peça usada
    ficou invisível), a seta/OK seguintes reencostam-no no 1.º controlo do âmbito;
  - `window.TV` expõe `tv()`, `ambito()`, `focaveis()`, `mover()`, `focar()`, `mostrar()`,
    `iniciar()` (usados nos testes).
- **`assets/app.js`**:
  - `voltarEcra()`: com `TRAP` fecha o diálogo aberto (`demo`, `nivelPainel`, `conta`,
    `dlgCriar`, `dlgEntrar`, `pais`); sem diálogo sobe um ecrã — `modo`→início,
    `escolha`→início, `companhia`→`openQuemVoltar()` (modo do mesmo jogo),
    `ranking`/`menu`/`fim`/`dueloFim`→início, `jogo`→`openMenu(CUR)` (o mesmo que o botão
    «casa»); no início e na apresentação não faz nada e devolve `false`;
  - `show(id)` termina com `if(window.TV&&window.TV.mostrar)window.TV.mostrar(id)`;
  - textos `tvDica` em PT («Usa as setas do comando para escolher, OK para entrar e
    Voltar para sair.») e EN («Use the remote arrows to choose, OK to enter and Back to
    leave.») nas duas `ui`.
- **`assets/app.css`**: bloco «MODO TV / ECRÃ GRANDE» no fim (~160 linhas) com
  `body.tv`: grelha do início em `repeat(7,…)` (14 cartões em 2 linhas), `paisinfo`
  escondido, dica `.tvDica` visível só aí, cartões/letras/perguntas/cartas/placares/painéis
  maiores, anel de foco `body.tv :focus{outline:5px solid var(--estrela);outline-offset:4px;
  box-shadow:0 0 0 10px rgba(8,14,26,.72)}` (com `:focus` e não `:focus-visible`: browsers
  de TV antigos não conhecem `:focus-visible`) e cartão focado a crescer 1.05×; regra
  `@media (max-height:780px)` para 720p (menos respiro, mascote e letras mais pequenas).
- **`index.html`**: `<p class="tvDica" data-t="tvDica"></p>` depois da grelha do início;
  `<script src="assets/tv.js"></script>` antes de `assets/app.js`.
- **`sw.js`**: `CACHE` `sabichao-v29` → **`sabichao-v30`**; `./assets/tv.js` nos `ASSETS`.
- **App Android**: `python3 android-app/tool/sync_web_assets.py` (1 copiado — `tv.js` — e
  4 atualizados: `index.html`, `sw.js`, `assets/app.js`, `assets/app.css`); `--check` OK.
- **Testes** (`tests/tv.spec.ts`, novo, 11 testes, só no projeto `desktop` para não
  triplicar a suite):
  1. deteção: `?tv=1` liga e mostra a dica, `?tv=0` desliga, ecrã 1440×900 com rato fica
     sem modo TV, UA de webOS a 1920×1080 liga sozinho e a 800×480 não;
  2. + 3. início a 1920×1080 e 1280×720: 14 cartões em 2 linhas de 7, foco no 1.º, sem
     scroll, letras ≥20/50 px, dica visível, `paisinfo` escondido, anel de foco ≥5 px;
  4. os 14 jogos + os ecrãs `escolha`/`jogo` cabem sem scroll nos dois tamanhos;
  5. setas direita/baixo/esquerda/cima pela grelha (inclui a barra do topo), OK no
     cartão → `modo` («Sozinho» focado) → setas → `escolha` (1.º jogador focado) → OK →
     `jogo` com a 1.ª carta focada;
  6. uma ronda inteira de Formas só com o comando (setas até à carta certa, OK, ronda 2
     sozinha com o foco na 1.ª opção);
  7. Voltar: `BrowserBack` 461 em `jogo` → `menu` → início (10009 sem `key`) e no início
     não faz nada; `Escape` em `modo` → início; `escolha`/`companhia` → início/modo;
     `BrowserBack` fecha o diálogo da conta de adulto e devolve o foco à roda;
  8. todos os controlos alcançáveis só com as setas (BFS com o mesmo `TV.mover`):
     início 16/16, modo 3/3, escolha 3/3, jogo 7/7 (no 1.º nível), painel do nível 5/5,
     painel dos pais **73/73**;
  9. painel dos pais com o comando: `select` muda com cima/baixo (e grava `S.players[0].sexo`),
     esquerda sai para o campo; no campo as setas horizontais ficam no cursor e baixo sai
     para «Adicionar jogador»;
  10. axe (`@axe-core/playwright`, WCAG 2.0/2.1 A+AA) no início e numa ronda em modo TV:
      **0 violações** → `docs/audit/axe-playwright-tv-home-desktop.json` e
      `axe-playwright-tv-jogo-desktop.json`;
  11. `app.js` bloqueado (rota abortada, como o Chromium 38 que não o faz parse):
      `#avisoAntigo` visível com «O browser desta TV é demasiado antigo» + «Chromium» +
      `sabichao-jogos.vercel.app`, `#principal` escondido e 0 cartões.
  - `tests/pwa.spec.ts`: `CACHE` esperado `sabichao-v30`.
- **Capturas**: `scripts/shots-tv.mjs` (novo) → `docs/audit/sabichao-tv-<ecrã>-<1920x1080|1280x720>.png`
  (13 por tamanho: onboarding, início, início com foco na 2.ª linha, modo, escolha,
  letras, menu, memória, formas, palmas, ler, conta de adulto, painel dos pais);
  `sem erros de consola nem pedidos falhados`.
- **README**: secção «Televisão: ecrã grande com o comando (modo TV)» (deteção, o que
  muda, teclas, testes, limitação da LG) e `assets/tv.js`/`tests/tv.spec.ts` na estrutura.

## Decisões

- **A grelha do início passa a 7 colunas em TV** (2 linhas de 7 em vez de 3–4 linhas):
  cabe inteira a 1280×720 e 1920×1080 sem scroll, com o título e a dica do comando à vista.
- **`:focus` e não `:focus-visible` no modo TV**: os browsers de TV mais antigos (webOS 5,
  Tizen antigo) não têm `:focus-visible` e ficariam sem anel nenhum; em TV não há rato para
  deixar anéis «presos».
- **Voltar espelha os botões à vista** («Voltar», «casa»): não inventa destinos novos; a
  criança que já sabe voltar pelo botão sabe voltar pelo comando.
- **Selects e campos de texto**: cima/baixo mudam a opção no `select` (o dropdown nativo
  não se navega bem com um comando) e disparam `change`; no texto, esquerda/direita ficam
  do cursor — ninguém fica preso num campo.
- **Navegação espacial só em modo TV** (`body.tv`): no telemóvel/tablet/PC o teclado
  continua como estava (Tab/Enter), sem roubar as setas ao scroll nem mexer nos 714 testes
  existentes.
- **`?tv=1` como escape**: se alguma TV não for reconhecida (UA estranho, media queries
  sem suporte), abrir `…/?tv=1` liga o modo à força; `?tv=0` desliga.

## Limitações: a LG 55UJ620V-ZA da sala não corre a app atual

> **Resolvido no JGP-54:** o caminho legado (`assets/legacy/`: ES5 + `legacy.css`) corre
> nesta TV e foi testado nela com o comando — ver [`jgp-54-legado-tv.md`](jgp-54-legado-tv.md).
> O resto desta secção é o registo do diagnóstico do JGP-53.

A TV LG da sala (registada no HA como `media_player.rg_tv`, modelo **55UJ620V-ZA**,
firmware **06.10.75**) é de 2017 e ficou no **webOS 3.5**, cujo motor de browser é
**Chromium 38 (2014), só ES5** (tabela oficial da comunidade webOS: webOS 3.x →
Chromium 38 → «não tem `let`, nem arrow functions, nem classes, nem template literals»).
O Sabichão atual não corre lá: o `assets/app.js` é ES2017 (arrow functions, `const`/`let`,
`async`/`await`) — nem chega a fazer parse — e o `assets/app.css` usa variáveis CSS
(Chrome 49), grid (57), `clamp()` (79) e `aspect-ratio` (88). O resultado nesse browser
seria o esqueleto do HTML sem os cartões nem textos (o JS não arranca).

- O modo TV **funciona** em browsers de TV com Chromium **88+**: webOS 22/23+ (TVs
  2022/2023 para cima), Tizen recente, Chrome atualizado em Android TV/Fire TV, ou
  qualquer browser moderno aberto num ecrã grande com `?tv=1`.
- Para a LG de 2017 seria preciso um **build legado à parte** (transpilar o JS todo para
  ES5 e reescrever o CSS sem variáveis/grid/`clamp`) — **feito no JGP-54** (`assets/legacy/`).
- **Testado na TV real (22/Dez, 23:25–23:28, browser aberto pelo HA):** servido o probe
  local `http://192.168.1.10:4174/?tv=1` no browser da LG:
  - UA `Mozilla/5.0 (Linux; NetCast; U) … Chrome/38.0.2125.122 … SmartTV/7.5`, janela
    **1920×909**;
  - `assets/tv.js` **correu** (é ES5): `body.tv`, `window.TV` presente, `TV.tv()` = true,
    foco automático no 1.º focável do início (o troféu, porque sem app não há cartões);
  - `assets/app.js` → **`SyntaxError: Unexpected token =>`** (linha 11) → 0 cartões;
  - teclas do comando real (via HA `webostv.button`): DOWN → keydown com `key`
    indefinido e `keyCode` **40**; UP → **38**; ENTER → **13** — exatamente o que o
    `tv.js` prevê (`CODS` 37–40 e Enter 13 sem `e.key`);
  - com o `avisoBrowserAntigo()` já carregado, o probe passou a reportar `aviso: true`
    (`cartoes: 0`, foco no body) — o ecrã mostra o aviso em vez do esqueleto vazio.

## QA (real)

| Passo | Comando | Resultado |
| --- | --- | --- |
| Testes do modo TV (finais, com axe e aviso) | `npx playwright test tests/tv.spec.ts --project=desktop --reporter=list` | **11 passed** (13,0 s) |
| Suite completa (3 viewports + TV) | `npx playwright test --reporter=list` | **722 passed, 1 failed, 18 skipped** (36,2 min) — 741 listados à data (9 do modo TV, antes do teste de axe); a falha foi `[mobile] companhia » jogo completo com 4 jogadores` a fechar o contexto (`browserContext.close: ENOENT … traces/screencast/…jpeg`), artefacto do trace e não da app |
| Falha repetida isolada | `npx playwright test tests/companhia.spec.ts --project=mobile -g 'jogo completo com 4 jogadores' --reporter=list` | **1 passed** (24,3 s) |
| TV real — abrir no browser | HA `webostv.command` `system.launcher/open` → `http://192.168.1.10:4174/?tv=1` (probe local) | abriu no browser da LG; probe recebeu `abriu` (Chrome/38.0.2125.122, 1920×909) e `erro-js` (`Unexpected token =>`, `app.js` linha 11) |
| TV real — teclas do comando | HA `webostv.button` DOWN, UP, ENTER | keydown com `key` indefinido; `keyCode` 40, 38, 13 |
| TV real — aviso | reload `?tv=1&r=3` com o `tv.js` novo | probe `aviso: true`, `cartoes: 0`, `ativo: body` |
| Contagem total | `npx playwright test --list` | **747 tests in 21 files** (249 por projeto; os 11 do modo TV só passam no desktop) |
| Capturas do modo TV | `BASE=http://127.0.0.1:4173 node scripts/shots-tv.mjs docs/audit` | `sem erros de consola nem pedidos falhados (modo TV)` — 26 PNG |
| Cópia Android | `python3 android-app/tool/sync_web_assets.py` / `--check` | 1.ª volta: 1 copiado + 4 atualizados; 2.ª volta (aviso): 1 atualizado (`tv.js`); **OK** 14 318 ficheiros |
| axe (todos os relatórios) | `python3` sobre `docs/audit/axe-playwright-*.json` | **116 relatórios, 0 violações** (114 + `tv-home` e `tv-jogo`) |
| Sem scroll nos ecrãs extra | script pontual (início, modo, companhia 4, escolha 4, jogo, menu, fim, dueloFim) | `scrollWidth=innerWidth`, `scrollHeight=innerHeight` nos 2 tamanhos |

## Ficheiros

- `assets/tv.js` (novo), `assets/app.js`, `assets/app.css`, `index.html`, `sw.js`
- `tests/tv.spec.ts` (novo), `tests/pwa.spec.ts`
- `scripts/shots-tv.mjs` (novo)
- `android-app/assets/web/` (cópia sincronizada)
- `README.md`, `docs/audit/jgp-53-modo-tv.md`, `docs/audit/sabichao-tv-*.png`,
  `docs/audit/axe-playwright-*.json` (regerados pela suite)

## Commits e pendências

- Commit local em `main`, sem `git push` (o Rogério aprova o push/deploy à parte).
- Segundo commit: `avisoBrowserAntigo` em `assets/tv.js` + teste 11 + evidência da TV real
  (README e este doc).
- Pendências: rebuild do APK Android para embutir o web novo; `git push`/deploy; numa TV
  compatível (Chromium 88+) o modo TV corre inteiro — na LG 2017 pelo caminho legado
  (**JGP-54**).
