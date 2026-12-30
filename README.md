# Sabichão

**Jogos para miúdos curiosos.** Dezoito minijogos educativos em português para crianças
dos **3 aos 7 anos**. Corre no browser, funciona **offline** e instala-se como app
(PWA) no telemóvel ou no tablet.

Minijogos: **Caça às Letras**, **Juntar Letras**, **Contar**, **Encontrar Números**,
**Mais ou Menos**, **Somar**, **Memória**, **Formas**, **Bater Palmas**, **Começa Por…**,
**Rimar**, **Lê e Escolhe**, **Pontinhos** e **Qual Falta?**. Cada jogo abre primeiro um
ecrã de modo: **sozinho** ou **com companhia** (2 a 4 jogadores, por turnos). Na
primeira utilização a app mostra só uma **apresentação curta** — sem perguntas nem
nomes: os nomes (e as idades, no painel dos pais) pedem-se **ao abrir um jogo** — sem
contas e sem servidor. Tem voz (síntese de fala
do próprio browser), dois idiomas (PT/EN, com o idioma do browser como ponto de partida e
a escolha nas definições), painel dos pais (roda dentada no topo do ecrã inicial, com uma
conta de adulto à entrada) com idioma, jogadores, níveis, letras, voz, áudio (biblioteca
gravada ou voz do aparelho, velocidade da fala normal/devagar e botão de silenciar) e número de
rondas, e vários jogadores no mesmo aparelho.

Os seis jogos de apoio à aprendizagem da Fase 1 (Bater Palmas, Começa Por…, Rimar,
Lê e Escolhe, Pontinhos e Qual Falta?) seguem o plano e as ideias de
[`docs/ideias-jogos-apoio-aprendizagem.md`](docs/ideias-jogos-apoio-aprendizagem.md).

## Identidade

| | |
| --- | --- |
| Nome | **Sabichão** |
| Lema | *Jogos para miúdos curiosos* |
| Mascote | um mocho — `#mocho` em `index.html`, ícone em `assets/favicon.svg` |
| Tema | noite cósmica: céu índigo `#1B2A4A`, estrelas, lua e colinas escuras |
| Paleta | índigo `#1B2A4A` · teal `#2EC4B6` · amarelo quente `#FFD479` · coral `#FF8A6B` |
| Tipos de letra | **Baloo 2** (títulos) e **Nunito** (texto e letras), locais |

O nome e o lema vivem em duas constantes no topo de `assets/app.js`
(`APP_NAME`, `APP_TAGLINE`): o título do documento, o `<h1>`, as meta tags de
partilha e o lema do ecrã inicial vêm de lá. Para mudar de nome outra vez, é só
mexer nessas linhas e no `manifest.webmanifest` (que o browser lê antes de o
JavaScript correr).

Cada jogo tinge a noite da sua cor: a lista `cor` em `GAMES` (`assets/app.js`) tem
`[céu, colina da frente, colina de trás, acento]` e a função `tema()` aplica-a.

## Como correr

```bash
python3 -m http.server 4173
```

Abrir <http://localhost:4173>. (Ou `python3 scripts/serve.py 4173 .`, o mesmo
servidor em multi-thread usado para gerar as capturas.)

Não é preciso build nem dependências: é HTML, CSS e JavaScript simples. O service
worker só se regista por `http(s)`; abrir o `index.html` diretamente por `file://`
também funciona, mas sem instalação como app.

## Televisão: ecrã grande com o comando (modo TV)

O Sabichão também funciona na TV, no browser que a TV já traz, com o **comando original**
(setas, OK e Voltar) — **sem instalar nada**. O modo TV liga-se sozinho quando o aparelho
é uma TV (user-agent de TV num ecrã grande, ou ecrã grande sem rato nem toque); para forçar
noutro aparelho basta abrir `…/?tv=1` (`?tv=0` desliga).

O que muda:

- **Início**: os dezoito cartões ficam em **duas linhas de sete**, maiores, e a lista para
  pais sai do ecrã inicial (vive no painel dos pais); por baixo aparece uma dica curta do
  comando («Usa as setas do comando para escolher, OK para entrar e Voltar para sair.»).
- **Letras, cartas e botões maiores** em todos os jogos (títulos, perguntas, cartas de
  resposta, cartões do placar, painéis), sem scroll nem cortes a 1920×1080 e a 1280×720.
- **Foco bem visível**: anel dourado de 5 px com halo escuro (`:focus` e não
  `:focus-visible`, porque browsers de TV mais antigos não conhecem `:focus-visible`) e o
  cartão focado cresce ligeiramente.
- **Navegação espacial** (`assets/tv.js`): as setas do comando movem o foco para o
  controlo mais próximo na direção (geometria real — funciona em grelhas, linhas e
  colunas); **OK/Enter** é o clique nativo do botão focado. Num `<select>`, cima/baixo
  mudam o valor e esquerda/direita saem dele; num campo de texto, esquerda/direita são do
  cursor e cima/baixo saem para o controlo vizinho.
- **Voltar** (BrowserBack do webOS — código 461 —, 10009 do Tizen, `Escape`, `Backspace`
  fora de campos de texto) faz o mesmo que os botões «Voltar»/«casa» à vista: fecha o
  diálogo aberto ou sobe um ecrã (jogo → menu do jogo → início; modo → início;
  companhia → modo; etc.).
- **Foco automático**: ao entrar num ecrã o foco vai para o primeiro controlo útil
  (1.º cartão no início, «Sozinho» no modo, 1.º jogador em quem joga, 1.ª carta de
  resposta em cada ronda); se o foco se perder (a peça tocada desapareceu), a seta ou o OK
  seguintes reencostam-no.
- **TVs antigas (Chromium 38 / webOS 3.5)**: o `index.html` escolhe sozinho o **caminho
  legado** (`assets/legacy/`: o mesmo `app.js` transpilado para ES5 + polyfills + um CSS
  simples sem variáveis/grid/`clamp`) — é o que corre na LG 55UJ620V-ZA de 2017; ver
  «Caminho legado» abaixo. Se nem o legado arrancar, o `tv.js` (ES5) mostra um aviso
  legível («O browser desta TV é demasiado antigo») em vez de um ecrã vazio.

Funciona em browsers de TV com motor Chromium recente (2022/2023 para cima: webOS 22/23+,
Tizen recente, Chrome atualizado em Android TV/Fire TV; em ecrãs grandes de 1920×1080 ou
1280×720) e, nas antigas, pelo caminho legado (confirmado na LG 55UJ620V-ZA / webOS 3.5 /
Chromium 38 a 22–23/Dez, com o comando real: setas/OK chegam como `keyCode` 39–40/13 sem
`e.key` e o `shim.js` reconstrói `e.key`). Ver `docs/audit/jgp-53-modo-tv.md` e
`docs/audit/jgp-54-legado-tv.md`.

Testes do modo TV (só no projeto desktop, com viewport de TV):

```bash
npx playwright test tests/tv.spec.ts --project=desktop --reporter=list
```

Cobrem: deteção (`?tv=1`, `?tv=0`, UA de TV em ecrã grande e em ecrã pequeno); o início em
duas linhas de sete sem scroll e com foco visível a 1920×1080 e 1280×720; os 18 jogos sem
scroll nem corte nos dois tamanhos; setas + OK do início até à 1.ª resposta; uma ronda
inteira só com o comando (Formas) com a ronda seguinte já focada; as teclas Voltar
(BrowserBack 461, Tizen 10009, Escape) e os diálogos; e todos os controlos de cada ecrã
alcançáveis só com as setas (início 16, modo 3, escolha 3, jogo, painel do nível, painel
dos pais 73), mais selects e campos de texto no painel dos pais; o aviso quando o
`app.js` não arranca (rota bloqueada: em vez de ecrã vazio); e axe sem violações no
início e numa ronda em modo TV.

Capturas: `docs/audit/sabichao-tv-*.png` (início, modo, jogo Formas/Memória e painel).

## Caminho legado: TVs antigas (Chromium 38 / webOS 3.5)

O browser da LG 55UJ620V-ZA (webOS 3.5, firmware 06.10.75) é de 2014: **Chromium
38.0.2125.122**, só ES5, sem variáveis CSS (49), grid (57), `clamp()` (79) ou
`aspect-ratio` (88). Para o jogo funcionar aí **sem instalar nada** (JGP-54), o
`index.html` tem um carregador mínimo em ES5 que escolhe o caminho:

- **moderno** (o de sempre: `assets/app.css` + `assets/app.js`), quando `CSS.supports`
  confirma variáveis CSS e `aspect-ratio` e há `noModule`, `Promise` e `Symbol`;
- **legado**, nos outros: `assets/legacy/legacy.css` + `core-js.js` (polyfills) +
  `fetch.js` (só se não houver `fetch`) + `shim.js` + `regenerator.js` + `app.js`
  (o **mesmo** `assets/app.js` passado por Babel para ES5, com `async`/`await`
  compilado para regenerator).
- `?legado=1` força o legado e `?legado=0` força o moderno (usados nos testes).

O que o legado tem: os 18 jogos com toda a lógica (é o mesmo código transpilado), PT/EN,
progresso no `localStorage`, voz pela biblioteca de MP3 (os *manifests* chegam pelo
`fetch` poliffilled; confirmado na TV: `manifest.juntar.json` e MP3 a 200), navegação
espacial e foco do `tv.js`, e o mesmo `voltarEcra`. O `shim.js` (ES5, escrito à mão) repõe
o que o Chrome 38 não tem: `Element.append/prepend`, `closest/matches`,
`classList.toggle(t, force)`, eventos `pointer*`→`mouse*`, `scrollIntoView({…})`→booleano,
`<use href>`→`xlink:href` (o SVG2 não existe; sem isto não apareciam desenhos) e
`KeyboardEvent.key` a partir de `e.keyCode` (o comando só manda códigos: 40/38/13).
O que **não** tem: service worker (Chrome 38 não tem — offline fica só no moderno), tema
por jogo (fica a noite índigo fixa), animações e floreados visuais do `app.css`.

Build e verificação (código gerado commitado em `assets/legacy/`):

```bash
cd tools/legacy && npm install && npm run build   # Babel → assets/legacy/app.js + core-js/fetch/regenerator
npm run verify                                     # acorn ES5 no JS + sem var()/grid/clamp no legacy.css
```

`legacy.css` e `shim.js` são escritos à mão (em `assets/legacy/`), não gerados. Testes
(`tests/legado.spec.ts`, 8, só no projeto desktop, com `?legado=1`):

```bash
npx playwright test tests/legado.spec.ts --project=desktop --reporter=list
```

Cobrem: o carregador (`?legado=1` vs `?legado=0`); o início em 2 linhas de 7 sem scroll a
1920×909 (janela útil da LG) e 1280×720; os 18 jogos + ecrãs sem scroll nem elementos
fora; uma ronda inteira de Formas com setas+OK no app transpilado; uma **simulação Chrome
38** (apaga `Promise`/`Symbol`/`Map`/`Set`/`fetch`/`Array.from`/`Object.assign`/`append`/
`closest`/`NodeList.forEach`/`includes`/`key` antes da página e confirma que os polyfills
os repõem, `xlink:href` nos `<use>` e o jogo arranca); o `verify` da build; e axe sem
violações no início e numa ronda (relatórios `axe-playwright-legado-*.json`).

**Na TV real (LG 55UJ620V-ZA, 23/Dez 01:33):** o browser carregou o caminho legado
(`html.legado`, `SAB_MODERNO=false`), 14 cartões, `xlink:"#mocho"`, sem erros de JS; o
comando original (via `webostv.button` no HA) levou o jogo do teste de fumo: ENTER no
«Começar» → início; → direita, ENTER → modo → ENTER → escolha → ENTER → jogo «Juntar
Letras» (2 peças, foco na 1.ª) — com `e.key` reconstruído pelo shim (`ArrowRight`/`Enter`).
O Voltar do comando nesse browser chega como **history back** (não como keydown 461):
saiu do jogo para o início pelo hash (`#juntar` → rota → `goHome`). Capturas em
`docs/audit/sabichao-legado-*.png`; pormenores em `docs/audit/jgp-54-legado-tv.md`.

## App Android

Há uma app Android nativa em **Flutter** que embrulha o site num WebView, com os ficheiros
embutidos no APK (incluindo as bibliotecas de áudio PT-PT e EN) e sem rede: voz nativa (`flutter_tts`)
com um shim de `speechSynthesis`, tema índigo, ícone do mocho e botão voltar que não sai da app
por engano. As contas online e o ranking usam a API de produção por HTTPS (um shim de `fetch`
no WebView reescreve `/api/…` para `https://sabichao-jogos.vercel.app`); sem rede mostram o erro
habitual e o jogo continua. O código está em [`android-app/`](android-app/); decisões, build,
instalação, assinatura e limitações em [`docs/android-app.md`](docs/android-app.md). O APK de
sideload fica em `dist/sabichao-android-1.0.9.apk` (fora do git; ~340 MB com as bibliotecas de
áudio PT-PT e EN). Os testes Playwright da web continuam a ser a fonte de verdade dos jogos.

Depois de alterar ficheiros do site, sincronizar a cópia embutida na app Android:

```bash
python3 android-app/tool/sync_web_assets.py          # copia index.html, sw.js, manifest e assets/
python3 android-app/tool/sync_web_assets.py --check  # só verifica (usado nos testes)
```

## Testes

End-to-end com Playwright (chromium) em três viewports: mobile 390×844, tablet
768×1024 e desktop 1440×900. A config serve a própria pasta em 4173 (`webServer`),
por isso os testes correm contra os ficheiros reais, sem build.

```bash
npm install
npx playwright install chromium
npm test
```

**Auditoria de layout** (todos os jogos × todos os níveis × vistas): percorre os 18 jogos, todos
os níveis, em sozinho e a 4 jogadores, em 12 vistas — telemóvel 390×844 e deitado 844×390,
tablet deitado 960×480, 1024×500, 1024×540, 1024×600 e 1280×600, tablet retrato 768×1024 e
768×900, portátil 1366×768, desktop 1440×900 e TV 1920×1080 — e exige que as opções e a cena
caibam no palco, sem sobreposições nem cortes, e botões com alvo ≥ 44 px. Relatório em
`docs/audit/layout/<vista>.json`.

```bash
npx playwright test --config=playwright.qa.config.ts qa/auditoria-layout.spec.ts --reporter=line
# filtros: AUD_JOGOS=letras,ler  AUD_VISTOS=1024x500
```

A suite cobre: fumo (nome, lema, cartões sem idade e sem Duelo, consola limpa), identidade visual
(`--noite`, mocho, tipos de letra carregados), ausência do nome antigo na
interface, os 18 jogos, **entrada** (`tests/onboarding.spec.ts`: apresentação breve sem
perguntas nem nomes, marca `sabichao-onb-v2`, migração de `v1` sem repetir a apresentação,
escolha de quem joga ao abrir o jogo — sozinho e com companhia —, nomes até 12 letras com
acentos e HTML como texto, teclado, PT/EN e painel dos pais com «Jogador N»),
**jogadores de sistema e extras** (`tests/jogadores.spec.ts`: 4 de sistema guardados +
extras até 10, o extra joga em sozinho e em companhia, o seu progresso e histórico não ficam
gravados, desaparece ao voltar ao início, limite aos 10 com aviso e campo fechado, nome
repetido não duplica, editar um jogador de sistema nas definições e extras ausentes do
painel, PT/EN),
**Memória** e **Formas** (`tests/novos-jogos.spec.ts`: pares iguais e diferentes,
volta a virar aos 800 ms, teclado, níveis 1–5, formas rodadas, mesma cor, formas novas,
aviso das formas só uma vez, PT/EN e a
demonstração da lâmpada), os seis jogos de apoio à aprendizagem
(`tests/palmas.spec.ts`, `tests/comeca.spec.ts`, `tests/rimar.spec.ts`,
`tests/ler.spec.ts`, `tests/pontinhos.spec.ts`, `tests/falta.spec.ts`: regras,
níveis, resposta errada e certa, demonstração, PT/EN e teclado), **fluxo jogo → modo
e modo companhia** (`tests/companhia.spec.ts`: ecrã inicial sem etiquetas de idade nem
cartão de Duelo, ecrã de modo só com «Sozinho» e «Com companhia» nos 18 jogos (PT/EN),
«Sozinho» como antes e escolha de quem joga (1 dos guardados ou um novo), companhia 2–4 jogadores por turnos,
arranque com 4 jogadores em cada um dos 13 jogos (cada um ao seu nível, progresso intacto),
jogos completos a 2, 3 e 4 jogadores com ranking e «Jogar outra vez»,
campo **Adicionar jogador** em «Quem joga?» (aberto até 10 no elenco), nomes por omissão «Jogador N»
(«Vez do Jogador 1», «O Jogador 1 ganhou!»),
histórico do último jogo com companhia no painel dos pais,
5 rondas cada, os 13 jogos, Memória com tabuleiro partilhado ao nível mais baixo dos dois,
progresso guardado intacto, PT/EN), **revisão geral** (`tests/revisao.spec.ts`: paridade das
chaves PT/EN, troca PT→EN em início, modo, companhia, jogo, fim e painel dos pais, hash
`#duelo` e hashes desconhecidos a cair no início, demonstração `#ajuda` nos seis jogos
originais), painel dos pais
(roda dentada no topo, conta de adulto certa/errada, foco de volta à roda, jogadores 1–4 com
remover e voltar a adicionar, dificuldade por criança/jogo, letras, voz, áudio da biblioteca
vs voz do aparelho com persistência, rondas, apagar progresso e a regressão de foco/clique),
**conta online** (`tests/parents.spec.ts`: criar conta 201 ligada à criança e persistente,
nome já existe 409, nome curto/longo (campo a 12 + validação local), PIN não numérico, PINs
diferentes, PIN errado 401, bloqueio ao 5.º erro seguido (429 com o PIN certo também travado),
entrar com fusão de níveis nos dois idiomas, sair, apagar com confirmação, sessão expirada no
arranque, conta ligada à criança certa, envio de pontuações com debounce e payload máximo dos
dois idiomas/níveis fixados, PT/EN e estado antigo sem `online` ou inválido), **ranking
público** (`tests/ranking.spec.ts`: botão do topo e `#ranking` direto pelo hash, top 20 com
avatar e valor legível, mudar de jogo, a carregar/vazio/erro/retry, teclado, PT/EN e nomes dos
jogos conforme o idioma, service worker (o `CACHE` atual de `sw.js`, nenhum `/api/` em cache) e a app
offline sem API (continua jogável, 0 erros de consola, ranking e contas com a mensagem de
erro)), **APK Android** (`tests/apk-api.spec.ts`: o shim de `fetch` do WebView injetado como
no APK, pedidos `/api/` só para a API de produção, ranking/contas a funcionar com a API falsa
e, sem rede, erro visível com o jogo a continuar),
biblioteca de áudio PT-PT e EN (`tests/audio.spec.ts`: inventário EN, manifests por jogo e
por idioma, MP3, fallbacks TTS, `quiet()`, cache do service worker, prefetch do jogo,
reprodução offline da cache, velocidade `playbackRate`/`rate`, mudo, troca PT↔EN da
biblioteca sem recarregar e axe em EN), idioma nas definições e por omissão pelo browser
(`tests/i18n.spec.ts`: bandeiras fora do topo e dentro do painel, troca no painel com
foco/scroll/persistência, teclado, browser `en-US` → inglês e `pt-PT`/`fr-FR`/`es-ES` →
português, `?lang` com prioridade), PWA (manifest,
ícones, service worker) e acessibilidade com `@axe-core/playwright` em todos os
viewports.

A suite tem **238 testes por viewport** — **714 no total** com mobile, tablet e
desktop — mais **11 do modo TV** (`tests/tv.spec.ts`) e **8 do caminho legado**
(`tests/legado.spec.ts`), que só correm no projeto desktop (**771 listados**: 733 passam
e esses 19 saltam em mobile/tablet). Suite completa no JGP-54: **733 passaram, 38 saltaram, 0 falharam** (38,8 min; os 38 = 19 testes só-desktop × 2 projetos mobile/tablet; `companhia` é o ficheiro lento, 6,3 min).

O E2E ao vivo contra um deployment de preview (API real e Neon real) vive em
`tests/live-ranking.spec.ts` e tem config próprio, `playwright.live.config.ts` (a suite
local ignora `tests/live-*.spec.ts`):

```bash
PREVIEW_URL=https://<deployment>.vercel.app \
  env -u PYTHONPATH npx playwright test --config playwright.live.config.ts --reporter=list
```

Cria uma conta `qa-e2e-<4>` pela UI, sobe um nível a jogar, confirma o máximo guardado, o
ranking por jogo e geral, o empate pela ordem de chegada, entrar noutro contexto, sair e
apagar; limpa a base no fim (`delete from sabichao_contas where nome like 'qa_%'`).

Capturas novas (apresentação de entrada, página inicial, ranking, menu, jogo, modo,
escolha de quem joga, companhia, resultado, conta de adulto, painel dos pais, secção de
idioma do painel, secção de áudio do painel, secção da conta online, diálogos de criar
conta e de entrar, e ecrã final nos três viewports):

```bash
python3 scripts/serve.py 4173 . &
BASE=http://127.0.0.1:4173 node scripts/shots.mjs docs/audit
```

Ficam em `docs/audit/sabichao-*.png`; o script também falha se houver erros de
consola ou pedidos falhados.

Para confirmar o site publicado (questionário, os dezoito jogos, a Memória, os seis
jogos novos, o ecrã de modo e a companhia a 390x844 e 1440x900, sem erros de consola),
há um segundo script:

```bash
node scripts/live-check.mjs https://sabichao-jogos.vercel.app docs/audit
# → OK ... 2 viewports, dezoito jogos (18), memória, 6 jogos novos, modo e companhia, 0 erros de consola
# capturas: docs/audit/live-sabichao-*.png
```

## Estrutura

```
index.html              markup, meta tags, símbolos SVG (mocho, jogos, animais)
manifest.webmanifest    identidade da app (nome, cores, ícones, standalone)
sw.js                   service worker: cache-first para uso offline
api/                    Vercel Functions do ranking online (conta, entrar, sair, pontuacao, ranking) — docs/ranking.md
lib/                    código partilhado das funções (validação, PIN, tokens, SQL)
assets/
  app.css               todos os estilos (paleta, cenário, ecrãs, animações)
  app.js                toda a lógica do jogo (estado, jogos, voz, textos PT/EN)
  tv.js                 modo TV: deteção (?tv=1 / browser de TV), setas (navegação espacial), Voltar e foco
  legacy/               caminho legado (ES5) para TVs antigas: legacy.css e shim.js à mão; app.js (Babel),
                        core-js.js, fetch.js e regenerator.js gerados por tools/legacy/build.mjs
  fonts/                Baloo 2 e Nunito (woff2 variáveis, OFL) + licenças
  favicon.svg           ícone em SVG (fonte dos PNG)
  icon-192.png          ícone PWA 192x192
  icon-512.png          ícone PWA 512x512
scripts/
  serve.py              servidor estático multi-thread (dev e capturas)
  shots.mjs             capturas em docs/audit + verificação da consola
  shots-legado.mjs      capturas do caminho legado (1920×909 e 1280×720) em docs/audit
  live-check.mjs        verifica o site publicado (18 jogos, onboarding, modo, companhia, consola)
tests/                  suite Playwright (smoke, onboarding, companhia, jogos, novos-jogos, palmas, comeca, rimar, ler, pontinhos, falta, pais, ranking, idiomas, PWA, axe, tv, legado)
tools/ranking/          schema.sql, migrate.mjs e testes node:test do backend do ranking — docs/ranking.md
tools/legacy/           build do caminho legado (Babel → ES5, core-js, fetch, regenerator) + verify ES5/CSS
playwright.config.ts    viewports, webServer em 4173, reporter list + html
playwright.live.config.ts  E2E ao vivo contra PREVIEW_URL (sem webServer; tests/live-ranking.spec.ts)
docs/audit/             capturas de ecrã e relatórios do axe
android-app/            app Android em Flutter (WebView + assets embutidos) — docs/android-app.md
dist/                   APKs gerados (ignorado pelo git)
```

Os ícones PNG geram-se a partir do SVG:

```bash
cd assets
rsvg-convert -w 192 -h 192 favicon.svg -o icon-192.png
rsvg-convert -w 512 -h 512 favicon.svg -o icon-512.png
```

## Primeira utilização: a apresentação

A primeira vez que a app abre mostra só uma **apresentação curta** — «Olá! Sou o
Sabichão» e uma frase a explicar que se escolhe um jogo e se diz quem vai jogar — com um
único botão **Começar**. Não pede o nome de ninguém nem quantos jogadores são: até abrir
o primeiro jogo fica **um jogador por omissão**, sem nome (`Jogador 1`), com 5–6 anos
(nível 1 em todos os jogos).

A marca da apresentação fica em `sabichao-onb-v2`. Quem já tinha concluído o questionário
antigo (`sabichao-onb-v1`) **não volta a ver** a apresentação: a marca migra para `v2` no
arranque.

Os nomes, o menino/menina e a idade continuam a ser editáveis na secção **Jogadores de
sistema** do painel dos pais (até 4; ver «Jogadores de sistema e extras» abaixo). O artigo das vozes segue o menino/menina escolhido («O Xavier ganhou!» /
«A Maria ganhou!»); os nomes por omissão, «Jogador N», são masculinos («Vez do Jogador 1»,
«O Jogador 1 ganhou!»).

## Escolher o jogo, o modo e quem joga

O ecrã inicial tem **dezoito cartões**, só com o ícone e o nome. Tocar num jogo abre o
ecrã **«Quem vai jogar?»** com dois botões:

- **Sozinho** — abre o ecrã **«Quem joga sozinho?»** com os jogadores do elenco (sistema +
  extras desta sessão; 1 botão cada), um contador (**«N de 10 jogadores»**) e um campo
  **«Nome do jogador» + «Adicionar e jogar»**. Escolher um jogador começa logo; escrever
  um nome novo cria o jogador (ou dá nome ao `Jogador 1` por omissão, em vez de criar um
  duplicado) e começa logo com ele.
- **Com companhia** — abre **«Quem joga?»** com o mesmo elenco (2 a 4 selecionados;
  mínimo 2, máximo 4), o contador **«N de 10 jogadores»** e o campo **«Nome do jogador» +
  «Adicionar jogador»** para escrever outros nomes ali mesmo, sem ir às definições. O
  jogador novo fica logo escolhido (se já houver 4 escolhidos, o ecrã avisa que o máximo
  é 4); o campo só desaparece aos **10** jogadores do elenco. Ao fechar o painel dos pais
  a lista e a seleção são atualizadas.
- **Voltar** ao início.

O botão **Adicionar jogador** só é ativado depois de escrever um nome (até 12 letras); os
nomes são mostrados sempre como texto. Cada jogador leva um selo discreto: **guardado**
(jogador de sistema) ou **extra** (só joga nesta sessão). O ecrã de modo tem só os dois
botões **Sozinho** e **Com companhia**.

### Jogadores de sistema e extras (até 10)

O guardado no aparelho tem até **4 jogadores de sistema** (`S.players`): são os que
persistem, os que aparecem nas definições e os únicos com conta online e ranking público.
Os restantes lugares do elenco são **extras** (`EXTRAS`, só em memória): escreve-se o nome
no ecrã de quem joga — com os 4 de sistema cheios é logo um extra —, joga-se normalmente
(vez, placar, ranking da sessão, progresso em memória) e **nada é gravado**: nem o
progresso, nem o histórico de companhia, nem uma conta. Ao voltar ao início ou ao recarregar
a página os extras desaparecem; um nome repetido (sem contar maiúsculas) reutiliza o
jogador que já existe. O nome novo só fica guardado enquanto houver lugar entre os 4 de
sistema: se houver um por baptizar, recebe esse lugar. Não há promoção de extra a jogador
de sistema — nas definições os 4 lugares editam-se à mão (nome, animal, menino/menina e
idade). Limite: **4 de sistema + até 6 extras = 10** por sessão; aos 10 o campo fecha e
aparece um aviso para voltar ao início para trocar de extra (`CACHE` `sabichao-v29`).

O endereço direto continua a funcionar: `#letras`, `#contar`… abrem o jogo e o ecrã de
quem joga sozinho.

### Modo companhia (2–4 jogadores)

Rondas do jogo escolhido, **5 por jogador**, **por turnos** (J1, J2, J1, J2… e o mesmo
ciclo para 3 ou 4), **uma tentativa por ronda** — quem erra perde a ronda, vê a resposta
certa e passa a vez. A voz anuncia quem joga (*«Vez do Xavier»*) e o placar à cabeça do
palco mostra todos. Cada jogador joga ao seu nível, mas **o modo companhia não altera os
níveis nem o progresso guardado**. A **Memória** é um tabuleiro partilhado, com turnos:
par encontrado é ponto e mantém a vez, falha passa ao seguinte; o nível do tabuleiro é o
mais baixo entre os jogadores. O ecrã final tem um ranking com a pontuação de cada um
(X/5, ou pares/4 na Memória), vencedor ou empate, e o resultado fica no progresso local
de cada jogador (`players[i].companhia`, últimos 10).

## Memória e Formas

**Memória** (`#memoria`) é um tabuleiro de pares em **cinco níveis: 4, 6, 8, 9 e 10
pares** (8 a 20 cartas), com os desenhos que a casa já usa nas outras atividades. As
cartas começam viradas para baixo; ao tocar, a carta vira e a voz diz o nome do objeto.
Duas iguais ficam à vista (com um visto desenhado), duas diferentes voltam a virar ao fim
de **800 ms**. No fim do tabuleiro: *"Encontraste todos os pares!"*.

**Em sozinho, o jogo sobe de dificuldade quando a criança ganha.** O tabuleiro é uma
ronda só e, no fim, o jogo não mostra o ecrã final: abre logo o tabuleiro seguinte, já no
nível que ela atingiu. Cada tabuleiro completo **sem erros** dá uma estrela (a barra de 3
estrelas à cabeça mostra o caminho); à terceira estrela o nível sobe e o tabuleiro cresce
(4 → 6 → 8 → 9 → 10 pares). Um tabuleiro completo **com erros** não conta para subir; dois
tabuleiros seguidos com erros fazem o nível descer (no mínimo, o nível 1). O nível fica
guardado por criança (`players[i].g.memoria`), como nos outros jogos.

Em **companhia** o tabuleiro continua partilhado, ao nível mais baixo entre os jogadores
(par encontrado = ponto e mantém a vez, falha passa ao seguinte) e o modo companhia não
altera níveis nem progresso guardado.

Cada carta é um `<button>` com nome acessível (*"carta virada para baixo"* → *"maçã"*,
depois *"maçã, par encontrado"*), por isso o jogo faz-se todo com o teclado.

**Formas** (`#formas`) mostra formas geométricas desenhadas em **SVG** (nunca emoji), em
**cinco níveis**: no nível 1 são três (círculo, quadrado e triângulo, cada uma com a sua
cor); no 2 juntam-se o retângulo e a estrela; no 3 as formas aparecem **rodadas e em
tamanhos diferentes** e **todas da mesma cor** (a cor deixa de dar a resposta); no 4 entram
o losango, o pentágono, o hexágono e o oval; no 5 há **cinco opções e parte das erradas
são formas parecidas** com a certa (quadrado/retângulo/losango, círculo/oval…). A voz
pergunta *"Onde está o triângulo?"*; o aviso *"Algumas formas podem estar rodadas ou em
tamanhos diferentes."* aparece **uma vez, à entrada do nível** — fica fora da legenda e
não se repete a cada pergunta. O cartão certo ganha um visto e o errado uma cruz, ambos
desenhados, além da frase de ajuda (*"Aí está o círculo. Procura o triângulo."*). O
quadrado e o losango evitam a zona dos 45° (onde ficariam iguais um ao outro).

Nenhum dos dois depende só da cor: o estado das cartas é dito no nome acessível e
anunciado na região `aria-live`, e as marcas de certo/errado são desenhos.

## Bater Palmas

**Bater Palmas** (`#palmas`) treina a consciência silábica: a imagem e a palavra
aparecem em minúscula, a voz pergunta *"Quantas palmas tem sapato?"* e a criança escolhe
entre quatro botões com **1 a 4 palmas desenhadas** (👏), cada um com nome acessível
(*"1 palma"*, *"2 palmas"*, …). A resposta certa mostra a palavra dividida em sílabas
(`sa · pa · to`), a voz diz *"Sa-pa-to: três palmas!"* e a ronda fecha; a errada fica
desativada, a voz dá a dica (*"Ouve outra vez: sa-pa-to"*) e a criança tenta outra vez.
O cartão certo ganha um visto e o errado uma cruz, ambos desenhados.

Os quatro níveis são: **1–2 sílabas** (`pé`, `sol`, `bola`, `gato`), **3 sílabas**
(`sapato`, `janela`, `banana`), **4 sílabas** (`borboleta`, `bicicleta`, `elefante`) e
**1 a 4 sílabas misturadas**. No nível 4, uma em cada duas rondas é uma **comparação**:
duas imagens lado a lado e a pergunta *"Qual tem mais sílabas: gato ou borboleta?"*; no
fim mostra-se a divisão das duas palavras.

O banco de palavras vive em `PACKS.pt.PAL` e `PACKS.en.PAL` (23 palavras por língua,
cobrindo 1, 2, 3 e 4 sílabas, cada uma com imagem e divisão silábica). Em português
europeu os dígrafos `rr`/`ss` separam-se ao meio (`car-ro`, `di-nos-sau-ro`); em inglês
a divisão é a inglesa (`but-ter-fly`, `wa-ter-mel-on`). A lâmpada mostra uma
demonstração adaptada ao nível: no nível 4 demonstra a comparação.

## Começa Por…

**Começa Por…** (`#comeca`) treina a consciência fonémica e a correspondência som-letra.
As opções mostram **só a imagem** (o nome ouve-se), e a resposta certa aparece com a
palavra e a **primeira letra destacada** — nos dígrafos destaca-se o grafema inteiro
(`ch` em `chave`, `sh` em `ship`).

Os três níveis são: **1)** três imagens, sem letra, e a voz diz os nomes antes de
perguntar *«Qual começa como gato?»* (modelo auditivo); **2)** a letra aparece em
minúscula, grande, e ouve-se o **som** (não o nome da letra): *«Qual começa pelo som
desta letra? Sss, como em sapo.»*; **3)** quatro imagens e mais sons, incluindo `c`
(`casa`), `g` (`gato`), `j` (`janela`) e `ch` (`chave`) — em inglês também `k`, `j`,
`ch` e `sh`. O modelo do som nunca é uma das opções dessa ronda: a resposta certa é
outra palavra com o mesmo som inicial, e os distratores começam todos por sons
diferentes.

A resposta certa diz *«Sapo começa por s»*; a errada fica desactivada e a voz dá a dica
*«Ouve outra vez: sss, como em sapo»*. O banco `SOM` vive em `PACKS.pt.SOM` (14 sons)
e `PACKS.en.SOM` (15 sons), com pelo menos quatro palavras e imagem por som; cada som
tem uma forma escrita pronunciável para a voz (`mmm`, `sss`, `fff`, …) e os plosivos
apoiam-se no modelo, porque a síntese de fala lê mal consoantes isoladas. A lâmpada
mostra uma demonstração adaptada ao nível.

## Rimar

**Rimar** (`#rimar`) treina a consciência de rima: a palavra-alvo aparece no palco com
imagem e palavra (ex.: `gato` 🐱) e a voz pergunta *«Qual rima com gato? Pato, bola ou
peixe.»*, lendo as três opções pela ordem em que estão no ecrã. As três cartas mostram
sempre **imagem + palavra**. A criança toca na que rima: a certa ganha um visto, o
**final** fica destacado nas duas palavras e aparece a comparação (`gato + pato → -ato`),
enquanto a voz diz *«Gato e pato rimam: os dois acabam em -ato.»*. A errada fica
desativada com uma cruz, a voz repete as opções (*«Ouve outra vez: pato, bola ou peixe.
Qual rima com gato?»*) e a criança tenta outra vez.

Os cinco níveis são: **1)** rimas claras e palavras conhecidas (`gato`/`pato`, `pão`/`mão`,
`sol`/`caracol`, `uva`/`chuva`); **2)** os distratores começam pelo **mesmo som** da
palavra-alvo (`gato`/`galo`/`guitarra`), para obrigar a ouvir o fim e não o início;
**3)** rimas de **duas sílabas** (`janela`/`panela`, `menino`/`sino`, `cavalo`/`galo`,
`caneta`/`bicicleta`); **4)** **quatro opções** e a voz já não lê as opções — só pergunta
*«Qual rima com gato?»* e a criança tem de procurar a rima sozinha nas quatro cartas;
**5)** quatro opções como o 4, mas dois dos distratores começam pelo **mesmo som** da
palavra-alvo (e a resposta errada diz só *«Ouve outra vez. Qual rima com gato?»*).

O banco `RIM` vive em `PACKS.pt.RIM` (20 conjuntos) e `PACKS.en.RIM` (30 conjuntos, 20 de
rimas claras e 10 de duas sílabas como `flower`/`shower`, `carrot`/`parrot`,
`wizard`/`lizard`, `cupcake`/`pancake`, `teapot`/`robot`). Cada conjunto tem a palavra-alvo
com imagem, o final escrito (`ato`, `ão`, `ela`, `at`, `ake`, `air`, …), a **única** opção
que rima e os distratores (`no` para os níveis 1, 3 e 4; `mesmo` para os níveis 2 e 5). Em português
europeu a rima é pelo som (nunca quase-rimas); no inglês britânico também
(`bear`/`chair` rimam em `-air`). A lâmpada mostra uma demonstração adaptada ao nível, com
uma resposta errada e a certa.

## Lê e Escolhe

**Lê e Escolhe** (`#ler`) treina a leitura por descodificação: uma **imagem grande** no
palco e 2 a 4 botões com palavras escritas em **minúsculas** (sem imagem), para a criança
juntar as letras e escolher a palavra que corresponde à imagem. A pergunta é sempre *«Lê e
escolhe a palavra que está na imagem.»*; no **nível 1** a voz diz também a palavra-alvo
(duas opções muito diferentes, como `gato`/`casa`), e nos **níveis 2–4** a voz lê só a
pergunta — dizer a palavra daria a resposta.

Ao acertar, as **letras acendem-se uma a uma** e a voz diz a palavra (*«Muito bem! Gato.»*);
ao errar, a opção fica desativada com uma cruz, aparece a leitura devagar com a primeira
letra destacada (`ga-to`) e a voz diz *«Quase. Lê devagar: ga-to.»*. O cartão certo ganha um
visto desenhado, além do destaque das letras (nada depende só da cor).

Os quatro níveis são: **1)** duas opções muito diferentes, com a palavra dita; **2)** três
opções, sem ouvir a palavra; **3)** **pares mínimos** (`gato`/`pato`/`rato`,
`bola`/`bolo`/`bala`, `casa`/`cama`/`capa`); **4)** palavras com **dígrafos** e 5–6 letras
(`carro`, `peixe`, `coelho`, `janela`, `chave`, `folha`).

O banco `LER` vive em `PACKS.pt.LER` e `PACKS.en.LER` (12 rondas por nível e por língua, 48
por língua). Cada ronda define a imagem (emoji), a palavra certa em minúsculas, as sílabas
da leitura devagar e as opções (a certa e os distratores), o que permite controlar a
qualidade de cada distractor. Em português europeu os níveis 1–2 usam só palavras
regulares (sem `h` mudo, sem `que`/`qui` e sem `c`/`g` brandos); o inglês tem palavras
próprias, não traduzidas. A lâmpada mostra uma demonstração adaptada ao nível, com uma
resposta errada e a certa.

## Pontinhos

**Pontinhos** (`#pontinhos`) treina a **subitização** — reconhecer uma quantidade de
relance, sem contar um a um. O palco mostra um cartão com **pontos desenhados em
HTML/CSS** (nunca emoji), sempre em disposição **estruturada**: no **padrão de dado**
(grelha 3×3, 1 a 6) ou num **ten-frame** (duas filas de 5 casas, 5 a 10). A voz pergunta
*«Quantos pontos? Olha bem.»* e a criança escolhe entre **três botões com números**
(`7`, com o nome acessível «7, sete»). **Sem cronómetro**: quem quiser contar um a um
também acerta — o padrão é que ensina a ver grupos.

Ao acertar, os **pontos acendem em grupos** (o grupo de cima acende primeiro, o resto
depois) e a voz diz a divisão: *«Sete pontos: cinco e dois.»*; ao errar, a opção fica
desativada com uma cruz, aparece a divisão à vista (`5 + 2`) e a voz dá a dica *«Olha
para os grupos: cinco e mais dois.»*. O cartão certo ganha um visto desenhado, além do
destaque dos pontos (nada depende só da cor).

Os quatro níveis são: **1)** 1 a 3 pontos, em dado; **2)** 1 a 5, em dado; **3)** 1 a 6,
em dado; **4)** **5 a 10 num ten-frame** (duas filas de 5 casas). Os grupos são: no dado,
4 = duas filas de 2, 5 = quatro cantos e o do meio, 6 = duas colunas de 3; no ten-frame,
a fila de cima (5) e o resto. A lâmpada mostra uma demonstração adaptada ao nível (no
nível 4, o sete = cinco e dois), com uma resposta errada e a certa.

## Qual Falta?

**Qual Falta?** (`#falta`) treina a ordem dos números, o antes e o depois e a contagem
para a frente e para trás. O palco mostra uma **fila de 4 ou 5 cartões** com números e um
cartão com **«?»** sempre no meio (nunca no primeiro nem no último, para haver pistas dos
dois lados); a voz lê a sequência com uma pausa no espaço e pergunta *«Um, dois… quatro,
cinco. Qual falta?»*. A criança escolhe entre **três botões com números** (cada um com o
nome acessível «3, três»).

Ao acertar, o **«?» passa a mostrar o número** (com visto) e a voz confirma *«Faltava o
três.»*; ao errar, a opção fica desativada com uma cruz, aparece a dica à vista (*«O número
que falta está entre 2 e 4.»*) e a voz repete a sequência com essa dica. Os distratores
são números próximos da resposta certa e cada sequência só tem uma resposta possível.

Os cinco níveis são: **1)** 1–5 a contar para a frente; **2)** 1–10; **3)** 1–20; **4)**
contagem para trás, de 10 a 1; **5)** **saltos de 2, 5 e 10** (`2, 4, ?, 8, 10`; `5, 10, ?,
20`; `10, 20, 30, ?, 50`) — os saltos de 10 vão até 50 e o cartão do nível avisa. Nunca
sai a mesma sequência em duas rondas seguidas. A lâmpada mostra uma demonstração adaptada
ao nível, com uma resposta errada e a certa.

## Jogos novos: diferenças, cores, sequências e sombras

Quatro jogos juntam-se aos catorze, todos com **5 níveis** e voz PT/EN:

- **Qual é diferente?** (`#diferente`): uma grelha de 4 a 12 emojis com **um** diferente — o difícil
  é escolher par parecido (🍎/🍓, 🐶/🐺) nos níveis 3–5; os níveis 1–2 usam pares muito diferentes.
- **Cores** (`#cores`): «Onde está o azul?» com 3 a 8 cores. Cada cor traz **padrão e símbolo**
  próprios (bolinhas, riscas, xadrez…) para que uma criança que não distinga bem os tons possa
  jogar pela forma — o jogo nunca depende só da cor. Nível 5 tem 5 opções.
- **Qual vem a seguir?** (`#sequencia`): padrões `A,B,A,B…`, `A,A,B…`, `A,B,C…` e `A,A,B,B…`;
  a criança escolhe a carta que continua a fila.
- **Sombras** (`#sombra`): o objeto aparece no palco e as opções são silhuetas pretas; nos
  níveis 4–5 há 5 opções e a sombra aparece rodada (`rot1`/`rot2`).

Os jogos antigos ganharam níveis no topo (todos com 5 níveis exceto `contar`/`somar`/`comeca` com
4 e `pontinhos` com 4): `letras` 5 (5 imagens, com letras que se confundem), `contar` 4 (4
opções até 20), `numeros` 5 (quantidade até 20), `somar` 4 (somas de 11 a 18), `mais` 5
(números 11–20 um a um), `palmas` 5 («qual tem menos sílabas?»), `comeca` 4 (5 imagens),
`ler` 5 (palavras compridas, 4 opções), além de `rimar` 5 e `formas`/`memoria` 5.

## Painel dos pais: roda dentada e conta de adulto

O painel dos pais deixou de se abrir pelo botão do fundo do ecrã inicial: agora há uma
**roda dentada** (`#config`, canto superior direito do ecrã inicial; no topo vive também o
troféu do ranking, à esquerda da roda; alvos de 44×44 px ou mais com nome acessível PT/EN).
Ao carregar na roda aparece uma **conta de adulto**
— uma multiplicação com fatores de 3 a 9 (ex.: «Para entrar, resolve: 6 × 7») num diálogo
modal com `input` numérico, **Entrar** e **Cancelar**:

- só a resposta certa abre o painel; `Cancelar` ou `Escape` fecham o diálogo e devolvem o
  foco à roda dentada;
- uma resposta errada mostra «Tenta outra vez.» e sorteia uma conta nova (nada fica
  guardado: a conta é pedida sempre);
- ao fechar o painel o foco volta à roda dentada.

No painel, a secção **Conta online** permite, por criança, **Criar conta** (nome de jogador
3–12 caracteres + PIN de 4 dígitos repetido) ou **Entrar** (nome + PIN) numa conta de
jogador; com conta ligada os botões passam a **Sair** e **Apagar conta** (com confirmação).
Os diálogos seguem o padrão do `#conta` (modal, foco preso, Escape fecha) e explicam em
PT/EN o que se guarda: nome de jogador, PIN e pontuações — nada de emails. O estado fica em
`p.online = {token, nome, avatar}` (validado em `limpa()`/`fixP()`); sem conta tudo funciona
como antes. Os detalhes da sincronização estão em
[`docs/ranking.md`](docs/ranking.md).

No painel, a secção **Áudio** escolhe entre **Áudio da biblioteca** (por omissão: as
gravações em `assets/audio/pt/` em português e `assets/audio/en/` em inglês — voz Edge TTS
`en-GB-SoniaNeural`, com fallback para a voz do aparelho) e **Voz do
aparelho (TTS)** (`speechSynthesis`). O estado vive em `S.audio` (`'lib'` | `'tts'`),
valida-se em `limpa()` e vale logo na fala seguinte — ver [`docs/audio.md`](docs/audio.md).
O service worker guarda o áudio numa cache própria (`sabichao-audio`) que sobrevive aos bumps
de `CACHE`; ao entrar num jogo, os MP3 desse jogo são prefetched em segundo plano (sem bloquear
o jogo, e sem prefetch em ligações poupadas ou 2g).

Na mesma secção **Áudio** escolhe-se a **velocidade da fala** (`S.velocidade`: `Normal` ou
`Devagar` — `playbackRate = 0.8` no MP3 e `u.rate = 0.68` no TTS; `Normal` mantém `1×`/`0.85`)
e o botão **Silenciar** (`S.mudo`: não toca MP3 nem TTS, mas mantém a legenda e a região
`aria-live`; o `say()` resolve no `min`). Há também um botão redondo de silenciar no topo do
ecrã do jogo (`#mudoJogo`), com o mesmo estado e `aria-pressed` sincronizado com o painel
(JGP-46; `CACHE` `sabichao-v26`).

## Idioma: nas definições e pelo browser

O seletor de idioma saiu do topo do ecrã inicial: as duas bandeiras (`#lingua`, grupo de
botões `Português`/`English`, com `aria-pressed` na língua ativa e `lang` em cada botão)
vivem na primeira secção das definições (`#pais`), logo a seguir ao título. Trocar ali muda
o jogo todo na hora — ecrã inicial, jogos, voz e o próprio painel — sem fechar o painel,
com o foco de volta ao botão escolhido e sem o scroll saltar para o topo.

No arranque o idioma segue esta ordem: `?lang=pt|en` no endereço > escolha guardada neste
aparelho (`localStorage['sabichao-lingua']`) > idioma do browser > português. Só o inglês
é apanhado pelo browser (`navigator.language` começado por `en` → inglês); qualquer outro
idioma (`pt-PT`, `fr-FR`, `es-ES`…) arranca em português. O que se escolher nas definições
fica guardado e ganha nos arranques seguintes; o idioma do browser não é gravado.

## Progresso: fica no aparelho (e, se quiseres, na conta online)

As definições e o progresso de cada jogador são guardados em **localStorage**, ou
seja, **só neste browser e neste aparelho**. Sem conta não há servidor, não sai nada
do dispositivo. Limpar os dados do site (ou o botão *Apagar progresso* no
painel dos pais) apaga o progresso; noutro aparelho começa-se do zero.

Se o adulto ligar uma **conta online** a uma criança no painel dos pais, o progresso local
continua a ser a fonte de verdade offline e passa a ser sincronizado em segundo plano: ao
criar/entrar envia-se o progresso local, lê-se o da conta e funde-se o **maior** nível de
cada jogo nos dois idiomas (máximo também dos níveis fixados, limitado ao máximo do jogo);
durante o jogo, cada `save()` agenda (debounce ~1,2 s) um envio das pontuações, sem repetir
pedidos iguais e sem bloquear o jogo. Sem rede os envios falham em silêncio e são repetidos
no próximo `save()`/arranque.

## Acessibilidade

O jogo é usado por crianças e por pais, muitas vezes em tablets, por isso a
interface segue as WCAG 2.2 AA no que o axe consegue verificar automaticamente
(`docs/audit/axe-playwright-*.json`: **0 violações** nos 118 relatórios — inclui os dois do modo TV e os dois do caminho legado — página
inicial sem bandeiras, roda dentada e conta de adulto, painel dos pais com a secção
Idioma, secção Conta online (sem conta e com conta ligada), diálogos de criar conta e
entrar, ranking com dados, vazio e erro, apresentação de entrada (ecrã único), ecrã de
modo, escolha de quem joga (sozinho e companhia, 2 e 4 jogadores, com selos «guardado»/«extra» e contador), ronda de
companhia (2 e 4 jogadores), resultado de companhia, memória, memória com duas cartas abertas,
formas, Bater Palmas, Começa Por…, Rimar, Lê e Escolhe, Pontinhos e Qual Falta?
(estes seis últimos com a ronda normal e uma resposta errada), nos três
viewports; e, no modo TV, o início e uma ronda a 1920×1080 — os outros dois relatórios).

- **Estrutura**: um `<main>` com os ecrãs, `<h1>` em todas as telas (nas de jogo é
  só para leitores de ecrã, com o nome do jogo), `lang` a acompanhar o idioma.
- **Contraste**: texto claro (`#EDF2FF`) sobre a noite (`#1B2A4A` em diante) e
  tinta escura (`#101D33`) sobre os cartões de papel (`#FBF7EC`); as etiquetas de
  idade usam a cor do jogo com tinta escura por cima.
- **Anúncios**: uma única região `aria-live="polite"` (`#vivo`) recebe a pergunta
  atual, o "muito bem" e os erros; a legenda à vista mostra o mesmo texto.
- **Modais** (demonstração, nível, conta de adulto e painel dos pais): foco preso dentro
  do diálogo, `Escape` fecha e o foco volta ao botão que abriu; o resto da página fica
  `inert`.
- **Teclado**: todos os controlos são botões e ligações nativos, com foco visível
  em dois tons (anel dourado com halo escuro, legível sobre papel e sobre a noite);
  os botões de "manter premido" abrem com `Enter` ou `Espaço`; na apresentação o
  foco entra em «Começar» e o `Enter` leva ao início; na escolha de quem joga o foco
  passa ao jogador acabado de escrever.
- **Toque**: alvos com pelo menos 44x44 px (incluindo as bolinhas do nível e os
  botões só com ícone, que têm nome acessível).
- **Ecrã**: `env(safe-area-inset-*)` respeitado, sem scroll horizontal a 320 px de
  largura nem a 200% de zoom, e jogável em landscape 844x390.
- **Movimento**: `prefers-reduced-motion` desliga animações e transições (CSS) e a
  chuva de confetes (JS).
- Sem pedidos externos: os dois tipos de letra são ficheiros locais em
  `assets/fonts/`, ícones e imagens todos locais.

## Publicar

**Em produção:** <https://sabichao-jogos.vercel.app> — projeto Vercel `sabichao`
(equipa `marine1988s-projects`), deploy automático por GitHub Actions a cada push
para `main` (`.github/workflows/deploy-vercel.yml`, secrets `VERCEL_TOKEN`,
`VERCEL_ORG_ID` e `VERCEL_PROJECT_ID`). Repositório:
<https://github.com/marine1988/sabichao> (o nome antigo do repositório e o domínio
antigo continuam a redirecionar para o domínio novo; o registo do rebrand está em
`docs/audit/rebrand-sabichao.md`).

O domínio `sabichao.vercel.app` **não está disponível**: pertence a outra conta
Vercel (projeto alheio, «Sabichão — O Vidente Mágico»). Por isso o domínio de
produção é `sabichao-jogos.vercel.app`.

Deploy manual, a partir da raiz:

```bash
npx --yes vercel@latest --prod --yes --token "$VERCEL_TOKEN"
```

Verificação rápida depois de publicar:

```bash
curl -s -o /dev/null -w '%{http_code}\n' https://sabichao-jogos.vercel.app/
curl -s https://sabichao-jogos.vercel.app/ | grep -c 'Sabichão'
```

Serve qualquer outro alojamento de ficheiros estáticos (GitHub Pages, Netlify, um
`nginx` na rede de casa). Basta servir a raiz do projeto em **HTTPS** (ou
`localhost`) para o service worker e a instalação como app funcionarem.

## Ranking online (backend e frontend)

As contas de jogador (nome + PIN) e as pontuações vivem em Vercel Functions
(`api/*.js`) sobre Neon Postgres (`sabichao_contas`, `sabichao_sessoes`,
`sabichao_pontuacoes`), com um ranking público em `/api/ranking?jogo=<id|geral>`.
Schema, endpoints, exemplos `curl`, segurança e testes estão em
[`docs/ranking.md`](docs/ranking.md). Migrar: `node tools/ranking/migrate.mjs`;
testar: `node --test tools/ranking/test-api.mjs`.

No jogo, o troféu no topo do ecrã inicial (`#rankBtn`) abre o ecrã **Ranking** (`#ranking`,
também acessível pelo hash): seletor «Geral» + os 18 jogos, top 20 com posição, avatar, nome
e valor legível («Nível X de Y» por jogo, «X pontos» no geral), linha de estado
`role="status"` (a carregar), estado vazio, estado de erro com «Tentar outra vez» e Voltar
para o início. O service worker **nunca guarda `/api/`**: esses pedidos vão direitos à rede.
No site a base da API é relativa (`/api/…`); no APK (WebView sobre
`http://127.0.0.1:<porta>`) o shim `android-app/assets/api_shim.js` reescreve os
pedidos `/api/…` para `https://sabichao-jogos.vercel.app` (o backend responde com
CORS `*`). Todos os pedidos têm timeout de ~8 s e falham sem
bolhas nem erros de consola. O jogo continua a funcionar offline sem conta.

As `og:image` e `og:url` no `index.html` já apontam para URLs absolutas do domínio
de produção (as redes sociais não resolvem caminhos relativos); se o domínio mudar,
atualizam-se essas duas linhas.

## Atualizar a versão publicada

O service worker serve tudo a partir da cache. Depois de alterar ficheiros, subir o
número em `CACHE` no início do `sw.js` (por exemplo `sabichao-v7` → `sabichao-v8`);
caso contrário quem já tem a app instalada continua a ver a versão antiga.

## Tipos de letra

`assets/fonts/` tem dois ficheiros variáveis, servidos localmente (sem pedidos
externos, funcionam offline):

- **Baloo 2** (400–800) — títulos, nomes dos jogos, botões.
- **Nunito** (200–1000) — texto corrido, letras e números dos jogos.

Ambos são SIL Open Font License 1.1; o texto da licença está em
`assets/fonts/OFL-baloo2.txt` e `assets/fonts/OFL-nunito.txt`.

## Origem

Esta app nasceu de um artefacto público do Claude criado por um colega do Rogério:

<https://claude.ai/artifact/LUgxRbJtiqBvdDPnuKCKQL>

A extração (2026-12-12) removeu o shell/frame-runtime do Claude
(`window.__FRAME_PREAMBLE`, scripts de boot do frame) e o bloco de sincronização
remota que não fazia nada fora do Claude (`window.claude`, `initRemote`, `flush`,
`adopt`, variáveis `REM*`), ficando apenas o conteúdo do jogo. O código, as regras e
os textos dos jogos continuam a ser do autor original; a identidade visual, o nome,
o lema, a tipografia, o tema noturno e o mocho são novos (2026-12-13). Esta nota de
origem fica aqui, fora da interface, por uma questão ética e de crédito.

Não alterar as regras nem os textos dos jogos sem pedido explícito.
