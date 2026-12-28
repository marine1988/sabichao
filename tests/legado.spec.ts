import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { execFileSync } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { GAMES, ONB_KEY, stubVoz } from './helpers'

/**
 * Caminho legado (JGP-54): assets/legacy/ — app.js ES5 (Babel), core-js, whatwg-fetch,
 * regenerator e shim.js para o Chromium 38 do webOS 3.5 (LG 55UJ620V-ZA), com o
 * assets/legacy/legacy.css (sem variáveis CSS, grid, clamp…).
 *
 * Aqui corre-se o caminho legado num Chromium moderno com ?legado=1 (o que valida a lógica
 * transpilada e o layout), e há um teste que apaga as APIs que o Chrome 38 não tem para
 * confirmar que os polyfills as repõem. Corre uma vez (projeto desktop), como o tv.spec.
 */
test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'modo legado: corre uma vez, no projeto desktop')
})

type Tamanho = { width: number; height: number }
const TAMANHOS: Tamanho[] = [
  { width: 1920, height: 909 }, // janela útil do browser da LG 55UJ620V
  { width: 1280, height: 720 },
]

async function abrirLegado(
  page: Page,
  o: { hash?: string; size?: Tamanho; tv?: boolean } = {},
): Promise<void> {
  const { width, height } = o.size ?? TAMANHOS[0]
  await page.setViewportSize({ width, height })
  await page.addInitScript((chave) => {
    try {
      localStorage.setItem(chave, '1')
    } catch {
      /* sem localStorage */
    }
  }, ONB_KEY)
  const q = `?legado=1${o.tv === false ? '' : '&tv=1'}`
  await page.goto(`/${q}${o.hash ? '#' + o.hash : ''}`, { waitUntil: 'load' })
  await expect(page.locator('html')).toHaveClass(/legado/)
}

async function semScroll(page: Page, tag = ''): Promise<void> {
  const m = await page.evaluate(() => ({
    sh: document.documentElement.scrollHeight,
    ih: window.innerHeight,
    sw: document.documentElement.scrollWidth,
    iw: window.innerWidth,
  }))
  expect(m.sw, `${tag}: largura`).toBeLessThanOrEqual(m.iw + 1)
  expect(m.sh, `${tag}: altura`).toBeLessThanOrEqual(m.ih + 1)
}

test.describe('Caminho legado (Chromium 38 / webOS 3.5)', () => {
  test('?legado=1 carrega legacy.css + app.js legado; ?legado=0 fica no moderno', async ({ page }) => {
    await abrirLegado(page)
    const r = await page.evaluate(() => ({
      moderno: (window as unknown as { SAB_MODERNO: boolean }).SAB_MODERNO,
      sheets: Array.from(document.styleSheets).map((s) => s.href || ''),
      scripts: Array.from(document.scripts).map((s) => s.src || ''),
    }))
    expect(r.moderno).toBe(false)
    expect(r.sheets.some((h) => h.endsWith('/assets/legacy/legacy.css'))).toBe(true)
    expect(r.sheets.some((h) => h.endsWith('/assets/app.css'))).toBe(false)
    expect(r.scripts.some((s) => s.endsWith('/assets/legacy/app.js'))).toBe(true)
    expect(r.scripts.some((s) => s.endsWith('/assets/app.js'))).toBe(false)
    await expect(page.locator('#entrada a')).toHaveCount(18)

    await page.goto('/?legado=0', { waitUntil: 'load' })
    await expect(page.locator('html')).not.toHaveClass(/legado/)
    const m = await page.evaluate(() => ({
      moderno: (window as unknown as { SAB_MODERNO: boolean }).SAB_MODERNO,
      sheets: Array.from(document.styleSheets).map((s) => s.href || ''),
    }))
    expect(m.moderno).toBe(true)
    expect(m.sheets.some((h) => h.endsWith('/assets/app.css'))).toBe(true)
    await expect(page.locator('#entrada a')).toHaveCount(18)
  })

  for (const size of TAMANHOS) {
    test(`início legado ${size.width}×${size.height}: 18 cartões em 2 linhas de 7, foco no 1.º, sem scroll`, async ({
      page,
    }) => {
      await abrirLegado(page, { size })
      const cards = page.locator('#entrada a')
      await expect(cards).toHaveCount(18)
      await expect(cards.first()).toBeFocused()
      const tops = await cards.evaluateAll((els) => els.map((e) => e.getBoundingClientRect().top))
      const linhas: number[][] = []
      for (const t of tops) {
        const l = linhas.find((r) => Math.abs(r[0] - t) < 8)
        if (l) l.push(t)
        else linhas.push([t])
      }
      expect(linhas.map((l) => l.length), 'linhas do início (legado)').toEqual([6, 6, 6])
      expect(linhas[1][0]).toBeGreaterThan(linhas[0][0] + 50)
      await semScroll(page, `início legado ${size.width}x${size.height}`)
      const fs = await page.evaluate(() => ({
        card: parseFloat(getComputedStyle(document.querySelector('#entrada a')!).fontSize),
        h1: parseFloat(getComputedStyle(document.querySelector('#inicio h1')!).fontSize),
      }))
      expect(fs.card).toBeGreaterThanOrEqual(18)
      expect(fs.h1).toBeGreaterThanOrEqual(50)
      // anel de foco visível: outline sólido (sem :focus-visible no Chrome 38)
      const anel = await cards.first().evaluate((e) => {
        const s = getComputedStyle(e)
        return { st: s.outlineStyle, w: parseFloat(s.outlineWidth) }
      })
      expect(anel.st).toBe('solid')
      expect(anel.w).toBeGreaterThanOrEqual(4)
    })
  }

  test('todos os ecrãs e os 18 jogos cabem no ecrã no caminho legado (1920×909 e 1280×720)', async ({
    page,
  }) => {
    for (const size of TAMANHOS) {
      await abrirLegado(page, { size })
      await semScroll(page, `início ${size.width}x${size.height}`)
      await page.keyboard.press('Enter') // 1.º cartão -> modo
      await expect(page.locator('#modo')).toBeVisible()
      await semScroll(page, `modo ${size.width}x${size.height}`)
      await page.keyboard.press('Enter') // sozinho -> escolha
      await expect(page.locator('#escolha')).toBeVisible()
      await semScroll(page, `escolha ${size.width}x${size.height}`)

      for (const g of GAMES) {
        await page.goto(`/?legado=1&tv=1#${g.id}`, { waitUntil: 'load' })
        await expect(page.locator('#escolha')).toBeVisible()
        await page.keyboard.press('Enter')
        await expect(page.locator('#jogo')).toBeVisible()
        await expect
          .poll(() => page.evaluate(() => document.querySelectorAll('#opcoes > *, #cena > *').length))
          .toBeGreaterThan(0)
        await page.waitForTimeout(80)
        await semScroll(page, `jogo ${g.id} ${size.width}x${size.height}`)
        // tudo o que está visível dentro da janela (nada cortado nas margens)
        const fora = await page.evaluate(() => {
          const ecra = document.querySelector('.ecra:not([hidden])')!
          let n = 0
          for (const e of Array.from(ecra.querySelectorAll('*'))) {
            const el = e as HTMLElement
            if (el.closest('[hidden]')) continue
            const s = getComputedStyle(el)
            if (s.display === 'none' || s.visibility === 'hidden') continue
            const r = el.getBoundingClientRect()
            if (r.width === 0 || r.height === 0) continue
            if (r.left < -2 || r.top < -2 || r.right > innerWidth + 2 || r.bottom > innerHeight + 2) n++
          }
          return n
        })
        expect(fora, `${g.id}: elementos fora do ecrã`).toBe(0)
      }
    }
  })

  test('uma ronda inteira de Formas só com setas + OK no app legado (async/await transpilado)', async ({
    page,
  }) => {
    await stubVoz(page)
    await abrirLegado(page, { hash: 'formas' })
    await expect(page.locator('#escolha')).toBeVisible()
    await expect(page.locator('#jogadores button.jogador').first()).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page.locator('#jogo')).toBeVisible()
    const ops = page.locator('#opcoes .carta')
    await expect(ops.first()).toBeFocused()

    const grelha = await page.evaluate(() => {
      const G = (0, eval)('G') as { key: string; round: number }
      const all = Array.from(document.querySelectorAll<HTMLElement>('#opcoes .carta'))
      const idx = all.findIndex((b) => b.dataset.forma === G.key)
      const top0 = all[0].getBoundingClientRect().top
      const cols = all.filter((b) => Math.abs(b.getBoundingClientRect().top - top0) < 6).length
      return { idx, cols: Math.max(1, cols), n: all.length, round: G.round }
    })
    expect(grelha.n).toBeGreaterThanOrEqual(2)
    expect(grelha.idx).toBeGreaterThanOrEqual(0)
    for (let k = 0; k < grelha.idx % grelha.cols; k++) await page.keyboard.press('ArrowRight')
    for (let k = 0; k < Math.floor(grelha.idx / grelha.cols); k++) await page.keyboard.press('ArrowDown')
    await expect(ops.nth(grelha.idx)).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(ops.nth(grelha.idx)).toHaveClass(/\bok\b/)
    await expect
      .poll(
        async () =>
          page.evaluate(() => {
            const G = (0, eval)('G') as { round: number } | null
            return G ? G.round : -1
          }),
        { timeout: 9000 },
      )
      .toBe(2)
    await expect(page.locator('#opcoes .carta').first()).toBeFocused()
  })

  test('simulação Chrome 38: sem Promise/Symbol/Map/Set/fetch/Array.from/Object.assign/append/closest/forEach/key, os polyfills repõem tudo e o jogo arranca', async ({
    page,
  }) => {
    await page.addInitScript((chave) => {
      try {
        localStorage.setItem(chave, '1')
      } catch {
        /* sem localStorage */
      }
      try {
        // globais e métodos que o Chromium 38 (2014) não tem
        delete (window as unknown as Record<string, unknown>).fetch
        delete (window as unknown as Record<string, unknown>).Promise
        delete (window as unknown as Record<string, unknown>).Symbol
        delete (window as unknown as Record<string, unknown>).Map
        delete (window as unknown as Record<string, unknown>).Set
        delete (Array as unknown as Record<string, unknown>).from
        delete (Object as unknown as Record<string, unknown>).assign
        delete (Element.prototype as unknown as Record<string, unknown>).append
        delete (Element.prototype as unknown as Record<string, unknown>).prepend
        delete (Element.prototype as unknown as Record<string, unknown>).closest
        delete (Element.prototype as unknown as Record<string, unknown>).matches
        delete (NodeList.prototype as unknown as Record<string, unknown>).forEach
        delete (String.prototype as unknown as Record<string, unknown>).includes
        delete (Array.prototype as unknown as Record<string, unknown>).includes
        try {
          delete (KeyboardEvent.prototype as unknown as Record<string, unknown>).key
        } catch {
          /* key não configurável */
        }
      } catch {
        /* algum delete falhou: o teste di-lo à mesma pelo estado */
      }
    }, ONB_KEY)
    await page.setViewportSize({ width: 1920, height: 909 })
    await page.goto('/?legado=1&tv=1#formas', { waitUntil: 'load' })
    await expect(page.locator('#escolha')).toBeVisible()
    await expect(page.locator('#jogadores button.jogador').first()).toBeFocused()
    await expect(page.locator('#entrada a')).toHaveCount(18)
    const repostos = await page.evaluate(() => ({
      append: typeof Element.prototype.append,
      closest: typeof Element.prototype.closest,
      fetch: typeof window.fetch,
      from: typeof Array.from,
      assign: typeof Object.assign,
      forEach: typeof NodeList.prototype.forEach,
      includes: typeof ''.includes,
    }))
    expect(repostos).toEqual({
      append: 'function',
      closest: 'function',
      fetch: 'function',
      from: 'function',
      assign: 'function',
      forEach: 'function',
      includes: 'function',
    })
    // o shim pôs xlink:href nos <use href> (SVG2 não existe no Chrome 38)
    const xlink = await page.evaluate(() =>
      document.querySelector('use')!.getAttributeNS('http://www.w3.org/1999/xlink', 'href'),
    )
    expect(xlink).toMatch(/^#/)
    // o app transpilado joga: Enter no jogador -> ecrã do jogo com opções
    await page.keyboard.press('Enter')
    await expect(page.locator('#jogo')).toBeVisible()
    await expect(page.locator('#opcoes .carta').first()).toBeFocused()
  })

  test('verificação da build legada (ES5 + CSS sem var/grid/clamp): node tools/legacy/verify.mjs', () => {
    const out = execFileSync('node', ['tools/legacy/verify.mjs'], {
      cwd: process.cwd(),
      encoding: 'utf8',
    })
    expect(out).toContain('verificação legada OK')
  })

  test('axe: início e uma ronda no caminho legado sem violações', async ({ page }) => {
    async function auditar(nome: string): Promise<void> {
      const resultados = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze()
      const out = join(process.cwd(), 'docs', 'audit')
      mkdirSync(out, { recursive: true })
      writeFileSync(
        join(out, `axe-playwright-${nome}-desktop.json`),
        JSON.stringify(resultados, null, 2) + '\n',
      )
      const todas = resultados.violations
        .map(
          (v) =>
            `[${v.impact}] ${v.id}: ${v.help}\n` +
            v.nodes.map((n) => `  ${n.target.join(' ')} — ${n.failureSummary}`).join('\n'),
        )
        .join('\n\n')
      expect(resultados.violations, `${nome}: violações axe\n${todas}`).toEqual([])
    }
    await abrirLegado(page)
    await auditar('legado-home')
    await page.keyboard.press('Enter') // cartão -> modo
    await expect(page.locator('#modo')).toBeVisible()
    await page.keyboard.press('Enter') // sozinho -> escolha
    await expect(page.locator('#escolha')).toBeVisible()
    await page.keyboard.press('Enter') // jogador -> jogo (letras)
    await expect(page.locator('#jogo')).toBeVisible()
    await expect(page.locator('#opcoes .carta').first()).toBeFocused()
    await auditar('legado-jogo')
  })
})
