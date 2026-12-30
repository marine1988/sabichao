import { expect, test, type Page } from '@playwright/test'
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { GAMES, gotoHome, longPress, semearJogadores, stubVoz } from '../tests/helpers'

/**
 * Auditoria de layout: TODOS os jogos × TODOS os níveis × várias vistas (incluindo tablet
 * deitado com barra do browser) — nada pode transbordar o palco, sobrepor-se nem sair do ecrã.
 * Corre-se com: npx playwright test --config=playwright.qa.config.ts qa/auditoria-layout.spec.ts
 * Também aceita AUD_JOGOS (filtro de jogos) e AUD_VISTOS (filtro de vistas).
 * Evidências: docs/audit/layout/<vista>.json
 */

type Visto = { nome: string; width: number; height: number; query?: string }
const VISTAS: Visto[] = [
  { nome: '390x844-telemovel', width: 390, height: 844 },
  { nome: '768x1024-tablet-retrato', width: 768, height: 1024 },
  { nome: '768x900-tablet-retrato-baixo', width: 768, height: 900 },
  { nome: '844x390-telemovel-deitado', width: 844, height: 390 },
  { nome: '960x480-tablet-baixo', width: 960, height: 480 },
  { nome: '1024x500-tablet-baixo', width: 1024, height: 500 },
  { nome: '1024x540-tablet', width: 1024, height: 540 },
  { nome: '1024x600-tablet', width: 1024, height: 600 },
  { nome: '1280x600-tablet', width: 1280, height: 600 },
  { nome: '1366x768-portatil', width: 1366, height: 768 },
  { nome: '1440x900-desktop', width: 1440, height: 900 },
  { nome: '1920x1080-tv', width: 1920, height: 1080, query: '?tv=1' },
]
/** Filtros lidos já dentro do teste (o carregador do Playwright não expõe o env no módulo). */
const listaEnv = (k: string): string[] => {
  const v = (process.env[k] || '').trim()
  return v ? v.split(',') : []
}

const RAIZ = 'docs/audit/layout'

type Medicao = {
  violacoes: string[]
  info: Record<string, unknown>
}

async function medir(page: Page, tag: string): Promise<Medicao> {
  const r = await page.evaluate(() => {
    const viol: string[] = []
    const V = { w: innerWidth, h: innerHeight }
    const vis = (e: Element) => {
      const h = e as HTMLElement
      if (h.closest('[hidden]')) return false
      const st = getComputedStyle(h)
      if (st.display === 'none' || st.visibility === 'hidden' || st.opacity === '0') return false
      const b = h.getBoundingClientRect()
      return b.width > 0.5 && b.height > 0.5
    }
    const R = (e: Element) => {
      const b = e.getBoundingClientRect()
      return { l: b.left, t: b.top, r: b.right, b: b.bottom, w: b.width, h: b.height }
    }
    const nome = (e: Element) => {
      const h = e as HTMLElement
      const id = h.id ? '#' + h.id : ''
      const cl = typeof h.className === 'string' && h.className ? '.' + h.className.trim().split(/\s+/).join('.') : ''
      return (h.tagName.toLowerCase() + id + cl).slice(0, 60)
    }
    const inter = (a: ReturnType<typeof R>, b: ReturnType<typeof R>) =>
      Math.max(0, Math.min(a.r, b.r) - Math.max(a.l, b.l)) * Math.max(0, Math.min(a.b, b.b) - Math.max(a.t, b.t))

    const jogo = document.getElementById('jogo')
    if (!jogo || jogo.hidden) return { violacoes: ['#jogo não está visível'], info: {} }

    // scroll geral
    const de = document.documentElement
    if (de.scrollWidth > V.w + 1) viol.push(`scroll horizontal: ${de.scrollWidth} > ${V.w}`)
    if (de.scrollHeight > V.h + 1) viol.push(`scroll vertical: ${de.scrollHeight} > ${V.h}`)

    // blocos verticais do ecrã de jogo
    const blocos: Element[] = [
      jogo.querySelector('.topo'),
      document.getElementById('placarJogo'),
      jogo.querySelector('.palco'),
      jogo.querySelector('.pe'),
    ].filter((e): e is Element => !!e && vis(e))
    for (let i = 0; i < blocos.length; i++) {
      const b = R(blocos[i])
      if (b.t < -1 || b.b > V.h + 1) viol.push(`${nome(blocos[i])} fora do ecrã (${Math.round(b.t)}..${Math.round(b.b)} de 0..${V.h})`)
      if (i > 0) {
        const a = R(blocos[i - 1])
        if (a.b > b.t + 1) viol.push(`${nome(blocos[i - 1])} (fim ${Math.round(a.b)}) sobrepõe ${nome(blocos[i])} (início ${Math.round(b.t)})`)
      }
    }

    // palco: cena e opções dentro e sem se sobrepor
    const palco = jogo.querySelector('.palco') as HTMLElement
    const P = R(palco)
    const cena = document.getElementById('cena')
    const opcoes = document.getElementById('opcoes')
    const filhos = [cena, opcoes].filter((e): e is HTMLElement => !!e && vis(e))
    for (const f of filhos) {
      const b = R(f)
      if (b.t < P.t - 1 || b.b > P.b + 1 || b.l < P.l - 1 || b.r > P.r + 1)
        viol.push(`${nome(f)} sai do palco [${Math.round(b.l)},${Math.round(b.t)}–${Math.round(b.r)},${Math.round(b.b)}] vs palco [${Math.round(P.l)},${Math.round(P.t)}–${Math.round(P.r)},${Math.round(P.b)}]`)
    }
    if (filhos.length === 2) {
      const o = inter(R(filhos[0]), R(filhos[1]))
      if (o > 2) viol.push(`${nome(filhos[0])} e ${nome(filhos[1])} sobrepõem-se ${Math.round(o)} px²`)
    }

    // cartas dentro das opções e sem se sobrepor
    if (opcoes && vis(opcoes)) {
      const O = R(opcoes)
      const cartas = Array.from(opcoes.children).filter(vis)
      for (const c of cartas) {
        const b = R(c)
        if (b.t < O.t - 1 || b.b > O.b + 1 || b.l < O.l - 1 || b.r > O.r + 1)
          viol.push(`carta ${nome(c)} sai das opções`)
        const ch = c as HTMLElement
        const ccs = getComputedStyle(ch)
        const padH = parseFloat(ccs.paddingTop) + parseFloat(ccs.paddingBottom)
        const padW = parseFloat(ccs.paddingLeft) + parseFloat(ccs.paddingRight)
        if (ch.scrollHeight > ch.clientHeight + padH + 2)
          viol.push(`carta ${nome(c)} conteúdo cortado em altura (${ch.scrollHeight} > ${ch.clientHeight + padH})`)
        if (ch.scrollWidth > ch.clientWidth + padW + 2)
          viol.push(`carta ${nome(c)} conteúdo cortado em largura (${ch.scrollWidth} > ${ch.clientWidth + padW})`)
      }
      for (let i = 0; i < cartas.length; i++)
        for (let j = i + 1; j < cartas.length; j++) {
          const a = inter(R(cartas[i]), R(cartas[j]))
          if (a > 2) viol.push(`cartas sobrepõem-se (${nome(cartas[i])} vs ${nome(cartas[j])}, ${Math.round(a)} px²)`)
        }
    }

    // conteúdo da cena dentro da cena e sem sobreposição
    if (cena && vis(cena)) {
      const C = R(cena)
      const foraCena: Element[] = []
      const anda = (e: Element, prof: number) => {
        for (const f of Array.from(e.children)) {
          if (!vis(f)) continue
          const cs = getComputedStyle(f)
          if (cs.position === 'absolute' || cs.position === 'fixed') continue // decorações
          if (cs.display === 'inline') continue // caixas de linha (b, span) podem exceder 1–2 px sem se ver
          const b = R(f)
          if (b.l < C.l - 2 || b.r > C.r + 2 || b.t < C.t - 2 || b.b > C.b + 2) foraCena.push(f)
          else if (prof < 2) anda(f, prof + 1)
        }
      }
      anda(cena, 0)
      if (foraCena.length) viol.push(`cena: ${foraCena.slice(0, 3).map(nome).join(', ')} sai da cena`)
    }

    // legenda (a pergunta) tem de estar inteira e dentro do rodapé
    const legenda = document.getElementById('legenda')
    if (legenda && vis(legenda)) {
      const lh = legenda as HTMLElement
      if (lh.scrollWidth > lh.clientWidth + 2) viol.push(`legenda cortada (${lh.scrollWidth} > ${lh.clientWidth})`)
    }

    // botão do topo e do rodapé clicáveis: dentro do ecrã
    for (const s of ['#casa', '#mudoJogo', '#ajuda', '#repetir', '#nivel']) {
      const e = document.querySelector(s)
      if (!e || !vis(e)) continue
      const b = R(e)
      if (b.l < -1 || b.t < -1 || b.r > V.w + 1 || b.b > V.h + 1) viol.push(`${s} fora do ecrã`)
      if (b.w < 43 || b.h < 43) viol.push(`${s} alvo pequeno (${Math.round(b.w)}×${Math.round(b.h)})`)
    }

    return {
      violacoes: viol,
      info: {
        palco: [Math.round(P.w), Math.round(P.h)],
        opcoes: opcoes && vis(opcoes) ? [Math.round(R(opcoes).w), Math.round(R(opcoes).h)] : null,
        cena: cena && vis(cena) ? [Math.round(R(cena).w), Math.round(R(cena).h)] : null,
        nCartas: opcoes ? Array.from(opcoes.children).filter(vis).length : 0,
      },
    }
  })
  return { violacoes: r.violacoes.map((v) => `${tag}: ${v}`), info: r.info as Record<string, unknown> }
}

async function abrirNivel(page: Page, nivel: number): Promise<void> {
  if (nivel <= 1) return
  await longPress(page, page.locator('#nivel'))
  await expect(page.locator('#nivelPainel')).toBeVisible()
  await page.locator('#nivelLista button').nth(nivel - 1).click()
  await expect(page.locator('#nivelPainel')).toBeHidden()
  await page.waitForTimeout(150)
}

async function pronto(page: Page): Promise<void> {
  await page.waitForFunction(
    () => {
      const G = (0, eval)('G') as { locked?: boolean } | null
      return !!G && !G.locked
    },
    undefined,
    { timeout: 30_000 },
  )
  await page.waitForTimeout(200)
}

test.describe('Auditoria de layout: todos os jogos × todos os níveis', () => {
  test.setTimeout(45 * 60_000)

  for (const v of VISTAS) {
    test(`${v.nome}: jogos × níveis (1 jogador e 4 jogadores)`, async ({ page }) => {
      const soVistas = listaEnv('AUD_VISTOS')
      test.skip(soVistas.length > 0 && !soVistas.some((s) => v.nome.includes(s)), `fora do filtro AUD_VISTOS`)
      const soJogos = listaEnv('AUD_JOGOS')
      mkdirSync(RAIZ, { recursive: true })
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.setViewportSize({ width: v.width, height: v.height })
      await stubVoz(page)
      await gotoHome(page)
      await semearJogadores(page, { n: 4, nomes: ['Xavier', 'Maria', 'Rita', 'João'] })
      const nvs = await page.evaluate(() => {
        const G = (0, eval)('GAMES') as Record<string, { nv: number }>
        return Object.fromEntries(Object.entries(G).map(([k, x]) => [k, x.nv]))
      })
      const violacoes: string[] = []
      const registo: Record<string, unknown>[] = []

      const joga = async (id: string, modo: 1 | 4, nivel: number) => {
        await page.goto('/' + (v.query || ''), { waitUntil: 'domcontentloaded' })
        await expect(page.locator('#inicio')).toBeVisible()
        await semearJogadores(page, { n: 4, nomes: ['Xavier', 'Maria', 'Rita', 'João'] })
        if (modo === 4) {
          /* em companhia o nível é o dos jogadores: põe os quatro no nível a testar */
          await page.evaluate(
            ({ id, nivel }) => {
              const S = (0, eval)('S') as { players: Array<Record<string, any>> }
              S.players.forEach((p) => {
                const g = p.g && p.g[id]
                if (g) {
                  g.level = nivel
                  g.fixed = 0
                }
              })
              ;(0, eval)('save')()
            },
            { id, nivel },
          )
        }
        await page.locator(`#entrada a[href="#${id}"]`).click()
        await expect(page.locator('#modo')).toBeVisible()
        await page.locator(`#modo${modo}`).click()
        if (modo === 1) {
          await expect(page.locator('#escolha')).toBeVisible()
          await page.locator('#jogadores button.jogador').first().click()
        } else {
          await expect(page.locator('#companhia')).toBeVisible()
          await page.locator('#quemComecar').click()
        }
        await expect(page.locator('#jogo')).toBeVisible()
        await pronto(page)
        const tag = `${v.nome} ${id} n${nivel} m${modo}`
        /* em companhia o nível é o dos jogadores (o botão fica desativado) */
        if (modo === 1) await abrirNivel(page, nivel)
        await page.waitForTimeout(150)
        await pronto(page)
        const r = await medir(page, tag)
        registo.push({ id, modo, nivel, ...r.info, violacoes: r.violacoes.length })
        violacoes.push(...r.violacoes)
      }

      for (const g of GAMES.filter((x) => soJogos.length === 0 || soJogos.includes(x.id))) {
        const nv = nvs[g.id] ?? 1
        for (let n = 1; n <= nv; n++) {
          await joga(g.id, 1, n)
          await joga(g.id, 4, n)
        }
      }

      writeFileSync(
        join(RAIZ, `${v.nome}.json`),
        JSON.stringify({ vista: v.nome, total: registo.length, violacoes, registo }, null, 1),
      )
      expect(violacoes, `\n${violacoes.slice(0, 40).join('\n')}\n`).toEqual([])
    })
  }
})
