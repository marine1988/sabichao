# JGP-51 — Entrada: apresentação breve sem nomes; escolher jogadores só ao abrir o jogo

**Veredito:** FEITO — a primeira utilização passou a mostrar só uma **apresentação curta**
(«Olá! Sou o Sabichão» + «Começar»), sem perguntas nem nomes; os nomes pedem-se ao abrir um
jogo (sozinho: 1 jogador ou novo; companhia: 2 a 4, com campo para escrever nomes novos ali
mesmo). `ONBKEY` passou para `sabichao-onb-v2`, os rótulos por omissão são «Jogador N» /
«Player N», `sw.js` `sabichao-v28`, testes/README/capturas/axe atualizados.

## O que mudou

- **Apresentação de entrada** (`index.html` `#onboarding`, `assets/app.js`):
  - um só ecrã: `#onbTitulo` («Olá! Sou o Sabichão»), `#onbSub` («Escolhe um jogo e diz-me
    quem vai jogar. Não é preciso conta e nada sai deste aparelho.») e `#onbComecar`
    («Começar»); sem `input`, sem passos, sem «Saltar»;
  - `abrirOnb()`/`onbComecar()` substituem `renderOnb()`/`aplicarOnb()`/`onbSaltar()`; o
    foco entra em «Começar» e o `Enter` leva ao início; `#vivo` anuncia a apresentação e
    depois `onbPronto` («Está tudo pronto! Bons jogos.»);
  - **marca**: `ONBKEY = 'sabichao-onb-v2'`, `ONBKEY_V1 = 'sabichao-onb-v1'`. Quem já tinha
    concluído o questionário antigo **não vê** a apresentação (`lerOnb()` migra v1 → v2);
    quem nunca viu (aparelho novo, `localStorage` limpo) vê-a uma vez;
  - `def()` fica com **1 jogador por omissão** (`fixP({},0)`: nome vazio, sexo `m`, faixa
    `5-6`, nível 1), guardado no `save()` do «Começar»; `onbComecar` não cria mais ninguém.
- **Escolha de quem joga ao abrir o jogo** (`assets/app.js`, `index.html`, `assets/app.css`):
  - `#modo` mantém-se como ecrã de modo com **dois botões** (`Sozinho`, `Com companhia`) +
    `Voltar` — a terceira opção explícita pedida no cartão;
  - **Sozinho** → `chooseGame()` abre **sempre** `#escolha` (já não salta com 1 jogador):
    lista de jogadores guardados (`#jogadores`) + `<form id="escolhaNovo">` com
    `#escolhaNome` (`placeholder` «Nome do jogador», `maxlength=12`) e `#escolhaAdd`
    («Adicionar e jogar», desativado enquanto o campo está vazio); `#escolhaSub` explica
    («Escolhe um jogador ou cria um novo.»);
  - **Com companhia** → `openQuem()` abre `#companhia` com os guardados selecionados (2 a 4)
    e `<form id="quemNovo">` (`#quemNome` + `#quemAdd` «Adicionar jogador»); o jogador novo
    fica logo escolhido e com o foco; o campo desaparece com 4 guardados; com 1 jogador o
    `#quemComecar` fica desativado e a voz/`#vivo` dizem o aviso novo;
  - `novoJogadorNoPicker(nome)` (partilhado pelos dois ecrãs): valida o nome (trim + 12
    letras), **dá nome ao jogador por omissão sem nome** (`Jogador 1`) em vez de criar um
    duplicado, ou acrescenta um novo até 4, e grava; nomes são sempre texto (sem HTML);
  - `fecharPais()` atualiza a seleção de `QUEM` com `S.players.slice(0,4)`.
- **Nomes por omissão** (`assets/app.js`):
  - `P.ui.jogador(n)` = «Jogador N» / «Player N» (substitui `crianca()`); `nomeJ` usa-o;
  - `sexJ` só é `f` quando há nome **e** `sexo==='f'` — os nomes por omissão são masculinos
    («Vez do Jogador 1», «O Jogador 1 ganhou!»);
  - `fixP` limpa rótulos automáticos `Jogador|Player|Criança|Child 1..10`;
  - `contaQuem` passou a «Jogador: N» / «Player: N»;
  - `compAdd`/`duelFaltam` antigos atualizados («Escreve o nome de outro jogador e toca em
    «Adicionar jogador»» / «Type another player’s name and tap “Add player”»).
- **Textos PT/EN** (`ui`, `ui` EN): `onbTitulo`, `onbSub`, `onbComecar`, `onbPronto`,
  `jogador`, `faixaDe`, `pickNome`, `pickNomeAria`, `soloAdd`, `soloSub`, `duelFaltam`.
- **Service worker** (`sw.js`): `CACHE` `sabichao-v27` → **`sabichao-v28`**.
- **Áudio** (`tools/audio/build_inventory.mjs`, `docs/audio.md`): os passos do questionário
  antigo e o aviso antigo de companhia ficam em `A_fixas` como **legado** (as frases já
  existem nos MP3/manifests PT/EN); `phrases_pt.json`/`phrases_en.json` ficam **iguais**
  (`--check` OK). A apresentação (`onbSub`) e o aviso novo caem no TTS (fora do inventário).
- **Testes**:
  - `tests/onboarding.spec.ts` reescrito para o fluxo novo (11 testes): apresentação sem
    perguntas nem inputs, marca v2 e migração v1→v2, sozinho com 1 jogador por omissão →
    nome novo → segunda visita com 2 jogadores, companhia 1→2→3→4 e campo a desaparecer,
    12 letras/acentos/HTML como texto, teclado, PT/EN (apresentação + escolha sozinho e
    companhia), painel dos pais com «Jogador 1» e 1 jogador, `completarOnb(n)` para 1–4;
  - `tests/helpers.ts`: `ONB_KEY='sabichao-onb-v2'`, `ONB_KEY_V1`, `startGame()` passa
    sempre por `#escolha`, `completarOnb()` responde à apresentação e semeia os jogadores
    pedidos (`semearJogadores`), `gotoHome()` marca a apresentação como vista;
  - `tests/companhia.spec.ts` (+1): «Quem joga?» adiciona por nome (não por omissão), achou
    «Jogador N» no masculino, campo «Add player» em EN, histórico do último jogo;
  - `tests/parents.spec.ts`: 1 jogador por omissão, painel com adicionar, «Jogador 1»;
  - `tests/a11y.spec.ts`: apresentação única, escolha de quem joga (sozinho e companhia) e
    «Quem joga?» a 4 (campo fechado) auditados; `tests/revisao.spec.ts` cobre `data-tp`
    (placeholders) e «Player N» em EN; `tests/pwa.spec.ts` `sabichao-v28`;
    `tests/ranking.spec.ts`/`tests/apk-api.spec.ts` passam a esperar 1 jogador por omissão.
- **Capturas e verificação live** (`scripts/shots.mjs`, `scripts/live-check.mjs`):
  `sabichao-onboarding-<viewport>.png` (ecrã único), `sabichao-escolha-<viewport>.png` e
  companhia com o nome escrito no ecrã; as capturas antigas do questionário
  (`sabichao-onboarding-{1,2,3}-*`, `sabichao-onboarding-quatro-{1,2,3}-*`) foram removidas.

## Decisões

- **`#modo` fica como está** (2 botões + Voltar) e a escolha de quem joga passa a integrar
  `#escolha` (sozinho) e `#companhia` (2–4) — as três opções explícitas do cartão.
- **Quem nunca viu o questionário (v1) vê a apresentação uma vez**: é a primeira utilização
  do aparelho; a marca fica em `sabichao-onb-v2`.
- **Escrever um nome no ecrã de escolha guarda o jogador** (até 4), porque é assim que ele
  fica disponível das próximas vezes; o JGP-52 (4 de sistema + extras até 10 por sessão)
  acrescenta os extras que jogam mas não ficam guardados.
- **1 jogador por omissão sem nome** aparece como «Jogador 1» (masculino, nível 1, faixa
  5–6 no painel dos pais); idade/menino-menina continuam editáveis nos pais.

## QA (real)

| Passo | Comando | Resultado |
| --- | --- | --- |
| Testes novos de entrada | `env -u PYTHONPATH npx playwright test tests/onboarding.spec.ts` | **33 passed** (11×3, 35,5 s) |
| Companhia (desktop) | `env -u PYTHONPATH npx playwright test tests/companhia.spec.ts --project=desktop` | **44 passed** |
| Suite completa | `env -u PYTHONPATH npm test` | **686 passed, 10 failed** (42,6 min, exit 1) — as 10 falhas eram expectativas antigas (`[null, null]` em `apk-api`/`ranking` com 1 jogador por omissão) e `sabichao-v27` em `pwa`, já corrigidas no decorrer da corrida |
| Specs corrigidos (3 viewports) | `env -u PYTHONPATH npx playwright test tests/apk-api.spec.ts tests/pwa.spec.ts tests/ranking.spec.ts` | **48 passed** (47,6 s) |
| Bater Palmas (desktop, flake) | `env -u PYTHONPATH npx playwright test tests/palmas.spec.ts --project=desktop` | **7 passed** (29,9 s) — a falha na suite completa foi timing da ronda («Pão» → ronda seguinte já à vista), não regressão |
| axe | `python3 -c "…"` sobre `docs/audit/axe-playwright-*.json` | **114 relatórios, 0 com violações** (`onb` + `escolha` novos; 18 relatórios antigos do questionário apagados) |
| Capturas | `env -u PYTHONPATH BASE=http://127.0.0.1:4173 node scripts/shots.mjs docs/audit` | `sem erros de consola nem pedidos falhados`; `sabichao-onboarding-*`, `sabichao-escolha-*`, `sabichao-companhia-*` novos nos 3 viewports |
| Inventário de áudio | `node tools/audio/build_inventory.mjs --check` | **OK** (reproduz `phrases_pt.json` e `phrases_en.json`; bibliotecas intactas) |

## Ficheiros

- `assets/app.js`, `assets/app.css`, `index.html`, `sw.js`
- `tests/onboarding.spec.ts`, `tests/helpers.ts`, `tests/companhia.spec.ts`,
  `tests/parents.spec.ts`, `tests/a11y.spec.ts`, `tests/revisao.spec.ts`,
  `tests/audio.spec.ts`, `tests/pwa.spec.ts`, `tests/ranking.spec.ts`,
  `tests/apk-api.spec.ts`
- `tools/audio/build_inventory.mjs`, `docs/audio.md`
- `scripts/shots.mjs`, `scripts/live-check.mjs`
- `README.md`, `docs/audit/jgp-51-entrada.md`, `docs/audit/*.png`, `docs/audit/axe-playwright-*.json`

## Commits e pendências

- Commit local em `main` (sem `git push`; o Rogério aprova o push à parte).
- Pendências: JGP-52 (`t_a72f903d`) — jogadores de sistema + extras até 10 por sessão;
  rebuild do APK Android para embutir o web novo (card próprio); `git push`.
