import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { GAMES, ONB_KEY, stubVoz } from './helpers'

/**
 * Modo TV (JGP-53): ecrã grande + comando original (setas, OK, Voltar), sem instalar nada.
 *
 * Corre uma só vez — no projeto desktop — e cada teste põe o viewport de TV
 * (1920x1080 e 1280x720). Os outros dois projetos (mobile/tablet) não repetem isto.
 * O modo liga-se com ?tv=1 (ou sozinho em browser de TV — ver o teste da deteção).
 */
test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'modo TV: corre uma vez, no projeto desktop')
})

const TV_UA =
  'Mozilla/5.0 (Web0S; Linux/SmartTV) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/87.0.4280.88 Safari/537.36'

type Tamanho = { width: number; height: number }
const TAMANHOS: Tamanho[] = [
  { width: 1920, height: 1080 },
  { width: 1280, height: 720 },
]

/** Abre a app em modo TV (?tv=1), com a apresentação já vista, no tamanho pedido. */
async function abrirTV(page: Page, o: { hash?: string; size?: Tamanho } = {}): Promise<void> {
  const { width, height } = o.size ?? TAMANHOS[0]
  await page.setViewportSize({ width, height })
  await page.addInitScript((chave) => {
    try {
      localStorage.setItem(chave, '1')
    } catch {
      /* sem localStorage: a app mostra a apresentação e o teste nota */
    }
  }, ONB_KEY)
  await page.goto(`/?tv=1${o.hash ? '#' + o.hash : ''}`, { waitUntil: 'load' })
  await expect(page.locator('body')).toHaveClass(/\btv\b/)
}

/** Tecla «Voltar» do comando: BrowserBack (webOS, 461), 10009 (Tizen), Escape… */
async function teclaVoltar(page: Page, key: string, keyCode?: number): Promise<void> {
  await page.evaluate(
    ({ key, keyCode }) => {
      const alvo = document.activeElement || document.body
      const ev = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })
      if (keyCode) Object.defineProperty(ev, 'keyCode', { get: () => keyCode })
      alvo.dispatchEvent(ev)
    },
    { key, keyCode },
  )
}

/** Põe o foco num controlo pelo seletor (o mesmo que uma seta faria). */
async function focar(page: Page, sel: string): Promise<void> {
  const ok = await page.evaluate((s) => {
    const TV = (window as unknown as { TV: { focar: (e: Element | null) => boolean } }).TV
    return TV.focar(document.querySelector(s))
  }, sel)
  expect(ok, `focar ${sel}`).toBe(true)
}

/** Sem scroll horizontal nem vertical: na TV nada pode ficar escondido fora do ecrã. */
async function cabeNoEcra(page: Page, tag = ''): Promise<void> {
  const m = await page.evaluate(() => ({
    sh: document.documentElement.scrollHeight,
    ih: window.innerHeight,
    sw: document.documentElement.scrollWidth,
    iw: window.innerWidth,
  }))
  expect(m.sw, `${tag}: largura`).toBeLessThanOrEqual(m.iw + 1)
  expect(m.sh, `${tag}: altura`).toBeLessThanOrEqual(m.ih + 1)
}

/**
 * BFS com as setas: parte do foco atual e tenta as quatro direções em cada controlo
 * (TV.mover é o mesmo motor das teclas). Devolve os controlos que ficaram por alcançar.
 */
async function alcancaveis(
  page: Page,
): Promise<{ total: number; vistos: number; falta: string[] }> {
  return page.evaluate(() => {
    type Motor = { ambito: () => Element | null; mover: (d: string) => Element | null }
    const TV = (window as unknown as { TV: Motor }).TV
    const scope = TV.ambito()
    if (!scope) return { total: 0, vistos: 0, falta: ['sem ecrã visível'] }
    const SEL =
      'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'
    const all = Array.from(scope.querySelectorAll<HTMLElement>(SEL)).filter(
      (e) => e.getClientRects().length > 0 && !e.closest('[hidden]'),
    )
    const idx = new Map<HTMLElement, number>(all.map((e, i) => [e, i]))
    const start = idx.get(document.activeElement as HTMLElement)
    if (start === undefined) return { total: all.length, vistos: 0, falta: ['foco fora do âmbito'] }
    const vistos = new Set<number>([start])
    const fila: number[] = [start]
    const dirs = ['right', 'left', 'down', 'up']
    while (fila.length) {
      const i = fila.shift()!
      for (const d of dirs) {
        all[i].focus()
        const al = TV.mover(d) as HTMLElement | null
        const j = al ? idx.get(al) : undefined
        if (j !== undefined && !vistos.has(j)) {
          vistos.add(j)
          fila.push(j)
        }
      }
    }
    const falta = all
      .map((_, i) => i)
      .filter((i) => !vistos.has(i))
      .map(
        (i) =>
          `${all[i].id || all[i].className || all[i].tagName}|${(all[i].getAttribute('aria-label') || all[i].textContent || '').trim().slice(0, 24)}`,
      )
    return { total: all.length, vistos: vistos.size, falta }
  })
}

/** G.locked/round/key — o estado que a app guarda enquanto o jogo corre. */
async function estadoG(page: Page): Promise<{ round: number; key: string; locked: boolean }> {
  return page.evaluate(() => {
    const G = (0, eval)('G') as { round: number; key: string | number; locked: boolean } | null
    return G
      ? { round: G.round, key: String(G.key), locked: !!G.locked }
      : { round: -1, key: '', locked: false }
  })
}

test.describe('Deteção do modo TV', () => {
  test('?tv=1 liga, ?tv=0 desliga e um browser de TV em ecrã grande liga sozinho', async ({
    page,
    browser,
    baseURL,
  }) => {
    await page.setViewportSize({ width: 1920, height: 1080 })
    await page.addInitScript((chave) => {
      try {
        localStorage.setItem(chave, '1')
      } catch {
        /* sem localStorage */
      }
    }, ONB_KEY)

    await page.goto('/?tv=1', { waitUntil: 'load' })
    await expect(page.locator('body')).toHaveClass(/\btv\b/)
    await expect(page.locator('#inicio .tvDica')).toBeVisible()
    await expect(page.locator('#inicio .tvDica')).toContainText('setas do comando')

    // um portátil/PC normal (1440x900, com rato) fica como estava: sem modo TV
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/', { waitUntil: 'load' })
    await expect(page.locator('body')).not.toHaveClass(/\btv\b/)
    await expect(page.locator('#inicio .tvDica')).toBeHidden()

    await page.goto('/?tv=0', { waitUntil: 'load' })
    await expect(page.locator('body')).not.toHaveClass(/\btv\b/)

    // UA de TV (LG webOS) num ecrã grande: modo TV sem parâmetro nenhum
    const ctx = await browser.newContext({
      userAgent: TV_UA,
      viewport: { width: 1920, height: 1080 },
      baseURL: baseURL!,
    })
    const p = await ctx.newPage()
    await p.addInitScript((chave) => {
      try {
        localStorage.setItem(chave, '1')
      } catch {
        /* sem localStorage */
      }
    }, ONB_KEY)
    await p.goto('/', { waitUntil: 'load' })
    await expect(p.locator('body')).toHaveClass(/\btv\b/)
    await expect(p.locator('#inicio .tvDica')).toBeVisible()

    // a mesma TV num ecrã pequeno (tablet/telemóvel) não apanha o modo TV
    await p.setViewportSize({ width: 800, height: 480 })
    await p.reload({ waitUntil: 'load' })
    await expect(p.locator('body')).not.toHaveClass(/\btv\b/)
    await expect(p.locator('#inicio .tvDica')).toBeHidden()
    await ctx.close()
  })

  test('sem app.js (browser antigo, p.ex. Chromium 38) mostra aviso legível em vez de ecrã vazio', async ({
    page,
  }) => {
    // simula o browser da LG 55UJ620V: o app.js não chega a correr (SyntaxError), o tv.js sim
    await page.route('**/assets/app.js', (route) => route.abort())
    await page.setViewportSize({ width: 1920, height: 852 })
    await page.addInitScript((chave) => {
      try {
        localStorage.setItem(chave, '1')
      } catch {
        /* sem localStorage */
      }
    }, ONB_KEY)
    await page.goto('/?tv=1', { waitUntil: 'load' })
    const aviso = page.locator('#avisoAntigo')
    await expect(aviso).toBeVisible()
    await expect(aviso.locator('h1')).toHaveText('O browser desta TV é demasiado antigo')
    await expect(aviso).toContainText('sabichao-jogos.vercel.app')
    await expect(aviso).toContainText('Chromium')
    await expect(page.locator('#principal')).toBeHidden()
    await expect(page.locator('#entrada a')).toHaveCount(0)
  })
})

test.describe('Ecrã inicial em ecrã grande', () => {
  for (const size of TAMANHOS) {
    test(`${size.width}×${size.height}: 18 cartões em duas linhas de sete, sem scroll, foco visível no primeiro`, async ({
      page,
    }) => {
      await abrirTV(page, { size })
      const cards = page.locator('#entrada a')
      await expect(cards).toHaveCount(18)
      await expect(cards.first()).toBeFocused()

      // três linhas de sete, sete e quatro (18 jogos)
      const tops = await cards.evaluateAll((els) =>
        els.map((e) => e.getBoundingClientRect().top),
      )
      const linhas: number[][] = []
      for (const t of tops) {
        const l = linhas.find((r) => Math.abs(r[0] - t) < 6)
        if (l) l.push(t)
        else linhas.push([t])
      }
      expect(linhas.map((l) => l.length), 'linhas do início').toEqual([6, 6, 6])
      expect(linhas[1][0], 'segunda linha por baixo da primeira').toBeGreaterThan(linhas[0][0] + 60)

      await cabeNoEcra(page, `início ${size.width}x${size.height}`)

      // legível de longe: título e nome dos cartões grandes; dica do comando à vista
      const fontes = await page.evaluate(() => ({
        cartao: parseFloat(getComputedStyle(document.querySelector('#entrada a')!).fontSize),
        titulo: parseFloat(getComputedStyle(document.querySelector('#inicio h1')!).fontSize),
      }))
      expect(fontes.cartao, 'nome do jogo ≥ 20 px').toBeGreaterThanOrEqual(20)
      expect(fontes.titulo, 'título ≥ 50 px').toBeGreaterThanOrEqual(50)
      await expect(page.locator('.paisinfo')).toBeHidden()

      // anel de foco grosso (5 px) no cartão focado: vê-se da ponta do sofá
      const anel = await cards.first().evaluate((e) => {
        const s = getComputedStyle(e)
        return { w: parseFloat(s.outlineWidth), st: s.outlineStyle }
      })
      expect(anel.st).toBe('solid')
      expect(anel.w).toBeGreaterThanOrEqual(5)
    })
  }

  test('todos os ecrãs e os 18 jogos cabem no ecrã, sem scroll, a 1920×1080 e 1280×720', async ({
    page,
  }) => {
    for (const size of TAMANHOS) {
      await abrirTV(page, { size })
      await cabeNoEcra(page, `início ${size.width}x${size.height}`)

      for (const g of GAMES) {
        // entra pelo endereço do jogo: ecrã «Quem joga sozinho?» -> OK -> jogo
        await page.goto(`/?tv=1#${g.id}`, { waitUntil: 'load' })
        await expect(page.locator('#escolha')).toBeVisible()
        await expect(page.locator('#jogadores button.jogador').first()).toBeFocused()
        await cabeNoEcra(page, `escolha ${g.id} ${size.width}x${size.height}`)

        await page.keyboard.press('Enter')
        await expect(page.locator('#jogo')).toBeVisible()
        await expect
          .poll(() =>
            page.evaluate(
              () =>
                document.querySelectorAll('#opcoes > *, #cena > *').length,
            ),
          )
          .toBeGreaterThan(0)
        await page.waitForTimeout(120)
        await cabeNoEcra(page, `jogo ${g.id} ${size.width}x${size.height}`)
      }
    }
  })
})

test.describe('Setas, OK e Voltar', () => {
  test('setas movem o foco pelos cartões; OK entra no modo, escolhe quem joga e abre o jogo', async ({
    page,
  }) => {
    await abrirTV(page)
    const cards = page.locator('#entrada a')
    await expect(cards.nth(0)).toBeFocused()

    await page.keyboard.press('ArrowRight')
    await expect(cards.nth(1)).toBeFocused()
    await page.keyboard.press('ArrowDown')
    await expect(cards.nth(7)).toBeFocused() // 6 colunas: desce para a mesma coluna
    await page.keyboard.press('ArrowLeft')
    await expect(cards.nth(6)).toBeFocused()
    await page.keyboard.press('ArrowUp')
    await expect(cards.nth(0)).toBeFocused()
    // na ponta esquerda não sai do ecrã nem faz scroll
    await page.keyboard.press('ArrowLeft')
    await expect(cards.nth(0)).toBeFocused()
    // cima a partir da 1.ª linha chega à barra do topo (troféu/roda); baixo volta à grelha
    await page.keyboard.press('ArrowUp')
    expect(['rankBtn', 'config']).toContain(
      await page.evaluate(() => document.activeElement?.id ?? ''),
    )
    await page.keyboard.press('ArrowDown')
    expect(
      await page.evaluate(() => !!document.activeElement?.closest('#entrada')),
      'baixo volta a um cartão da grelha',
    ).toBe(true)

    // OK (Enter) no cartão focado: ecrã de modo já com o foco em «Sozinho»
    await page.keyboard.press('Enter')
    await expect(page.locator('#modo')).toBeVisible()
    await expect(page.locator('#modo1')).toBeFocused()
    await page.keyboard.press('ArrowDown')
    await expect(page.locator('#modo2')).toBeFocused()
    await page.keyboard.press('ArrowUp')
    await expect(page.locator('#modo1')).toBeFocused()
    await page.keyboard.press('Enter')

    // escolher quem joga: foco no 1.º jogador; OK abre o jogo e a ronda foca a 1.ª opção
    await expect(page.locator('#escolha')).toBeVisible()
    await expect(page.locator('#jogadores button.jogador').first()).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page.locator('#jogo')).toBeVisible()
    await expect(page.locator('#opcoes .carta').first()).toBeFocused()
  })

  test('uma ronda inteira só com o comando: setas até à resposta certa, OK, e a ronda seguinte já com o foco na 1.ª opção', async ({
    page,
  }) => {
    await stubVoz(page)
    await abrirTV(page, { hash: 'formas' })
    await expect(page.locator('#escolha')).toBeVisible()
    await expect(page.locator('#jogadores button.jogador').first()).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page.locator('#jogo')).toBeVisible()

    const ops = page.locator('#opcoes .carta')
    await expect(ops.first()).toBeFocused()
    // espera que a animação de entrada dos cartões (chega, 0,38s + atraso por cartão) acabe
    // para a grelha medida em baixo ser a geometria final (senão as setas podem falhar)
    await page.evaluate(() =>
      Promise.all(
        Array.from(document.querySelectorAll('#opcoes .carta')).flatMap((e) =>
          e.getAnimations().map((a) => a.finished.catch(() => {})),
        ),
      ),
    )

    // onde está a resposta certa e como é a grelha (colunas pela 1.ª linha)
    const grelha = await page.evaluate(() => {
      const G = (0, eval)('G') as { key: string }
      const all = Array.from(document.querySelectorAll<HTMLElement>('#opcoes .carta'))
      const idx = all.findIndex((b) => b.dataset.forma === G.key)
      const top0 = all[0]?.getBoundingClientRect().top ?? 0
      const cols = all.filter((b) => Math.abs(b.getBoundingClientRect().top - top0) < 6).length
      return { idx, cols: Math.max(1, cols), n: all.length, round: (0, eval)('G').round as number }
    })
    expect(grelha.n, 'opções na ronda').toBeGreaterThanOrEqual(2)
    expect(grelha.idx, 'cartão certo').toBeGreaterThanOrEqual(0)
    expect(grelha.round).toBe(1)

    for (let k = 0; k < grelha.idx % grelha.cols; k++) await page.keyboard.press('ArrowRight')
    for (let k = 0; k < Math.floor(grelha.idx / grelha.cols); k++) await page.keyboard.press('ArrowDown')
    await expect(ops.nth(grelha.idx)).toBeFocused()

    await page.keyboard.press('Enter')
    // a certa fica marcada, a voz fecha a ronda e a ronda seguinte pinta-se sozinha
    await expect(ops.nth(grelha.idx)).toHaveClass(/\bok\b/)
    await expect
      .poll(async () => (await estadoG(page)).round, { timeout: 9000 })
      .toBe(2)
    await expect(page.locator('#opcoes .carta').first()).toBeFocused()
    await expect(page.locator('#opcoes .carta').first()).not.toHaveClass(/\bok\b/)
  })

  test('Voltar (BrowserBack 461, Tizen 10009, Escape) fecha o diálogo e sobe um ecrã, como os botões Voltar', async ({
    page,
  }) => {
    await abrirTV(page, { hash: 'formas' })
    await expect(page.locator('#escolha')).toBeVisible()
    await page.keyboard.press('Enter')
    await expect(page.locator('#jogo')).toBeVisible()
    await page.waitForTimeout(150)

    // jogo -> menu do jogo -> início
    await teclaVoltar(page, 'BrowserBack', 461)
    await expect(page.locator('#menu')).toBeVisible()
    await expect(page.locator('#jogo')).toBeHidden()
    await expect(page.locator('#jogos button').first()).toBeFocused()
    await teclaVoltar(page, '', 10009) // Tizen manda o código sem nome de tecla
    await expect(page.locator('#inicio')).toBeVisible()
    await expect(page.locator('#entrada a').first()).toBeFocused()

    // no início, Voltar não faz nada (não sai da app nem muda de ecrã)
    await teclaVoltar(page, 'BrowserBack', 461)
    await expect(page.locator('#inicio')).toBeVisible()
    await expect(page.locator('#entrada a').first()).toBeFocused()

    // cartão -> modo; Escape volta ao início com o foco no 1.º cartão
    await page.keyboard.press('Enter')
    await expect(page.locator('#modo')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.locator('#inicio')).toBeVisible()
    await expect(page.locator('#entrada a').first()).toBeFocused()

    // cartão -> modo -> sozinho -> escolha; Voltar sobe ao início (como o botão Voltar)
    await page.keyboard.press('Enter')
    await page.keyboard.press('Enter')
    await expect(page.locator('#escolha')).toBeVisible()
    await teclaVoltar(page, 'BrowserBack', 461)
    await expect(page.locator('#inicio')).toBeVisible()

    // com companhia: Voltar volta ao ecrã de modo do mesmo jogo
    await page.keyboard.press('Enter')
    await expect(page.locator('#modo')).toBeVisible()
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Enter')
    await expect(page.locator('#companhia')).toBeVisible()
    await teclaVoltar(page, 'BrowserBack', 461)
    await expect(page.locator('#modo')).toBeVisible()
    await expect(page.locator('#modo1')).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(page.locator('#inicio')).toBeVisible()

    // diálogo aberto (conta de adulto da roda dentada): Voltar fecha só o diálogo
    await focar(page, '#config')
    await page.keyboard.press('Enter')
    await expect(page.locator('#conta')).toBeVisible()
    await expect(page.locator('#contaResp')).toBeFocused()
    await teclaVoltar(page, 'BrowserBack', 461)
    await expect(page.locator('#conta')).toBeHidden()
    await expect(page.locator('#config')).toBeFocused()
  })

  test('todos os controlos de cada ecrã são alcançáveis só com as setas (início, modo, escolha, jogo, painéis)', async ({
    page,
  }) => {
    await abrirTV(page)

    const inicio = await alcancaveis(page)
    expect(inicio.falta, 'início').toEqual([])
    expect(inicio.total, 'início: 18 jogos + troféu + roda').toBe(20)
    expect(inicio.vistos).toBe(20)

    await focar(page, '#entrada a')
    await page.keyboard.press('Enter')
    await expect(page.locator('#modo')).toBeVisible()
    const modo = await alcancaveis(page)
    expect(modo.falta, 'modo').toEqual([])
    expect(modo.total).toBe(5)

    await focar(page, '#modo1')
    await page.keyboard.press('Enter')
    await expect(page.locator('#escolha')).toBeVisible()
    const escolha = await alcancaveis(page)
    expect(escolha.falta, 'escolha').toEqual([])
    expect(escolha.total).toBe(3) // 1 jogador + campo do nome + voltar (Adicionar desativado)

    await focar(page, '#jogadores button.jogador')
    await page.keyboard.press('Enter')
    await expect(page.locator('#jogo')).toBeVisible()
    await expect(page.locator('#opcoes .carta').first()).toBeFocused()
    const jogo = await alcancaveis(page)
    expect(jogo.falta, 'jogo').toEqual([])
    expect(jogo.total, 'jogo: 4 do topo + opções + ouvir').toBeGreaterThanOrEqual(7)
    expect(jogo.vistos).toBe(jogo.total)

    // painel rápido do nível (roda do topo do jogo): setas + OK abrem, Escape fecha
    await focar(page, '#nivel')
    await page.keyboard.press('Enter')
    await expect(page.locator('#nivelPainel')).toBeVisible()
    const nivel = await alcancaveis(page)
    expect(nivel.falta, 'painel do nível').toEqual([])
    expect(nivel.total).toBeGreaterThanOrEqual(4)
    await page.keyboard.press('Escape')
    await expect(page.locator('#nivelPainel')).toBeHidden()
    await expect(page.locator('#nivel')).toBeFocused()

    // painel dos pais (73 controlos: língua, contas, jogadores, níveis, letras, voz, áudio, rondas)
    await page.evaluate(() => (0, eval)('openPais()'))
    await expect(page.locator('#pais')).toBeVisible()
    await expect(page.locator('#pais').locator('button').first()).toBeFocused()
    const pais = await alcancaveis(page)
    expect(pais.falta, 'painel dos pais').toEqual([])
    expect(pais.total).toBeGreaterThanOrEqual(50)
    expect(pais.vistos).toBe(pais.total)
  })

  test('painel dos pais com o comando: no select cima/baixo muda o valor e esquerda sai; no texto as setas horizontais ficam no cursor e baixo sai', async ({
    page,
  }) => {
    await abrirTV(page)
    await page.evaluate(() => (0, eval)('openPais()'))
    await expect(page.locator('#pais')).toBeVisible()

    await focar(page, '#sexo0')
    await expect(page.locator('#sexo0')).toBeFocused()
    const antes = await page.locator('#sexo0').inputValue()
    await page.keyboard.press('ArrowDown')
    const depois = await page.locator('#sexo0').inputValue()
    expect(depois, 'baixo muda a opção do select').not.toBe(antes)
    expect(await page.evaluate(() => (0, eval)('S').players[0].sexo)).toBe(depois)
    await expect(page.locator('#sexo0')).toBeFocused()
    await page.keyboard.press('ArrowUp')
    await expect(page.locator('#sexo0')).toHaveValue(antes)

    // esquerda sai do select para o campo de nome (o controlo anterior da linha)
    await page.keyboard.press('ArrowLeft')
    await expect(page.locator('#nome0')).toBeFocused()

    // no campo de texto as setas horizontais são do cursor: o foco fica onde está
    await page.keyboard.press('ArrowLeft')
    await page.keyboard.press('ArrowRight')
    await expect(page.locator('#nome0')).toBeFocused()
    // baixo sai do campo para o controlo seguinte (Adicionar jogador)
    await page.keyboard.press('ArrowDown')
    await expect(page.locator('#nome0')).not.toBeFocused()
    await expect(page.locator('#addJog')).toBeFocused()
  })
})

test.describe('Acessibilidade do modo TV (axe)', () => {
  async function auditar(page: Page, nome: string): Promise<void> {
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

  test('início e uma ronda em modo TV sem violações', async ({ page }) => {
    await abrirTV(page)
    await auditar(page, 'tv-home')
    await page.keyboard.press('Enter') // cartão Caça às Letras -> modo
    await expect(page.locator('#modo')).toBeVisible()
    await page.keyboard.press('Enter') // Sozinho -> quem joga
    await expect(page.locator('#escolha')).toBeVisible()
    await page.keyboard.press('Enter') // 1.º jogador -> jogo
    await expect(page.locator('#jogo')).toBeVisible()
    await expect(page.locator('#opcoes .carta').first()).toBeFocused()
    await auditar(page, 'tv-jogo')
  })
})
