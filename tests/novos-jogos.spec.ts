import { expect, test, type Page } from '@playwright/test'
import { falado, gotoHome, longPress, openParents, startGame, stubVoz } from './helpers'

/** Cartas do tabuleiro da memória: índice e objeto de cada uma (data-item). */
async function lerCartas(page: Page): Promise<{ i: number; item: string }[]> {
  return page.locator('#opcoes .memCarta').evaluateAll((els) =>
    els.map((e, i) => ({ i, item: e.getAttribute('data-item') ?? '' })),
  )
}

/** Agrupa os índices das cartas por objeto (cada objeto aparece duas vezes). */
function pares(cartas: { i: number; item: string }[]): Map<string, number[]> {
  const m = new Map<string, number[]>()
  for (const c of cartas) m.set(c.item, [...(m.get(c.item) ?? []), c.i])
  return m
}

test.describe('Memória', () => {
  test('nível 1: 4 pares virados para baixo, com nome acessível e alvos ≥44 px', async ({ page }) => {
    await gotoHome(page)
    await startGame(page, 'memoria')

    const cartas = page.locator('#opcoes .memCarta')
    await expect(cartas).toHaveCount(8)
    await expect(page.locator('#legenda')).toContainText('Encontra os pares iguais')
    await expect(page.locator('#vivo')).toContainText('Encontra os pares iguais')

    // todas começam viradas para baixo, e o nome acessível diz isso
    for (const c of await cartas.all()) {
      await expect(c).toHaveAttribute('aria-label', 'carta virada para baixo')
    }

    // quatro objetos distintos, dois de cada
    const cartasLidas = await lerCartas(page)
    expect(cartasLidas).toHaveLength(8)
    expect(new Set(cartasLidas.map((c) => c.item)).size).toBe(4)
    for (const [, idx] of pares(cartasLidas)) expect(idx).toHaveLength(2)

    // alvo de toque com pelo menos 44x44
    const caixa = await cartas.first().boundingBox()
    expect(caixa?.width ?? 0).toBeGreaterThanOrEqual(44)
    expect(caixa?.height ?? 0).toBeGreaterThanOrEqual(44)

    // a carta é um botão (funciona por teclado, ver teste próprio)
    expect(await cartas.first().evaluate((e) => e.tagName)).toBe('BUTTON')
  })

  test('revelar diz o nome; o par igual fica e o par diferente volta a virar', async ({ page }) => {
    await stubVoz(page)
    await gotoHome(page)
    await startGame(page, 'memoria')

    const cartas = page.locator('#opcoes .memCarta')
    const lidas = await lerCartas(page)
    const item = lidas[0].item
    const iguais = (pares(lidas).get(item) ?? []).slice()
    const outro = lidas.find((c) => c.item !== item)
    expect(iguais).toHaveLength(2)
    expect(outro, 'o tabuleiro tem de ter mais do que um objeto').toBeTruthy()

    // 1.ª carta: vira e a voz diz o nome
    await cartas.nth(iguais[0]).click()
    await expect(cartas.nth(iguais[0])).toHaveClass(/vista/)
    await expect(cartas.nth(iguais[0])).toHaveAttribute('aria-label', item)
    expect((await falado(page)).join(' | '), 'a voz tem de dizer o objeto').toContain(item)

    // 2.ª carta, diferente: as duas viram ao fim de ~800 ms
    await cartas.nth(outro!.i).click()
    await expect(cartas.nth(outro!.i)).toHaveClass(/vista/)
    await expect(cartas.nth(iguais[0])).not.toHaveClass(/vista/, { timeout: 3000 })
    await expect(cartas.nth(outro!.i)).not.toHaveClass(/vista/)
    await expect(cartas.nth(iguais[0])).toHaveAttribute('aria-label', 'carta virada para baixo')
    await expect(page.locator('#legenda')).toContainText('Não é par')

    // o par igual fica à vista e ganha o estado "par encontrado"
    await cartas.nth(iguais[0]).click()
    await cartas.nth(iguais[1]).click()
    await expect(cartas.nth(iguais[0])).toHaveClass(/par/)
    await expect(cartas.nth(iguais[1])).toHaveClass(/par/)
    await expect(cartas.nth(iguais[0])).toHaveAttribute('aria-label', `${item}, par encontrado`)
    await expect(cartas.nth(iguais[1])).toHaveAttribute('aria-label', `${item}, par encontrado`)
    // e o par não volta a virar
    await page.waitForTimeout(1200)
    await expect(cartas.nth(iguais[0])).toHaveClass(/vista/)
  })

  test('completa o tabuleiro, anuncia o fim e o botão repetir abre um novo', async ({ page }) => {
    await gotoHome(page)
    await startGame(page, 'memoria')

    const cartas = page.locator('#opcoes .memCarta')
    for (const [, idx] of pares(await lerCartas(page))) {
      await cartas.nth(idx[0]).click()
      await cartas.nth(idx[1]).click()
      await expect(cartas.nth(idx[0])).toHaveClass(/par/)
      await expect(cartas.nth(idx[1])).toHaveClass(/par/)
    }

    // o tabuleiro acaba: o anúncio "Encontraste todos os pares!" passa pela região aria-live
    // e a estrela do tabuleiro fica cheia (sem erros). A sessão continua: outro tabuleiro,
    // todo virado para baixo.
    await expect(page.locator('#vivo')).toHaveText('Encontraste todos os pares!', { timeout: 10_000 })
    // a barra de estrelas mostra o caminho: 1 estrela cheia de 3 para o próximo nível
    await expect(page.locator('#estrelas span.cheia')).toHaveCount(1, { timeout: 10_000 })
    await expect(page.locator('#estrelas span')).toHaveCount(3)
    await expect(page.locator('#opcoes .memCarta')).toHaveCount(8)
    await expect(page.locator('#opcoes .memCarta.par')).toHaveCount(0)
    await expect(page.locator('#opcoes .memCarta.vista')).toHaveCount(0)
    // o ecrã final não aparece: o tabuleiro seguinte começa logo (sem parar o jogo)
    await expect(page.locator('#fim')).not.toBeVisible()
    await expect(page.locator('#jogo')).toBeVisible()
    expect(await page.evaluate(() => (0, eval)('G.lv'))).toBe(1)
  })

  test('com erros: sem estrela cheia, o erro volta a virar (não conta como tabuleiro limpo)', async ({
    page,
  }) => {
    await gotoHome(page)
    await startGame(page, 'memoria')
    const cartas = page.locator('#opcoes .memCarta')
    const lidas = await lerCartas(page)
    const grupos = [...pares(lidas).values()].map((idx) => idx.slice())
    // falha: duas cartas diferentes
    const a = grupos[0][0]
    const outra = grupos[1][0]
    await cartas.nth(a).click()
    await cartas.nth(outra).click()
    await expect(cartas.nth(a)).not.toHaveClass(/vista/)
    for (const idx of grupos) {
      await cartas.nth(idx[0]).click()
      await cartas.nth(idx[1]).click()
      await expect(cartas.nth(idx[0])).toHaveClass(/par/)
      await expect(cartas.nth(idx[1])).toHaveClass(/par/)
    }
    // com um erro o tabuleiro não conta para subir: fica a meia estrela (não a cheia) e outro começa
    await expect
      .poll(
        () =>
          page.evaluate(() => {
            const cs = document.querySelectorAll<HTMLElement>('#opcoes .memCarta')
            const G = (0, eval)('G') as { locked: boolean }
            return !G.locked && cs.length === 8 && !cs[0].classList.contains('par')
          }),
        { timeout: 10_000 },
      )
      .toBe(true)
    await expect(page.locator('#estrelas span.cheia')).toHaveCount(0)
    await expect(page.locator('#estrelas span.meia')).toHaveCount(1)
    expect(await page.evaluate(() => (0, eval)('G.lv'))).toBe(1)
  })

  test('sobe de nível: 3 tabuleiros completos sem erros → 6 pares (nível 2) e outra vez → 8 (nível 3)', async ({
    page,
  }) => {
    // 13 tabuleiros (até ao nível 5, com a fala pelo meio de cada um): mais que os 30 s por omissão
    test.setTimeout(120_000)
    await gotoHome(page)
    await startGame(page, 'memoria')

    /** Completa o tabuleiro atual sem errar (todos os pares certos). */
    const completar = async (): Promise<void> => {
      await expect(page.locator('#jogo')).toBeVisible()
      const cartasAgora = page.locator('#opcoes .memCarta')
      const quantas = await cartasAgora.count()
      for (const [, idx] of pares(await lerCartas(page))) {
        await cartasAgora.nth(idx[0]).click()
        await cartasAgora.nth(idx[1]).click()
      }
      // último par: espera o tabuleiro novo (mais pares, ou o mesmo sem nenhum par feito)
      await page.waitForFunction(
        (n) => {
          const cs = document.querySelectorAll<HTMLElement>('#opcoes .memCarta')
          const G = (0, eval)('G') as { locked: boolean; round: number } | null
          if (!G || G.locked || cs.length === 0) return false
          return cs.length !== n || !cs[0].classList.contains('par')
        },
        quantas,
        { timeout: 15_000 },
      )
      // o tabuleiro novo só começa depois de a voz acabar "Encontraste todos os pares!"
      await expect
        .poll(() => page.evaluate(() => (0, eval)('G.locked')), { timeout: 15_000 })
        .toBe(false)
    }

    const paresDoTabuleiro = async () =>
      new Set((await lerCartas(page)).map((c) => c.item)).size
    const nivelAtual = () => page.evaluate(() => (0, eval)('G.lv'))

    // nível 1: 4 pares, barra de estrelas vazia (0 de 3 até ao nível 2)
    await expect(page.locator('#opcoes .memCarta')).toHaveCount(8)
    await expect(page.locator('#nivel i.on')).toHaveCount(1)
    await expect(page.locator('#estrelas span.cheia')).toHaveCount(0)
    await expect(page.locator('#estrelas span')).toHaveCount(3)

    // 3 tabuleiros limpos seguidos → nível 2 (6 pares = 12 cartas)
    for (let i = 0; i < 3; i++) {
      await completar()
      if (i < 2) await expect(page.locator('#estrelas span.cheia')).toHaveCount(i + 1)
    }
    await expect.poll(paresDoTabuleiro, { timeout: 15_000 }).toBe(6)
    await expect(page.locator('#opcoes .memCarta')).toHaveCount(12)
    expect(await nivelAtual()).toBe(2)
    await expect(page.locator('#nivel i.on')).toHaveCount(2)
    // no nível novo a barra recomeça vazia (0 tabuleiros limpos no nível 2)
    await expect(page.locator('#estrelas span.cheia')).toHaveCount(0)

    // mais 3 → nível 3 (8 pares = 16 cartas)
    for (let i = 0; i < 3; i++) await completar()
    await expect.poll(paresDoTabuleiro, { timeout: 20_000 }).toBe(8)
    await expect(page.locator('#opcoes .memCarta')).toHaveCount(16)
    expect(await nivelAtual()).toBe(3)

    // mais 3 → nível 4 (9 pares = 18 cartas)
    for (let i = 0; i < 3; i++) await completar()
    await expect.poll(paresDoTabuleiro, { timeout: 25_000 }).toBe(9)
    await expect(page.locator('#opcoes .memCarta')).toHaveCount(18)
    expect(await nivelAtual()).toBe(4)

    // mais 3 → nível 5 (10 pares = 20 cartas, o máximo)
    for (let i = 0; i < 3; i++) await completar()
    await expect.poll(paresDoTabuleiro, { timeout: 30_000 }).toBe(10)
    await expect(page.locator('#opcoes .memCarta')).toHaveCount(20)
    expect(await nivelAtual()).toBe(5)

    // o nível 5 é o máximo: mais tabuleiros não passam dos 10 pares
    await completar()
    await expect(page.locator('#opcoes .memCarta')).toHaveCount(20)
    expect(await nivelAtual()).toBe(5)
  })

  test('nível alto começa já no tabuleiro certo (nível guardado)', async ({ page }) => {
    await gotoHome(page)
    // semeia o nível 4 para o primeiro jogador no jogo da memória
    await page.evaluate(() => {
      const S = (0, eval)('S') as { players: { g: Record<string, { level: number; fixed: number }> }[] }
      S.players[0].g.memoria.level = 4
      ;(0, eval)('save()')
    })
    await startGame(page, 'memoria')
    await expect(page.locator('#opcoes .memCarta')).toHaveCount(18)
    await expect(page.locator('#nivel i.on')).toHaveCount(4)
  })

  test('abre cartas pelo teclado', async ({ page }) => {
    await gotoHome(page)
    await startGame(page, 'memoria')

    const cartas = page.locator('#opcoes .memCarta')
    await cartas.first().focus()
    await expect(cartas.first()).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(cartas.first()).toHaveClass(/vista/)

    await cartas.nth(1).focus()
    await page.keyboard.press(' ')
    await expect(cartas.nth(1)).toHaveClass(/vista/)
  })
})

test.describe('Formas', () => {
  test('nível 1: três formas, erro dá feedback e o acerto fecha a ronda', async ({ page }) => {
    await stubVoz(page)
    await gotoHome(page)
    await startGame(page, 'formas')

    const cartoes = page.locator('#opcoes .formaCarta')
    await expect(cartoes).toHaveCount(3)
    await expect(page.locator('#opcoes')).toHaveAttribute('data-formas', 'circulo quadrado triangulo')

    // a pergunta nomeia uma das formas que estão à vista
    const pergunta = (await page.locator('#legenda').textContent())?.trim() ?? ''
    expect(pergunta).toMatch(/^Onde está (o|a) /)
    const nomes = await cartoes.evaluateAll((els) =>
      els.map((e) => e.getAttribute('aria-label') ?? ''),
    )
    expect([...nomes].sort()).toEqual(['círculo', 'quadrado', 'triângulo'])
    const alvo = nomes.findIndex((n) => pergunta.includes(n))
    expect(alvo, `a pergunta "${pergunta}" tem de nomear uma das formas à vista`).toBeGreaterThanOrEqual(0)

    // resposta errada: cartão marcado, frase de ajuda e o jogo continua
    const errado = alvo === 0 ? 1 : 0
    await cartoes.nth(errado).click()
    await expect(cartoes.nth(errado)).toHaveClass(/no/)
    await expect(page.locator('#legenda')).toContainText('Procura')
    await expect(cartoes.nth(alvo)).not.toHaveClass(/no/)

    // resposta certa: cartão marcado e a ronda seguinte chega sozinha
    await cartoes.nth(alvo).click()
    await expect(cartoes.nth(alvo)).toHaveClass(/ok/)
    await expect(page.locator('#opcoes .formaCarta.ok')).toHaveCount(0, { timeout: 15_000 })
    await expect(page.locator('#opcoes .formaCarta')).toHaveCount(3)
  })

  test('níveis 2 a 5: junta formas, tira a cor, chegam quatro novas e, no fim, cinco opções', async ({ page }) => {
    await stubVoz(page)
    await gotoHome(page)
    await startGame(page, 'formas')

    const cartoes = page.locator('#opcoes .formaCarta')
    /** Abre o painel de níveis (premição longa na barra de nível) e escolhe um nível. */
    const abrirNivel = async (n: number) => {
      await longPress(page, page.locator('#nivel'))
      await expect(page.locator('#nivelPainel')).toBeVisible()
      await expect(page.locator('#nivelLista button')).toHaveCount(5)
      await page.locator('#nivelLista button').nth(n - 1).click()
      await expect(page.locator('#nivelPainel')).toBeHidden()
    }
    const cores = () =>
      cartoes.evaluateAll((els) =>
        els.map((e) => e.querySelector('svg [fill]')?.getAttribute('fill') ?? ''),
      )
    const transformacoes = () =>
      cartoes.evaluateAll((els) => els.map((e) => e.querySelector('svg g')?.getAttribute('transform') ?? ''))

    // nível 2: o conjunto passa a ter as cinco formas (três opções, cada forma com a sua cor)
    await abrirNivel(2)
    await expect(page.locator('#opcoes')).toHaveAttribute(
      'data-formas',
      'circulo quadrado triangulo retangulo estrela',
    )
    await expect(cartoes).toHaveCount(3)
    expect(new Set(await cores()).size, 'no nível 2 a cor ainda ajuda').toBe(3)
    for (const t of await transformacoes()) {
      // o nível 2 não roda nem encolhe: o transform é um no-op (rotate(0) scale(1))
      expect(t, 'sem rotações no nível 2').toContain('rotate(0) scale(1)')
    }

    // nível 3: quatro opções, rodadas, em tamanhos diferentes e todas da mesma cor
    await abrirNivel(3)
    await expect(cartoes).toHaveCount(4)
    expect(new Set(await cores()).size, 'a cor já não separa as formas').toBe(1)
    const ids = await cartoes.evaluateAll((els) => els.map((e) => e.getAttribute('data-forma')))
    expect(new Set(ids).size).toBe(4)
    for (const t of await transformacoes()) {
      expect(t, 'cada forma do nível 3 tem de estar rodada ou redimensionada').toMatch(
        /rotate\(-?\d+\) scale\(0?\.\d+\)/,
      )
    }

    // o aviso das formas rodadas aparece uma vez, fora da legenda; a pergunta é só «Onde está…?»
    const nota = page.locator('#cena .formaNota')
    await expect(nota).toHaveCount(1)
    await expect(nota).toHaveText('Algumas formas podem estar rodadas ou em tamanhos diferentes.')
    await expect(page.locator('#legenda')).not.toContainText('rodadas')
    const pergunta = (await page.locator('#legenda').textContent())?.trim() ?? ''
    expect(pergunta).toMatch(/^Onde está (o|a) /)

    // resposta certa: ronda seguinte já sem o aviso (não se repete a cada pergunta)
    const nomes = await cartoes.evaluateAll((els) => els.map((e) => e.getAttribute('aria-label') ?? ''))
    const alvo = nomes.findIndex((n) => pergunta.includes(n))
    expect(alvo, `a pergunta "${pergunta}" tem de nomear uma das formas à vista`).toBeGreaterThanOrEqual(0)
    await cartoes.nth(alvo).click()
    await expect(cartoes.nth(alvo)).toHaveClass(/ok/)
    await expect(page.locator('#opcoes .formaCarta.ok')).toHaveCount(0, { timeout: 15_000 })
    await expect(page.locator('#cena .formaNota')).toHaveCount(0)
    await expect(page.locator('#legenda')).not.toContainText('rodadas')

    // nível 4: entram o losango, o pentágono, o hexágono e o oval (o aviso volta, uma vez)
    await abrirNivel(4)
    await expect(page.locator('#opcoes')).toHaveAttribute(
      'data-formas',
      'circulo quadrado triangulo retangulo estrela losango pentagono hexagono oval',
    )
    await expect(cartoes).toHaveCount(4)
    expect(new Set(await cores()).size, 'nível 4 também é de uma só cor').toBe(1)
    await expect(page.locator('#cena .formaNota')).toHaveCount(1)

    // nível 5: cinco opções, mesma cor e as formas mais parecidas entre si
    await abrirNivel(5)
    await expect(cartoes).toHaveCount(5)
    expect(new Set(await cores()).size).toBe(1)
    const ids5 = await cartoes.evaluateAll((els) => els.map((e) => e.getAttribute('data-forma')))
    expect(new Set(ids5).size).toBe(5)
    await expect(page.locator('#cena .formaNota')).toHaveCount(1)

    // e as cinco continuam a ser alvos ≥44 px
    for (const c of await cartoes.all()) {
      const caixa = await c.boundingBox()
      expect(caixa?.width ?? 0).toBeGreaterThanOrEqual(44)
      expect(caixa?.height ?? 0).toBeGreaterThanOrEqual(44)
    }
  })

  test('em inglês: Memory e Shapes com textos e nomes acessíveis em inglês', async ({ page }) => {
    await stubVoz(page)
    await page.addInitScript(() => {
      try {
        localStorage.setItem('sabichao-lingua', 'en')
      } catch {
        /* sem localStorage: o teste falha à vista */
      }
    })
    await gotoHome(page)

    await expect(page.locator('#entrada a[href="#memoria"]')).toContainText('Memory')
    await startGame(page, 'memoria')
    await expect(page.locator('#opcoes .memCarta').first()).toHaveAttribute(
      'aria-label',
      'card face down',
    )
    await expect(page.locator('#legenda')).toContainText('Find the matching pairs')
    await page.locator('#opcoes .memCarta').first().click()
    await expect(page.locator('#opcoes .memCarta').first()).not.toHaveAttribute(
      'aria-label',
      'card face down',
    )

    // Shapes
    await page.locator('#casa').click()
    await expect(page.locator('#menu')).toBeVisible()
    await page.locator('#jogos button[data-jogo="formas"]').click()
    await expect(page.locator('#jogo')).toBeVisible()
    const nomes = await page
      .locator('#opcoes .formaCarta')
      .evaluateAll((els) => els.map((e) => e.getAttribute('aria-label')))
    expect([...(nomes as string[])].sort()).toEqual(['circle', 'square', 'triangle'])
    await expect(page.locator('#legenda')).toContainText('Where is the ')
  })

  test('a lâmpada (demonstração) funciona nos dois jogos novos', async ({ page }) => {
    const erros: string[] = []
    page.on('pageerror', (e) => erros.push(e.message))
    await gotoHome(page)

    for (const id of ['memoria', 'formas'] as const) {
      await startGame(page, id)
      await page.locator('#ajuda').click()
      await expect(page.locator('#demo')).toBeVisible()
      // o palco da demonstração desenha as cartas/formas do jogo (SVG não conta como texto)
      await expect(page.locator('#demoCena .carta')).not.toHaveCount(0)
      await page.locator('#demoFechar').click()
      await expect(page.locator('#demo')).toBeHidden()
      await expect(page.locator('#jogo')).toBeVisible()
      await page.locator('#casa').click()
      await expect(page.locator('#menu')).toBeVisible()
      await page.locator('#menuVoltar').click()
      await expect(page.locator('#inicio')).toBeVisible()
    }
    expect(erros, 'sem erros de JavaScript na demonstração').toEqual([])
  })
})

test.describe('Integração dos jogos novos', () => {
  test('os níveis dos dois jogos aparecem no painel dos pais', async ({ page }) => {
    await gotoHome(page)
    await openParents(page)

    await expect(page.locator('#dif')).toContainText('Memória')
    await expect(page.locator('#dif')).toContainText('Formas')
    // automático + cinco níveis na memória (4, 6, 8, 9 e 10 pares) e cinco nas formas
    for (const [id, niveis] of [
      ['memoria', 5],
      ['formas', 5],
    ] as const) {
      await expect(page.locator(`#dif-${id}-0 option`)).toHaveCount(niveis + 1)
      await expect(page.locator(`#dif-${id}-0`)).toHaveValue('0')
    }
  })
})
