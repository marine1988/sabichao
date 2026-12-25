import { expect, test, type Page } from '@playwright/test'
import {
  STATE_KEY,
  completarOnb,
  gotoFirstRun,
  openParents,
  responderCompanhia,
  stubVoz,
} from './helpers'

// JGP-52: jogadores de sistema (até 4, guardados) + extras (só nesta sessão), até 10 no elenco.
test.describe.configure({ timeout: 120_000 })

const SISTEMA4 = ['Rogério', 'Dora', 'Xavier', 'Miguel']
const SEXOS4: ('m' | 'f')[] = ['m', 'f', 'm', 'm']
const FAIXAS4: ('3-4' | '5-6' | '7+')[] = ['5-6', '5-6', '7+', '3-4']

/** Quatro jogadores de sistema guardados (o máximo) e a página inicial pronta. */
async function quatroSistema(page: Page, query = ''): Promise<void> {
  await stubVoz(page)
  await gotoFirstRun(page, query)
  await completarOnb(page, { n: 4, nomes: SISTEMA4, sexos: SEXOS4, faixa: FAIXAS4 })
}

type EstadoGuardado = {
  players: Array<{
    name: string
    sexo: string
    faixa: string
    av: string
    g: { letras: { m: Record<string, number> } }
    companhia: Array<{ jogadores: string[]; pontos: number }>
  }>
}

async function lerGuardado(page: Page): Promise<EstadoGuardado> {
  return page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? 'null') as EstadoGuardado, STATE_KEY)
}

/** Acerta a ronda atual da Caça às Letras (sozinho) e espera pela ronda seguinte. */
async function acertarRonda(page: Page): Promise<void> {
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
  await page.waitForFunction(
    (r) => {
      const G = (0, eval)('G') as { round: number; locked: boolean } | null
      return !!G && G.round > r && !G.locked
    },
    r0,
    { timeout: 20_000 },
  )
}

test.describe('Jogadores: sistema guardados + extras da sessão (JGP-52)', () => {
  test('sozinho: um extra joga, o progresso não é gravado e desaparece ao voltar ao início', async ({
    page,
  }) => {
    await quatroSistema(page)
    const playersAntes = (await lerGuardado(page)).players

    await page.locator('#entrada a[href="#letras"]').click()
    await expect(page.locator('#modo')).toBeVisible()
    await page.locator('#modo1').click()
    await expect(page.locator('#escolha')).toBeVisible()

    const cartoes = page.locator('#jogadores button.jogador')
    await expect(cartoes).toHaveCount(4)
    await expect(page.locator('#escolhaConta')).toHaveText('4 de 10 jogadores')
    await expect(page.locator('#jogadores .marcaJog.sistema')).toHaveCount(4)
    await expect(page.locator('#jogadores .marcaJog.extra')).toHaveCount(0)
    await expect(page.locator('#jogadores .marcaJog.sistema').first()).toHaveText('guardado')

    // com os 4 de sistema cheios, um nome escrito aqui é «extra» e começa logo
    await expect(page.locator('#escolhaNome')).toHaveAttribute('maxlength', '12')
    await page.locator('#escolhaNome').fill('Francisco')
    await page.locator('#escolhaAdd').click()
    await expect(page.locator('#jogo')).toBeVisible()
    await expect(page.locator('#quem')).toContainText('Francisco')
    expect(await page.evaluate(() => (0, eval)('EXTRAS').length)).toBe(1)
    expect(await page.evaluate(() => (0, eval)('elenco().length'))).toBe(5)

    // acertar à primeira: o progresso do extra fica só em memória
    await acertarRonda(page)
    const extra = await page.evaluate(() => {
      const ex = (0, eval)('EXTRAS')[0] as {
        name: string
        g: { letras: { m: Record<string, number> } }
      }
      return { name: ex.name, soma: Object.values(ex.g.letras.m).reduce((s, v) => s + v, 0) }
    })
    expect(extra).toEqual({ name: 'Francisco', soma: 1 })

    const depois = await lerGuardado(page)
    expect(depois.players).toEqual(playersAntes)
    expect(depois.players.map((p) => p.name)).toEqual(SISTEMA4)
    for (const p of depois.players) {
      expect(Object.keys(p.g.letras.m), `progresso guardado de ${p.name}`).toHaveLength(0)
    }

    // o menu é o do extra; voltar ao início limpa os extras e o nome desaparece do ecrã
    await page.locator('#casa').click()
    await expect(page.locator('#menu')).toBeVisible()
    await expect(page.locator('#menuTitulo')).toContainText('Francisco')
    await page.locator('#menuVoltar').click()
    await expect(page.locator('#inicio')).toBeVisible()
    expect(await page.evaluate(() => (0, eval)('EXTRAS').length)).toBe(0)

    await page.locator('#entrada a[href="#letras"]').click()
    await expect(page.locator('#modo')).toBeVisible()
    await page.locator('#modo1').click()
    await expect(page.locator('#escolha')).toBeVisible()
    await expect(page.locator('#jogadores button.jogador')).toHaveCount(4)
    await expect(page.locator('#jogadores')).not.toContainText('Francisco')
    await expect(page.locator('#escolhaConta')).toHaveText('4 de 10 jogadores')
    expect((await lerGuardado(page)).players.map((p) => p.name)).toEqual(SISTEMA4)
  })

  test('companhia: mistura sistema + extras; extras jogam mas não ficam guardados', async ({
    page,
  }) => {
    await quatroSistema(page)
    await page.locator('#entrada a[href="#letras"]').click()
    await expect(page.locator('#modo')).toBeVisible()
    await page.locator('#modo4').click()
    await expect(page.locator('#companhia')).toBeVisible()

    const jogadores = page.locator('#quemLista .quemJogador')
    await expect(jogadores).toHaveCount(4)
    await expect(page.locator('#quemConta')).toHaveText('4 de 10 jogadores')
    await expect(page.locator('#quemLista .marcaJog.sistema')).toHaveCount(4)
    await expect(page.locator('#quemLista .marcaJog.sistema').first()).toHaveText('guardado')
    // com 4 jogadores vêm os 4 da casa já escolhidos (4 de 4)
    await expect(page.locator('#quemLista .quemJogador[aria-pressed="true"]')).toHaveCount(4)
    await expect(page.locator('#quemEscolha')).toHaveText('Escolhidos: 4 de 4')

    // para dar lugar aos extras Francisco e Duarte, trocam-se Xavier e Miguel
    await jogadores.nth(2).click() // Xavier sai (fica 3 de 4)
    await expect(page.locator('#vivo')).toHaveText('3 jogadores escolhidos')
    await expect(page.locator('#quemComecar')).toBeDisabled()
    await page.locator('#quemNome').fill('Francisco')
    await page.locator('#quemAdd').click() // extra entra já escolhido (volta a 4 de 4)
    await expect(page.locator('#vivo')).toHaveText('4 jogadores escolhidos')
    await jogadores.nth(3).click() // Miguel sai (fica 3 de 4)
    await expect(page.locator('#vivo')).toHaveText('3 jogadores escolhidos')
    await page.locator('#quemNome').fill('Duarte')
    await page.locator('#quemAdd').click()
    await expect(jogadores).toHaveCount(6)
    await expect(jogadores.nth(4)).toHaveAttribute('data-extra', '1')
    await expect(jogadores.nth(4)).toHaveAttribute('aria-pressed', 'true')
    await expect(jogadores.nth(4)).toContainText('Francisco')
    await expect(jogadores.nth(4).locator('.marcaJog.extra')).toHaveText('extra')
    await expect(jogadores.nth(5)).toHaveAttribute('aria-pressed', 'true')
    await expect(page.locator('#quemConta')).toHaveText('6 de 10 jogadores')
    await expect(page.locator('#vivo')).toHaveText('4 jogadores escolhidos')
    await expect(page.locator('#quemComecar')).toBeEnabled()
    // nada disto foi para o aparelho: S.players continua com os 4 de sistema
    expect((await lerGuardado(page)).players.map((p) => p.name)).toEqual(SISTEMA4)

    await page.locator('#quemComecar').click()
    await expect(page.locator('#jogo')).toBeVisible()
    await expect(page.locator('#placarJogo .placarItem')).toHaveCount(4)
    await expect(page.locator('#placarJogo')).toContainText('Rogério')
    await expect(page.locator('#placarJogo')).toContainText('Dora')
    await expect(page.locator('#placarJogo')).toContainText('Francisco')
    await expect(page.locator('#placarJogo')).toContainText('Duarte')
    await expect(page.locator('#placarJogo')).not.toContainText('Xavier')

    // o Rogério acerta a primeira ronda; fecha-se a sessão para ver o ranking final
    const r = await responderCompanhia(page, 'letras', true)
    expect(r.pontos).toEqual([1, 0, 0, 0])
    await page.evaluate(() => (0, eval)('fimCompanhia()'))
    await expect(page.locator('#dueloFim')).toBeVisible()
    await expect(page.locator('#dueloFimTitulo')).toHaveText('O Rogério ganhou!')
    const lados = page.locator('#dueloPlacarFim .placarLado')
    await expect(lados).toHaveCount(4)
    await expect(page.locator('#dueloPlacarFim')).toContainText('Francisco')
    await expect(page.locator('#dueloPlacarFim')).toContainText('Duarte')

    // histórico guardado só para os de sistema (com os nomes dos extras no jogo); extras não entram em S
    const estado = await lerGuardado(page)
    expect(estado.players.map((p) => p.name)).toEqual(SISTEMA4)
    expect(estado.players[0].companhia).toHaveLength(1)
    expect(estado.players[0].companhia[0].jogadores).toEqual([
      'Rogério',
      'Dora',
      'Francisco',
      'Duarte',
    ])
    expect(estado.players[1].companhia).toHaveLength(1)
    expect(estado.players[2].companhia).toHaveLength(0)
    expect(estado.players[3].companhia).toHaveLength(0)

    // voltar ao início: os extras desaparecem
    await page.locator('#dueloFimCasa').click()
    await expect(page.locator('#inicio')).toBeVisible()
    await page.locator('#entrada a[href="#letras"]').click()
    await expect(page.locator('#modo')).toBeVisible()
    await page.locator('#modo2').click()
    await expect(page.locator('#companhia')).toBeVisible()
    await expect(page.locator('#quemLista .quemJogador')).toHaveCount(4)
    await expect(page.locator('#quemLista')).not.toContainText('Francisco')
    await expect(page.locator('#quemConta')).toHaveText('4 de 10 jogadores')
  })

  test('limite: 10 no elenco (4 de sistema + 6 extras) e o 11.º é recusado', async ({ page }) => {
    await quatroSistema(page)
    await page.locator('#entrada a[href="#letras"]').click()
    await expect(page.locator('#modo')).toBeVisible()
    await page.locator('#modo2').click()
    await expect(page.locator('#companhia')).toBeVisible()

    for (const nome of ['Nuno', 'Rita', 'Inês', 'Luís', 'Sara', 'Tomás']) {
      await page.locator('#quemNome').fill(nome)
      await page.locator('#quemAdd').click()
    }
    await expect(page.locator('#quemLista .quemJogador')).toHaveCount(10)
    await expect(page.locator('#quemLista .marcaJog.sistema')).toHaveCount(4)
    await expect(page.locator('#quemLista .marcaJog.extra')).toHaveCount(6)
    await expect(page.locator('#quemConta')).toHaveText('10 de 10 jogadores')
    await expect(page.locator('#quemNovo')).toBeHidden()
    await expect(page.locator('#quemLimite')).toBeVisible()
    await expect(page.locator('#quemLimite')).toContainText('10 jogadores')

    // o 11.º nome não entra nem por código, e o aparelho só guarda os 4 de sistema
    expect(await page.evaluate(() => (0, eval)('novoJogadorNoPicker("Zé")'))).toBe(-1)
    expect(await page.evaluate(() => (0, eval)('elenco().length'))).toBe(10)
    expect((await lerGuardado(page)).players).toHaveLength(4)

    // no ecrã de quem joga sozinho o limite também aparece
    await page.locator('#quemVoltar').click()
    await expect(page.locator('#modo')).toBeVisible()
    await page.locator('#modo1').click()
    await expect(page.locator('#escolha')).toBeVisible()
    await expect(page.locator('#jogadores button.jogador')).toHaveCount(10)
    await expect(page.locator('#jogadores .marcaJog.extra')).toHaveCount(6)
    await expect(page.locator('#escolhaNovo')).toBeHidden()
    await expect(page.locator('#escolhaLimite')).toBeVisible()
    await expect(page.locator('#escolhaConta')).toHaveText('10 de 10 jogadores')
  })

  test('definições: editar um jogador de sistema e os extras não vão lá parar', async ({ page }) => {
    await quatroSistema(page)

    // usa-se um extra nesta sessão; ao voltar ao início fica só o que está guardado
    await page.locator('#entrada a[href="#letras"]').click()
    await expect(page.locator('#modo')).toBeVisible()
    await page.locator('#modo2').click()
    await expect(page.locator('#companhia')).toBeVisible()
    await page.locator('#quemNome').fill('Duarte')
    await page.locator('#quemAdd').click()
    await expect(page.locator('#quemLista .quemJogador')).toHaveCount(5)
    await page.locator('#quemVoltar').click()
    await expect(page.locator('#modo')).toBeVisible()
    await page.locator('#modoVoltar').click()
    await expect(page.locator('#inicio')).toBeVisible()

    await openParents(page)
    await expect(page.locator('#pj input')).toHaveCount(4)
    await expect(page.locator('#pj input').first()).toHaveValue('Rogério')
    expect(await page.locator('#pj').innerText()).not.toContain('Duarte')

    // nome, animal, menino/menina e idade do 1.º jogador de sistema
    await page.locator('#nome0').fill('Rogério P')
    await page.keyboard.press('Tab')
    const avAntes = await page.evaluate(() => (0, eval)('S.players[0].av') as string)
    await page.locator('#pj .avbtn').first().click()
    expect(await page.evaluate(() => (0, eval)('S.players[0].av') as string)).not.toBe(avAntes)
    await page.locator('#sexo0').selectOption('f')
    await page.locator('#faixa [data-jogador="0"][data-faixa="7+"]').click()
    await page.locator('#fecharPais').click()
    await expect(page.locator('#pais')).toBeHidden()
    await expect(page.locator('#inicio')).toBeVisible()

    const guardado = await lerGuardado(page)
    expect(guardado.players).toHaveLength(4)
    expect(guardado.players[0]).toMatchObject({ name: 'Rogério P', sexo: 'f', faixa: '7+' })

    // o ecrã de quem joga já mostra o nome novo, e depois de recarregar também
    await page.locator('#entrada a[href="#letras"]').click()
    await expect(page.locator('#modo')).toBeVisible()
    await page.locator('#modo1').click()
    await expect(page.locator('#escolha')).toBeVisible()
    await expect(page.locator('#jogadores button.jogador').first()).toContainText('Rogério P')
    await expect(page.locator('#jogadores button.jogador')).toHaveCount(4)

    await page.reload({ waitUntil: 'load' })
    await expect(page.locator('#escolha')).toBeVisible()
    await expect(page.locator('#jogadores button.jogador').first()).toContainText('Rogério P')
    await expect(page.locator('#jogadores button.jogador')).toHaveCount(4)
  })

  test('em inglês: selos, contador e limite traduzidos', async ({ page }) => {
    await stubVoz(page)
    await gotoFirstRun(page, '?lang=en')
    await page.locator('#onbComecar').click()
    await expect(page.locator('#inicio')).toBeVisible()
    await completarOnb(page, {
      n: 4,
      nomes: ['Alex', 'Sam', 'Kim', 'Lee'],
      sexos: ['m', 'm', 'f', 'm'],
    })

    await page.locator('#entrada a[href="#letras"]').click()
    await expect(page.locator('#modo')).toBeVisible()
    await page.locator('#modo2').click()
    await expect(page.locator('#companhia')).toBeVisible()
    await expect(page.locator('#quemConta')).toHaveText('4 of 10 players')
    await expect(page.locator('#quemLista .marcaJog.sistema').first()).toHaveText('saved')

    for (const nome of ['Nina', 'Rui', 'Isa', 'Tom', 'Lia', 'Gil']) {
      await page.locator('#quemNome').fill(nome)
      await page.locator('#quemAdd').click()
    }
    await expect(page.locator('#quemLista .quemJogador')).toHaveCount(10)
    await expect(page.locator('#quemLista .marcaJog.extra').first()).toHaveText('extra')
    await expect(page.locator('#quemConta')).toHaveText('10 of 10 players')
    await expect(page.locator('#quemLimite')).toBeVisible()
    await expect(page.locator('#quemLimite')).toContainText('already 10 players')
    await expect(page.locator('#quemNovo')).toBeHidden()
  })

  test('nome repetido não cria duplicado: vai para o jogador que já existe', async ({ page }) => {
    await quatroSistema(page)
    await page.locator('#entrada a[href="#letras"]').click()
    await expect(page.locator('#modo')).toBeVisible()
    await page.locator('#modo1').click()
    await expect(page.locator('#escolha')).toBeVisible()

    await page.locator('#escolhaNome').fill('dora')
    await page.locator('#escolhaAdd').click()
    await expect(page.locator('#jogo')).toBeVisible()
    await expect(page.locator('#quem')).toContainText('Dora')
    expect(await page.evaluate(() => (0, eval)('elenco().length'))).toBe(4)
    expect(await page.evaluate(() => (0, eval)('EXTRAS').length)).toBe(0)
    expect((await lerGuardado(page)).players.map((p) => p.name)).toEqual(SISTEMA4)
  })
})
