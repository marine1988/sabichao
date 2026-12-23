#!/usr/bin/env node
/* Build da versão legada do Sabichão (JGP-54).
   Gera em assets/legacy/:
     app.js        — assets/app.js passado por Babel para ES5 (target Chrome 38), com async/await → regenerator
     core-js.js    — core-js-bundle (polyfills ES + web: Promise, Map/Set, URLSearchParams, NodeList.forEach…)
     fetch.js      — whatwg-fetch (fetch/XHR para Chrome 38)
     regenerator.js— regenerator-runtime (async/await compilado)
   legacy.css e shim.js são escritos à mão em assets/legacy/ (não são gerados).
   Uso: cd tools/legacy && npm install && npm run build */
import { copyFileSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const REPO = join(HERE, '..', '..')
const OUT = join(REPO, 'assets', 'legacy')
const require = createRequire(join(HERE, 'package.json'))
const babel = require('@babel/core')
const presetEnv = require.resolve('@babel/preset-env')

mkdirSync(OUT, { recursive: true })
const entrada = readFileSync(join(REPO, 'assets', 'app.js'), 'utf8')
const r = babel.transformSync(entrada, {
  filename: 'app.js',
  babelrc: false,
  configFile: false,
  sourceType: 'script',
  compact: false,
  comments: false,
  presets: [[presetEnv, { targets: { chrome: '38' }, modules: false, bugfixes: true }]],
})
if (!r || !r.code) throw new Error('Babel não devolveu código')
const cabeca = '/* Sabichão — app legado (ES5, Chromium 38/webOS 3.5). GERADO por tools/legacy/build.mjs a partir de assets/app.js — não editar à mão. */\n'
writeFileSync(join(OUT, 'app.js'), cabeca + r.code + '\n')

copyFileSync(join(HERE, 'node_modules', 'core-js-bundle', 'minified.js'), join(OUT, 'core-js.js'))
copyFileSync(join(HERE, 'node_modules', 'whatwg-fetch', 'dist', 'fetch.umd.js'), join(OUT, 'fetch.js'))
copyFileSync(join(HERE, 'node_modules', 'regenerator-runtime', 'runtime.js'), join(OUT, 'regenerator.js'))

for (const nome of ['app.js', 'core-js.js', 'fetch.js', 'regenerator.js']) {
  console.log(nome.padEnd(16), String(statSync(join(OUT, nome)).size).padStart(8), 'bytes')
}
console.log('build legado OK →', OUT)
