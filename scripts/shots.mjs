// Capturas do novo visual (docs/audit) + relatório de erros de consola.
// Uso: node scripts/shots.mjs [pasta-de-saída]
import { chromium } from '@playwright/test'
import { mkdirSync } from 'node:fs'

const BASE = process.env.BASE || 'http://localhost:4173'
const OUT = process.argv[2] || 'docs/audit'
const SIZES = [
  [390, 844],
  [768, 1024],
  [1440, 900],
]
mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch()
const problemas = []

/** Recolhe erros de consola, exceções e pedidos falhados de uma página. */
function ligarErros(page, tag) {
  page.on('console', (m) => {
    if (m.type() === 'error') problemas.push(`${tag} console.error: ${m.text()}`)
  })
  page.on('pageerror', (e) => problemas.push(`${tag} pageerror: ${e.message}`))
  page.on('requestfailed', (r) => {
    // o prefetch do áudio é cancelado pela navegação entre ecrãs: um ERR_ABORTED em
    // /assets/audio/ é esperado e não é um pedido falhado a sério
    if (r.failure()?.errorText === 'net::ERR_ABORTED' && r.url().includes('/assets/audio/')) return
    problemas.push(`${tag} requestfailed: ${r.url()} — ${r.failure()?.errorText ?? '?'}`)
  })
}

/** Responde a uma ronda de companhia no Caça às Letras e espera pela ronda seguinte ou pelo fim. */
async function responderLetras(page, acertar) {
  const antes = await page.evaluate(() => (0, eval)('G.round'))
  const info = await page.evaluate(() => {
    const G = (0, eval)('G')
    const ops = [...document.querySelectorAll('#opcoes button')]
    const semAcento = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase()
    const key = semAcento(String(G.key))
    const idx = ops.findIndex((b) => semAcento(b.querySelector('.palavra b')?.textContent ?? '') === key)
    return { idx, n: ops.length }
  })
  if (info.idx < 0 || info.n < 2) throw new Error(`ronda de companhia sem opções: ${JSON.stringify(info)}`)
  await page.locator('#opcoes button').nth(acertar ? info.idx : info.idx === 0 ? 1 : 0).click()
  await page.waitForFunction(
    (r0) => {
      const fim = document.getElementById('dueloFim')
      if (fim && !fim.hidden) return true
      const G = (0, eval)('G')
      return !!G && G.round > r0 && !G.locked
    },
    antes,
    { timeout: 20_000 },
  )
}

for (const [w, h] of SIZES) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, locale: 'pt-PT' })
  const page = await ctx.newPage()
  const tag = `${w}x${h}`
  ligarErros(page, tag)
  // API falsa do ranking (sem rede; o script nunca chega a criar contas)
  await page.route('**/api/**', async (route) => {
    const url = new URL(route.request().url())
    if (url.pathname.endsWith('/api/ranking')) {
      const jogo = url.searchParams.get('jogo') || 'geral'
      const top =
        jogo === 'geral'
          ? [
              { posicao: 1, nome: 'Lia', avatar: '🦉', total: 7 },
              { posicao: 2, nome: 'Rui', avatar: '🦊', total: 4 },
              { posicao: 3, nome: 'Maria', total: 3 },
            ]
          : [
              { posicao: 1, nome: 'Lia', avatar: '🦉', nivel: 4 },
              { posicao: 2, nome: 'Rui', avatar: '🦊', nivel: 2 },
            ]
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        headers: { 'Cache-Control': 'no-store' },
        body: JSON.stringify({ jogo, top }),
      })
    }
    return route.fulfill({ status: 404, contentType: 'application/json', body: '{"erro":"metodo"}' })
  })
  const ver = (sel) => page.locator(sel).first().isVisible()

  // 0. apresentação de entrada (primeira utilização): um só ecrã, sem perguntas
  await page.goto(BASE + '/', { waitUntil: 'load' })
  await page.evaluate(() => document.fonts.ready)
  await page.locator('#onboarding').waitFor({ state: 'visible' })
  await page.waitForTimeout(400)
  await page.screenshot({ path: `${OUT}/sabichao-onboarding-${tag}.png` })
  await page.locator('#onbComecar').click()
  await page.locator('#inicio').waitFor({ state: 'visible' })
  await page.waitForTimeout(400)

  // 1. página inicial
  await page.screenshot({ path: `${OUT}/sabichao-home-${tag}.png` })

  // 1b. ranking público (troféu no topo do início; API simulada)
  await page.locator('#rankBtn').click()
  await page.locator('#ranking').waitFor({ state: 'visible' })
  await page.locator('#rankLista .rankItem').first().waitFor({ state: 'visible' })
  await page.waitForTimeout(300)
  await page.screenshot({ path: `${OUT}/sabichao-ranking-${tag}.png` })
  await page.locator('#rankVoltar').click()
  await page.waitForTimeout(300)

  // 2. ecrã de modo → escolha de quem joga sozinho (o 1.º nome é escrito aqui) → jogo
  await page.locator('#entrada a[href="#letras"]').click()
  await page.locator('#modo').waitFor({ state: 'visible' })
  await page.waitForTimeout(250)
  await page.screenshot({ path: `${OUT}/sabichao-modo-${tag}.png` })
  await page.locator('#modoSozinho').click()
  await page.locator('#escolha').waitFor({ state: 'visible' })
  await page.waitForTimeout(250)
  await page.screenshot({ path: `${OUT}/sabichao-escolha-${tag}.png` })
  await page.locator('#escolhaNome').fill('Xavier')
  await page.locator('#escolhaAdd').click()
  await page.locator('#jogo').waitFor({ state: 'visible' })
  await page.waitForTimeout(900)
  await page.screenshot({ path: `${OUT}/sabichao-jogo-${tag}.png` })

  // 3. menu do jogador
  await page.locator('#casa').click()
  await page.waitForTimeout(400)
  await page.screenshot({ path: `${OUT}/sabichao-menu-${tag}.png` })

  // 4. painel dos pais: roda dentada no topo -> conta de adulto -> painel
  await page.locator('#menuVoltar').click()
  await page.waitForTimeout(600)
  await page.locator('#config').click()
  await page.locator('#conta').waitFor({ state: 'visible' })
  await page.waitForTimeout(300)
  await page.screenshot({ path: `${OUT}/sabichao-conta-${tag}.png` })
  const pergunta = await page.locator('#contaPergunta').innerText()
  const fatores = /(\d+)\s*[×x*]\s*(\d+)/.exec(pergunta)
  if (!fatores) {
    problemas.push(`${tag} aviso: conta de adulto sem fatores à vista: ${pergunta}`)
  } else {
    await page.locator('#contaResp').fill(String(Number(fatores[1]) * Number(fatores[2])))
    await page.locator('#contaEntrar').click()
  }
  const abriu = await page
    .locator('#pais')
    .waitFor({ state: 'visible', timeout: 3000 })
    .then(() => true)
    .catch(() => false)
  if (!abriu) problemas.push(`${tag} aviso: a conta certa não abriu o painel dos pais`)
  await page.waitForTimeout(400)
  await page.screenshot({ path: `${OUT}/sabichao-pais-${tag}.png` })
  // secção nova do idioma, no topo do painel
  await page.locator('#lingua').scrollIntoViewIfNeeded()
  await page.waitForTimeout(200)
  await page.screenshot({ path: `${OUT}/sabichao-pais-idioma-${tag}.png` })
  // secção nova do áudio no painel
  await page.locator('#audioSeg').scrollIntoViewIfNeeded()
  await page.waitForTimeout(200)
  await page.screenshot({ path: `${OUT}/sabichao-pais-audio-${tag}.png` })
  // secção nova da conta online + diálogo de criar conta
  await page.locator('#contaOnline').scrollIntoViewIfNeeded()
  await page.waitForTimeout(200)
  await page.screenshot({ path: `${OUT}/sabichao-pais-contas-${tag}.png` })
  await page
    .locator('#contaOnline .contaRow')
    .first()
    .locator('button[data-conta="criar"]')
    .click()
  await page.locator('#dlgCriar').waitFor({ state: 'visible' })
  await page.waitForTimeout(200)
  await page.screenshot({ path: `${OUT}/sabichao-conta-criar-${tag}.png` })
  await page.locator('#criarCancelar').click()
  await page.waitForTimeout(150)
  // diálogo de entrar numa conta existente
  await page
    .locator('#contaOnline .contaRow')
    .first()
    .locator('button[data-conta="entrar"]')
    .click()
  await page.locator('#dlgEntrar').waitFor({ state: 'visible' })
  await page.waitForTimeout(200)
  await page.screenshot({ path: `${OUT}/sabichao-conta-entrar-${tag}.png` })
  await page.locator('#entrarCancelar').click()
  await page.waitForTimeout(150)
  // 6 rondas por sessão: o ecrã final chega depressa (e o estado fica guardado)
  await page.locator('[data-r="6"]').click()
  await page.waitForTimeout(200)
  await page.locator('#fecharPais').click()
  await page.waitForTimeout(300)

  // 5. Fluxo jogo → modo → companhia (2 jogadores): modo, escolha, ronda e ecrã final
  await page.goto(BASE + '/', { waitUntil: 'load' })
  await page.locator('#entrada a[href="#letras"]').click()
  await page.locator('#modo').waitFor({ state: 'visible' })
  await page.waitForTimeout(300)
  await page.screenshot({ path: `${OUT}/sabichao-companhia-modo-${tag}.png` })
  await page.locator('#modoCompanhia').click()
  await page.locator('#companhia').waitFor({ state: 'visible' })
  // Xavier já está guardado; Maria é escrita aqui mesmo, no ecrã de quem joga
  await page.locator('#quemNome').fill('Maria')
  await page.locator('#quemAdd').click()
  await page.waitForTimeout(300)
  await page.screenshot({ path: `${OUT}/sabichao-companhia-escolha-${tag}.png` })
  await page.locator('#quemComecar').click()
  await page.locator('#jogo').waitFor({ state: 'visible' })
  await page.waitForTimeout(900)
  await page.screenshot({ path: `${OUT}/sabichao-companhia-${tag}.png` })
  for (let i = 0; i < 10; i++) await responderLetras(page, i % 4 === 0 || i % 4 === 3)
  await page.locator('#dueloFim').waitFor({ state: 'visible' })
  await page.waitForTimeout(700)
  await page.screenshot({ path: `${OUT}/sabichao-companhia-fim-${tag}.png` })

  // 6. ecrã final de um jogo: acerta nas rondas de "Contar"
  await page.goto(BASE + '/', { waitUntil: 'load' })
  await page.locator('#entrada a[href="#contar"]').click()
  await page.locator('#modo').waitFor({ state: 'visible' })
  await page.locator('#modoSozinho').click()
  await page.locator('#jogadores button.jogador').first().click()
  await page.locator('#jogo').waitFor()
  for (let ronda = 0; ronda < 8; ronda++) {
    if (await ver('#fim')) break
    // uma ronda nova: nenhum cartão marcado
    await page
      .waitForFunction(
        () => {
          const c = [...document.querySelectorAll('#opcoes .carta')]
          return c.length > 0 && !c.some((e) => e.classList.contains('ok') || e.classList.contains('no'))
        },
        undefined,
        { timeout: 15_000 },
      )
      .catch(() => {})
    const cartas = page.locator('#opcoes .carta')
    const n = await cartas.count()
    let ganhou = false
    for (let i = 0; i < n && !ganhou; i++) {
      const alvo = cartas.nth(i)
      if (!(await alvo.isVisible())) continue
      await alvo.click().catch(() => {})
      await page.waitForTimeout(220)
      ganhou = await alvo.evaluate((e) => e.classList.contains('ok')).catch(() => false)
    }
    if (!ganhou) {
      problemas.push(`${tag} aviso: ronda ${ronda + 1} sem resposta certa encontrada`)
      break
    }
    // a ronda fecha depois da voz (o áudio gravado pode levar ~1,5 s): espera pela ronda
    // seguinte (cartões limpos) ou pelo ecrã final antes de continuar
    await page
      .waitForFunction(
        () => {
          const fim = document.getElementById('fim')
          if (fim && !fim.hidden) return true
          const c = [...document.querySelectorAll('#opcoes .carta')]
          return c.length > 0 && !c.some((e) => e.classList.contains('ok') || e.classList.contains('no'))
        },
        undefined,
        { timeout: 15_000 },
      )
      .catch(() => {})
  }
  if (await ver('#fim')) {
    await page.screenshot({ path: `${OUT}/sabichao-fim-${tag}.png` })
  } else {
    problemas.push(`${tag} aviso: não chegou ao ecrã final`)
  }

  // 7. jogos de apoio: tabuleiro da memória, ronda das formas, Bater Palmas, Começa Por…, Rimar, Lê e Escolhe, Pontinhos e Qual Falta?
  for (const jogo of ['memoria', 'formas', 'palmas', 'comeca', 'rimar', 'ler', 'pontinhos', 'falta']) {
    await page.goto(BASE + '/', { waitUntil: 'load' })
    await page.locator(`#entrada a[href="#${jogo}"]`).click()
    await page.waitForSelector('#modo:not([hidden])')
    await page.locator('#modoSozinho').click()
    await page.locator('#jogadores button.jogador').first().click()
    await page.locator('#jogo').waitFor()
    await page.waitForTimeout(700)
    await page.screenshot({ path: `${OUT}/sabichao-${jogo}-${tag}.png` })
  }

  // 8. Quatro jogadores: apresentação → início → modo sem «Contas» → «Quem joga?» a 4
  {
    const ctx4 = await browser.newContext({ viewport: { width: w, height: h }, locale: 'pt-PT' })
    const p4 = await ctx4.newPage()
    ligarErros(p4, `${tag} (4 jogadores)`)
    await p4.goto(BASE + '/', { waitUntil: 'load' })
    await p4.evaluate(() => document.fonts.ready)
    await p4.locator('#onboarding').waitFor({ state: 'visible' })
    await p4.locator('#onbComecar').click()
    await p4.locator('#inicio').waitFor({ state: 'visible' })
    // ecrã de modo: só «Sozinho» e «Com companhia» (sem «Contas»)
    await p4.locator('#entrada a[href="#letras"]').click()
    await p4.locator('#modo').waitFor({ state: 'visible' })
    await p4.waitForTimeout(250)
    await p4.screenshot({ path: `${OUT}/sabichao-modo-sem-contas-${tag}.png` })
    // «Quem joga?»: os quatro nomes escrevem-se aqui, um a um (o 1.º dá nome ao Jogador 1)
    await p4.locator('#modoCompanhia').click()
    await p4.locator('#companhia').waitFor({ state: 'visible' })
    for (const nome of ['Xavier', 'Maria', 'Rita', 'João']) {
      await p4.locator('#quemNome').fill(nome)
      await p4.locator('#quemAdd').click()
    }
    await p4.waitForTimeout(250)
    await p4.screenshot({ path: `${OUT}/sabichao-companhia-4-${tag}.png` })
    await ctx4.close()
  }

  await ctx.close()
}

await browser.close()
console.log(problemas.length ? problemas.join('\n') : 'sem erros de consola nem pedidos falhados')
