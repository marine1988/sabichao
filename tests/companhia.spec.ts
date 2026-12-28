import { expect, test, type Page } from '@playwright/test'
import {
  GAMES,
  STATE_KEY,
  completarOnb,
  falado,
  gotoFirstRun,
  gotoHome,
  openParents,
  responderCompanhia,
  startCompanhia,
  stubVoz,
} from './helpers'

// Uma sessão de companhia são 10 rondas com feedback (~0,9 s cada): mais que os 30 s por omissão.
test.describe.configure({ timeout: 180_000 })

/** As duas crianças que jogam em quase todos os testes (5-6 anos -> nível 2). */
async function duasCriancas(page: Page, query = ''): Promise<void> {
  await stubVoz(page)
  await gotoFirstRun(page, query)
  await completarOnb(page, { nomes: ['Xavier', 'Maria'], sexos: ['m', 'f'] })
}

/** Três crianças com faixas diferentes: níveis 3, 2 e 1 na maioria dos jogos. */
async function tresCriancas(page: Page): Promise<void> {
  await stubVoz(page)
  await gotoFirstRun(page)
  await completarOnb(page, {
    n: 3,
    nomes: ['Xavier', 'Maria', 'Rita'],
    sexos: ['m', 'f', 'f'],
    faixa: ['7+', '5-6', '3-4'],
  })
}

/** Quatro crianças: Xavier 7+ (3), Maria 5-6 (2), Rita 3-4 (1), João 5-6 (2). */
async function quatroCriancas(page: Page): Promise<void> {
  await stubVoz(page)
  await gotoFirstRun(page)
  await completarOnb(page, {
    n: 4,
    nomes: ['Xavier', 'Maria', 'Rita', 'João'],
    sexos: ['m', 'f', 'f', 'm'],
    faixa: ['7+', '5-6', '3-4', '5-6'],
  })
}

type Progresso = { g: unknown; ge: unknown; duelos: unknown }

/** Progresso guardado por jogador (o que o modo companhia não pode tocar). */
async function progresso(page: Page): Promise<Progresso[]> {
  return page.evaluate((k) => {
    const s = JSON.parse(localStorage.getItem(k) ?? 'null') as { players: Progresso[] }
    return s.players.map((p) => ({ g: p.g, ge: p.ge, duelos: p.duelos }))
  }, STATE_KEY)
}

/** Níveis guardados de cada jogador num jogo (PT), já limitados ao máximo do jogo. */
async function niveisDe(page: Page, jogo: string): Promise<number[]> {
  return page.evaluate(
    ({ k, jogo }) => {
      const s = JSON.parse(localStorage.getItem(k) ?? 'null') as {
        players: { g: Record<string, { level: number; fixed: number }> }[]
      }
      return s.players.map((p) => p.g[jogo].fixed || p.g[jogo].level)
    },
    { k: STATE_KEY, jogo },
  )
}

/** Padrão de respostas de uma sessão de companhia: Xavier 3 certas e 2 erradas, Maria 2 e 3. */
const acertaNaRonda = (r: number): boolean => r % 4 === 0 || r % 4 === 3

const JOGOS_SEM_MEMORIA = GAMES.filter((g) => g.id !== 'memoria')

/** Nomes e frases de vez das quatro crianças, por slot. */
const NOMES4 = ['Xavier', 'Maria', 'Rita', 'João']
const VEZES4 = ['Vez do Xavier', 'Vez da Maria', 'Vez da Rita', 'Vez do João']

/** Elemento que só existe na ronda do jogo certo. */
const RAIZ: Record<string, string> = {
  letras: '#cena .lupa',
  juntar: '#cena .pilha',
  contar: '#cena .grupo',
  numeros: '#cena .lupa',
  mais: '#cena .lupa',
  somar: '#cena .soma',
  formas: '#opcoes .formaCarta',
  palmas: '#cena .palmasPalavra',
  comeca: '#opcoes .somCarta',
  rimar: '#cena .rimasAlvo',
  ler: '#cena .lerAlvo',
  pontinhos: '#cena .pontosCartao',
  falta: '#cena .faltaFila',
  diferente: '#opcoes .difCarta',
  cores: '#opcoes .corCarta',
  sequencia: '#cena .seqFila',
  sombra: '#cena .sombraAlvo',
}

test.describe('Fluxo jogo → modo e modo companhia', () => {
  test('ecrã inicial: 18 cartões sem etiqueta de idade e sem cartão de Duelo', async ({ page }) => {
    await gotoHome(page)

    await expect(page.locator('#entrada a[data-jogo]')).toHaveCount(18)
    for (const g of GAMES) {
      const cartao = page.locator(`#entrada a[href="#${g.id}"]`)
      await expect(cartao).toContainText(g.pt)
      // só o nome do jogo: a etiqueta da idade saiu dos cartões
      await expect(cartao).toHaveText(g.pt)
      await expect(cartao.locator('.idade')).toHaveCount(0)
    }
    // o Duelo deixou de ser cartão no ecrã inicial
    await expect(page.locator('#entrada a[data-duelo]')).toHaveCount(0)
    await expect(page.locator('#entrada a[href="#duelo"]')).toHaveCount(0)
  })

  test('tocar num jogo abre «Quantos jogadores?» (1–4) e «1 jogador» entra no jogo como o antigo sozinho', async ({ page }) => {
    await duasCriancas(page)

    await page.locator('#entrada a[href="#letras"]').click()
    await expect(page.locator('#modo')).toBeVisible()
    await expect(page.locator('#modoH')).toHaveText('Quantos jogadores?')
    await expect(page.locator('#modoJogo')).toHaveText('Caça às Letras')
    // quatro opções de quantidade: 1, 2, 3 e 4 jogadores
    await expect(page.locator('#modos button.modoBtn')).toHaveCount(4)
    await expect(page.locator('#modo1')).toContainText('1 jogador')
    await expect(page.locator('#modo1')).toContainText('Só um — joga sozinho')
    await expect(page.locator('#modo2')).toContainText('2 jogadores')
    await expect(page.locator('#modo2')).toContainText('Um contra o outro')
    await expect(page.locator('#modo3')).toContainText('3 jogadores')
    await expect(page.locator('#modo3')).toContainText('Cada um por si')
    await expect(page.locator('#modo4')).toContainText('4 jogadores')
    await expect(page.locator('#modo4')).toContainText('Grupo cheio')
    await expect(page.locator('#modoContas')).toHaveCount(0)
    await expect(page.locator('#vivo')).toHaveText('Quantos jogadores?')
    expect((await falado(page)).join(' | ')).toContain('Quantos jogadores?')

    // «1 jogador» com duas crianças pergunta primeiro qual delas joga
    await page.locator('#modo1').click()
    await expect(page.locator('#escolha')).toBeVisible()
    await expect(page.locator('#escolhaJogo')).toHaveText('Caça às Letras')
    await expect(page.locator('#jogadores button.jogador')).toHaveCount(2)
    await expect(page.locator('#jogadores')).toContainText('Xavier')
    await expect(page.locator('#jogadores')).toContainText('Maria')
    await page.locator('#jogadores button.jogador').first().click()
    await expect(page.locator('#jogo')).toBeVisible()
    await expect(page.locator('#quem')).toContainText('Xavier')
    await expect(page.locator('#jogoTitulo')).toHaveText('Caça às Letras')
    // em sozinho: estrelas, nível ativo e sem placar de companhia
    await expect(page.locator('#estrelas')).toBeVisible()
    await expect(page.locator('#nivel')).toBeEnabled()
    await expect(page.locator('#placarJogo')).toBeHidden()
    expect(await page.evaluate(() => (0, eval)('G.mode'))).toBe('solo')
  })

  test(
    'com 2 crianças: companhia → 5 rondas cada, por turnos, placar com os dois, vencedor e progresso intacto',
    async ({ page }) => {
      await duasCriancas(page)
      const progressoAntes = await page.evaluate((k) => {
        const s = JSON.parse(localStorage.getItem(k) ?? 'null') as {
          players: { g: unknown; ge: unknown; duelos: unknown }[]
        }
        return s.players.map((p) => ({ g: p.g, ge: p.ge, duelos: p.duelos }))
      }, STATE_KEY)

      await page.locator('#entrada a[href="#letras"]').click()
      await expect(page.locator('#modo')).toBeVisible()
      await page.locator('#modo2').click()
      await expect(page.locator('#companhia')).toBeVisible()
      await expect(page.locator('#compH')).toHaveText('Quem joga?')
      await expect(page.locator('#compSub')).toHaveText('Escolhe 2 jogadores.')
      // as duas crianças vêm escolhidas (2 de 2); tirar uma desativa o Começar
      const jogadores = page.locator('#quemLista .quemJogador')
      await expect(jogadores).toHaveCount(2)
      await expect(jogadores.nth(0)).toHaveAttribute('aria-pressed', 'true')
      await expect(jogadores.nth(1)).toHaveAttribute('aria-pressed', 'true')
      await expect(page.locator('#quemEscolha')).toHaveText('Escolhidos: 2 de 2')
      await expect(page.locator('#quemComecar')).toBeEnabled()
      await jogadores.nth(0).click()
      await expect(jogadores.nth(0)).toHaveAttribute('aria-pressed', 'false')
      await expect(page.locator('#quemEscolha')).toHaveText('Escolhidos: 1 de 2')
      await expect(page.locator('#vivo')).toHaveText('1 jogador escolhido')
      await expect(page.locator('#quemComecar')).toBeDisabled()
      // com 1 escolhido, tentar tirar o outro é recusado (mínimo 2 para começar)
      await jogadores.nth(1).click()
      await expect(jogadores.nth(1)).toHaveAttribute('aria-pressed', 'true')
      await expect(page.locator('#vivo')).toHaveText('É preciso escolher exatamente 2 jogadores.')
      await expect(page.locator('#quemComecar')).toBeDisabled()
      // volta a escolher o Xavier: 2 de 2 e Começar ativa
      await jogadores.nth(0).click()
      await expect(page.locator('#quemEscolha')).toHaveText('Escolhidos: 2 de 2')
      await expect(page.locator('#vivo')).toHaveText('2 jogadores escolhidos')
      await expect(page.locator('#quemComecar')).toBeEnabled()

      await page.locator('#quemComecar').click()
      await expect(page.locator('#jogo')).toBeVisible()
      expect(await page.evaluate(() => (0, eval)('G.mode'))).toBe('companhia')
      // em companhia: sem estrelas e nível não editável
      await expect(page.locator('#estrelas')).toBeHidden()
      await expect(page.locator('#nivel')).toBeDisabled()
      await expect(page.locator('#placarJogo')).toBeVisible()
      await expect(page.locator('#placarJogo .placarItem')).toHaveCount(2)
      await expect(page.locator('#placarJogo')).toContainText('Xavier')
      await expect(page.locator('#placarJogo')).toContainText('Maria')

      const rondasPorJogador = [0, 0]
      for (let r = 0; r < 10; r++) {
        const vez = r % 2 === 0 ? 0 : 1
        const nome = vez === 0 ? 'Xavier' : 'Maria'
        const frase = vez === 0 ? 'Vez do Xavier' : 'Vez da Maria'
        rondasPorJogador[vez]++

        // a ronda é do jogo certo e do jogador certo
        await expect(page.locator('#jogoTitulo')).toHaveText('Caça às Letras')
        await expect(page.locator('#cena .lupa')).toBeVisible()
        await expect(page.locator('#quem')).toContainText(nome)
        await expect(page.locator('#placarJogo .placarItem.agora')).toHaveCount(1)
        await expect(page.locator('#placarJogo .placarItem.agora')).toContainText(nome)
        await expect(page.locator('#vivo')).toContainText(frase)
        await expect(page.locator('#legenda')).toHaveText((await page.locator('#vivo').textContent()) ?? '')
        expect((await falado(page)).join(' | ')).toContain(frase)

        const acertar = acertaNaRonda(r)
        const res = await responderCompanhia(page, 'letras', acertar)
        expect(res.turno).toBe(vez)
        expect(res.ronda).toBe(r + 1)
        if (acertar) {
          expect(res.pontos[vez], 'acerto soma um ponto ao jogador da ronda').toBe(res.pontosAntes[vez] + 1)
          expect(res.pontos[1 - vez]).toBe(res.pontosAntes[1 - vez])
          expect(res.certoOk).toBe(true)
          expect(res.okCount).toBe(1)
          expect(res.noCount).toBe(0)
        } else {
          expect(res.pontos).toEqual(res.pontosAntes)
          // a resposta errada marca a certa e desativa as opções
          expect(res.erradoNo).toBe(true)
          expect(res.certoOk).toBe(true)
          expect(res.okCount).toBe(1)
          expect(res.noCount).toBe(1)
          expect(res.disabled).toBe(true)
        }
        expect(res.locked).toBe(true)
        expect(res.vivo).not.toBe('')
        expect(res.vivo).toBe(res.legenda)
      }
      // 5 rondas para cada uma
      expect(rondasPorJogador).toEqual([5, 5])

      await expect(page.locator('#dueloFim')).toBeVisible()
      await expect(page.locator('#dueloFimTitulo')).toHaveText('O Xavier ganhou!')
      await expect(page.locator('#vivo')).toHaveText('O Xavier ganhou!')
      const placarFim = page.locator('#dueloPlacarFim .placarLado')
      await expect(placarFim).toHaveCount(2)
      await expect(placarFim.nth(0)).toContainText('Xavier')
      await expect(placarFim.nth(0)).toContainText('3/5')
      await expect(placarFim.nth(1)).toContainText('Maria')
      await expect(placarFim.nth(1)).toContainText('2/5')
      await expect(page.locator('#dueloPlacarFim .placarLado.venceu')).toHaveCount(1)
      await expect(page.locator('#dueloPlacarFim .placarLado.venceu')).toContainText('Xavier')
      const dito = (await falado(page)).join(' | ')
      expect(dito).toContain('O Xavier ganhou!')
      expect(dito).toContain('Vez do Xavier')
      expect(dito).toContain('Vez da Maria')
      await expect(page.locator('#dueloOutra')).toBeVisible()

      // o progresso guardado (níveis, domínio, duelos) fica exatamente igual
      const estado = await page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? 'null'), STATE_KEY)
      expect(estado.players.map((p: { g: unknown; ge: unknown; duelos: unknown }) => ({
        g: p.g,
        ge: p.ge,
        duelos: p.duelos,
      }))).toEqual(progressoAntes)
      // e o resultado fica no histórico do modo companhia
      expect(estado.players[0].companhia).toHaveLength(1)
      expect(estado.players[0].companhia[0]).toMatchObject({
        jogo: 'letras',
        pontos: 3,
        max: 5,
        jogadores: ['Xavier', 'Maria'],
        venceu: true,
      })
      expect(estado.players[1].companhia[0]).toMatchObject({
        jogo: 'letras',
        pontos: 2,
        max: 5,
        venceu: false,
      })
      // a app não ganhou cartão de Duelo nem etiquetas de idade
      await page.locator('#dueloFimCasa').click()
      await expect(page.locator('#inicio')).toBeVisible()
      await expect(page.locator('#entrada a[data-duelo]')).toHaveCount(0)
      await expect(page.locator('#entrada a[data-jogo] .idade')).toHaveCount(0)
    },
  )

  test('com 4 crianças registadas: 2, 3 e 4 jogadores no ecrã de modo, troca de escolhidos, placar com todos e nomes anunciados', async ({
    page,
  }) => {
    await duasCriancas(page)

    // acrescenta duas crianças no painel dos pais (até 4)
    await openParents(page)
    await expect(page.locator('#pj input')).toHaveCount(2)
    await page.locator('#addJog').click()
    await page.locator('#nome2').fill('Rita')
    await page.locator('#sexo2').selectOption('f')
    await page.locator('#addJog').click()
    await page.locator('#nome3').fill('João')
    await expect(page.locator('#pj input')).toHaveCount(4)
    await expect(page.locator('#addJog')).toBeHidden()
    await page.locator('#fecharPais').click()
    await expect(page.locator('#pais')).toBeHidden()
    const est = await page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? 'null'), STATE_KEY)
    expect(est.players).toHaveLength(4)
    expect(est.players.map((p: { name: string }) => p.name)).toEqual(['Xavier', 'Maria', 'Rita', 'João'])

    const irPara = async (n: 2 | 3 | 4) => {
      await page.locator('#entrada a[href="#letras"]').click()
      await expect(page.locator('#modo')).toBeVisible()
      await page.locator(`#modo${n}`).click()
      await expect(page.locator('#companhia')).toBeVisible()
    }
    const voltarACasa = async () => {
      await page.locator('#casa').click()
      await expect(page.locator('#menu')).toBeVisible()
      await page.locator('#menuVoltar').click()
      await expect(page.locator('#inicio')).toBeVisible()
    }
    const jogadores = page.locator('#quemLista .quemJogador')
    const escolhidos = page.locator('#quemLista .quemJogador[aria-pressed="true"]')

    // ---- 2 jogadores: Xavier e Maria já escolhidos; tirar um desativa, e troca-se ----
    await irPara(2)
    await expect(jogadores).toHaveCount(4)
    await expect(escolhidos).toHaveCount(2)
    await expect(jogadores.nth(0)).toHaveAttribute('aria-pressed', 'true')
    await expect(jogadores.nth(1)).toHaveAttribute('aria-pressed', 'true')
    await expect(page.locator('#quemEscolha')).toHaveText('Escolhidos: 2 de 2')
    await expect(page.locator('#quemComecar')).toBeEnabled()
    // tirar o Xavier: fica 1 de 2 e o Começar desativa
    await jogadores.nth(0).click()
    await expect(page.locator('#quemEscolha')).toHaveText('Escolhidos: 1 de 2')
    await expect(page.locator('#quemComecar')).toBeDisabled()
    // com 1 escolhido, clicar no outro é recusado (mínimo 2 para começar)
    await jogadores.nth(1).click()
    await expect(jogadores.nth(1)).toHaveAttribute('aria-pressed', 'true')
    await expect(page.locator('#vivo')).toHaveText('É preciso escolher exatamente 2 jogadores.')
    // escolher a Rita (troca): fica Maria + Rita, 2 de 2, Começar ativa
    await jogadores.nth(2).click()
    await expect(page.locator('#quemEscolha')).toHaveText('Escolhidos: 2 de 2')
    await expect(page.locator('#quemComecar')).toBeEnabled()
    // clicar no João com 2 escolhidos é recusado (máximo = 2)
    await jogadores.nth(3).click()
    await expect(jogadores.nth(3)).toHaveAttribute('aria-pressed', 'false')
    await expect(page.locator('#vivo')).toHaveText('No máximo 2 jogadores.')
    await expect(page.locator('#quemComecar')).toBeEnabled()
    await page.locator('#quemComecar').click()
    await expect(page.locator('#jogo')).toBeVisible()
    await expect(page.locator('#placarJogo .placarItem')).toHaveCount(2)
    await expect(page.locator('#placarJogo')).toContainText('Maria')
    await expect(page.locator('#placarJogo')).toContainText('Rita')
    await expect(page.locator('#placarJogo')).not.toContainText('Xavier')
    await expect(page.locator('#placarJogo')).not.toContainText('João')
    await expect(page.locator('#quem')).toContainText('Maria')
    await expect(page.locator('#vivo')).toContainText('Vez da Maria')
    expect((await falado(page)).join(' | ')).toContain('Vez da Maria')
    await responderCompanhia(page, 'letras', false)
    await expect(page.locator('#quem')).toContainText('Rita')
    await expect(page.locator('#vivo')).toContainText('Vez da Rita')
    expect((await falado(page)).join(' | ')).toContain('Vez da Rita')
    await voltarACasa()

    // ---- 3 jogadores: Xavier, Maria e Rita já escolhidos; o João fica de fora ----
    await irPara(3)
    await expect(jogadores).toHaveCount(4)
    await expect(escolhidos).toHaveCount(3)
    await expect(jogadores.nth(3)).toHaveAttribute('aria-pressed', 'false')
    await expect(page.locator('#quemEscolha')).toHaveText('Escolhidos: 3 de 3')
    await page.locator('#quemComecar').click()
    await expect(page.locator('#jogo')).toBeVisible()
    await expect(page.locator('#placarJogo .placarItem')).toHaveCount(3)
    for (const nome of ['Xavier', 'Maria', 'Rita']) {
      await expect(page.locator('#placarJogo')).toContainText(nome)
    }
    await expect(page.locator('#placarJogo')).not.toContainText('João')
    await expect(page.locator('#quem')).toContainText('Xavier')
    for (const [nome, frase] of [
      ['Xavier', 'Vez do Xavier'],
      ['Maria', 'Vez da Maria'],
      ['Rita', 'Vez da Rita'],
    ] as const) {
      await expect(page.locator('#quem')).toContainText(nome)
      await expect(page.locator('#placarJogo .placarItem.agora')).toContainText(nome)
      await expect(page.locator('#vivo')).toContainText(frase)
      expect((await falado(page)).join(' | ')).toContain(frase)
      await responderCompanhia(page, 'letras', false)
    }
    await voltarACasa()

    // ---- 4 jogadores: todos no placar e todos anunciados por voz ----
    await irPara(4)
    await expect(jogadores).toHaveCount(4)
    await expect(escolhidos).toHaveCount(4)
    await expect(page.locator('#quemEscolha')).toHaveText('Escolhidos: 4 de 4')
    await expect(page.locator('#quemComecar')).toBeEnabled()
    await page.locator('#quemComecar').click()
    await expect(page.locator('#jogo')).toBeVisible()
    await expect(page.locator('#placarJogo .placarItem')).toHaveCount(4)
    for (const nome of ['Xavier', 'Maria', 'Rita', 'João']) {
      await expect(page.locator('#placarJogo')).toContainText(nome)
    }
    const esperado: [string, string][] = [
      ['Xavier', 'Vez do Xavier'],
      ['Maria', 'Vez da Maria'],
      ['Rita', 'Vez da Rita'],
      ['João', 'Vez do João'],
    ]
    for (const [nome, frase] of esperado) {
      await expect(page.locator('#quem')).toContainText(nome)
      await expect(page.locator('#placarJogo .placarItem.agora')).toContainText(nome)
      await expect(page.locator('#vivo')).toContainText(frase)
      await expect(page.locator('#legenda')).toContainText(frase)
      await responderCompanhia(page, 'letras', false)
    }
    const dito = (await falado(page)).join(' | ')
    for (const [, frase] of esperado) expect(dito, `a voz tem de anunciar "${frase}"`).toContain(frase)
    // todos os nomes, uma vez cada, no placar
    await expect(page.locator('#placarJogo .placarNome')).toHaveText(['Xavier', 'Maria', 'Rita', 'João'])
    await expect(page.locator('#placarJogo .placarItem.agora')).toHaveCount(1)
  })

  for (const g of JOGOS_SEM_MEMORIA) {
    test(`"${g.pt}" em companhia (2 jogadores): 5 rondas cada, certas e erradas, ronda do jogo certo e vencedor`, async ({
      page,
    }) => {
      await duasCriancas(page)
      await startCompanhia(page, g.id)

      await expect(page.locator('#jogoTitulo')).toHaveText(g.pt)
      await expect(page.locator('#placarJogo .placarItem')).toHaveCount(2)

      let pontos: number[] = [0, 0]
      for (let r = 0; r < 10; r++) {
        const vez = r % 2
        const nome = vez === 0 ? 'Xavier' : 'Maria'
        const frase = vez === 0 ? 'Vez do Xavier' : 'Vez da Maria'

        // a ronda é mesmo deste jogo (elemento próprio no palco ou nas opções)
        await expect(page.locator(RAIZ[g.id]).first(), `ronda ${r + 1} de ${g.id}`).toBeVisible()
        await expect(page.locator('#jogoTitulo')).toHaveText(g.pt)
        await expect(page.locator('#quem')).toContainText(nome)
        await expect(page.locator('#placarJogo .placarItem.agora')).toContainText(nome)
        await expect(page.locator('#vivo')).toContainText(frase)
        await expect(page.locator('#legenda')).toHaveText((await page.locator('#vivo').textContent()) ?? '')
        expect((await falado(page)).join(' | ')).toContain(frase)

        const acertar = acertaNaRonda(r)
        const res = await responderCompanhia(page, g.id, acertar)
        expect(res.turno, `vez do jogador na ronda ${r + 1}`).toBe(vez)
        expect(res.ronda).toBe(r + 1)
        expect(res.pontosAntes).toEqual(pontos)
        if (acertar) {
          pontos = pontos.slice()
          pontos[vez]++
          expect(res.pontos).toEqual(pontos)
          expect(res.certoOk, `ronda ${r + 1} certa de ${g.id}`).toBe(true)
          if (g.id !== 'juntar') {
            expect(res.okCount).toBe(1)
            expect(res.noCount).toBe(0)
          } else {
            expect(res.vagasCheias).toBe(2)
            expect(res.erradoNo).toBe(false)
          }
        } else {
          expect(res.pontos).toEqual(pontos)
          // uma tentativa: a certa fica marcada, a errada fica 'no' e tudo desativa
          expect(res.certoOk, `ronda ${r + 1} errada de ${g.id} marca a certa`).toBe(true)
          expect(res.erradoNo, `ronda ${r + 1} errada de ${g.id} marca a errada`).toBe(true)
          expect(res.disabled, `ronda ${r + 1} de ${g.id} desativa as opções`).toBe(true)
          if (g.id === 'juntar') expect(res.vagasOk).toBe(2)
          else {
            expect(res.okCount).toBe(1)
            expect(res.noCount).toBe(1)
          }
        }
        expect(res.locked).toBe(true)
        expect(res.vivo).not.toBe('')
        expect(res.vivo).toBe(res.legenda)
      }

      // fim: pontuação x/5, um só vencedor e anúncio
      await expect(page.locator('#dueloFim')).toBeVisible()
      await expect(page.locator('#dueloFimTitulo')).toHaveText('O Xavier ganhou!')
      await expect(page.locator('#vivo')).toHaveText('O Xavier ganhou!')
      const lados = page.locator('#dueloPlacarFim .placarLado')
      await expect(lados).toHaveCount(2)
      await expect(lados.nth(0)).toContainText('Xavier')
      await expect(lados.nth(0)).toContainText('3/5')
      await expect(lados.nth(1)).toContainText('Maria')
      await expect(lados.nth(1)).toContainText('2/5')
      await expect(page.locator('#dueloPlacarFim .placarLado.venceu')).toHaveCount(1)
      await expect(page.locator('#dueloPlacarFim .placarLado.venceu')).toContainText('Xavier')
      expect((await falado(page)).join(' | ')).toContain('O Xavier ganhou!')

      // histórico de companhia guardado por jogador
      const estado = await page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? 'null'), STATE_KEY)
      expect(estado.players[0].companhia[0]).toMatchObject({
        jogo: g.id,
        pontos: 3,
        max: 5,
        jogadores: ['Xavier', 'Maria'],
        venceu: true,
      })
      expect(estado.players[1].companhia[0]).toMatchObject({ jogo: g.id, pontos: 2, max: 5, venceu: false })
    })
  }

  test('Memória em companhia: turnos, par mantém a vez, falha passa, fim e vencedor', async ({ page }) => {
    await duasCriancas(page)
    const progressoAntes = await page.evaluate((k) => {
      const s = JSON.parse(localStorage.getItem(k) ?? 'null') as { players: { g: unknown; ge: unknown }[] }
      return s.players.map((p) => ({ g: p.g, ge: p.ge }))
    }, STATE_KEY)
    await startCompanhia(page, 'memoria')

    await expect(page.locator('#jogoTitulo')).toHaveText('Memória')
    await expect(page.locator('#placarJogo .placarItem')).toHaveCount(2)
    await expect(page.locator('#estrelas')).toBeHidden()
    await expect(page.locator('#nivel')).toBeDisabled()
    await expect(page.locator('#quem')).toContainText('Xavier')
    await expect(page.locator('#vivo')).toContainText('Vez do Xavier')
    await expect(page.locator('#placarJogo .placarItem.agora')).toContainText('Xavier')

    const cartas = page.locator('#opcoes .memCarta')
    // nível 2: 6 pares (12 cartas)
    await expect(cartas).toHaveCount(12)
    const itens = await cartas.evaluateAll((els) => els.map((e) => e.getAttribute('data-item') ?? ''))
    for (const item of new Set(itens)) expect(itens.filter((x) => x === item)).toHaveLength(2)

    // Xavier encontra um par: ganha ponto e mantém a vez
    const a = 0
    const b = itens.findIndex((x, i) => i !== a && x === itens[a])
    await cartas.nth(a).click()
    await cartas.nth(b).click()
    await expect(cartas.nth(a)).toHaveClass(/par/)
    await expect(cartas.nth(b)).toHaveClass(/par/)
    await expect(page.locator('#placarJogo .placarItem').nth(0).locator('b')).toHaveText('1')
    await expect(page.locator('#placarJogo .placarItem.agora')).toContainText('Xavier')
    await expect(page.locator('#quem')).toContainText('Xavier')
    await expect(page.locator('#vivo')).toContainText('Vez do Xavier')
    expect((await falado(page)).join(' | ')).toContain('Vez do Xavier')

    // Xavier falha: as cartas viram-se para baixo e a vez passa à Maria
    const restantes = await cartas.evaluateAll((els) =>
      els.map((e, i) => ({
        i,
        item: e.getAttribute('data-item') ?? '',
        par: e.classList.contains('par'),
        vista: e.classList.contains('vista'),
      })),
    )
    const livres = restantes.filter((c) => !c.par && !c.vista)
    const x = livres[0]
    const y = livres.find((c) => c.i !== x.i && c.item !== x.item)
    if (!x || !y) throw new Error('sem duas cartas diferentes para falhar')
    await cartas.nth(x.i).click()
    await cartas.nth(y.i).click()
    // espera que virem para baixo e que o turno passe
    await expect(page.locator('#placarJogo .placarItem.agora')).toContainText('Maria', { timeout: 5_000 })
    await expect(cartas.nth(x.i)).not.toHaveClass(/vista/)
    await expect(cartas.nth(y.i)).not.toHaveClass(/vista/)
    await expect(cartas.nth(x.i)).not.toHaveClass(/par/)
    await expect(page.locator('#quem')).toContainText('Maria')
    await expect(page.locator('#vivo')).toContainText('Vez da Maria')
    expect((await falado(page)).join(' | ')).toContain('Vez da Maria')
    await expect(page.locator('#placarJogo .placarItem').nth(0).locator('b')).toHaveText('1')
    await expect(page.locator('#placarJogo .placarItem').nth(1).locator('b')).toHaveText('0')

    // com o tabuleiro já com um par encontrado, a Maria encontra os outros cinco
    const porItem = async () =>
      cartas.evaluateAll((els) =>
        els.map((e, i) => ({
          i,
          item: e.getAttribute('data-item') ?? '',
          par: e.classList.contains('par'),
        })),
      )
    for (let n = 0; n < 5; n++) {
      const estado = await porItem()
      const alvo = estado.find((c) => !c.par)
      if (!alvo) throw new Error('sem par por encontrar')
      const par = estado.find((c) => !c.par && c.i !== alvo.i && c.item === alvo.item)
      if (!par) throw new Error(`par de ${alvo.item} não encontrado`)
      await cartas.nth(alvo.i).click()
      await cartas.nth(par.i).click()
      await expect(cartas.nth(alvo.i)).toHaveClass(/par/)
      await expect(cartas.nth(par.i)).toHaveClass(/par/)
      if (n < 4) {
        // par mantém a vez na Maria
        await expect(page.locator('#placarJogo .placarItem.agora')).toContainText('Maria')
      }
    }

    // fim e vencedor
    await expect(page.locator('#dueloFim')).toBeVisible({ timeout: 10_000 })
    await expect(page.locator('#dueloFimTitulo')).toHaveText('A Maria ganhou!')
    await expect(page.locator('#vivo')).toHaveText('A Maria ganhou!')
    const lados = page.locator('#dueloPlacarFim .placarLado')
    await expect(lados).toHaveCount(2)
    await expect(lados.nth(0)).toContainText('Maria')
    await expect(lados.nth(0)).toContainText('5/6')
    await expect(lados.nth(1)).toContainText('Xavier')
    await expect(lados.nth(1)).toContainText('1/6')
    await expect(page.locator('#dueloPlacarFim .placarLado.venceu')).toHaveCount(1)
    await expect(page.locator('#dueloPlacarFim .placarLado.venceu')).toContainText('Maria')
    expect((await falado(page)).join(' | ')).toContain('A Maria ganhou!')

    // histórico de companhia e progresso dos jogos intacto
    const estado = await page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? 'null'), STATE_KEY)
    expect(estado.players[0].companhia[0]).toMatchObject({
      jogo: 'memoria',
      pontos: 1,
      max: 6,
      jogadores: ['Xavier', 'Maria'],
      venceu: false,
    })
    expect(estado.players[1].companhia[0]).toMatchObject({
      jogo: 'memoria',
      pontos: 5,
      max: 6,
      venceu: true,
    })
    expect(estado.players.map((p: { g: unknown; ge: unknown }) => ({ g: p.g, ge: p.ge }))).toEqual(
      progressoAntes,
    )
  })

  test('resposta errada marca a certa e avança; #vivo e voz dizem a mensagem', async ({ page }) => {
    await duasCriancas(page)
    await startCompanhia(page, 'contar')
    await expect(page.locator('#vivo')).toContainText('Vez do Xavier')
    await expect(page.locator('#legenda')).toHaveText((await page.locator('#vivo').textContent()) ?? '')
    // a pergunta está na voz tal e qual como no #vivo
    expect((await falado(page)).at(-1)).toBe(await page.locator('#vivo').textContent())

    // Xavier erra: a certa fica marcada, a errada fica 'no', tudo desativa e passa a vez
    const erro = await responderCompanhia(page, 'contar', false)
    expect(erro.pontos).toEqual([0, 0])
    expect(erro.certoOk).toBe(true)
    expect(erro.erradoNo).toBe(true)
    expect(erro.okCount).toBe(1)
    expect(erro.noCount).toBe(1)
    expect(erro.disabled).toBe(true)
    expect(erro.locked).toBe(true)
    expect(erro.vivo).toBe(erro.legenda)
    expect(erro.vivo).toMatch(/^Esse é o .+\. Conta outra vez, devagar\.$/)
    expect((await falado(page)).join(' | ')).toContain(erro.vivo)
    await expect(page.locator('#quem')).toContainText('Maria')
    await expect(page.locator('#vivo')).toContainText('Vez da Maria')
    expect((await falado(page)).join(' | ')).toContain('Vez da Maria')

    // Maria acerta: ponto para ela e a ronda seguinte é do Xavier
    const ok = await responderCompanhia(page, 'contar', true)
    expect(ok.turno).toBe(1)
    expect(ok.pontos).toEqual([0, 1])
    expect(ok.certoOk).toBe(true)
    expect(ok.okCount).toBe(1)
    expect(ok.noCount).toBe(0)
    expect(ok.vivo).toBe(ok.legenda)
    expect(ok.vivo).toMatch(/^Muito bem! (É|São) /)
    expect((await falado(page)).join(' | ')).toContain(ok.vivo)
    await expect(page.locator('#placarJogo .placarItem').nth(0).locator('b')).toHaveText('0')
    await expect(page.locator('#placarJogo .placarItem').nth(1).locator('b')).toHaveText('1')
    await expect(page.locator('#quem')).toContainText('Xavier')
    await expect(page.locator('#vivo')).toContainText('Vez do Xavier')
  })

  test('em inglês (?lang=en) o modo, a companhia e o resultado falam inglês', async ({ page }) => {
    await stubVoz(page)
    await gotoFirstRun(page, '?lang=en')
    // apresentação em inglês e jogadores escolhidos ao abrir o jogo
    await expect(page.locator('#onbTitulo')).toHaveText('Hi! I am Sabichão')
    await completarOnb(page, { nomes: ['Xavier', 'Maria'], sexos: ['m', 'f'] })
    await expect(page.locator('#inicio')).toBeVisible()
    await expect(page.locator('#entrada a[href="#letras"]')).toContainText('Letter Hunt')

    // ecrã de modo em inglês
    await page.locator('#entrada a[href="#letras"]').click()
    await expect(page.locator('#modo')).toBeVisible()
    await expect(page.locator('#modoH')).toHaveText('How many players?')
    await expect(page.locator('#modoJogo')).toHaveText('Letter Hunt')
    await expect(page.locator('#modo1')).toContainText('1 player')
    await expect(page.locator('#modo1')).toContainText('Just one — playing alone')
    await expect(page.locator('#modo2')).toContainText('2 players')
    await expect(page.locator('#modo2')).toContainText('One against the other')
    await expect(page.locator('#modo3')).toContainText('3 players')
    await expect(page.locator('#modo4')).toContainText('4 players')
    await expect(page.locator('#modos button.modoBtn')).toHaveCount(4)
    await expect(page.locator('#vivo')).toHaveText('How many players?')
    expect((await falado(page)).join(' | ')).toContain('How many players?')

    // escolha de jogadores em inglês
    await page.locator('#modo2').click()
    await expect(page.locator('#companhia')).toBeVisible()
    await expect(page.locator('#compH')).toHaveText('Who is playing?')
    await expect(page.locator('#compSub')).toHaveText('Choose 2 players.')
    await expect(page.locator('#quemComecar')).toHaveText('Start')
    await page.locator('#quemComecar').click()
    await expect(page.locator('#jogo')).toBeVisible()
    await expect(page.locator('#jogoTitulo')).toHaveText('Letter Hunt')

    // ronda em inglês, com o nome do jogador da vez
    await expect(page.locator('#quem')).toContainText('Xavier')
    await expect(page.locator('#placarJogo .placarItem.agora')).toContainText('Xavier')
    await expect(page.locator('#vivo')).toContainText('Your turn, Xavier')
    await expect(page.locator('#legenda')).toHaveText((await page.locator('#vivo').textContent()) ?? '')
    expect((await falado(page)).join(' | ')).toContain('Your turn, Xavier')

    let pontos = [0, 0]
    for (let r = 0; r < 10; r++) {
      const vez = r % 2
      const nome = vez === 0 ? 'Xavier' : 'Maria'
      await expect(page.locator('#quem')).toContainText(nome)
      await expect(page.locator('#vivo')).toContainText(`Your turn, ${nome}`)
      const acertar = acertaNaRonda(r)
      const res = await responderCompanhia(page, 'letras', acertar)
      expect(res.pontosAntes).toEqual(pontos)
      if (acertar) {
        pontos = pontos.slice()
        pontos[vez]++
      }
      expect(res.pontos).toEqual(pontos)
      expect(res.certoOk).toBe(true)
      if (!acertar) expect(res.erradoNo).toBe(true)
    }

    // resultado em inglês
    await expect(page.locator('#dueloFim')).toBeVisible()
    await expect(page.locator('#dueloFimTitulo')).toHaveText('Xavier wins!')
    await expect(page.locator('#vivo')).toHaveText('Xavier wins!')
    await expect(page.locator('#dueloPlacarFim')).toContainText('3/5')
    await expect(page.locator('#dueloPlacarFim')).toContainText('2/5')
    await expect(page.locator('#dueloOutra')).toHaveText('Play again')
    await expect(page.locator('#dueloFimCasa')).toHaveText('Back to the start')
    expect((await falado(page)).join(' | ')).toContain('Xavier wins!')
  })

  test('«Quem joga?» com 4: adicionar até 4 guardados, extra até 10 e trocar um escolhido', async ({ page }) => {
    await duasCriancas(page)
    await page.locator('#entrada a[href="#letras"]').click()
    await page.locator('#modo4').click()
    await expect(page.locator('#companhia')).toBeVisible()
    await expect(page.locator('#compSub')).toHaveText('Escolhe 4 jogadores.')

    const jogadores = page.locator('#quemLista .quemJogador')
    const add = page.locator('#quemAdd')
    await expect(page.locator('#quemLista .quemJogador')).toHaveCount(2)
    await expect(page.locator('#quemEscolha')).toHaveText('Escolhidos: 2 de 4')
    await expect(page.locator('#quemAviso')).toBeVisible()
    await expect(page.locator('#quemAviso')).toContainText('Faltam jogadores para 4')
    await expect(page.locator('#quemComecar')).toBeDisabled()
    await expect(add).toBeDisabled()

    // escreve-se o nome de um jogador novo: entra já escolhido (3 de 4)
    await page.locator('#quemNome').fill('Rita')
    await add.click()
    await expect(jogadores).toHaveCount(3)
    await expect(page.locator('#quemLista')).toContainText('Rita')
    await expect(jogadores.nth(2)).toHaveAttribute('aria-pressed', 'true')
    await expect(jogadores.nth(2)).toBeFocused()
    await expect(page.locator('#quemEscolha')).toHaveText('Escolhidos: 3 de 4')
    await expect(page.locator('#vivo')).toHaveText('3 jogadores escolhidos')
    await expect(page.locator('#quemComecar')).toBeDisabled()

    // o 4.º jogador de sistema fecha os 4: o Começar ativa e o campo continua aberto para extras
    await page.locator('#quemNome').fill('João')
    await add.click()
    await expect(jogadores).toHaveCount(4)
    await expect(page.locator('#quemLista button.jogador[aria-pressed="true"]')).toHaveCount(4)
    await expect(page.locator('#vivo')).toHaveText('4 jogadores escolhidos')
    await expect(page.locator('#quemComecar')).toBeEnabled()
    await expect(page.locator('#quemNovo')).toBeVisible()
    await expect(page.locator('#quemAviso')).toBeHidden()
    const s4 = await page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? 'null'), STATE_KEY)
    expect(s4.players).toHaveLength(4)
    expect(s4.players[2].name).toBe('Rita')

    // um extra (5.º nome) entra no elenco mas não na seleção (máximo 4)
    await page.locator('#quemNome').fill('Nuno')
    await add.click()
    await expect(jogadores).toHaveCount(5)
    await expect(jogadores.nth(4)).toHaveAttribute('data-extra', '1')
    await expect(jogadores.nth(4)).toHaveAttribute('aria-pressed', 'false')
    await expect(page.locator('#quemConta')).toHaveText('5 de 10 jogadores')
    await expect(page.locator('#vivo')).toHaveText('No máximo 4 jogadores.')
    await expect(page.locator('#quemComecar')).toBeEnabled()

    // trocar: retirar o 1.º desativa o Começar, escolher o extra volta a 4 de 4
    await jogadores.nth(0).click()
    await expect(jogadores.nth(0)).toHaveAttribute('aria-pressed', 'false')
    await expect(page.locator('#quemEscolha')).toHaveText('Escolhidos: 3 de 4')
    await expect(page.locator('#quemComecar')).toBeDisabled()
    await jogadores.nth(4).click()
    await expect(jogadores.nth(4)).toHaveAttribute('aria-pressed', 'true')
    await expect(page.locator('#quemEscolha')).toHaveText('Escolhidos: 4 de 4')
    await expect(page.locator('#quemComecar')).toBeEnabled()

    await page.locator('#quemComecar').click()
    await expect(page.locator('#jogo')).toBeVisible()
    await expect(page.locator('#placarJogo .placarItem')).toHaveCount(4)
    await expect(page.locator('#placarJogo')).toContainText('Maria')
    await expect(page.locator('#placarJogo')).toContainText('Rita')
    await expect(page.locator('#placarJogo')).toContainText('João')
    await expect(page.locator('#placarJogo')).toContainText('Nuno')
    await expect(page.locator('#placarJogo')).not.toContainText('Xavier')
  })

  test('com 1 criança: «2 jogadores» abre «Quem joga?» com aviso e campo de novo jogador', async ({
    page,
  }) => {
    await stubVoz(page)
    await gotoFirstRun(page)
    await completarOnb(page, { n: 1, nomes: ['Rita'], sexos: ['f'] })

    await page.locator('#entrada a[href="#letras"]').click()
    await page.locator('#modo2').click()
    await expect(page.locator('#companhia')).toBeVisible()
    await expect(page.locator('#quemLista .quemJogador')).toHaveCount(1)
    await expect(page.locator('#quemEscolha')).toHaveText('Escolhidos: 1 de 2')
    await expect(page.locator('#quemComecar')).toBeDisabled()
    await expect(page.locator('#quemAdd')).toBeVisible()
    await expect(page.locator('#quemAviso')).toBeVisible()
    await expect(page.locator('#quemAviso')).toContainText('Faltam jogadores para 2')
    await expect(page.locator('#vivo')).toContainText('Faltam jogadores para 2')

    // escrever o nome do segundo jogador desbloqueia o Começar
    await page.locator('#quemNome').fill('Xavier')
    await page.locator('#quemAdd').click()
    await expect(page.locator('#quemLista .quemJogador')).toHaveCount(2)
    await expect(page.locator('#quemEscolha')).toHaveText('Escolhidos: 2 de 2')
    await expect(page.locator('#quemAviso')).toBeHidden()
    await expect(page.locator('#quemComecar')).toBeEnabled()
    await page.locator('#quemComecar').click()
    await expect(page.locator('#jogo')).toBeVisible()
    await expect(page.locator('#placarJogo .placarItem')).toHaveCount(2)
    await expect(page.locator('#quem')).toContainText('Rita')
    await expect(page.locator('#vivo')).toContainText('Vez da Rita')
  })

  test('nomes por omissão «Jogador N» (masculino) e último jogo com companhia no painel dos pais', async ({
    page,
  }) => {
    await stubVoz(page)
    await gotoFirstRun(page)
    // dois jogadores sem nome escolhido: «Jogador 1» e «Jogador 2»
    await completarOnb(page, { n: 2, nomes: ['', ''] })

    await startCompanhia(page, 'letras')
    await expect(page.locator('#quem')).toContainText('Jogador 1')
    await expect(page.locator('#vivo')).toContainText('Vez do Jogador 1')
    expect((await falado(page)).join(' | ')).toContain('Vez do Jogador 1')
    // nomes por omissão no masculino: nunca «da Jogador N» nem «Criança»
    const corpo = await page.locator('body').innerText()
    expect(corpo).not.toContain('da Jogador')
    expect(corpo).not.toContain('Criança')

    // Jogador 1 acerta a primeira ronda; fecha-se a sessão para ver o vencedor
    const ok = await responderCompanhia(page, 'letras', true)
    expect(ok.pontos).toEqual([1, 0])
    await page.evaluate(() => (0, eval)('fimCompanhia()'))
    await expect(page.locator('#dueloFim')).toBeVisible()
    await expect(page.locator('#dueloFimTitulo')).toHaveText('O Jogador 1 ganhou!')
    await expect(page.locator('#vivo')).toHaveText('O Jogador 1 ganhou!')

    await page.locator('#dueloFimCasa').click()
    await expect(page.locator('#inicio')).toBeVisible()
    await openParents(page)
    await expect(page.locator('#dueloHist')).toHaveText(
      'Último jogo com companhia: Caça às Letras — Jogador 1 1/5, Jogador 2 0/5.',
    )
  })

  test('em inglês: botão «Add player», sem «duel» e histórico com companhia traduzido', async ({
    page,
  }) => {
    await stubVoz(page)
    await gotoFirstRun(page, '?lang=en')
    // a apresentação é só um ecrã, sem perguntas
    await expect(page.locator('#onbComecar')).toHaveText('Start')
    await page.locator('#onbComecar').click()
    await expect(page.locator('#inicio')).toBeVisible()

    await page.locator('#entrada a[href="#letras"]').click()
    await page.locator('#modo2').click()
    await expect(page.locator('#companhia')).toBeVisible()
    await expect(page.locator('#quemLista')).toContainText('Player 1')
    await expect(page.locator('#quemAdd')).toHaveText('Add player')
    await page.locator('#quemNome').fill('Sam')
    await page.locator('#quemAdd').click()
    await page.locator('#quemNome').fill('Kim')
    await page.locator('#quemAdd').click()
    await expect(page.locator('#quemLista .quemJogador')).toHaveCount(2)
    await page.locator('#quemVoltar').click()
    await page.locator('#modoVoltar').click()
    await expect(page.locator('#inicio')).toBeVisible()

    await openParents(page)
    await expect(page.locator('#dueloHist')).toHaveText(
      'There have been no games with company yet.',
    )
  })

  test('ecrã de modo: os 18 jogos têm exatamente quatro botões (1–4 jogadores), sem «Contas»/«Sums»/«Duelo» (PT e EN)', async ({
    page,
  }) => {
    await duasCriancas(page)
    const proibido = /contas|sums|duel|duelo/i

    const percorrer = async (lingua: string) => {
      for (const g of GAMES) {
        await page.locator(`#entrada a[href="#${g.id}"]`).click()
        await expect(page.locator('#modo')).toBeVisible()
        // exatamente as quatro quantidades: 1, 2, 3 e 4 jogadores
        await expect(page.locator('#modos button')).toHaveCount(4)
        await expect(page.locator('#modos button.modoBtn')).toHaveCount(4)
        await expect(page.locator('#modo1')).toBeVisible()
        await expect(page.locator('#modo2')).toBeVisible()
        await expect(page.locator('#modo3')).toBeVisible()
        await expect(page.locator('#modo4')).toBeVisible()
        await expect(page.locator('#modoContas')).toHaveCount(0)
        const texto = await page.locator('body').innerText()
        expect(texto, `${lingua}: «Contas/Sums/Duelo» à vista no modo de ${g.pt}`).not.toMatch(
          proibido,
        )
        await page.locator('#modoVoltar').click()
        await expect(page.locator('#inicio')).toBeVisible()
      }
    }

    await percorrer('PT')
    await openParents(page)
    await page.locator('#lingua [data-lang="en"]').click()
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.locator('#pais')).toBeVisible()
    await expect(page.locator('#lingua [data-lang="en"]')).toBeFocused()
    await page.locator('#fecharPais').click()
    await expect(page.locator('#pais')).toBeHidden()
    await percorrer('EN')
  })

  test('«Quem joga?» com 3: 3 já escolhidas; tirar uma desativa, não desce a 1 e começa com 3', async ({
    page,
  }) => {
    await tresCriancas(page)
    await page.locator('#entrada a[href="#letras"]').click()
    await page.locator('#modo3').click()
    await expect(page.locator('#companhia')).toBeVisible()
    await expect(page.locator('#compSub')).toHaveText('Escolhe 3 jogadores.')

    const jogadores = page.locator('#quemLista .quemJogador')
    await expect(jogadores).toHaveCount(3)
    for (let i = 0; i < 3; i++) {
      await expect(jogadores.nth(i)).toHaveAttribute('aria-pressed', 'true')
    }
    await expect(page.locator('#quemAdd')).toBeVisible()
    await expect(page.locator('#quemEscolha')).toHaveText('Escolhidos: 3 de 3')
    await expect(page.locator('#quemComecar')).toBeEnabled()

    // tira uma: ficam 2 de 3 e o Começar desativa
    await jogadores.nth(2).click()
    await expect(jogadores.nth(2)).toHaveAttribute('aria-pressed', 'false')
    await expect(page.locator('#vivo')).toHaveText('2 jogadores escolhidos')
    await expect(page.locator('#quemEscolha')).toHaveText('Escolhidos: 2 de 3')
    await expect(page.locator('#quemComecar')).toBeDisabled()

    // não deixa descer abaixo de 2 (é preciso 3 para começar)
    await jogadores.nth(0).click()
    await expect(jogadores.nth(0)).toHaveAttribute('aria-pressed', 'true')
    await expect(jogadores.nth(1)).toHaveAttribute('aria-pressed', 'true')
    await expect(page.locator('#vivo')).toHaveText('É preciso escolher exatamente 3 jogadores.')
    await expect(page.locator('#quemComecar')).toBeDisabled()

    // volta a escolher a terceira e começa com 3
    await jogadores.nth(2).click()
    await expect(page.locator('#vivo')).toHaveText('3 jogadores escolhidos')
    await expect(page.locator('#quemComecar')).toBeEnabled()
    await page.locator('#quemComecar').click()
    await expect(page.locator('#jogo')).toBeVisible()
    await expect(page.locator('#placarJogo .placarItem')).toHaveCount(3)
    await expect(page.locator('#placarJogo .placarNome')).toHaveText(['Xavier', 'Maria', 'Rita'])
  })

  test('«Quem joga?»: voltar do painel dos pais com a lista atualizada', async ({ page }) => {
    await duasCriancas(page)
    await openParents(page)
    await expect(page.locator('#pj input')).toHaveCount(2)
    await page.locator('#addJog').click()
    await page.locator('#nome2').fill('Rita')
    await page.locator('#sexo2').selectOption('f')
    await page.locator('#fecharPais').click()
    await expect(page.locator('#pais')).toBeHidden()
    await expect(page.locator('#inicio')).toBeVisible()

    // a criança acrescentada no painel aparece já em «Quem joga?» (3 de 3)
    await page.locator('#entrada a[href="#letras"]').click()
    await page.locator('#modo3').click()
    await expect(page.locator('#companhia')).toBeVisible()
    const jogadores = page.locator('#quemLista .quemJogador')
    await expect(jogadores).toHaveCount(3)
    await expect(page.locator('#quemLista')).toContainText('Rita')
    await expect(jogadores.nth(2)).toHaveAttribute('aria-pressed', 'true')
    await expect(page.locator('#quemAdd')).toBeVisible()
    await jogadores.nth(2).click()
    await expect(jogadores.nth(2)).toHaveAttribute('aria-pressed', 'false')
    await expect(page.locator('#quemEscolha')).toHaveText('Escolhidos: 2 de 3')
    await jogadores.nth(2).click()
    await expect(jogadores.nth(2)).toHaveAttribute('aria-pressed', 'true')
    await expect(page.locator('#quemEscolha')).toHaveText('Escolhidos: 3 de 3')
  })

  for (const g of JOGOS_SEM_MEMORIA) {
    test(`"${g.pt}" em companhia com 4 crianças: turnos pelos 4, placar com 4 e cada um ao seu nível`, async ({
      page,
    }) => {
      await quatroCriancas(page)
      const nv = await page.evaluate(
        (id) => ((0, eval)('GAMES') as Record<string, { nv: number }>)[id].nv,
        g.id,
      )
      const niveis = await niveisDe(page, g.id)
      // Xavier 7+ (3), Maria 5-6 (2), Rita 3-4 (1), João 5-6 (2), limitados ao máximo do jogo
      expect(niveis, `níveis de ${g.id}`).toEqual([
        Math.min(3, nv),
        Math.min(2, nv),
        1,
        Math.min(2, nv),
      ])
      const antes = await progresso(page)

      await page.locator(`#entrada a[href="#${g.id}"]`).click()
      await expect(page.locator('#modo')).toBeVisible()
      await page.locator('#modo4').click()
      await expect(page.locator('#companhia')).toBeVisible()
      await expect(page.locator('#quemLista .quemJogador')).toHaveCount(4)
      await expect(page.locator('#quemAdd')).toBeVisible()
      await page.locator('#quemComecar').click()
      await expect(page.locator('#jogo')).toBeVisible()
      await expect(page.locator('#jogoTitulo')).toHaveText(g.pt)
      await expect(page.locator('#placarJogo .placarItem')).toHaveCount(4)
      await expect(page.locator('#placarJogo .placarNome')).toHaveText(NOMES4)

      for (let t = 0; t < 4; t++) {
        await expect(page.locator(RAIZ[g.id]).first(), `ronda ${t + 1} de ${g.id}`).toBeVisible()
        await expect(page.locator('#quem')).toContainText(NOMES4[t])
        await expect(page.locator('#placarJogo .placarItem.agora')).toContainText(NOMES4[t])
        await expect(page.locator('#vivo')).toContainText(VEZES4[t])
        // cada jogador joga ao seu nível (o do Xavier é diferente do da Rita)
        const lv = await page.evaluate(() => (0, eval)('G.lv') as number)
        expect(lv, `nível do ${NOMES4[t]} em ${g.id}`).toBe(niveis[t])
        await expect(page.locator('#nivel i.on')).toHaveCount(niveis[t])

        const res = await responderCompanhia(page, g.id, false)
        expect(res.turno, `turno na ronda ${t + 1}`).toBe(t)
        expect(res.ronda).toBe(t + 1)
        expect(res.pontos).toEqual([0, 0, 0, 0])
      }
      // os quatro passaram uma vez; placar todo a zeros e progresso guardado intacto
      await expect(page.locator('#placarJogo .placarItem b')).toHaveText(['0', '0', '0', '0'])
      await expect(page.locator('#quem')).toContainText(NOMES4[0])
      await expect(page.locator('#placarJogo .placarItem')).toHaveCount(4)
      expect(await progresso(page), `progresso de ${g.id}`).toEqual(antes)
    })
  }

  test('jogo completo com 3 jogadores: ranking, vencedor e «Jogar outra vez»', async ({ page }) => {
    await tresCriancas(page)
    const nomes = ['Xavier', 'Maria', 'Rita']
    const vezes = ['Vez do Xavier', 'Vez da Maria', 'Vez da Rita']
    await startCompanhia(page, 'contar', 3)
    await expect(page.locator('#placarJogo .placarItem')).toHaveCount(3)
    await expect(page.locator('#placarJogo .placarNome')).toHaveText(nomes)

    // Xavier 5, Rita 3, Maria 2
    const acerta = (r: number): boolean =>
      r % 3 === 0 || r === 4 || r === 10 || r === 2 || r === 8 || r === 14
    for (let r = 0; r < 15; r++) {
      const vez = r % 3
      await expect(page.locator('#quem')).toContainText(nomes[vez])
      await expect(page.locator('#vivo')).toContainText(vezes[vez])
      const res = await responderCompanhia(page, 'contar', acerta(r))
      expect(res.turno).toBe(vez)
      expect(res.ronda).toBe(r + 1)
    }

    await expect(page.locator('#dueloFim')).toBeVisible()
    await expect(page.locator('#dueloFimTitulo')).toHaveText('O Xavier ganhou!')
    await expect(page.locator('#vivo')).toHaveText('O Xavier ganhou!')
    const lados = page.locator('#dueloPlacarFim .placarLado')
    await expect(lados).toHaveCount(3)
    await expect(lados.nth(0)).toContainText('Xavier')
    await expect(lados.nth(0)).toContainText('5/5')
    await expect(lados.nth(1)).toContainText('Rita')
    await expect(lados.nth(1)).toContainText('3/5')
    await expect(lados.nth(2)).toContainText('Maria')
    await expect(lados.nth(2)).toContainText('2/5')
    await expect(page.locator('#dueloPlacarFim .placarLado.venceu')).toHaveCount(1)
    await expect(page.locator('#dueloPlacarFim .placarLado.venceu')).toContainText('Xavier')
    expect((await falado(page)).join(' | ')).toContain('O Xavier ganhou!')

    // «Jogar outra vez»: nova sessão com os mesmos 3, placar a zeros e turno do Xavier
    await page.locator('#dueloOutra').click()
    await expect(page.locator('#jogo')).toBeVisible()
    await expect(page.locator('#dueloFim')).toBeHidden()
    expect(await page.evaluate(() => (0, eval)('G.mode'))).toBe('companhia')
    await expect(page.locator('#placarJogo .placarItem')).toHaveCount(3)
    await expect(page.locator('#placarJogo .placarItem b')).toHaveText(['0', '0', '0'])
    await expect(page.locator('#quem')).toContainText('Xavier')
    await expect(page.locator('#vivo')).toContainText('Vez do Xavier')
    expect(await page.evaluate(() => (0, eval)('G.round'))).toBe(1)
  })

  test('jogo completo com 4 jogadores: ranking, vencedor, histórico e «Jogar outra vez»', async ({
    page,
  }) => {
    await quatroCriancas(page)
    await startCompanhia(page, 'letras', 4)
    await expect(page.locator('#placarJogo .placarItem')).toHaveCount(4)
    await expect(page.locator('#placarJogo .placarNome')).toHaveText(NOMES4)

    // Xavier 5, João 3, Rita 1, Maria 0
    const acerta = (r: number): boolean =>
      r % 4 === 0 || r === 3 || r === 7 || r === 11 || r === 2
    for (let r = 0; r < 20; r++) {
      const vez = r % 4
      await expect(page.locator('#quem')).toContainText(NOMES4[vez])
      await expect(page.locator('#vivo')).toContainText(VEZES4[vez])
      const res = await responderCompanhia(page, 'letras', acerta(r))
      expect(res.turno).toBe(vez)
      expect(res.ronda).toBe(r + 1)
    }

    await expect(page.locator('#dueloFim')).toBeVisible()
    await expect(page.locator('#dueloFimTitulo')).toHaveText('O Xavier ganhou!')
    await expect(page.locator('#vivo')).toHaveText('O Xavier ganhou!')
    const lados = page.locator('#dueloPlacarFim .placarLado')
    await expect(lados).toHaveCount(4)
    const esperado: [string, string][] = [
      ['Xavier', '5/5'],
      ['João', '3/5'],
      ['Rita', '1/5'],
      ['Maria', '0/5'],
    ]
    for (let i = 0; i < 4; i++) {
      await expect(lados.nth(i)).toContainText(esperado[i][0])
      await expect(lados.nth(i)).toContainText(esperado[i][1])
    }
    await expect(page.locator('#dueloPlacarFim .placarLado.venceu')).toHaveCount(1)
    await expect(page.locator('#dueloPlacarFim .placarLado.venceu')).toContainText('Xavier')
    expect((await falado(page)).join(' | ')).toContain('O Xavier ganhou!')

    // histórico de companhia com os quatro, por jogador
    const estado = await page.evaluate(
      (k) => JSON.parse(localStorage.getItem(k) ?? 'null'),
      STATE_KEY,
    )
    const pontos = [5, 0, 1, 3]
    for (let i = 0; i < 4; i++) {
      expect(estado.players[i].companhia[0]).toMatchObject({
        jogo: 'letras',
        pontos: pontos[i],
        max: 5,
        jogadores: NOMES4,
        venceu: i === 0,
      })
    }

    // «Jogar outra vez»: nova sessão com os mesmos 4, placar a zeros e turno do Xavier
    await expect(page.locator('#dueloOutra')).toBeVisible()
    await expect(page.locator('#dueloOutra')).toHaveText('Jogar outra vez')
    await page.locator('#dueloOutra').click()
    await expect(page.locator('#jogo')).toBeVisible()
    await expect(page.locator('#dueloFim')).toBeHidden()
    expect(await page.evaluate(() => (0, eval)('G.mode'))).toBe('companhia')
    await expect(page.locator('#placarJogo .placarItem')).toHaveCount(4)
    await expect(page.locator('#placarJogo .placarItem b')).toHaveText(['0', '0', '0', '0'])
    await expect(page.locator('#quem')).toContainText('Xavier')
    await expect(page.locator('#vivo')).toContainText('Vez do Xavier')
    expect(await page.evaluate(() => (0, eval)('G.round'))).toBe(1)
  })

  test('Memória em companhia: tabuleiro ao nível mais baixo dos dois, pares, falha e vencedor', async ({
    page,
  }) => {
    await stubVoz(page)
    await gotoFirstRun(page)
    await completarOnb(page, {
      n: 2,
      nomes: ['Xavier', 'Maria'],
      sexos: ['m', 'f'],
      faixa: ['7+', '3-4'],
    })
    const niveis = await niveisDe(page, 'memoria')
    expect(niveis, 'Xavier 7+ (3), Maria 3-4 (1)').toEqual([3, 1])
    const antes = await progresso(page)
    await startCompanhia(page, 'memoria')

    const cartas = page.locator('#opcoes .memCarta')
    // nível 1 = 4 pares (8 cartas), não os 8 pares (16 cartas) do nível do Xavier
    await expect(cartas).toHaveCount(8)
    const itens = await cartas.evaluateAll((els) => els.map((e) => e.getAttribute('data-item') ?? ''))
    for (const item of new Set(itens)) expect(itens.filter((x) => x === item)).toHaveLength(2)

    // Xavier encontra um par: ganha ponto e mantém a vez
    const a = 0
    const b = itens.findIndex((x, i) => i !== a && x === itens[a])
    await cartas.nth(a).click()
    await cartas.nth(b).click()
    await expect(cartas.nth(a)).toHaveClass(/par/)
    await expect(cartas.nth(b)).toHaveClass(/par/)
    await expect(page.locator('#placarJogo .placarItem').nth(0).locator('b')).toHaveText('1')
    await expect(page.locator('#placarJogo .placarItem.agora')).toContainText('Xavier')

    // Xavier falha (duas cartas diferentes): viram-se para baixo e passa a vez à Maria
    const estado1 = await cartas.evaluateAll((els) =>
      els.map((e, i) => ({
        i,
        item: e.getAttribute('data-item') ?? '',
        par: e.classList.contains('par'),
        vista: e.classList.contains('vista'),
      })),
    )
    const livres = estado1.filter((c) => !c.par && !c.vista)
    const x = livres[0]
    const y = livres.find((c) => c.i !== x.i && c.item !== x.item)
    if (!x || !y) throw new Error('sem duas cartas diferentes para falhar')
    await cartas.nth(x.i).click()
    await cartas.nth(y.i).click()
    await expect(page.locator('#placarJogo .placarItem.agora')).toContainText('Maria', {
      timeout: 5_000,
    })
    await expect(cartas.nth(x.i)).not.toHaveClass(/vista/)
    await expect(cartas.nth(y.i)).not.toHaveClass(/vista/)
    await expect(page.locator('#quem')).toContainText('Maria')
    await expect(page.locator('#vivo')).toContainText('Vez da Maria')

    // a Maria fecha os três pares que faltam (mantém a vez em cada um)
    for (let n = 0; n < 3; n++) {
      const est = await cartas.evaluateAll((els) =>
        els.map((e, i) => ({
          i,
          item: e.getAttribute('data-item') ?? '',
          par: e.classList.contains('par'),
        })),
      )
      const alvo = est.find((c) => !c.par)
      if (!alvo) throw new Error('sem par por encontrar')
      const par = est.find((c) => !c.par && c.i !== alvo.i && c.item === alvo.item)
      if (!par) throw new Error(`par de ${alvo.item} não encontrado`)
      await cartas.nth(alvo.i).click()
      await cartas.nth(par.i).click()
      await expect(cartas.nth(alvo.i)).toHaveClass(/par/)
      await expect(cartas.nth(par.i)).toHaveClass(/par/)
    }

    await expect(page.locator('#dueloFim')).toBeVisible({ timeout: 10_000 })
    await expect(page.locator('#dueloFimTitulo')).toHaveText('A Maria ganhou!')
    await expect(page.locator('#vivo')).toHaveText('A Maria ganhou!')
    const lados = page.locator('#dueloPlacarFim .placarLado')
    await expect(lados).toHaveCount(2)
    await expect(lados.nth(0)).toContainText('Maria')
    await expect(lados.nth(0)).toContainText('3/4')
    await expect(lados.nth(1)).toContainText('Xavier')
    await expect(lados.nth(1)).toContainText('1/4')
    await expect(page.locator('#dueloPlacarFim .placarLado.venceu')).toHaveCount(1)
    await expect(page.locator('#dueloPlacarFim .placarLado.venceu')).toContainText('Maria')

    const estado = await page.evaluate(
      (k) => JSON.parse(localStorage.getItem(k) ?? 'null'),
      STATE_KEY,
    )
    expect(estado.players[0].companhia[0]).toMatchObject({
      jogo: 'memoria',
      pontos: 1,
      max: 4,
      jogadores: ['Xavier', 'Maria'],
      venceu: false,
    })
    expect(estado.players[1].companhia[0]).toMatchObject({
      jogo: 'memoria',
      pontos: 3,
      max: 4,
      jogadores: ['Xavier', 'Maria'],
      venceu: true,
    })
    expect(await progresso(page)).toEqual(antes)
  })

  test('Sozinho com 4 crianças: escolha de criança, nível de cada uma e progresso guardado', async ({
    page,
  }) => {
    await quatroCriancas(page)
    const niveis = await niveisDe(page, 'letras')
    expect(niveis).toEqual([3, 2, 1, 2])

    await page.locator('#entrada a[href="#letras"]').click()
    await expect(page.locator('#modo')).toBeVisible()
    await page.locator('#modo1').click()
    await expect(page.locator('#escolha')).toBeVisible()
    await expect(page.locator('#escolhaJogo')).toHaveText('Caça às Letras')
    const jogadores = page.locator('#jogadores button.jogador')
    await expect(jogadores).toHaveCount(4)
    for (const nome of NOMES4) await expect(page.locator('#jogadores')).toContainText(nome)

    // escolhe a Rita (3-4 anos -> nível 1; os outros ficam nos níveis deles)
    await jogadores.nth(2).click()
    await expect(page.locator('#jogo')).toBeVisible()
    await expect(page.locator('#jogoTitulo')).toHaveText('Caça às Letras')
    await expect(page.locator('#quem')).toContainText('Rita')
    await expect(page.locator('#estrelas')).toBeVisible()
    await expect(page.locator('#nivel')).toBeEnabled()
    await expect(page.locator('#nivel i.on')).toHaveCount(1)
    await expect(page.locator('#nivel')).toHaveAttribute('aria-label', /Nível 1 de 5/)
    expect(await page.evaluate(() => (0, eval)('G.mode'))).toBe('solo')
    expect(await page.evaluate(() => (0, eval)('G.lv'))).toBe(1)

    // acertar à primeira dá estrela e guarda o progresso só da Rita
    const r0 = await page.evaluate(() => (0, eval)('G.round') as number)
    const idx = await page.evaluate(() => {
      const G = (0, eval)('G') as { key: string }
      const semAcento = (s: string) =>
        s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase()
      const ops = Array.from(document.querySelectorAll<HTMLButtonElement>('#opcoes button'))
      return ops.findIndex(
        (b) => semAcento(b.querySelector('.palavra b')?.textContent ?? '') === semAcento(String(G.key)),
      )
    })
    expect(idx).toBeGreaterThanOrEqual(0)
    await page.locator('#opcoes button').nth(idx).click()
    await expect(page.locator('#opcoes button').nth(idx)).toHaveClass(/ok/)
    await page.waitForFunction(
      (r) => {
        const G = (0, eval)('G') as { round: number; locked: boolean }
        return G.round > r && !G.locked
      },
      r0,
      { timeout: 20_000 },
    )

    await expect(page.locator('#estrelas span.cheia')).toHaveCount(1)
    await expect(page.locator('#quem')).toContainText('Rita')
    expect(await page.evaluate(() => (0, eval)('G.lv'))).toBe(1)
    const estado = await page.evaluate(
      (k) => JSON.parse(localStorage.getItem(k) ?? 'null'),
      STATE_KEY,
    )
    const rita = estado.players[2]
    const somaRita = Object.values(rita.g.letras.m as Record<string, number>).reduce(
      (soma, v) => soma + v,
      0,
    )
    expect(somaRita, 'progresso da Rita na Caça às Letras').toBe(1)
    expect(estado.players[0].g.letras.m, 'o Xavier não jogou').toEqual({})
    expect(estado.players[1].g.letras.m, 'a Maria não jogou').toEqual({})
    expect(estado.players[3].g.letras.m, 'o João não jogou').toEqual({})

    // o menu do jogador também é o da Rita e escolher outro jogo mantém o nível dela
    await page.locator('#casa').click()
    await expect(page.locator('#menu')).toBeVisible()
    await expect(page.locator('#menuTitulo')).toContainText('Rita')
    await page.locator('#menuVoltar').click()
    await expect(page.locator('#inicio')).toBeVisible()
  })
})
