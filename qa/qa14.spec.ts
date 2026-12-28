import { expect, test, type Page } from '@playwright/test'
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { GAMES, ONB_KEY, semearJogadores, stubVoz, type GameId } from '../tests/helpers'

/**
 * QA completo (JGP-55): os 18 jogos, um a um, nos 4 modos (1/2/3/4 jogadores) e nos 4 ecrãs
 * (telemóvel 390x844, tablet 768x1024, desktop 1440x900 e televisão 1920x1080 ?tv=1).
 *
 * Em cada ronda verifica que:
 *  - a pergunta (#legenda) e TODAS as opções (#opcoes > *) estão dentro do viewport;
 *  - não há scroll horizontal nem vertical (documentElement.scrollHeight/Width <= viewport);
 *  - a resposta certa é clicável e a ronda avança (ou o jogo acaba);
 *  - em companhia o placar visível bate certo com os pontos;
 *  - no fim: ecrã final dentro do viewport, placar/estrelas, e volta ao início.
 *
 * Este ficheiro NÃO corre na suite normal (testDir './tests'); usa playwright.qa.config.ts.
 * Evidências: docs/audit/jgp55/<ecra>/*.png + resultado.json.
 */

const RAIZ = 'docs/audit/jgp55'

type Visto = { nome: string; width: number; height: number; query?: string }
const VISTOS: Visto[] = [
  { nome: 'telemovel-390x844', width: 390, height: 844 },
  { nome: 'tablet-768x1024', width: 768, height: 1024 },
  { nome: 'desktop-1440x900', width: 1440, height: 900 },
  { nome: 'tv-1920x1080', width: 1920, height: 1080, query: '?tv=1' },
]

const NOMES4 = ['Xavier', 'Maria', 'Rita', 'João']

// Filtros opcionais para depurar: QA_JOGOS=letras,contar QA_MODOS=1,2 QA_VISTOS=telemovel
const SO_JOGOS = process.env.QA_JOGOS ? process.env.QA_JOGOS.split(',') : null
const SO_MODOS = process.env.QA_MODOS ? process.env.QA_MODOS.split(',').map(Number) : null
const SO_VISTOS = process.env.QA_VISTOS ? process.env.QA_VISTOS.split(',') : null

type Registo = {
  jogo: GameId
  modo: 1 | 2 | 3 | 4
  rondas: number
  pontosFim?: number[]
  max?: number
  vencedor?: string
  tituloFim: string
  r1: string
  fim: string
}

async function medir(page: Page): Promise<{ sh: number; sw: number; ih: number; iw: number }> {
  return page.evaluate(() => ({
    sh: document.documentElement.scrollHeight,
    sw: document.documentElement.scrollWidth,
    ih: innerHeight,
    iw: innerWidth,
  }))
}

async function semScroll(page: Page, tag: string): Promise<void> {
  const m = await medir(page)
  expect(m.sw, `${tag}: largura ${m.sw} > ${m.iw}`).toBeLessThanOrEqual(m.iw + 1)
  expect(m.sh, `${tag}: altura ${m.sh} > ${m.ih}`).toBeLessThanOrEqual(m.ih + 1)
}

/** Todos os elementos visíveis de um seletor dentro do viewport (sem cortes). */
async function dentro(page: Page, sel: string, tag: string, min = 1): Promise<number> {
  const r = await page.evaluate((s) => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(s)).filter((e) => {
      if (e.closest('[hidden]')) return false
      const st = getComputedStyle(e)
      if (st.display === 'none' || st.visibility === 'hidden') return false
      const b = e.getBoundingClientRect()
      return b.width > 0 && b.height > 0
    })
    const fora: string[] = []
    for (const e of els) {
      const b = e.getBoundingClientRect()
      if (b.left < -1 || b.top < -1 || b.right > innerWidth + 1 || b.bottom > innerHeight + 1) {
        fora.push(`${e.id || e.className || e.tagName}[${Math.round(b.left)},${Math.round(b.top)} ${Math.round(b.right)},${Math.round(b.bottom)}]`)
      }
    }
    return { n: els.length, fora }
  }, sel)
  expect(r.n, `${tag}: elementos "${sel}" visíveis`).toBeGreaterThanOrEqual(min)
  expect(r.fora, `${tag}: fora do viewport (${sel})`).toEqual([])
  return r.n
}

async function verificarEcra(page: Page, ecra: string, tag: string): Promise<void> {
  await semScroll(page, tag)
  await dentro(page, `.ecra:not([hidden]) h1, .ecra:not([hidden]) h2`, `${tag} títulos`, 0)
  await dentro(page, '.ecra:not([hidden]) button:not([hidden])', `${tag} botões`, 1)
}

/** Verifica a ronda atual: pergunta e opções dentro do ecrã, sem scroll; devolve a legenda. */
async function verificarRonda(page: Page, tag: string): Promise<{ legenda: string; nOps: number }> {
  await semScroll(page, tag)
  const nOps = await dentro(page, '#opcoes > *', `${tag} opções`, 2)
  await dentro(page, '#legenda', `${tag} legenda`)
  await dentro(page, '#jogoTitulo', `${tag} título`)
  const legenda = ((await page.locator('#legenda').textContent()) ?? '').trim()
  expect(legenda.length, `${tag}: pergunta vazia`).toBeGreaterThan(1)
  return { legenda, nOps }
}

type EstadoG = { round: number; mode: string; turn?: number; cnt?: number[]; pts?: number[]; key?: string }

async function estado(page: Page): Promise<EstadoG | null> {
  return page.evaluate(() => {
    const G = (0, eval)('G') as EstadoG | null
    return G ? JSON.parse(JSON.stringify(G)) : null
  })
}

/** Responde à ronda atual (modo solo ou companhia), com a resposta certa ou errada. */
async function responder(page: Page, id: GameId, acertar = true): Promise<void> {
  if (id === 'memoria') {
    if (!acertar) throw new Error('memoria: QA só responde pares certos')
    // encontra um par ainda por encontrar e clica nas duas cartas
    const par = await page.evaluate(() => {
      const cs = Array.from(document.querySelectorAll<HTMLElement>('#opcoes .memCarta'))
      const porItem = new Map<string, number[]>()
      cs.forEach((c, i) => {
        if (c.classList.contains('par')) return
        const it = c.dataset.item ?? ''
        porItem.set(it, [...(porItem.get(it) ?? []), i])
      })
      for (const [, idx] of porItem) if (idx.length >= 2) return idx.slice(0, 2)
      return null
    })
    if (!par) throw new Error('memoria: não encontrei nenhum par por encontrar')
    await page.locator('#opcoes .memCarta').nth(par[0]).click()
    await page.locator('#opcoes .memCarta').nth(par[1]).click()
    await page.waitForFunction(
      ([a, b]) => {
        const cs = document.querySelectorAll<HTMLElement>('#opcoes .memCarta')
        return !!cs[a]?.classList.contains('par') && !!cs[b]?.classList.contains('par')
      },
      [par[0], par[1]],
      { timeout: 10_000 },
    )
    return
  }

  if (id === 'juntar') {
    const plano = await page.evaluate(() => {
      const G = (0, eval)('G') as { key: string }
      const key = String(G.key).replace(/^=/, '').toUpperCase()
      const ps = Array.from(document.querySelectorAll<HTMLButtonElement>('#opcoes .peca'))
      const labels = ps.map((p) => (p.getAttribute('aria-label') ?? '').toUpperCase())
      const ordem: number[] = []
      const usados = new Set<number>()
      let resto = key
      while (resto.length) {
        const i = labels.findIndex((l, idx) => !usados.has(idx) && l.length > 0 && resto.startsWith(l))
        if (i < 0) break
        ordem.push(i)
        usados.add(i)
        resto = resto.slice(labels[i].length)
      }
      return { key, labels, ordem }
    })
    if (acertar) {
      if (!plano.ordem.length) throw new Error(`juntar: sem peças para "${plano.key}" em ${JSON.stringify(plano.labels)}`)
      for (const i of plano.ordem) await page.locator('#opcoes .peca').nth(i).click()
    } else {
      const primeira = plano.labels[plano.ordem[0] ?? 0]
      let mau = plano.labels.findIndex((l) => l !== primeira)
      if (mau < 0) mau = plano.labels.findIndex((_, i) => i !== (plano.ordem[0] ?? 0))
      if (mau < 0) throw new Error(`juntar: sem peça errada (${plano.key})`)
      await page.locator('#opcoes .peca').nth(mau).click()
    }
    return
  }

  const info = await page.evaluate((g) => {
    const G = (0, eval)('G') as { key: string | number }
    const ops = Array.from(document.querySelectorAll<HTMLButtonElement>('#opcoes button'))
    const key = String(G.key)
    let i = -1
    switch (g) {
      case 'letras': {
        const semAcento = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase()
        i = ops.findIndex((b) => semAcento(b.querySelector('.palavra b')?.textContent ?? '') === semAcento(key))
        break
      }
      case 'contar':
      case 'somar':
        i = ops.findIndex((b) => (b.querySelector('.letra')?.textContent ?? '') === key)
        break
      case 'numeros':
        i = ops.findIndex((b) => {
          const letra = b.querySelector('.letra')?.textContent ?? ''
          if (letra) return letra === key
          return b.querySelectorAll('.mini > span').length === Number(key)
        })
        break
      case 'mais':
        i = ops.findIndex((b) => {
          const mini = b.querySelectorAll('.mini > span').length
          if (mini > 0) return mini === Number(key)
          return (b.querySelector('.letra')?.textContent ?? '') === key
        })
        break
      case 'formas':
        i = ops.findIndex((b) => b.dataset.forma === key)
        break
      case 'palmas': {
        const s = document.querySelector('#cena .palmasPalavra')?.getAttribute('data-silabas') ?? ''
        i = ops.findIndex((b) => b.dataset.palmas === s)
        break
      }
      case 'comeca':
        i = ops.findIndex((b) => b.dataset.som === key)
        break
      case 'rimar':
        i = ops.findIndex((b) => b.dataset.rima === '1')
        break
      case 'ler':
      case 'pontinhos':
      case 'falta':
        i = ops.findIndex((b) => b.dataset.certo === '1')
        break
      case 'diferente':
        i = ops.findIndex((b) => b.dataset.dif === '1')
        break
      case 'cores':
        i = ops.findIndex((b) => (b.dataset.cor ?? '') === key)
        break
      case 'sequencia':
        i = ops.findIndex((b) => b.dataset.seqResp === '1')
        break
      case 'sombra':
        i = ops.findIndex((b) => b.dataset.sombra === '1')
        break
    }
    return { idx: i, n: ops.length, key }
  }, id)
  if (info.idx < 0) throw new Error(`${id}: resposta certa não encontrada (chave ${info.key})`)
  if (!acertar && info.n < 2) throw new Error(`${id}: sem segunda opção para errar`)
  const alvo = acertar ? info.idx : info.idx === 0 ? 1 : 0
  await page.locator('#opcoes button').nth(alvo).click()
}

async function esperarFimOuProxima(page: Page, r0: number): Promise<void> {
  await page.waitForFunction(
    (r) => {
      if (document.getElementById('jogo')?.hidden) return true
      const G = (0, eval)('G') as { round: number; locked: boolean } | null
      return !!G && G.round > r && !G.locked
    },
    r0,
    { timeout: 20_000 },
  )
}

test.describe('QA completo JGP-55: 18 jogos × 4 modos × 4 ecrãs', () => {
  for (const visto of VISTOS.filter((v) => !SO_VISTOS || SO_VISTOS.some((s) => v.nome.startsWith(s)))) {
    test(`${visto.nome}: 18 jogos, modos 1/2/3/4, sem scroll nem cortes`, async ({ browser }) => {
      const dir = join(RAIZ, visto.nome)
      mkdirSync(dir, { recursive: true })
      const ctx = await browser.newContext({
        viewport: { width: visto.width, height: visto.height },
        locale: 'pt-PT',
      })
      const page = await ctx.newPage()
      await stubVoz(page)
      await page.addInitScript((chave) => {
        try {
          localStorage.setItem(chave, '1')
        } catch {
          /* sem localStorage */
        }
      }, ONB_KEY)
      await page.goto('/' + (visto.query ?? ''), { waitUntil: 'load' })
      await expect(page.locator('#inicio')).toBeVisible()
      await semearJogadores(page, { n: 4, nomes: NOMES4, sexos: ['m', 'f', 'f', 'm'], faixa: '3-4' })

      // ecrã inicial: os 18 cartões dentro do viewport (o painel dos pais fica abaixo, alcançável por scroll)
      await expect(page.locator('#entrada a')).toHaveCount(18)
      await dentro(page, '#entrada a', `${visto.nome} início cartões`, 14)
      await page.screenshot({ path: join(dir, 'inicio.png') })

      // ecrã de modo: 4 opções dentro do viewport
      await page.locator('#entrada a[href="#letras"]').click()
      await expect(page.locator('#modo')).toBeVisible()
      await verificarEcra(page, 'modo', `${visto.nome} modo`)
      await dentro(page, '#modos button.modoBtn', `${visto.nome} modo opções`, 4)
      await page.screenshot({ path: join(dir, 'modo.png') })
      await page.locator('#modoVoltar').click()
      await expect(page.locator('#inicio')).toBeVisible()

      const registos: Registo[] = []
      let totalRondas = 0

      for (const g of GAMES.filter((x) => !SO_JOGOS || SO_JOGOS.includes(x.id))) {
        for (const modo of ([1, 2, 3, 4] as const).filter((m) => !SO_MODOS || SO_MODOS.includes(m))) {
          const tag = `${visto.nome} ${g.id} m${modo}`
          await page.locator(`#entrada a[href="#${g.id}"]`).click()
          await expect(page.locator('#modo')).toBeVisible()
          await semScroll(page, `${tag} modo`)
          await dentro(page, '#modos button.modoBtn', `${tag} modo opções`, 4)
          await page.locator(`#modo${modo}`).click()

          if (modo === 1) {
            await expect(page.locator('#escolha')).toBeVisible()
            await verificarEcra(page, 'escolha', `${tag} escolha`)
            await dentro(page, '#jogadores button.jogador', `${tag} jogadores`, 4)
            await page.locator('#jogadores button.jogador').first().click()
          } else {
            await expect(page.locator('#companhia')).toBeVisible()
            await verificarEcra(page, 'companhia', `${tag} companhia`)
            const sel = await page.evaluate(() => {
              const Q = (0, eval)('QUEM') as { n: number; sel: Set<number> } | null
              return Q ? { n: Q.n, sel: Q.sel.size, arr: Array.from(Q.sel).sort((a, b) => a - b) } : null
            })
            expect(sel, `${tag}: QUEM`).not.toBeNull()
            expect(sel!.n, `${tag}: quantidade`).toBe(modo)
            expect(sel!.sel, `${tag}: pré-seleção`).toBe(modo)
            await expect(page.locator('#quemLista .quemJogador[aria-pressed="true"]')).toHaveCount(modo)
            await expect(page.locator('#quemComecar')).toBeEnabled()
            if (modo === 4) await page.screenshot({ path: join(dir, 'companhia-4.png') })
            await page.locator('#quemComecar').click()
          }
          await expect(page.locator('#jogo')).toBeVisible()
          await page.waitForFunction(
            () => {
              const G = (0, eval)('G') as { locked: boolean } | null
              return !!G && !G.locked
            },
            undefined,
            { timeout: 30_000 },
          )

          // ---- rondas ----
          let rondas = 0
          const erradasFeitas = new Map<number, number>()
          let r1 = ''
          const limite = modo === 1 ? 12 : 5 * modo + 4
          while (rondas < limite) {
            const fim = await page.evaluate(
              () => !!(document.getElementById('fim')?.hidden === false || document.getElementById('dueloFim')?.hidden === false),
            )
            if (fim) break
            const rTag = `${tag} ronda ${rondas + 1}`
            if (rondas === 0) {
              await page.screenshot({ path: join(dir, `${g.id}-m${modo}-r1.png`) })
              r1 = `${g.id}-m${modo}-r1.png`
            }
            await verificarRonda(page, rTag)
            const G = await estado(page)
            expect(G, `${rTag}: G`).not.toBeNull()
            expect(G!.mode, `${rTag}: modo`).toBe(modo === 1 ? 'solo' : 'companhia')
            const roundAntes = G!.round
            if (modo > 1) {
              if (g.id === 'memoria') {
                // na memória, acertar um par mantém a vez do 1.º jogador
                expect(G!.turn, `${rTag}: turno`).toBe(0)
              } else {
                expect(G!.turn, `${rTag}: turno`).toBe(rondas % modo)
              }
              const soma = (G!.pts ?? []).reduce((a, b) => a + b, 0)
              const placar = await page
                .locator('#placarJogo .placarItem b')
                .evaluateAll((els) => els.map((e) => Number(e.textContent)))
              expect(placar.length, `${rTag}: placar itens`).toBe(modo)
              expect(placar.reduce((a, b) => a + b, 0), `${rTag}: soma do placar`).toBe(soma)
              if (g.id === 'memoria') {
                await responder(page, g.id, true)
              } else {
                // erros combinados para haver um vencedor único e vários placares
                const slot = G!.turn!
                const feitas = erradasFeitas.get(slot) ?? 0
                const quota = slot === 0 ? 0 : slot
                const acertar = !(slot > 0 && feitas < quota)
                await responder(page, g.id, acertar)
                if (!acertar) erradasFeitas.set(slot, feitas + 1)
              }
            } else {
              await responder(page, g.id, true)
            }
            rondas++
            if (g.id === 'memoria') {
              // o tabuleiro fecha ~0,7 s depois do último par (e fala "Encontraste todos os pares!").
              // Em sozinho NÃO aparece o ecrã final: o tabuleiro seguinte começa logo; em
              // companhia aparece o ranking (dueloFim).
              const restam = await page.evaluate(() => document.querySelectorAll('#opcoes .memCarta:not(.par)').length)
              if (restam === 0) {
                if (modo === 1) {
                  await page.waitForFunction(
                    () => {
                      const cs = document.querySelectorAll<HTMLElement>('#opcoes .memCarta')
                      const G = (0, eval)('G') as { locked: boolean; round: number } | null
                      return !!G && !G.locked && cs.length > 0 && !cs[0].classList.contains('par')
                    },
                    undefined,
                    { timeout: 20_000 },
                  )
                } else {
                  await page.waitForFunction(
                    () => {
                      const jogo = document.getElementById('jogo')
                      return !jogo || jogo.hidden
                    },
                    undefined,
                    { timeout: 20_000 },
                  )
                }
              }
            } else {
              await esperarFimOuProxima(page, roundAntes)
            }
          }
          // A memória em sozinho é uma série de tabuleiros (sem ecrã final): a QA joga-os até ao
          // limite (12 tabuleiros a 4 pares = nível 3). Em companhia é 1 tabuleiro.
          expect(rondas, `${tag}: número de rondas`).toBe(
            g.id === 'memoria' ? (modo === 1 ? 12 : 4) : modo === 1 ? 8 : 5 * modo,
          )
          totalRondas += rondas

          // ---- ecrã final ----
          if (modo === 1 && g.id === 'memoria') {
            // Memória em sozinho: sem ecrã final — no fim da série o jogo continua no
            // tabuleiro seguinte. Confirma o ecrã de jogo (=hub) e volta ao início pela casa.
            await expect(page.locator('#jogo')).toBeVisible()
            await verificarEcra(page, 'jogo', `${tag} jogo`)
            await dentro(page, '#opcoes > *', `${tag} opções`, 2)
            const titulo = ((await page.locator('#legenda').textContent()) ?? '').trim()
            expect(titulo.length, `${tag}: legenda do jogo`).toBeGreaterThan(3)
            const estrelas = await page.locator('#estrelas span').count()
            const fimShot = `${g.id}-m${modo}-fim.png`
            await page.screenshot({ path: join(dir, fimShot) })
            registos.push({ jogo: g.id, modo, rondas, tituloFim: titulo, r1, fim: fimShot, max: estrelas })
            await page.locator('#casa').click()
            await expect(page.locator('#menu')).toBeVisible()
            await verificarEcra(page, 'menu', `${tag} menu`)
            await dentro(page, '#jogos button.jogador', `${tag} menu jogos`, 14)
            await page.locator('#menuVoltar').click({ noWaitAfter: true })
            await expect(page.locator('#inicio')).toBeVisible()
          } else if (modo === 1) {
            await expect(page.locator('#fim')).toBeVisible()
            await verificarEcra(page, 'fim', `${tag} fim`)
            await dentro(page, '#fim button', `${tag} fim botões`, 1)
            const titulo = ((await page.locator('#fimTitulo').textContent()) ?? '').trim()
            expect(titulo.length, `${tag}: título do fim`).toBeGreaterThan(3)
            const estrelas = await page.locator('#estrelas span').count()
            const fimShot = `${g.id}-m${modo}-fim.png`
            await page.screenshot({ path: join(dir, fimShot) })
            registos.push({ jogo: g.id, modo, rondas, tituloFim: titulo, r1, fim: fimShot, max: estrelas })
            await page.locator('#outroJogo').click()
            await expect(page.locator('#menu')).toBeVisible()
            await verificarEcra(page, 'menu', `${tag} menu`)
            await dentro(page, '#jogos button.jogador', `${tag} menu jogos`, 14)
            await page.locator('#menuVoltar').click({ noWaitAfter: true })
            await expect(page.locator('#inicio')).toBeVisible()
          } else {
            await expect(page.locator('#dueloFim')).toBeVisible()
            await verificarEcra(page, 'dueloFim', `${tag} dueloFim`)
            await dentro(page, '#dueloPlacarFim .placarLado', `${tag} placar fim`, modo)
            const titulo = ((await page.locator('#dueloFimTitulo').textContent()) ?? '').trim()
            expect(titulo, `${tag}: título do fim`).toContain(NOMES4[0])
            const lados = await page.locator('#dueloPlacarFim .placarLado').evaluateAll((els) =>
              els.map((e) => (e.textContent ?? '').replace(/\s+/g, ' ').trim()),
            )
            const max = g.id === 'memoria' ? 4 : 5
            const esperados =
              g.id === 'memoria'
                ? Array.from({ length: modo }, (_, s) => (s === 0 ? 4 : 0))
                : Array.from({ length: modo }, (_, s) => (s === 0 ? max : max - s))
            for (const [i, lado] of lados.entries()) {
              expect(lado, `${tag}: placar final ${i}`).toContain(NOMES4[i])
              expect(lado, `${tag}: pontos finais ${i}`).toContain(`${esperados[i]}/${max}`)
            }
            const fimShot = `${g.id}-m${modo}-fim.png`
            await page.screenshot({ path: join(dir, fimShot) })
            registos.push({
              jogo: g.id,
              modo,
              rondas,
              pontosFim: esperados,
              max,
              vencedor: NOMES4[0],
              tituloFim: titulo,
              r1,
              fim: fimShot,
            })
            await page.locator('#dueloFimCasa').click({ noWaitAfter: true })
            await expect(page.locator('#inicio')).toBeVisible()
          }
        }
      }

      const resultado = {
        visto: visto.nome,
        viewport: { width: visto.width, height: visto.height },
        jogos: GAMES.length,
        modos: [1, 2, 3, 4],
        sessoes: registos.length,
        rondas: totalRondas,
        registos,
      }
      writeFileSync(join(dir, 'resultado.json'), JSON.stringify(resultado, null, 2))
      await ctx.close()
    })
  }
})
