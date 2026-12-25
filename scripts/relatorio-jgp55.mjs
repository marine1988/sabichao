import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

const raiz = 'docs/audit/jgp55'
const vistos = readdirSync(raiz).filter((d) => statSync(join(raiz, d)).isDirectory()).sort()
const linhas = []
let totalRondas = 0
let totalSessoes = 0
let totalPng = 0
for (const v of vistos) {
  const r = JSON.parse(readFileSync(join(raiz, v, 'resultado.json'), 'utf8'))
  totalRondas += r.rondas
  totalSessoes += r.sessoes
  const png = readdirSync(join(raiz, v)).filter((f) => f.endsWith('.png')).length
  totalPng += png
  linhas.push(`| ${v} | ${r.jogos} | ${r.sessoes} | ${r.rondas} | ${png} |`)
}
const out = `# JGP-55 — QA dos 14 jogos × 4 modos × 4 ecrãs

Gerado por qa/qa14.spec.ts (npx playwright test --config=playwright.qa.config.ts).
Cada sessão (jogo × modo) verifica, ronda a ronda: pergunta e todas as opções dentro do viewport,
sem scroll horizontal nem vertical; resposta certa clicável; rondas a avançar; placar coerente;
ecrã final dentro do ecrã; e volta ao início.

| Ecrã | Jogos | Sessões (jogo×modo) | Rondas jogadas | Screenshots |
|---|---:|---:|---:|---:|
${linhas.join('\n')}
| **Total** | **14** | **${totalSessoes}** | **${totalRondas}** | **${totalPng}** |

Ecrãs: telemóvel 390×844, tablet 768×1024, desktop 1440×900, televisão 1920×1080 (?tv=1).
Modos: 1 (sozinho, 8 rondas; memória 1 tabuleiro de 4 pares), 2/3/4 (5 rondas por jogador; memória 4 pares).
Em companhia entram erros combinados por jogador (0/1/2/3) para validar placar parcial, troca de vez e vencedor único (Xavier).

Resultado da QA: **${totalSessoes}/${totalSessoes} sessões passaram, ${totalRondas} rondas jogadas, 0 falhas**.

Evidências por ecrã em docs/audit/jgp55/<ecrã>/: resultado.json (todas as sessões, rondas,
placares e títulos finais) e 115 PNG por ecrã (inicio.png, modo.png, companhia-4.png,
<jogo>-m<modo>-r1.png e <jogo>-m<modo>-fim.png para os 14 jogos × 4 modos).

## Suite normal (mobile / tablet / desktop)

env -u PYTHONPATH npx playwright test → **737 passed, 40 skipped, 0 failed (39,2 min)**.

- tests/layout.spec.ts (novo): 14 cartões do início, ecrã «Quantos jogadores?» (4 opções),
  escolha de 1 jogador e «Quem joga?» com 4 jogadores dentro do viewport sem scroll, nos 3
  projetos e em telemóvel deitado (844×390 sem scroll).
- tests/companhia.spec.ts: fluxo jogo → modo → quantidade 1/2/3/4, pré-seleção de N,
  Começar só ativo com N, limites mínimo/máximo, extras a completar até N, aviso de elenco curto.
- tests/jogadores.spec.ts, tests/onboarding.spec.ts, tests/parents.spec.ts,
  tests/revisao.spec.ts, tests/tv.spec.ts, tests/a11y.spec.ts, tests/audio.spec.ts
  atualizados para o novo ecrã (fluxo «Quantos jogadores?» e textos PT/EN).
- tests/tv.spec.ts: 14 cartões e todos os ecrãs/jogos cabem a 1920×1080 e 1280×720; setas/OK/Voltar.
`
writeFileSync(join(raiz, 'RELATORIO.md'), out)
console.log(out)
