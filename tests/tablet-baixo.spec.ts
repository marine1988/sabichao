import { expect, test, type Page } from '@playwright/test'
import { gotoHome, longPress, startGame, stubVoz } from './helpers'

/** Jogos e níveis em que o palco enche mais o ecrã (mais cartas ou conteúdo maior). */
const CASOS: [string, number][] = [
  ['letras', 1],
  ['letras', 5],
  ['juntar', 1],
  ['juntar', 5],
  ['contar', 4],
  ['numeros', 5],
  ['mais', 5],
  ['somar', 4],
  ['memoria', 1],
  ['memoria', 5],
  ['formas', 5],
  ['palmas', 3],
  ['palmas', 5],
  ['comeca', 4],
  ['rimar', 5],
  ['ler', 5],
  ['pontinhos', 4],
  ['falta', 5],
  ['diferente', 1],
  ['diferente', 5],
  ['cores', 1],
  ['cores', 5],
  ['sequencia', 5],
  ['sombra', 2],
  ['sombra', 5],
]

/** Tablets deitados com a barra do browser a comer altura (9" ≈ 1024×500 CSS). */
const TAMANHOS: [number, number][] = [
  [1024, 500],
  [1280, 600],
]

async function abrirNivel(page: Page, nivel: number): Promise<void> {
  await longPress(page, page.locator('#nivel'))
  await expect(page.locator('#nivelPainel')).toBeVisible()
  await page.locator('#nivelLista button').nth(nivel - 1).click()
  await expect(page.locator('#nivelPainel')).toBeHidden()
  await page.waitForTimeout(250)
}

async function medir(page: Page) {
  return page.evaluate(() => {
    const R = (s: string) => {
      const e = document.querySelector(s) as HTMLElement | null
      if (!e) return null
      const cs = getComputedStyle(e)
      if (cs.display === 'none' || cs.visibility === 'hidden') return null
      const b = e.getBoundingClientRect()
      return { t: b.top, b: b.bottom, l: b.left, r: b.right, w: b.width, h: b.height }
    }
    const palco = R('.palco')
    const pe = R('.pe')
    const opcoes = R('#opcoes')
    const cena = R('#cena')
    const cartas = [...document.querySelectorAll('#opcoes .carta')]
      .map((e) => e.getBoundingClientRect())
      .filter((b) => b.width > 0)
    return {
      palco,
      pe,
      opcoes,
      cena,
      cartaMin: cartas.length ? Math.min(...cartas.map((b) => Math.min(b.width, b.height))) : null,
      cartas: cartas.length,
      doc: [document.documentElement.scrollWidth, document.documentElement.scrollHeight],
      vp: [window.innerWidth, window.innerHeight],
    }
  })
}

test.describe('Tablet deitado com pouca altura (barra do browser): nada transborda o palco', () => {
  test.setTimeout(600_000)
  test('todos os jogos cabem entre o topo e o «Ouvir outra vez»', async ({ page }) => {
    await stubVoz(page)
    await gotoHome(page)
    let atual = ''
    for (const [w, h] of TAMANHOS) {
      await page.setViewportSize({ width: w, height: h })
      for (const [id, nivel] of CASOS) {
        await page.evaluate(() => window.scrollTo(0, 0))
        await gotoHome(page)
        await startGame(page, id)
        atual = `${id} nível ${nivel} a ${w}×${h}`
        if (nivel > 1) await abrirNivel(page, nivel)
        else await page.waitForTimeout(250)
        const m = await medir(page)
        expect(m.doc[0], `${atual}: sem scroll horizontal`).toBeLessThanOrEqual(m.vp[0])
        expect(m.doc[1], `${atual}: sem scroll vertical`).toBeLessThanOrEqual(m.vp[1])
        if (m.opcoes && m.palco) {
          expect(m.opcoes.t, `${atual}: opções acima do palco`).toBeGreaterThanOrEqual(m.palco.t - 1)
          expect(m.opcoes.b, `${atual}: opções abaixo do palco`).toBeLessThanOrEqual(m.palco.b + 1)
          if (m.pe) {
            expect(m.opcoes.b, `${atual}: opções em cima do «Ouvir outra vez»`).toBeLessThanOrEqual(
              m.pe.t + 1,
            )
          }
        }
        if (m.cena && m.palco) {
          expect(m.cena.t, `${atual}: cena acima do palco`).toBeGreaterThanOrEqual(m.palco.t - 1)
          expect(m.cena.b, `${atual}: cena abaixo do palco`).toBeLessThanOrEqual(m.palco.b + 1)
        }
        if (m.cartaMin !== null) {
          expect(m.cartaMin, `${atual}: cartas com alvo de toque ≥ 44px`).toBeGreaterThanOrEqual(43)
        }
      }
    }
  })
})
