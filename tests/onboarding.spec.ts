import { expect, test } from '@playwright/test'
import {
  ONB_KEY,
  ONB_KEY_V1,
  STATE_KEY,
  completarOnb,
  gotoFirstRun,
  gotoHome,
  openParents,
} from './helpers'

type Estado = {
  players: Array<{
    name: string
    sexo: string
    faixa: string
    g: { letras: { level: number } }
    ge: { letras: { level: number } }
  }>
}

async function lerEstado(page: import('@playwright/test').Page): Promise<Estado> {
  const bruto = await page.evaluate((k) => localStorage.getItem(k), STATE_KEY)
  return JSON.parse(bruto ?? 'null') as Estado
}

test.describe('Entrada (apresentação breve, nomes só ao abrir o jogo)', () => {
  test('primeira utilização: só a apresentação, sem perguntas nem nomes', async ({ page }) => {
    await gotoFirstRun(page)

    await expect(page.locator('#onbTitulo')).toHaveText('Olá! Sou o Sabichão')
    await expect(page.locator('#onbSub')).toContainText('Escolhe um jogo e diz-me quem vai jogar')
    // nenhum campo para escrever nomes nem perguntas de quantos jogadores
    await expect(page.locator('#onboarding input, #onboarding select, #onboarding textarea')).toHaveCount(0)
    await expect(page.locator('#onboarding input[type=radio]')).toHaveCount(0)
    await expect(page.locator('#onbComecar')).toHaveText('Começar')
    // a apresentação é anunciada na região aria-live
    await expect(page.locator('#vivo')).toContainText('Escolhe um jogo e diz-me quem vai jogar')
    // o ecrã começa focado no único botão
    await expect(page.locator('#onbComecar')).toBeFocused()

    await page.locator('#onbComecar').click()

    await expect(page.locator('#inicio')).toBeVisible()
    await expect(page.locator('#onboarding')).toBeHidden()
    await expect(page.locator('#entrada a[data-jogo]')).toHaveCount(14)
    await expect(page.locator('#entrada a[data-duelo]')).toHaveCount(0)

    // 1 jogador por omissão, sem nome — só ao abrir um jogo é que se pede
    const estado = await lerEstado(page)
    expect(estado.players).toHaveLength(1)
    expect(estado.players[0].name).toBe('')
    expect(estado.players[0].sexo).toBe('m')
    expect(estado.players[0].faixa).toBe('5-6')
    expect(estado.players[0].g.letras.level).toBe(1)
    expect(await page.evaluate((k) => localStorage.getItem(k), ONB_KEY)).toBe('1')
    expect(await page.evaluate((k) => localStorage.getItem(k), ONB_KEY_V1)).toBeNull()

    // não volta a aparecer
    await page.reload({ waitUntil: 'load' })
    await expect(page.locator('#inicio')).toBeVisible()
    await expect(page.locator('#onboarding')).toBeHidden()
  })

  test('quem já tinha concluído o questionário antigo (v1) não vê a apresentação', async ({
    page,
  }) => {
    await page.addInitScript((v1) => {
      try {
        localStorage.setItem(v1, '1')
      } catch {
        /* ignorado */
      }
    }, ONB_KEY_V1)
    await page.goto('/', { waitUntil: 'load' })

    await expect(page.locator('#inicio')).toBeVisible()
    await expect(page.locator('#onboarding')).toBeHidden()
    // a marca passa a v2 para não repetir a apresentação numa próxima visita
    await expect.poll(() => page.evaluate((k) => localStorage.getItem(k), ONB_KEY)).toBe('1')
  })

  test('sozinho: ao abrir o jogo escolhe-se 1 jogador — o por omissão ou um novo', async ({
    page,
  }) => {
    await gotoFirstRun(page)
    await page.locator('#onbComecar').click()

    await page.locator('#entrada a[href="#letras"]').click()
    await expect(page.locator('#modo')).toBeVisible()
    await expect(page.locator('#modos button')).toHaveCount(4)
    await page.locator('#modo1').click()

    // ecrã de quem joga: o jogador por omissão aparece como «Jogador 1» (sem «Criança»)
    await expect(page.locator('#escolha')).toBeVisible()
    await expect(page.locator('#jogadores button.jogador')).toHaveCount(1)
    await expect(page.locator('#jogadores')).toContainText('Jogador 1')
    await expect(page.locator('#jogadores')).not.toContainText('Criança')

    const nome = page.locator('#escolhaNome')
    await expect(nome).toHaveAttribute('maxlength', '12')
    await expect(nome).toHaveAttribute('placeholder', 'Nome do jogador')
    await expect(page.locator('#escolhaAdd')).toBeDisabled()
    await nome.fill('Xavier')
    await expect(page.locator('#escolhaAdd')).toBeEnabled()
    await page.locator('#escolhaAdd').click()

    // começa logo o jogo com o nome escrito, sem criar um jogador duplicado
    await expect(page.locator('#jogo')).toBeVisible()
    await expect(page.locator('#quem')).toContainText('Xavier')
    let estado = await lerEstado(page)
    expect(estado.players).toHaveLength(1)
    expect(estado.players[0].name).toBe('Xavier')

    // da segunda vez o nome já está guardado; dá para escolher ou criar outro
    await page.goto('/', { waitUntil: 'load' })
    await expect(page.locator('#inicio')).toBeVisible()
    await page.locator('#entrada a[href="#letras"]').click()
    await page.locator('#modo1').click()
    await expect(page.locator('#escolha')).toBeVisible()
    await expect(page.locator('#jogadores button.jogador')).toHaveCount(1)
    await expect(page.locator('#jogadores')).toContainText('Xavier')
    await page.locator('#escolhaNome').fill('Maria')
    await page.locator('#escolhaAdd').click()
    await expect(page.locator('#jogo')).toBeVisible()
    await expect(page.locator('#quem')).toContainText('Maria')
    estado = await lerEstado(page)
    expect(estado.players.map((p) => p.name)).toEqual(['Xavier', 'Maria'])
  })

  test('com companhia: escolhe-se 3 jogadores ao abrir o jogo e escrevem-se os nomes que faltam', async ({
    page,
  }) => {
    await gotoFirstRun(page)
    await page.locator('#onbComecar').click()

    await page.locator('#entrada a[href="#letras"]').click()
    await page.locator('#modo3').click()
    await expect(page.locator('#companhia')).toBeVisible()
    await expect(page.locator('#compSub')).toHaveText('Escolhe 3 jogadores.')
    // só existe o jogador por omissão: não chega para os 3, avisa e deixa escrever nomes
    await expect(page.locator('#quemLista button.jogador')).toHaveCount(1)
    await expect(page.locator('#quemLista')).toContainText('Jogador 1')
    await expect(page.locator('#quemEscolha')).toHaveText('Escolhidos: 1 de 3')
    await expect(page.locator('#quemAviso')).toBeVisible()
    await expect(page.locator('#quemAviso')).toContainText('Faltam jogadores para 3')
    await expect(page.locator('#quemComecar')).toBeDisabled()
    await expect(page.locator('#vivo')).toContainText('Faltam jogadores para 3')

    // o 1.º nome dá nome ao jogador por omissão (em vez de criar um segundo «Jogador 1»)
    await page.locator('#quemNome').fill('Dora')
    await page.locator('#quemAdd').click()
    await expect(page.locator('#quemLista button.jogador')).toHaveCount(1)
    await expect(page.locator('#quemLista')).toContainText('Dora')
    await expect(page.locator('#quemComecar')).toBeDisabled()

    // o 2.º nome cria um jogador novo, já escolhido (2 de 3)
    await page.locator('#quemNome').fill('Xavier')
    await page.locator('#quemAdd').click()
    await expect(page.locator('#quemLista button.jogador')).toHaveCount(2)
    await expect(page.locator('#quemLista button.jogador[aria-pressed="true"]')).toHaveCount(2)
    await expect(page.locator('#quemEscolha')).toHaveText('Escolhidos: 2 de 3')
    await expect(page.locator('#quemComecar')).toBeDisabled()

    // o 3.º nome fecha os 3 e o Começar ativa
    await page.locator('#quemNome').fill('Rita')
    await page.locator('#quemAdd').click()
    await expect(page.locator('#quemLista button.jogador')).toHaveCount(3)
    await expect(page.locator('#quemLista button.jogador[aria-pressed="true"]')).toHaveCount(3)
    await expect(page.locator('#vivo')).toHaveText('3 jogadores escolhidos')
    await expect(page.locator('#quemComecar')).toBeEnabled()
    await expect(page.locator('#quemEscolha')).toHaveText('Escolhidos: 3 de 3')
    await expect(page.locator('#quemAviso')).toBeHidden()

    // os 4 de sistema ficam guardados; o 4.º nome (João) não entra na seleção (máximo 3)
    await page.locator('#quemNome').fill('João')
    await page.locator('#quemAdd').click()
    await expect(page.locator('#quemLista button.jogador')).toHaveCount(4)
    await expect(page.locator('#quemLista button.jogador[aria-pressed="true"]')).toHaveCount(3)
    await expect(page.locator('#vivo')).toHaveText('No máximo 3 jogadores.')
    await expect(page.locator('#quemConta')).toHaveText('4 de 10 jogadores')
    await expect(page.locator('#quemNovo')).toBeVisible()
    // e um 4.º escolhido é recusado (máximo = 3)
    await page.locator('#quemLista button.jogador').nth(3).click()
    await expect(page.locator('#quemLista button.jogador[aria-pressed="true"]')).toHaveCount(3)
    await expect(page.locator('#vivo')).toHaveText('No máximo 3 jogadores.')
    // desmarcar um dos escolhidos deixa escolher outro (troca) e volta a ativar com 3
    await page.locator('#quemLista button.jogador').nth(0).click()
    await expect(page.locator('#quemEscolha')).toHaveText('Escolhidos: 2 de 3')
    await expect(page.locator('#quemComecar')).toBeDisabled()
    await page.locator('#quemLista button.jogador').nth(3).click()
    await expect(page.locator('#quemEscolha')).toHaveText('Escolhidos: 3 de 3')
    await expect(page.locator('#quemComecar')).toBeEnabled()

    await page.locator('#quemComecar').click()
    await expect(page.locator('#jogo')).toBeVisible()
    await expect(page.locator('#placarJogo .placarItem')).toHaveCount(3)
    await expect(page.locator('#placarJogo')).toContainText('Xavier')
    await expect(page.locator('#placarJogo')).toContainText('Rita')
    await expect(page.locator('#placarJogo')).toContainText('João')
    await expect(page.locator('#placarJogo')).not.toContainText('Dora')
    const estado = await lerEstado(page)
    expect(estado.players.map((p) => p.name)).toEqual(['Dora', 'Xavier', 'Rita', 'João'])
  })

  test('nomes: 12 caracteres no máximo, acentos aceites e HTML fica como texto', async ({
    page,
  }) => {
    await gotoFirstRun(page)
    await page.locator('#onbComecar').click()

    // um nome comprido é cortado nas 12 letras
    await page.locator('#entrada a[href="#letras"]').click()
    await page.locator('#modo1').click()
    await expect(page.locator('#escolha')).toBeVisible()
    await expect(page.locator('#escolhaNome')).toHaveAttribute('maxlength', '12')
    await page.locator('#escolhaNome').fill('ABCDEFGHIJKLMNOPQRST')
    await expect(page.locator('#escolhaNome')).toHaveValue('ABCDEFGHIJKL')

    // acentos ficam como estão
    await page.locator('#escolhaNome').fill('Zoé')
    await page.locator('#escolhaAdd').click()
    await expect(page.locator('#jogo')).toBeVisible()
    let estado = await lerEstado(page)
    expect(estado.players[0].name).toBe('Zoé')

    // HTML fica como texto na lista de quem joga (sem criar elementos)
    await page.goto('/', { waitUntil: 'load' })
    await expect(page.locator('#inicio')).toBeVisible()
    await page.locator('#entrada a[href="#letras"]').click()
    await page.locator('#modo2').click()
    await expect(page.locator('#companhia')).toBeVisible()
    await page.locator('#quemNome').fill('<b>Ana</b>')
    await page.locator('#quemAdd').click()
    await expect(page.locator('#quemLista')).toContainText('<b>Ana</b>')
    await expect(page.locator('#quemLista b')).toHaveCount(0)
    estado = await lerEstado(page)
    expect(estado.players.map((p) => p.name)).toEqual(['Zoé', '<b>Ana</b>'])
  })

  test('teclado: o foco entra em «Começar» e o Enter vai para a página inicial', async ({
    page,
  }) => {
    await gotoFirstRun(page)
    await expect(page.locator('#onbComecar')).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page.locator('#inicio')).toBeVisible()
    await expect(page.locator('#entrada a[data-jogo]').first()).toBeFocused()
  })

  test('em inglês (?lang=en) a apresentação e a escolha de jogadores estão traduzidas', async ({
    page,
  }) => {
    await gotoFirstRun(page, '?lang=en')

    await expect(page.locator('#onbTitulo')).toHaveText('Hi! I am Sabichão')
    await expect(page.locator('#onbComecar')).toHaveText('Start')
    await expect(page.locator('#vivo')).toContainText('Pick a game and tell me who is playing')
    await page.locator('#onbComecar').click()

    await expect(page.locator('#inicio')).toBeVisible()
    await expect(page.locator('#inicio .sub')).toContainText('Games for curious kids')
    await expect(page.locator('#entrada a[href="#letras"]')).toContainText('Letter Hunt')
    await expect(page.locator('#entrada a[data-duelo]')).toHaveCount(0)

    await page.locator('#entrada a[href="#letras"]').click()
    await expect(page.locator('#modo')).toContainText('How many players?')
    await page.locator('#modo1').click()
    await expect(page.locator('#escolha')).toBeVisible()
    await expect(page.locator('#jogadores')).toContainText('Player 1')
    await expect(page.locator('#jogadores')).not.toContainText('Child')
    await expect(page.locator('#escolhaNome')).toHaveAttribute('placeholder', 'Player name')
    await expect(page.locator('#escolhaAdd')).toHaveText('Add and play')
    await page.locator('#escolhaNome').fill('Alex')
    await page.locator('#escolhaAdd').click()
    await expect(page.locator('#jogo')).toBeVisible()
    await expect(page.locator('#quem')).toContainText('Alex')
  })

  test('em inglês: com companhia os textos também estão traduzidos', async ({ page }) => {
    await gotoFirstRun(page, '?lang=en')
    await page.locator('#onbComecar').click()
    await page.locator('#entrada a[href="#letras"]').click()
    await page.locator('#modo2').click()
    await expect(page.locator('#companhia')).toBeVisible()
    await expect(page.locator('#quemLista')).toContainText('Player 1')
    await expect(page.locator('#quemAdd')).toHaveText('Add player')
    await expect(page.locator('#quemNome')).toHaveAttribute('placeholder', 'Player name')
    await page.locator('#quemNome').fill('Sam')
    await page.locator('#quemAdd').click()
    await page.locator('#quemNome').fill('Kim')
    await page.locator('#quemAdd').click()
    await expect(page.locator('#quemComecar')).toBeEnabled()
    await page.locator('#quemComecar').click()
    await expect(page.locator('#jogo')).toBeVisible()
  })

  test('painel dos pais: nomes, menino/menina e idade por jogador editáveis', async ({ page }) => {
    await gotoHome(page)
    await openParents(page)

    // por omissão há 1 jogador (sem nome, apresentado como «Jogador 1»)
    await expect(page.locator('#pj input')).toHaveCount(1)
    await expect(page.locator('#addJog')).toBeVisible()
    await expect(page.locator('#nome0')).toHaveAttribute('placeholder', 'Jogador 1')
    await expect(page.locator('#faixa button')).toHaveCount(3)
    await expect(page.locator('#faixa [data-jogador="0"][data-faixa="5-6"]')).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await expect(page.locator('#dueloHist')).toHaveText('Ainda não houve nenhum jogo com companhia.')

    await page.locator('#nome0').fill('Rita')
    await page.locator('#nome0').blur()
    await page.locator('#sexo0').selectOption('f')
    await page.locator('#faixa [data-jogador="0"][data-faixa="7+"]').click()
    await expect(page.locator('#faixa [data-jogador="0"][data-faixa="7+"]')).toHaveAttribute(
      'aria-pressed',
      'true',
    )

    await page.locator('#fecharPais').click()
    await expect(page.locator('#pais')).toBeHidden()

    await page.reload({ waitUntil: 'load' })
    await openParents(page)
    await expect(page.locator('#nome0')).toHaveValue('Rita')
    await expect(page.locator('#sexo0')).toHaveValue('f')
    await expect(page.locator('#faixa [data-jogador="0"][data-faixa="7+"]')).toHaveAttribute(
      'aria-pressed',
      'true',
    )

    const estado = await lerEstado(page)
    expect(estado.players).toHaveLength(1)
    expect(estado.players[0].name).toBe('Rita')
    expect(estado.players[0].sexo).toBe('f')
    expect(estado.players[0].faixa).toBe('7+')
    // mudar a idade volta a acertar o ponto de partida do jogador
    expect(estado.players[0].g.letras.level).toBe(3)
    expect(estado.players[0].ge.letras.level).toBe(3)
  })

  test('completarOnb(n): 1, 2, 3 e 4 jogadores criam exatamente n jogadores', async ({ page }) => {
    for (const n of [1, 2, 3, 4] as const) {
      await page.goto('/', { waitUntil: 'load' })
      await page.evaluate(() => localStorage.clear())
      await page.reload({ waitUntil: 'load' })
      await expect(page.locator('#onboarding')).toBeVisible()

      const nomes = Array.from({ length: n }, (_, i) => `Filho${i + 1}`)
      await completarOnb(page, { n, nomes, faixa: '3-4' })
      await expect(page.locator('#inicio')).toBeVisible()

      const estado = await lerEstado(page)
      expect(estado.players, `completarOnb(${n})`).toHaveLength(n)
      expect(estado.players.map((p) => p.name)).toEqual(nomes)
      expect(estado.players.every((p) => p.faixa === '3-4')).toBe(true)
      expect(estado.players.every((p) => p.g.letras.level === 1)).toBe(true)
    }
  })

  test('depois de «Começar» a apresentação não reaparece noutra visita', async ({ page }) => {
    await gotoFirstRun(page)
    await page.locator('#onbComecar').click()
    await expect(page.locator('#inicio')).toBeVisible()

    await page.goto('/', { waitUntil: 'load' })
    await expect(page.locator('#onboarding')).toBeHidden()
    await expect(page.locator('#inicio')).toBeVisible()
  })
})
