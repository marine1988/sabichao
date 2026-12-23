// Capturas do caminho legado (JGP-54: ES5 + legacy.css para Chromium 38/webOS 3.5).
// Uso: BASE=http://127.0.0.1:4173 node scripts/shots-legado.mjs docs/audit
import { chromium } from '@playwright/test'
import { mkdirSync } from 'node:fs'

const BASE = process.env.BASE || 'http://localhost:4173'
const OUT = process.argv[2] || 'docs/audit'
const SIZES = [
  [1920, 909], // janela útil do browser do webOS 3.5 (medida na LG 55UJ620V)
  [1280, 720],
]
const JOGOS = ['letras', 'juntar', 'contar', 'numeros', 'mais', 'somar', 'memoria', 'formas', 'palmas', 'comeca', 'rimar', 'ler', 'pontinhos', 'falta']
mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch()
const problemas = []

for (const [w, h] of SIZES) {
  const tag = `${w}x${h}`
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, locale: 'pt-PT' })
  const page = await ctx.newPage()
  page.on('console', (m) => {
    if (m.type() === 'error') problemas.push(`legado ${tag} console.error: ${m.text()}`)
  })
  page.on('pageerror', (e) => problemas.push(`legado ${tag} pageerror: ${e.message}`))

  // apresentação (primeira utilização) e início
  await page.goto(BASE + '/?legado=1&tv=1', { waitUntil: 'load' })
  await page.waitForSelector('#onboarding:not([hidden])')
  await page.waitForTimeout(250)
  await page.screenshot({ path: `${OUT}/sabichao-legado-onboarding-${tag}.png` })
  await page.keyboard.press('Enter') // Começar (foco já está no botão)
  await page.waitForSelector('#inicio:not([hidden])')
  await page.waitForTimeout(300)
  await page.screenshot({ path: `${OUT}/sabichao-legado-inicio-${tag}.png` })
  await page.keyboard.press('ArrowDown') // foco para a 2.ª linha (Formas)
  await page.waitForTimeout(150)
  await page.screenshot({ path: `${OUT}/sabichao-legado-inicio-foco-${tag}.png` })
  await page.keyboard.press('ArrowUp')
  await page.keyboard.press('Enter') // cartão letras -> modo
  await page.waitForSelector('#modo:not([hidden])')
  await page.waitForTimeout(200)
  await page.screenshot({ path: `${OUT}/sabichao-legado-modo-${tag}.png` })
  await page.keyboard.press('Enter') // sozinho -> escolha
  await page.waitForSelector('#escolha:not([hidden])')
  await page.waitForTimeout(200)
  await page.screenshot({ path: `${OUT}/sabichao-legado-escolha-${tag}.png` })
  await page.keyboard.press('Enter') // jogador -> jogo
  await page.waitForSelector('#jogo:not([hidden])')
  await page.waitForTimeout(700)
  await page.screenshot({ path: `${OUT}/sabichao-legado-jogo-letras-${tag}.png` })
  await page.evaluate(() => {
    // Voltar pelo código do webOS (461): jogo -> menu do jogador
    const ev = new KeyboardEvent('keydown', { key: 'BrowserBack', bubbles: true, cancelable: true })
    Object.defineProperty(ev, 'keyCode', { get: () => 461 })
    document.dispatchEvent(ev)
  })
  await page.waitForSelector('#menu:not([hidden])')
  await page.waitForTimeout(200)
  await page.screenshot({ path: `${OUT}/sabichao-legado-menu-${tag}.png` })
  await page.evaluate(() => {
    const ev = new KeyboardEvent('keydown', { key: 'BrowserBack', bubbles: true, cancelable: true })
    Object.defineProperty(ev, 'keyCode', { get: () => 461 })
    document.dispatchEvent(ev)
  })
  await page.waitForSelector('#inicio:not([hidden])')

  for (const jogo of JOGOS) {
    if (w !== 1920 && !['formas', 'memoria'].includes(jogo)) continue
    await page.goto(BASE + `/?legado=1&tv=1#${jogo}`, { waitUntil: 'load' })
    await page.waitForSelector('#escolha:not([hidden])')
    await page.keyboard.press('Enter')
    await page.waitForSelector('#jogo:not([hidden])')
    await page.waitForTimeout(700)
    await page.screenshot({ path: `${OUT}/sabichao-legado-${jogo}-${tag}.png` })
  }
  await ctx.close()
}

await browser.close()
console.log(problemas.length ? problemas.join('\n') : 'sem erros de consola (caminho legado)')
if (problemas.length) process.exitCode = 1
