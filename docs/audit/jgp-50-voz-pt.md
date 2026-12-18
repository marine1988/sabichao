# JGP-50 — Voz PT: Edge TTS pt-PT nativa (substitui OmniVoice/Dora)

Data: 18/Dez/2026 · Perfil: coder · Commit base da árvore: `f8ab3dc0` (JGP-51) + alterações JGP-50.

## Resumo

O Rogério reportou voz PT mista: «a voz não fica boa… há partes que usa a voz TTS, outra parte
usa a voz da Dora (VoiceStudio) e não fica nada bom». Pediu **voz TTS gratuita sem clonagem**
(Edge TTS pt-PT nativa, como o EN) e confirmou que se regenere a **biblioteca PT toda** (6 841
MP3). A biblioteca `assets/audio/pt/` foi toda regenerada com Edge TTS
**`pt-PT-DuarteNeural`** — a voz OmniVoice/Dora desaparece; o fallback `speechSynthesis`
continua igual para frases fora do inventário e falhas de áudio.

## Voz escolhida (Raquel vs Duarte)

Amostra fixa de 12 frases PT (saudação, `bê. Letra bê.`, `catorze`/`vinte`, soma, palmas,
`ga-to`, rima, formas), sintetizadas com as duas vozes pt-PT do `edge-tts` + Whisper large-v3
(int8 CPU, `language='pt'`) e normalizadas como no `asr_qa.py`:

| Voz | Ratio médio | WER médio | ≥0,9 | 100 frases (16 workers) | Falhas |
| --- | ---: | ---: | ---: | --- | --- |
| `pt-PT-RaquelNeural` (fem.) | 0,998 | 0,033 | 12/12 | 93/100 em 224,6 s (0,41 frases/s) | `ConnectionClosedBeforeAudio` ~60 % |
| `pt-PT-DuarteNeural` (masc.) | 0,990 | 0,061 | 11/12 | **100/100 em 13,1 s (7,65 frases/s)** | 0 |

**Escolhida `pt-PT-DuarteNeural`** por robustez: a Raquel tem ratio ASR 0,008 melhor (única
diferença da Duarte: `Quem vai jogar?` → ASR `Quem vai julgar?`), mas o serviço fecha ~60 %
dos pedidos (7.3.1: `NoAudioReceived`; 7.4.2: `ConnectionClosedBeforeAudio`) e é ~30× mais
lenta (6 841 frases ≈ 4,6 h com falhas vs 11 min da Duarte). Requer `edge-tts >= 7.4.2`
(7.4.1+ repete fecho precoce; 7.2.7/7.3.1 instáveis). Alternativa documentada: regenerar com
`--voice pt-PT-RaquelNeural` e reapontar `AUDIO_CACHE` (não feito).

## Geração

```
uv run --with 'edge-tts==7.4.2' python tools/audio/gen_audio_edge.py --lang pt --force --workers 16
```

- **6 841 gerados, 0 falhados**, **670,7 s (~11,2 min)** a **10,4 frases/s** (16 workers).
- `assets/audio/pt/`: 6 841 MP3, **110 433 888 bytes** (~110,4 MB), mono 48 kHz 32 kbps,
  loudnorm `-16 LUFS`; tamanhos 7 776–33 888 B; durações amostradas 1,87–8,44 s (~7,67 h no
  total; a OmniVoice tinha 76 502 880 bytes / ~5,31 h).
- `manifest.json`: 6 841 entradas, 738 831 B — **mesmas chaves `sha1`**; 15 parciais
  (`split_manifest.py`) ficaram byte-a-byte iguais; `--check` exit 0; `unittest` 5/5 OK.
- Gerador: `tools/audio/gen_audio_edge.py` reescrito para `--lang en|pt` (`pt` → `phrases_pt.json`,
  `assets/audio/pt`, `pt-PT-DuarteNeural`); `--lang en` mantém o EN (`en-GB-SoniaNeural`).
- Amostras/resultados em `~/.hermes/profiles/coder/cache/scratch/jgp50_pt_test/`
  (`edge/`, `edge-results-norm.json`, `gen_full.log`).

## Pronúncia (amostra dirigida, 253 clips)

44 `A_voz_pais` + 44 `B_letras` + 80 `E_numeros` + todas as 85 hifenizações (`M_ler`+`J_palmas`),
Whisper large-v3 (norm `asr_qa.py`):

| Categoria | Clips | OK (≥0,9) | Ratio médio |
| --- | ---: | ---: | ---: |
| `A_voz_pais` | 44 | 37 (84 %) | 0,939 |
| `B_letras` | 44 | 44 (100 %) | 0,989 |
| `E_numeros` | 80 | 79 (99 %) | 0,995 |
| Hifenizações | 85 | 70 (82 %) | 0,926 |
| **Total** | **253** | **230 (90,9 %)** | **0,961** |

Os 87 clips != OK da passagem empacotada foram re-transcritos individualmente (beam 5); os 23
que ficam abaixo são confusões do ASR (nomes de letras `e`→I, `sê`→C, `esse`→S, `o`→U;
homófonos `Ouve`→Houve; hifenizações `va-ca`→"vá-se-á", `ba-la`→"dê aula"; `treze`→3), não da
síntese. Números por extenso, `B_letras` e as 44 `A_voz_pais` saem como o texto.
Ficheiros: `pron_check.jsonl` (empacotado), `pron_check2.jsonl` (revisão), `pron_final.json`.

## Service Worker

- `sw.js`: `AUDIO_CACHE` passou de `sabichao-audio` para **`sabichao-audio-v2`** (mandatório: os
  URLs são `sha1(frase)` e não mudam, por isso a cache antiga devolveria a voz OmniVoice em
  cache-first). `activate` apaga todas as caches exceto `CACHE` e `AUDIO_CACHE` (sem migração
  de áudio antigo). `CACHE` subiu para v28 (JGP-50) e v29 (JGP-52, no mesmo dia).
- `tests/pwa.spec.ts` reescrito para v2 (sobrevivência a bumps de `CACHE`, apagar
  `sabichao-audio` antiga, sem migração); `tests/audio.spec.ts` lê `AUDIO_CACHE` de `sw.js` e
  verifica `docs/audio.md` com `110 433 888` e `pt-PT-DuarteNeural`.

## QA executado

- `python3 tools/audio/split_manifest.py` → 15 parciais «igual»; `--check` exit 0.
- `python3 -m unittest discover -s tools/audio -p 'test_*.py'` → 5 testes OK.
- `npx playwright test tests/audio.spec.ts` → **111 passed** (6,4 min).
- `npx playwright test tests/pwa.spec.ts` → **15 passed** (4,4 s).
- `flutter test` (android-app) → **39 passed** (12 s), incluindo assets/sync.
- `python3 android-app/tool/sync_web_assets.py` → 6 845 atualizados (6 841 MP3 + sw.js/app.js);
  `--check` → **OK, 14 317 ficheiros, 247 967 599 bytes**.
- `ffprobe` amostra (12 aleatórios + min/max): `mp3`, mono, 48 000 Hz, 32 kbps; zero ficheiros
  vazios (min 7 776 B, max 33 888 B).

## Pendências

- **APK Android**: **não reconstruído** neste card — o JGP-52 começou a editar `assets/app.js`
  na mesma árvore logo após o commit do JGP-51; `android-app/assets/web` foi sincronizado (já
  com a biblioteca Edge TTS), mas o rebuild 1.0.5+6 deve ser feito no card próprio de rebuild
  depois de JGP-52 (evita empacotar web a meio).
- QA ASR em lote (`asr_qa.py run`) da biblioteca nova: não re-corrido (amostra dirigida acima
  cobre o risco); pode ser re-corrido mais tarde.
- Se o Rogério preferir voz feminina: `--voice pt-PT-RaquelNeural` (instável/lenta) e novo
  `AUDIO_CACHE`.
