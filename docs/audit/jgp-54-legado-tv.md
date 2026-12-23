# JGP-54 — Caminho legado (Chromium 38 / webOS 3.5): o Sabichão na LG 55UJ620V-ZA

**Veredito:** FEITO — a LG da sala (55UJ620V-ZA, webOS 3.5, firmware 06.10.75, browser
**Chromium 38.0.2125.122**) passou a correr o jogo **sem instalar nada**, com o comando
original: o `index.html` escolhe sozinho um caminho legado (`assets/legacy/`: o mesmo
`app.js` transpilado para ES5 por Babel + core-js + whatwg-fetch + regenerator + um
`shim.js` e um `legacy.css` escritos à mão) com os 14 jogos, PT/EN, voz da biblioteca de
MP3 e a navegação espacial do `tv.js`. Verificado em Chromium moderno com `?legado=1`
(8 testes novos, axe incluído) e **na TV real** com teclas enviadas pelo HA
(`webostv.button`): início → modo → escolha → jogo «Juntar Letras» só com direita + OK.

## O que mudou

- **`index.html`**: carregador ES5 no `<head>` (substitui o `<link>` fixo do `app.css`) e
  no fim um `document.write` do `app.js` moderno ou do legado conforme
  `window.SAB_MODERNO`. Critério de moderno: `CSS.supports('color','var(--x)')` +
  `CSS.supports('aspect-ratio','1/1')` + `'noModule' in HTMLScriptElement.prototype` +
  `Promise` + `Symbol`. `?legado=1` força o legado, `?legado=0` força o moderno. No
  legado carrega por esta ordem: `legacy.css`; `core-js.js`; `fetch.js` (só se não houver
  `fetch` — no APK o shim de API injetado fica); `shim.js`; `regenerator.js`; e no fim
  `assets/legacy/app.js`. O `assets/tv.js` é o mesmo para os dois caminhos.
- **`assets/legacy/`** (668 KB no total):
  | ficheiro | bytes | origem |
  | --- | ---: | --- |
  | `app.js` | 250 495 | **gerado**: `assets/app.js` + Babel `@babel/preset-env` (target `chrome 38`), `async/await` → regenerator |
  | `core-js.js` | 334 355 | **gerado**: `core-js-bundle/minified.js` (Promise, Map/Set, Symbol, Array.from, Object.assign, includes, padStart, Array/String, NodeList.forEach, URLSearchParams…) |
  | `fetch.js` | 19 815 | **gerado**: `whatwg-fetch` UMD (fetch/XHR para Chrome 38) |
  | `regenerator.js` | 25 307 | **gerado**: `regenerator-runtime/runtime.js` |
  | `shim.js` | 6 238 | à mão, ES5: `Element.append/prepend`; `closest`/`matches`; `classList.toggle(t,force)`; eventos `pointer*`→`mouse*`; `scrollIntoView({…})`→booleano; `<use href>`→`xlink:href` (MutationObserver + DOMContentLoaded); `KeyboardEvent.key` a partir de `keyCode` (13→Enter, 27→Escape, 9→Tab, 32→' ', 37–40→Arrow*, letras/dígitos) |
  | `legacy.css` | 31 485 | à mão: layout só com flexbox (sem `gap`), percentagens, `vmin`/`calc()`, gradientes simples; tema índigo fixo; **sem** `var()`, grid, `clamp/min/max`, `aspect-ratio`, `inset`, `place-items`, `:focus-visible`, `text-wrap`, `cqw` |
- **`tools/legacy/`**: `package.json` + `package-lock.json` (+ `node_modules` ignorado),
  `build.mjs` (Babel + cópia dos vendor para `assets/legacy/`), `verify.mjs` (acorn
  `ecmaVersion: 5` sobre os 5 JS; marcadores do app; regex de proibições no CSS; falha com
  código 1). `npm install && npm run build && npm run verify`.
- **`sw.js`**: `CACHE` `sabichao-v30` → **`sabichao-v31`**; os 6 ficheiros de
  `assets/legacy/` entram nos `ASSETS` (offline do caminho moderno; o Chrome 38 não tem
  service worker).
- **`tests/legado.spec.ts`** (novo, 8 testes, só projeto `desktop`, `?legado=1`):
  1. carregador: `?legado=1` usa `legacy.css` + `legacy/app.js` (sem `app.css`/`app.js`);
     `?legado=0` fica no moderno;
  2. + 3. início legado a 1920×909 e 1280×720: 14 cartões em 2 linhas de 7, foco no 1.º,
     sem scroll, letras ≥18/50 px, anel de foco sólido ≥4 px;
  4. os 14 jogos + ecrãs sem scroll e sem elementos fora do ecrã (1920×909 e 1280×720);
  5. ronda inteira de Formas só com setas + OK no app transpilado (async/await);
  6. **simulação Chrome 38**: apaga `fetch`, `Promise`, `Symbol`, `Map`, `Set`,
     `Array.from`, `Object.assign`, `Element.append/prepend/closest/matches`,
     `NodeList.forEach`, `String/Array.includes` e `KeyboardEvent.key` antes da página;
     confirma que os polyfills os repõem, que `<use>` ganhou `xlink:href`, e que o jogo
     arranca (escolha → jogo com foco na 1.ª carta);
  7. `node tools/legacy/verify.mjs` → «verificação legada OK»;
  8. axe (`wcag2a/2aa/21a/21aa`) no início e numa ronda legado: **0 violações** →
     `docs/audit/axe-playwright-legado-home-desktop.json` e `…-legado-jogo-desktop.json`.
- **`tests/pwa.spec.ts`**: `CACHE` esperado `sabichao-v31`.
- **`scripts/shots-legado.mjs`** (novo): 30 capturas `docs/audit/sabichao-legado-*.png`
  (onboarding, início, início com foco na 2.ª linha, modo, escolha, menu, os 14 jogos a
  1920×909 — a 1280×720 só os ecrãs-base, Formas e Memória); sem erros de consola.
- **`android-app/`**: `python3 android-app/tool/sync_web_assets.py` — 6 copiados
  (`assets/legacy/*`) + 2 atualizados (`index.html`, `sw.js`); `--check` OK (14 324
  ficheiros, 248 662 012 B). O teste Dart de referências do `index.html` também passa
  (14 refs, nenhuma em falta).
- **`README.md`**: secção «Caminho legado: TVs antigas (Chromium 38 / webOS 3.5)»,
  parágrafo do modo TV atualizado, estrutura e contagens.

## Decisões

- **Transpilar o mesmo `app.js`** em vez de reescrever o jogo: a lógica (14 jogos, voz,
  i18n, progresso, `voltarEcra`) fica igual; só o CSS e os polyfills são novos.
- **`legacy.css` à mão e não gerado**: as variáveis CSS do tema são escritas em runtime
  pelo `tema()` (`--noite`, `--colina1/2`, `--acento` por jogo) e o grid/clamp não têm
  polyfill utilizável no Chrome 38; um tema fixo (noite índigo) e layout flexbox simples
  cobrem todos os ecrãs sem reescrever `app.js`. O custo é perder o tingir por jogo, as
  animações e os `--tam/--a` dinâmicos.
- **`shim.js` para os buracos do motor**: o que core-js não cobre (DOM: `append`,
  `closest`, `pointer*`, `<use href>` SVG2, `KeyboardEvent.key`) fica num ficheiro ES5
  curto e verificável. O `KeyboardEvent.key` é o que faz o comando funcionar no código
  moderno (o `tv.js` e o `segura()` do botão do nível usam `e.key`; o webOS só manda
  `keyCode`).
- **`fetch.js` só se não houver `fetch`**: no APK Android o `api_shim.js` injeta um
  `fetch` próprio; não é para substituir.
- **Service worker**: Chrome 38 não tem (`navigator.serviceWorker` é Chrome 40+); no
  legado não há cache offline — precisa de rede (Wi-Fi/Ethernet da TV). O `sw.js` do
  moderno ganhou os ficheiros legados no precache porque PWA modernas com `?legado=1`
  também os podem pedir.

## Limitações conhecidas do caminho legado

- Sem offline (service worker) e sem `manifest` instalável no Chrome 38.
- Tema fixo (noite índigo) — sem a cor de cada jogo; sem animações/transições; fonte
  Trebuchet MS (Chrome 38 não suporta fontes variáveis woff2); `paisinfo` fica escondida;
  ícones/objetos dependem do shim `xlink:href`; `#cenario` decorativo não é desenhado.
- No browser do webOS 3.5 da LG, a tecla **Voltar** do comando chega como **history
  back** do browser (não como `keydown` 461): testado — dentro do jogo («Juntar Letras»,
  hash `#juntar`) voltou ao início pelo `hashchange` → `route()` → `goHome()` (foco no
  1.º cartão). Não faz o «um ecrã para trás» passo-a-passo que o `BrowserBack` 461 daria;
  para os pais chega (é o mesmo destino do botão «Voltar» da maioria dos ecrãs).
- Regenerar a build exige `cd tools/legacy && npm install` (rede) — os ficheiros
  gerados estão commitados em `assets/legacy/`.

## QA (real)

| Passo | Comando | Resultado |
| --- | --- | --- |
| Build legada | `cd tools/legacy && node build.mjs` | app.js 250 495 · core-js.js 334 355 · fetch.js 19 815 · regenerator.js 25 307 bytes (+ shim.js 6 238 e legacy.css 31 485 à mão = 667 695 B) |
| Verificação ES5/CSS | `node tools/legacy/verify.mjs` | **verificação legada OK** — os 5 JS fazem parse como ES5 (acorn); `legacy.css` sem var()/grid/clamp/min/max/aspect-ratio/inset/place-items/gap/focus-visible/text-wrap/cqw |
| Testes do caminho legado | `npx playwright test tests/legado.spec.ts --project=desktop --reporter=list` | **8 passed** (9,2 s) |
| Testes do modo TV (regressão) | `npx playwright test tests/tv.spec.ts --project=desktop --reporter=list` | **11 passed** (o aviso de browser antigo continua a passar quando o `app.js` é bloqueado) |
| Subconjunto rápido (desktop) | `npx playwright test tests/pwa.spec.ts tests/smoke.spec.ts tests/revisao.spec.ts tests/i18n.spec.ts tests/onboarding.spec.ts tests/tv.spec.ts tests/legado.spec.ts --project=desktop` | **56 passed** (53,4 s) |
| Suite completa | `npx playwright test --reporter=list` | **733 passaram, 38 saltaram, 0 falharam** (38,8 min; os 38 = 19 testes só-desktop × 2 projetos mobile/tablet; `companhia` é o ficheiro lento, 6,3 min). |
| Contagem | `npx playwright test --list` | **771 tests in 22 files** (257 por projeto; 11 do modo TV + 8 do legado só passam no desktop) |
| axe | python sobre `docs/audit/axe-playwright-*.json` | **118 relatórios, 0 violações** (114 + tv-home/tv-jogo + legado-home/legado-jogo) |
| Capturas legado | `BASE=http://127.0.0.1:4173 node scripts/shots-legado.mjs docs/audit` | `sem erros de consola (caminho legado)` — 30 PNG |
| Cópia Android | `python3 android-app/tool/sync_web_assets.py` / `--check` | 6 copiados + 2 atualizados; **OK** 14 324 ficheiros, 248 662 012 B |
| **TV real** — abrir | HA `webostv.command` `system.launcher/open` → `http://192.168.1.10:4174/?tv=1&r=5` (página local com probe) | browser da LG carregou: UA `… NetCast … Chrome/38.0.2125.122 … SmartTV/7.5`, janela **1920×909** |
| **TV real** — legado | probe `estado[load]` | `moderno:false`, `html:" legado"`, `body:"tv em-onb"`, `TV:true`, `tvOn:true`, `cartoes:14`, `ecra:"onboarding"`, `ativo:"onbComecar"`, `xlink:"#mocho"`, `sh:909/ih:909` (cabe!), `app:"function"`; pediu `legacy.css`, `core-js.js`, `fetch.js`, `shim.js`, `regenerator.js`, `tv.js`, `app.js` (200); **0 `erro-js`** |
| **TV real** — comando | HA `webostv.button`: `ENTER` → `RIGHT` → `ENTER` → `ENTER` → `ENTER` | teclas com `key:'Enter'` code 13 e `key:'ArrowRight'` code 39 (getter do shim); estados: concluiu onboarding → `inicio` (14 cartões, foco `jogador`) → `modo` (`modoSozinho`) → `escolha` (`jogador`) → `jogo` «Juntar Letras» (`carta peca`, `opcoes:2`, `cena:1`) |
| **TV real** — voz | log do servidor durante o jogo | `manifest.comum.json`, MP3 `42b3…` (onboarding), `manifest.juntar.json`, MP3 `31d2…` e `7f2f…` a 200 → biblioteca PT a tocar via `fetch` poliffilled |
| **TV real** — Voltar | HA `webostv.button` `BACK` | chegou como history back (sem `keydown`): hash `#juntar` → rota → `goHome` → estado `ecra:"inicio"`, foco `jogador` |

## Ficheiros

- `index.html`, `sw.js`, `tests/pwa.spec.ts`
- `assets/legacy/` (novo: `app.js`, `core-js.js`, `fetch.js`, `regenerator.js`, `shim.js`, `legacy.css`)
- `tools/legacy/` (novo: `package.json`, `package-lock.json`, `build.mjs`, `verify.mjs`; `node_modules` ignorado)
- `tests/legado.spec.ts` (novo), `scripts/shots-legado.mjs` (novo)
- `android-app/assets/web/` (cópia sincronizada)
- `README.md`, `docs/audit/jgp-54-legado-tv.md`, `docs/audit/sabichao-legado-*.png`,
  `docs/audit/axe-playwright-legado-*.json`, `docs/audit/axe-playwright-*.json` (regerados)

## Commits e pendências

- Push + deploy em 2026-12-23 (`0eff3d6a`, run 51447448595): ver
  `docs/audit/deploy-jgp-53-54-2026-12-23.md`.
- Pendências: rebuild do APK Android para embutir o web novo (inclui
  `assets/legacy/`); testar noutra TV/box com browser antigo se aparecer.
