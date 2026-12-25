import { expect, test, type Page } from '@playwright/test'
import { gotoHome, semearJogadores } from './helpers'

/**
 * Layout mínimo (JGP-55): os 14 cartões do início, o ecrã «Quantos jogadores?» (4 opções),
 * a escolha de 1 jogador e «Quem joga?» com 4 jogadores cabem no viewport, sem scroll
 * escondido nem cortes, nos 3 projetos (telemóvel/tablet/desktop) e em telemóvel deitado.
 * A TV tem verificação própria em tests/tv.spec.ts.
 */

const NOMES = ['Xavier', 'Maria', 'Rita', 'João']

async function dentro(page: Page, sel: string, tag: string, min = 1): Promise<void> {
  const r = await page.evaluate((s) => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(s)).filter((e) => {
      if (e.closest('[hidden]') || e.hidden) return false
      const st = getComputedStyle(e)
      if (st.display === 'none' || st.visibility === 'hidden') return false
      const b = e.getBoundingClientRect()
      return b.width > 0 && b.height > 0
    })
    const fora: string[] = []
    for (const e of els) {
      const b = e.getBoundingClientRect()
      if (b.left < -1 || b.top < -1 || b.right > innerWidth + 1 || b.bottom > innerHeight + 1) {
        fora.push(`${e.id || e.className}[${Math.round(b.left)},${Math.round(b.top)} ${Math.round(b.right)},${Math.round(b.bottom)}]`)
      }
    }
    return { n: els.length, fora }
  }, sel)
  expect(r.n, `${tag}: ${sel}`).toBeGreaterThanOrEqual(min)
  expect(r.fora, `${tag}: fora do viewport (${sel})`).toEqual([])
}

async function semScroll(page: Page, tag: string): Promise<void> {
  const m = await page.evaluate(() => ({
    sh: document.documentElement.scrollHeight,
    sw: document.documentElement.scrollWidth,
    ih: innerHeight,
    iw: innerWidth,
  }))
  expect(m.sw, `${tag}: largura ${m.sw} > ${m.iw}`).toBeLessThanOrEqual(m.iw + 1)
  expect(m.sh, `${tag}: altura ${m.sh} > ${m.ih}`).toBeLessThanOrEqual(m.ih + 1)
}

async function percurso(page: Page, tag: string): Promise<void> {
  // início: 14 cartões todos dentro do viewport
  await expect(page.locator('#entrada a')).toHaveCount(14)
  await dentro(page, '#entrada a', `${tag} início`, 14)

  // modo: 4 opções + voltar
  await page.locator('#entrada a[href="#letras"]').click()
  await expect(page.locator('#modo')).toBeVisible()
  await semScroll(page, `${tag} modo`)
  await dentro(page, '#modos button.modoBtn', `${tag} modo`, 4)
  await dentro(page, '#modoVoltar', `${tag} modo voltar`)

  // 1 jogador: escolha
  await page.locator('#modo1').click()
  await expect(page.locator('#escolha')).toBeVisible()
  await semScroll(page, `${tag} escolha`)
  await dentro(page, '#jogadores button.jogador', `${tag} escolha jogadores`, 4)
  await dentro(page, '#escolhaNovo', `${tag} escolha novo`)
  await page.locator('#escolhaVoltar').click()
  await expect(page.locator('#inicio')).toBeVisible()
  await page.locator('#entrada a[href="#letras"]').click()
  await expect(page.locator('#modo')).toBeVisible()

  // 4 jogadores: companhia com os 4 escolhidos
  await page.locator('#modo4').click()
  await expect(page.locator('#companhia')).toBeVisible()
  await semScroll(page, `${tag} companhia`)
  await dentro(page, '#quemLista button.jogador', `${tag} companhia jogadores`, 4)
  await dentro(page, '#quemNovo', `${tag} companhia novo`)
  await dentro(page, '.ecra:not([hidden]) button', `${tag} companhia botões`)
  await page.locator('#quemVoltar').click()
  await expect(page.locator('#modo')).toBeVisible()
  await page.locator('#modoVoltar').click()
  await expect(page.locator('#inicio')).toBeVisible()
}

test.describe('Layout JGP-55: início, modo (1–4) e companhia sem cortes', () => {
  test('14 cartões e ecrãs de modo/escolha/companhia dentro do viewport', async ({ page }) => {
    await gotoHome(page)
    await semearJogadores(page, { n: 4, nomes: NOMES, sexos: ['m', 'f', 'f', 'm'], faixa: '3-4' })
    await percurso(page, test.info().project.name)

    // o painel dos pais continua alcançável por scroll no início
    const pais = await page.evaluate(() => {
      const h = document.documentElement
      h.scrollTop = h.scrollHeight
      const el = document.querySelector<HTMLElement>('.paisinfo')
      if (!el) return null
      const r = el.getBoundingClientRect()
      return { top: Math.round(r.top), bottom: Math.round(r.bottom), ih: innerHeight }
    })
    expect(pais).not.toBeNull()
    expect(pais!.bottom, 'paisinfo alcançável por scroll').toBeLessThanOrEqual(pais!.ih + 1)
    expect(pais!.top, 'paisinfo não cortado em cima').toBeGreaterThanOrEqual(-1)
  })

  test('telemóvel deitado (844x390): início, modo, escolha e companhia cabem sem scroll', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== 'mobile', 'landscape: corre uma vez no projeto mobile')
    await page.setViewportSize({ width: 844, height: 390 })
    await gotoHome(page)
    await semearJogadores(page, { n: 4, nomes: NOMES, sexos: ['m', 'f', 'f', 'm'], faixa: '3-4' })
    await percurso(page, 'landscape')
    // o início em landscape tem o painel dos pais abaixo (scroll); os 14 cartões já foram verificados dentro do ecrã
  })
})
