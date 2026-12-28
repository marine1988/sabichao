import { expect, test, type Page } from '@playwright/test'
import { gotoHome, longPress, startGame, stubVoz } from './helpers'

/** Abre o painel de níveis (toque longo nas bolinhas) e escolhe um nível dos cinco. */
async function abrirNivel(page: Page, nivel: 1 | 2 | 3 | 4 | 5): Promise<void> {
  await longPress(page, page.locator('#nivel'))
  await expect(page.locator('#nivelPainel')).toBeVisible()
  await expect(page.locator('#nivelLista button')).toHaveCount(5)
  await page.locator('#nivelLista button').nth(nivel - 1).click()
  await expect(page.locator('#nivelPainel')).toBeHidden()
}

test.describe('Qual é diferente?', () => {
  test('nível 1: quatro cartões, um diferente; erro marca a carta e o acerto fecha a ronda', async ({
    page,
  }) => {
    await stubVoz(page)
    await gotoHome(page)
    await startGame(page, 'diferente')

    await expect(page.locator('#jogoTitulo')).toHaveText('Qual é diferente?')
    await expect(page.locator('#nivel')).toHaveAttribute('aria-label', /^Nível 1 de 5/)
    const cartas = page.locator('#opcoes .difCarta')
    await expect(cartas).toHaveCount(4)
    await expect(page.locator('#opcoes .difCarta[data-dif="1"]')).toHaveCount(1)
    await expect(page.locator('#legenda')).toHaveText('Qual é diferente? Olha bem para todos.')

    // a carta diferente é um botão com nome acessível de posição
    await expect(cartas.first()).toHaveAttribute('aria-label', 'cartão 1')

    const errada = page.locator('#opcoes .difCarta[data-dif="0"]').first()
    await errada.click()
    await expect(errada).toHaveClass(/no/)
    await expect(page.locator('#legenda')).toContainText('Esse é igual')

    await page.locator('#opcoes .difCarta[data-dif="1"]').click()
    await expect(page.locator('#opcoes .difCarta.ok')).toHaveCount(1)
    // ronda seguinte: todas as cartas iguais outra vez, sem nenhuma marcada
    await expect
      .poll(async () => page.locator('#opcoes .difCarta.no').count(), { timeout: 15_000 })
      .toBe(0)
    await expect(cartas).toHaveCount(4)
  })

  test('níveis 2 a 5: a grelha cresce (6, 6, 9 e 12 cartões)', async ({ page }) => {
    test.setTimeout(120_000)
    await stubVoz(page)
    await gotoHome(page)
    await startGame(page, 'diferente')

    for (const [nivel, quantas] of [
      [2, 6],
      [3, 6],
      [4, 9],
      [5, 12],
    ] as const) {
      await abrirNivel(page, nivel)
      await expect(page.locator('#opcoes .difCarta')).toHaveCount(quantas)
      await expect(page.locator('#opcoes .difCarta[data-dif="1"]')).toHaveCount(1)
    }
    await expect(page.locator('#nivel')).toHaveAttribute('aria-label', /^Nível 5 de 5/)
  })

  test('demonstração: #ajuda mostra o palco do jogo e fecha', async ({ page }) => {
    await stubVoz(page)
    await gotoHome(page)
    await startGame(page, 'diferente')
    await page.locator('#ajuda').click()
    await expect(page.locator('#demo')).toBeVisible()
    await expect(page.locator('#demoCena .difCarta')).not.toHaveCount(0)
    await page.locator('#demoFechar').click()
    await expect(page.locator('#demo')).toBeHidden()
    await expect(page.locator('#jogo')).toBeVisible()
  })
})

test.describe('Cores', () => {
  test('nível 1: três cores, cada uma com cor, padrão e símbolo; acerto fecha a ronda', async ({
    page,
  }) => {
    await stubVoz(page)
    await gotoHome(page)
    await startGame(page, 'cores')

    await expect(page.locator('#jogoTitulo')).toHaveText('Cores')
    await expect(page.locator('#nivel')).toHaveAttribute('aria-label', /^Nível 1 de 5/)
    const cartas = page.locator('#opcoes .corCarta')
    await expect(cartas).toHaveCount(3)

    // padrão e símbolo em todas as cartas (para quem não distingue bem os tons)
    for (const c of await cartas.all()) {
      await expect(c.locator('.corBlob')).toHaveCount(1)
      await expect(c.locator('.corPad')).toHaveCount(1)
      await expect(c.locator('.corSym')).not.toHaveText('')
    }

    // a pergunta (legenda) nomeia a cor certa: há exatamente uma carta com essa cor
    const pergunta = (await page.locator('#legenda').textContent())?.trim() ?? ''
    expect(pergunta).toMatch(/^Onde está o /)
    const alvo = pergunta.replace(/^Onde está o /, '').replace(/\?$/, '')
    await expect(page.locator(`#opcoes .corCarta[data-cor="${alvo}"]`)).toHaveCount(1)

    // errada (outra cor) e certa
    await page.locator('#opcoes .corCarta').evaluateAll((els, a) => {
      const outra = els.find((e) => (e as HTMLElement).dataset.cor !== a)
      ;(outra as HTMLButtonElement | undefined)?.click()
    }, alvo)
    await expect(page.locator('#opcoes .corCarta.no')).toHaveCount(1)
    await page.locator(`#opcoes .corCarta[data-cor="${alvo}"]`).click()
    await expect(page.locator('#opcoes .corCarta.ok')).toHaveCount(1)
    await expect
      .poll(async () => page.locator('#opcoes .corCarta.no').count(), { timeout: 15_000 })
      .toBe(0)
    await expect(cartas).toHaveCount(3)
  })

  test('níveis 2 a 5: cresce de 4 a 8 cores e acaba com cinco opções', async ({ page }) => {
    test.setTimeout(120_000)
    await stubVoz(page)
    await gotoHome(page)
    await startGame(page, 'cores')

    const ops = async () => page.locator('#opcoes .corCarta').count()
    for (const [nivel, quantas] of [
      [2, 4],
      [3, 4],
      [4, 4],
      [5, 5],
    ] as const) {
      await abrirNivel(page, nivel)
      expect(await ops(), `nível ${nivel}`).toBe(quantas)
    }
  })
})

test.describe('Qual vem a seguir?', () => {
  test('mostra a sequência com «?» e três opções; exatamente uma continua o padrão', async ({
    page,
  }) => {
    await stubVoz(page)
    await gotoHome(page)
    await startGame(page, 'sequencia')

    await expect(page.locator('#jogoTitulo')).toHaveText('Qual vem a seguir?')
    await expect(page.locator('#nivel')).toHaveAttribute('aria-label', /^Nível 1 de 5/)
    const fila = page.locator('#cena .seqFila')
    await expect(fila).toHaveCount(1)
    await expect(fila.locator('.seqCasa')).toHaveCount(5) // 4 símbolos + «?»
    await expect(fila.locator('.seqQ')).toHaveText('?')

    const ops = page.locator('#opcoes .seqOpt')
    await expect(ops).toHaveCount(3)
    await expect(page.locator('#opcoes .seqOpt[data-seq-resp="1"]')).toHaveCount(1)

    // padrão A,B,A,B: a resposta tem de ser igual à 1.ª casa
    const primeira = await fila.locator('.seqCasa').first().textContent()
    const resposta = await page.locator('#opcoes .seqOpt[data-seq-resp="1"]').textContent()
    expect(resposta).toBe(primeira)

    // erro e acerto
    await page
      .locator('#opcoes .seqOpt')
      .evaluateAll((els) => (els.find((e) => (e as HTMLElement).dataset.seqResp !== '1') as HTMLButtonElement).click())
    await expect(page.locator('#opcoes .seqOpt.no')).toHaveCount(1)
    await page.locator('#opcoes .seqOpt[data-seq-resp="1"]').click()
    await expect(page.locator('#opcoes .seqOpt.ok')).toHaveCount(1)
  })

  test('níveis 2 a 5: padrões mais compridos e três símbolos', async ({ page }) => {
    test.setTimeout(120_000)
    await stubVoz(page)
    await gotoHome(page)
    await startGame(page, 'sequencia')
    for (const [nivel, casas] of [
      [2, 6],
      [3, 6],
      [4, 6],
      [5, 7],
    ] as const) {
      await abrirNivel(page, nivel)
      await expect(page.locator('#cena .seqFila .seqCasa')).toHaveCount(casas)
    }
  })
})

test.describe('Sombras', () => {
  test('o palco mostra o objeto e as opções são silhuetas; só uma é a certa', async ({ page }) => {
    await stubVoz(page)
    await gotoHome(page)
    await startGame(page, 'sombra')

    await expect(page.locator('#jogoTitulo')).toHaveText('Sombras')
    await expect(page.locator('#nivel')).toHaveAttribute('aria-label', /^Nível 1 de 5/)
    await expect(page.locator('#cena .sombraAlvo')).toHaveCount(1)
    const ops = page.locator('#opcoes .sombraCarta')
    await expect(ops).toHaveCount(3)
    await expect(page.locator('#opcoes .sombraCarta[data-sombra="1"]')).toHaveCount(1)
    // as opções são desenhadas como silhueta (filtro que as põe pretas)
    const filtro = await page
      .locator('#opcoes .sombraOp')
      .first()
      .evaluate((e) => getComputedStyle(e).filter)
    expect(filtro).toContain('brightness')

    await page
      .locator('#opcoes .sombraCarta')
      .evaluateAll((els) =>
        (els.find((e) => (e as HTMLElement).dataset.sombra !== '1') as HTMLButtonElement).click(),
      )
    await expect(page.locator('#opcoes .sombraCarta.no')).toHaveCount(1)
    await page.locator('#opcoes .sombraCarta[data-sombra="1"]').click()
    await expect(page.locator('#opcoes .sombraCarta.ok')).toHaveCount(1)
  })

  test('tablet 9": as silhuetas cabem nas cartas e o alvo cabe na lupa (768×1024, 1024×600 e 1280×800)', async ({
    page,
  }) => {
    test.setTimeout(120_000)
    await stubVoz(page)
    await gotoHome(page)
    await startGame(page, 'sombra')
    await abrirNivel(page, 5)
    for (const [w, h] of [
      [768, 1024],
      [1024, 600],
      [1280, 800],
    ] as const) {
      await page.setViewportSize({ width: w, height: h })
      await page.waitForTimeout(350)
      const m = await page.evaluate(() => {
        const R = (e: Element) => e.getBoundingClientRect()
        const over = (a: DOMRect, b: DOMRect) =>
          Math.max(b.left - a.left, a.right - b.right, b.top - a.top, a.bottom - b.bottom)
        const cards = [...document.querySelectorAll('#opcoes .sombraCarta')]
        let opMax = 0
        let overCard = 0
        for (const c of cards) {
          const op = c.querySelector('.sombraOp') as HTMLElement
          opMax = Math.max(opMax, R(op).width / R(c).width)
          overCard = Math.max(overCard, over(R(op), R(c)))
        }
        const lupa = document.querySelector('#cena .lupa') as HTMLElement
        const alvo = document.querySelector('#cena .sombraAlvo') as HTMLElement
        return {
          opMax,
          overCard: Math.round(overCard),
          alvoMax: R(alvo).width / R(lupa).width,
          overAlvo: Math.round(over(R(alvo), R(lupa))),
          cards: cards.length,
          ecra: [document.documentElement.scrollWidth, document.documentElement.scrollHeight],
        }
      })
      expect(m.cards, `${w}x${h}: cinco opções`).toBe(5)
      expect(m.opMax, `${w}x${h}: silhueta até 60% da carta`).toBeLessThanOrEqual(0.6)
      expect(m.overCard, `${w}x${h}: silhueta dentro da carta`).toBeLessThanOrEqual(1)
      expect(m.alvoMax, `${w}x${h}: alvo até 58% da lupa`).toBeLessThanOrEqual(0.58)
      expect(m.overAlvo, `${w}x${h}: alvo dentro da lupa`).toBeLessThanOrEqual(1)
      expect(m.ecra[0], `${w}x${h}: sem scroll horizontal`).toBeLessThanOrEqual(w)
    }
  })

  test('níveis 2 a 5: 4 a 5 opções e a sombra rodada nos níveis altos', async ({ page }) => {
    test.setTimeout(120_000)
    await stubVoz(page)
    await gotoHome(page)
    await startGame(page, 'sombra')
    for (const [nivel, quantas] of [
      [2, 4],
      [3, 4],
      [4, 5],
      [5, 5],
    ] as const) {
      await abrirNivel(page, nivel)
      await expect(page.locator('#opcoes .sombraCarta')).toHaveCount(quantas)
    }
    await expect(page.locator('#cena .sombraAlvo')).toHaveClass(/rot2/)
  })
})
