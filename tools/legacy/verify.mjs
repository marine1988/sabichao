#!/usr/bin/env node
/* Verificação da build legada (JGP-54): o que vai para browsers antigos tem de ser
   mesmo ES5 e CSS sem as funcionalidades que o Chromium 38 não tem.
   Uso: node tools/legacy/verify.mjs  (sai com código 1 se algo falhar) */
import { existsSync, readFileSync, statSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const REPO = join(HERE, '..', '..')
const OUT = join(REPO, 'assets', 'legacy')
const require = createRequire(join(HERE, 'package.json'))
const acorn = require('acorn')

let erro = 0
const falha = (m) => { erro++; console.log('FALHA:', m) }
const ok = (m) => console.log('ok:', m)

// 1. JS: tem de fazer parse como ES5 (ecmaVersion 5)
for (const f of ['app.js', 'shim.js', 'core-js.js', 'fetch.js', 'regenerator.js']) {
  const p = join(OUT, f)
  if (!existsSync(p)) { falha(`${f} não existe`); continue }
  const code = readFileSync(p, 'utf8')
  try {
    acorn.parse(code, { ecmaVersion: 5, sourceType: 'script' })
    ok(`${f} é ES5 (${statSync(p).size} bytes)`)
  } catch (e) {
    falha(`${f} NÃO é ES5: ${e.message}`)
  }
}

// 2. O app legado tem de manter a lógica toda (alguns marcadores do app.js)
const app = existsSync(join(OUT, 'app.js')) ? readFileSync(join(OUT, 'app.js'), 'utf8') : ''
for (const m of ['voltarEcra', 'function show', 'function renderHome', 'function say', 'function chooseGame', 'function startGame']) {
  if (!app.includes(m)) falha(`app.js legado sem «${m}»`)
}

// 3. CSS legado: nada que o Chromium 38 não suporte (e o ring de foco à mão)
const cssP = join(OUT, 'legacy.css')
if (!existsSync(cssP)) falha('legacy.css não existe')
else {
  let css = readFileSync(cssP, 'utf8')
  css = css.replace(/\/\*[\s\S]*?\*\//g, '')
  const proibidos = [
    [/var\(--/, 'variáveis CSS var(--)'],
    [/display\s*:\s*(inline-)?grid/, 'CSS grid'],
    [/\bgrid-template/, 'CSS grid'],
    [/\bclamp\(/, 'clamp()'],
    [/(^|[^a-z-])min\(/, 'min()'],
    [/(^|[^a-z-])max\(/, 'max()'],
    [/(^|[;{\s])aspect-ratio\s*:/, 'propriedade aspect-ratio'],
    [/\binset\s*:/, 'inset'],
    [/place-items/, 'place-items'],
    [/place-content/, 'place-content'],
    [/focus-visible/, ':focus-visible'],
    [/text-wrap/, 'text-wrap'],
    [/\bcqw\b|\bcqh\b|\bcqi\b/, 'container query units'],
    [/\bgap\s*:/, 'gap (flex gap não existe no Chrome 38)'],
    [/scrollbar-gutter/, 'scrollbar-gutter'],
  ]
  let n = 0
  for (const [re, nome] of proibidos) {
    const mm = re.exec(css)
    if (mm) { falha(`legacy.css usa ${nome}: …${css.slice(Math.max(0, mm.index - 30), mm.index + 40)}…`); n++ }
  }
  if (!n) ok('legacy.css sem var()/grid/clamp/min/max/aspect-ratio/inset/place-items/gap/focus-visible/text-wrap/cqw')
  for (const sel of ['.ecra', '.jogos', '.jogador', '.opcoes', '.carta', '.painel', '.tvDica', ':focus']) {
    if (!css.includes(sel)) falha(`legacy.css sem seletor ${sel}`)
  }
}

console.log(erro ? `VERIFICAÇÃO FALHOU (${erro} problemas)` : 'verificação legada OK')
process.exit(erro ? 1 : 0)
