/* Service worker do Sabichão — cache-first.
   Objetivo: o jogo abre e funciona sem rede, tal como em file://.
   Ao mudar ficheiros, subir a versão em CACHE para os clientes apanharem a nova cópia.

   Duas caches separadas (JGP-45; áudio revisto no JGP-50; v3 com as formas novas):
   - CACHE (sabichao-vN): só a casca versionada (HTML/CSS/JS/fontes/ícones + manifest comum).
     Quando CACHE sobe, as versões antigas são apagadas.
   - AUDIO_CACHE ('sabichao-audio-v5'): biblioteca de áudio (manifests e MP3), conteúdo
     endereçado por sha1. É persistente entre bumps de CACHE (não é apagada quando a casca
     muda), mas TEM de ser reapontada quando o conteúdo dos MP3 muda (JGP-50: voz PT trocada
     de OmniVoice/Dora para Edge TTS pt-PT; v3: o jogo Formas passou a ter 8 formas e 99
     frases — os manifest.<jogo>.json são servidos cache-first, por isso a cache de áudio tem
     de mudar de nome para os clientes apanharem o manifest novo; v4: Rimar com 5 níveis e as
   frases «Qual rima com…?» sem as opções). */
const CACHE = 'sabichao-v38';
const AUDIO_CACHE = 'sabichao-audio-v5';
const ASSETS = [
  './',
  './index.html',
  './assets/app.css',
  './assets/app.js',
  './assets/tv.js',
  './assets/legacy/app.js',
  './assets/legacy/core-js.js',
  './assets/legacy/fetch.js',
  './assets/legacy/shim.js',
  './assets/legacy/regenerator.js',
  './assets/legacy/legacy.css',
  './assets/fonts/baloo2.woff2',
  './assets/fonts/nunito.woff2',
  './manifest.webmanifest',
  './assets/favicon.svg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/audio/pt/manifest.comum.json',
  './assets/audio/en/manifest.comum.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    /* apaga as caches antigas (casca sabichao-vNN e a antiga cache de áudio 'sabichao-audio'
       da voz OmniVoice, JGP-50); a cache de áudio nova nunca é apagada num bump de CACHE. */
    const keys = await caches.keys();
    const atualizacao = keys.some(k => k !== CACHE && k !== AUDIO_CACHE && /^sabichao-v\d/.test(k));
    for (const k of keys) {
      if (k === CACHE || k === AUDIO_CACHE) continue;
      await caches.delete(k);
    }
    /* recheio de segurança: se a cache de casca ficou incompleta (navegador que apagou dados,
       cache de uma versão anterior), volta a guardar o que faltar sem falhar o activate */
    const cache = await caches.open(CACHE);
    await Promise.all(ASSETS.map(url => cache.add(url).catch(() => {})));
    await self.clients.claim();
    /* versão nova com páginas abertas: o jogo navega por #hash e podia ficar com o CSS/JS
       antigo em cache indefinidamente; recarrega-as uma vez para apanharem a versão nova. */
    if (atualizacao) {
      try {
        if (self.clients && self.clients.matchAll) {
          const janelas = await self.clients.matchAll({ type: 'window' });
          for (const j of janelas) { try { j.navigate(j.url); } catch (e) {} }
        }
      } catch (e) {}
    }
  })());
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  /* a API de contas e ranking vai sempre direto à rede (nunca entra na cache) */
  if (url.pathname.startsWith('/api/')) return;

  /* cache-first também para assets/audio/ (manifests e MP3), agora na cache dedicada
     sabichao-audio-v2 (primeiro) e na CACHE de casca por compatibilidade com arranques antigos.
     O prefetch do jogo (app.js) e os pedidos do <audio> guardam aqui os ficheiros à medida
     que são pedidos; os 6,8k ficheiros não entram no ASSETS de precache.
     O elemento <audio> pede com Range: se não estiver em cache, vai-se buscar o ficheiro
     inteiro (sem Range) para o poder guardar — um 206 parcial não entra no Cache Storage. */
  const audio = url.pathname.includes('/assets/audio/');
  event.respondWith((async () => {
    let hit = null;
    if (audio) {
      try {
        /* sem caches.has (raros browsers) tenta abrir; no browser actual só abre se existir,
           para não criar uma cache de áudio vazia só por ter havido um pedido de manifest */
        if (typeof caches.has !== 'function' || await caches.has(AUDIO_CACHE)) {
          const ac = await caches.open(AUDIO_CACHE);
          hit = await ac.match(req, { ignoreSearch: true });
        }
      } catch (e) {}
    }
    if (!hit) hit = await caches.match(req, { ignoreSearch: true });
    if (hit) return hit;

    const comRange = audio && req.headers.has('range');
    const alvo = comRange ? new Request(req.url) : req;
    try {
      const res = await fetch(alvo);
      // guarda só respostas boas (200 inteiros) do próprio site (para o próximo arranque offline)
      if (res && res.ok && res.type === 'basic' && res.status === 200) {
        const copy = res.clone();
        const destino = audio ? AUDIO_CACHE : CACHE;
        const chave = comRange ? req.url : req;
        try {
          const c = await caches.open(destino);
          await c.put(chave, copy);
        } catch (e) {}
      }
      return res;
    } catch (e) {
      // sem rede e sem cache: numa navegação, serve a página inicial guardada
      if (req.mode === 'navigate') {
        const idx = (await caches.match('./index.html')) || (await caches.match('./'));
        if (idx) return idx;
      }
      throw new Error('offline e sem cópia em cache');
    }
  })());
});
