// Capturas do modo TV (ecrã grande + comando) em docs/audit + erros de consola.
// Uso: python3 scripts/serve.py 4173 . &  BASE=http://127.0.0.1:4173 node scripts/shots-tv.mjs docs/audit
import { chromium } from '@playwright/test'
import { mkdirSync } from 'node:fs'

const BASE = process.env.BASE || 'http://localhost:4173'
const OUT = process.argv[2] || 'docs/audit'
const SIZES = [
  [1920, 1080],
  [1280, 720],
]
mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch()
const problemas = []

function ligarErros(page, tag) {
  page.on('console', (m) => {
    if (m.type() === 'error') problemas.push(`${tag} console.error: ${m.text()}`)
  })
  page.on('pageerror', (e) => problemas.push(`${tag} pageerror: ${e.message}`))
}

/** Tecla do comando: setas/Enter nativos, Voltar pelo código do webOS (461). */
async function voltar(page) {
  await page.evaluate(() => {
    const ev = new KeyboardEvent('keydown', { key: 'BrowserBack', bubbles: true, cancelable: true })
    Object.defineProperty(ev, 'keyCode', { get: () => 461 })
    ;(document.activeElement || document.body).dispatchEvent(ev)
  })
}

for (const [w, h] of SIZES) {
  const tag = `${w}x${h}`
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, locale: 'pt-PT' })
  const page = await ctx.newPage()
  ligarErros(page, `tv ${tag}`)

  // 0. apresentação em modo TV (foco em «Começar»); OK entra
  await page.goto(BASE + '/?tv=1', { waitUntil: 'load' })
  await page.evaluate(() => document.fonts.ready)
  await page.locator('#onboarding').waitFor({ state: 'visible' })
  await page.waitForTimeout(400)
  await page.screenshot({ path: `${OUT}/sabichao-tv-onboarding-${tag}.png` })
  await page.keyboard.press('Enter')
  await page.locator('#inicio').waitFor({ state: 'visible' })
  await page.waitForTimeout(450)
  await page.screenshot({ path: `${OUT}/sabichao-tv-inicio-${tag}.png` })

  // 1. setas até ao 8.º cartão (2.ª linha) e OK -> modo
  await page.keyboard.press('ArrowDown')
  await page.waitForTimeout(200)
  await page.screenshot({ path: `${OUT}/sabichao-tv-inicio-foco-${tag}.png` })
  await page.keyboard.press('ArrowUp')
  await page.keyboard.press('Enter')
  await page.locator('#modo').waitFor({ state: 'visible' })
  await page.waitForTimeout(350)
  await page.screenshot({ path: `${OUT}/sabichao-tv-modo-${tag}.png` })
  await page.keyboard.press('Enter')
  await page.locator('#escolha').waitFor({ state: 'visible' })
  await page.waitForTimeout(350)
  await page.screenshot({ path: `${OUT}/sabichao-tv-escolha-${tag}.png` })
  await page.keyboard.press('Enter')
  await page.locator('#jogo').waitFor({ state: 'visible' })
  await page.waitForTimeout(900)
  await page.screenshot({ path: `${OUT}/sabichao-tv-jogo-letras-${tag}.png` })

  // 2. menu do jogador (Voltar) e voltar ao início
  await voltar(page)
  await page.locator('#menu').waitFor({ state: 'visible' })
  await page.waitForTimeout(350)
  await page.screenshot({ path: `${OUT}/sabichao-tv-menu-${tag}.png` })
  await voltar(page)
  await page.locator('#inicio').waitFor({ state: 'visible' })
  await page.waitForTimeout(250)

  // 3. jogos com tabuleiro/cartas: memória, formas, palmas, ler (setas + OK até abrir)
  for (const jogo of ['memoria', 'formas', 'palmas', 'ler']) {
    await page.goto(BASE + `/?tv=1#${jogo}`, { waitUntil: 'load' })
    await page.locator('#escolha').waitFor({ state: 'visible' })
    await page.keyboard.press('Enter')
    await page.locator('#jogo').waitFor({ state: 'visible' })
    await page.waitForTimeout(900)
    await page.screenshot({ path: `${OUT}/sabichao-tv-${jogo}-${tag}.png` })
  }

  // 4. painel dos pais: roda dentada -> conta de adulto -> painel (setas/OK)
  await page.goto(BASE + '/?tv=1', { waitUntil: 'load' })
  await page.locator('#inicio').waitFor({ state: 'visible' })
  await page.evaluate(() => {
    const TV = window.TV
    TV.focar(document.getElementById('config'))
  })
  await page.keyboard.press('Enter')
  await page.locator('#conta').waitFor({ state: 'visible' })
  await page.waitForTimeout(300)
  await page.screenshot({ path: `${OUT}/sabichao-tv-conta-${tag}.png` })
  const pergunta = await page.locator('#contaPergunta').innerText()
  const m = /(\d+)\s*[×x*]\s*(\d+)/.exec(pergunta)
  if (!m) problemas.push(`tv ${tag}: conta de adulto sem fatores à vista: ${pergunta}`)
  else {
    await page.locator('#contaResp').fill(String(Number(m[1]) * Number(m[2])))
    await page.keyboard.press('Enter')
  }
  await page.locator('#pais').waitFor({ state: 'visible' })
  await page.waitForTimeout(400)
  await page.screenshot({ path: `${OUT}/sabichao-tv-pais-${tag}.png` })

  await ctx.close()
}

await browser.close()
console.log(problemas.length ? problemas.join('\n') : 'sem erros de consola nem pedidos falhados (modo TV)')
if (problemas.length) process.exitCode = 1
