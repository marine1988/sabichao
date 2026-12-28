/* Modo televisão: ecrã grande com o comando da TV (setas + OK + Voltar), sem instalar nada.
   Carregado antes de assets/app.js (a app chama TV.mostrar() no fim de show()).

   O que faz:
   - DETEÇÃO: põe body.tv quando o aparelho é uma TV (browser de TV conhecido num ecrã
     grande, ou ecrã grande sem nenhum ponteiro) ou quando o endereço leva ?tv=1
     (?tv=0 desliga à força). O CSS em assets/app.css trata do tamanho das letras, da
     grelha do início (14 cartões em 2 linhas) e do anel de foco bem visível.
   - SETAS (navegação espacial): movem o foco para o controlo mais próximo na direção,
     pela geometria real do ecrã (não pela ordem do DOM) — grelhas, colunas e linhas
     funcionam todas. OK/Enter é o clique nativo do botão focado; se nada estiver focado
     (acontece quando a peça tocada desaparece), a primeira seta/OK reencosta o foco no
     primeiro controlo do ecrã. Num <select>, cima/baixo mudam o valor (dispara change,
     como o select nativo) e esquerda/direita saem dele; num campo de texto, as setas
     horizontais continuam nativas (cursor) e cima/baixo saem para o controlo vizinho.
   - VOLTAR: BrowserBack (webOS, 461), 10009 (Tizen), Escape (27), Backspace (8, fora
     de campos de texto) e GoBack/XF86Back pedem a app voltarEcra(): fecha o diálogo
     aberto ou sobe um ecrã (o mesmo que os botões «Voltar»/«casa» à vista).
   - FOCO: ao mudar de ecrã (TV.mostrar, chamado por show()) e a cada ronda nova
     (#opcoes/#cena mudaram), o foco vai para o primeiro controlo útil; um observador
     de mutações trata das rondas que são pintadas depois do ecrã aparecer.
   - BROWSER ANTIGO: se o app.js não arrancar (p.ex. o Chromium 38 da LG 55UJ620V não
     faz parse de ES2017), este ficheiro (ES5) mostra um aviso legível em vez de um
     ecrã vazio — ver avisoBrowserAntigo().

   Exposto em window.TV (usado pelos testes): TV.tv(), TV.ambito(), TV.mover(dir),
   TV.focar(el), TV.mostrar(id). */
(function(){
  'use strict';

  var UA_TV=/SmartTV|Smart-TV|Tizen|Web0S|webOS|NetCast|HbbTV|GoogleTV|Google TV|Android TV|AFT[A-Z]|BRAVIA|PhilipsTV|Viera|Aquos|Roku|FireTV/i;
  var SEL='a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
  var DIRS={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Up:'up',Down:'down',Left:'left',Right:'right'};
  var CODS={37:'left',38:'up',39:'right',40:'down'};
  /* controlo que recebe o foco em cada ecrã (null = esperar, não focar nada) */
  var PADRAO={
    onboarding:'#onbComecar',
    inicio:'#entrada a',
    modo:'#modo1',
    escolha:'#jogadores button.jogador',
    companhia:'#quemComecar',
    menu:'#jogos button',
    jogo:null,
    fim:'#outra',
    dueloFim:'#dueloOutra',
    ranking:'#rankJogo'
  };
  var OPCOES='#opcoes .carta:not([disabled]), #opcoes button:not([disabled]), #cena button:not([disabled])';

  function media(q){try{return !!(window.matchMedia&&window.matchMedia(q).matches)}catch(e){return false}}
  function decideTV(){
    try{
      var q=new URLSearchParams(location.search).get('tv');
      if(q==='1')return true;
      if(q==='0')return false;
    }catch(e){}
    var ua=navigator.userAgent||'';
    var grande=media('(min-width: 1100px) and (min-height: 600px)');
    if(!grande)return false;
    if(UA_TV.test(ua))return true;
    /* um aparelho com toque nunca é TV: alguns WebViews Android não declaram
       ponteiro e caíam aqui, ficando com a grelha e as letras gigantes de TV */
    try{
      if((navigator.maxTouchPoints||0)>0)return false;
      if(('ontouchstart' in window)&&(media('(any-pointer: coarse)')||media('(pointer: coarse)')))return false;
    }catch(e){}
    /* ecrã grande sem nenhum ponteiro (set-top box/browser de TV sem rato nem toque) */
    return media('(pointer: none)')||media('(any-pointer: none)');
  }
  function ligar(){
    var on=decideTV();
    try{document.body.classList.toggle('tv',on)}catch(e){}
    return on;
  }
  ligar();

  function trap(){
    try{return (typeof TRAP!=='undefined'&&TRAP&&TRAP.box)?TRAP.box:null}catch(e){return null}
  }
  function ecraVisivel(){
    var l=document.querySelectorAll('.ecra');
    for(var i=0;i<l.length;i++){if(!l[i].hidden)return l[i]}
    return null;
  }
  function ambito(){return trap()||ecraVisivel()}
  function visivel(el){
    if(!el||el.disabled)return false;
    try{if(el.closest('[hidden]'))return false}catch(e){}
    var r=el.getBoundingClientRect();
    if(r.width<2||r.height<2)return false;
    var st=null;try{st=getComputedStyle(el)}catch(e){}
    if(st&&(st.visibility==='hidden'||st.display==='none'))return false;
    return true;
  }
  function focaveis(scope){
    if(!scope)return [];
    var l=scope.querySelectorAll(SEL),out=[];
    for(var i=0;i<l.length;i++){if(visivel(l[i]))out.push(l[i])}
    return out;
  }
  function centro(r){return {x:r.left+r.width/2,y:r.top+r.height/2}}
  /* o candidato mais perto de `atual` na direção `dir`: distância no eixo do movimento
     mais uma penalização pelo desalinhamento no outro eixo */
  function escolher(atual,dir,lista){
    var a=atual.getBoundingClientRect(),ca=centro(a);
    var melhor=null,menor=1e9;
    for(var i=0;i<lista.length;i++){
      var el=lista[i];
      if(el===atual)continue;
      var r=el.getBoundingClientRect(),c=centro(r);
      var prim,sec,av,sobre;
      if(dir==='left'||dir==='right'){
        if(dir==='right'?c.x<=ca.x+1:c.x>=ca.x-1)continue;
        av=dir==='right'?(r.left-a.right):(a.left-r.right);
        if(av<-Math.min(a.width,r.width)*0.5)continue;
        sobre=Math.min(a.bottom,r.bottom)-Math.max(a.top,r.top);
        prim=Math.max(0,av);
        sec=(sobre>0?0:-sobre)+Math.abs(c.y-ca.y)*0.35;
      }else{
        if(dir==='down'?c.y<=ca.y+1:c.y>=ca.y-1)continue;
        av=dir==='down'?(r.top-a.bottom):(a.top-r.bottom);
        if(av<-Math.min(a.height,r.height)*0.5)continue;
        sobre=Math.min(a.right,r.right)-Math.max(a.left,r.left);
        prim=Math.max(0,av);
        sec=(sobre>0?0:-sobre)+Math.abs(c.x-ca.x)*0.35;
      }
      var sc=prim+sec*2;
      if(sc<menor-0.5){menor=sc;melhor=el}
    }
    return melhor;
  }
  function focar(el){
    if(!el||!el.focus)return false;
    try{el.focus({preventScroll:true})}catch(e){try{el.focus()}catch(e2){return false}}
    try{
      var r=el.getBoundingClientRect(),m=12;
      if(r.top<m||r.left<m||r.bottom>window.innerHeight-m||r.right>window.innerWidth-m){
        el.scrollIntoView({block:'nearest',inline:'nearest'});
      }
    }catch(e){}
    return true;
  }
  /* move o foco a partir do elemento focado; devolve o elemento focado ou null */
  function mover(dir){
    var scope=ambito();
    if(!scope)return null;
    var lista=focaveis(scope);
    if(!lista.length)return null;
    var atual=document.activeElement;
    if(lista.indexOf(atual)<0){
      focar(lista[0]);
      return lista[0];
    }
    var alvo=escolher(atual,dir,lista);
    if(!alvo)return null;
    focar(alvo);
    return alvo;
  }
  function primeiro(scope,sel){
    if(!scope)return null;
    var sels=String(sel||'').split(','),i,j;
    for(i=0;i<sels.length;i++){
      var s=sels[i].replace(/^\s+|\s+$/g,'');
      if(!s)continue;
      var l=scope.querySelectorAll(s);
      for(j=0;j<l.length;j++){if(visivel(l[j]))return l[j]}
    }
    return null;
  }
  /* a app chama isto no fim de show(id) — o foco entra no ecrã novo */
  function mostrar(id){
    if(!document.body.classList.contains('tv'))return;
    var scope=ecraVisivel();
    if(!scope)return;
    var a=document.activeElement;
    if(a&&a!==document.body&&scope.contains(a))return;
    var sel=PADRAO[id];
    if(sel===null)return;
    if(sel){var alvo=primeiro(scope,sel);if(alvo){focar(alvo);return}}
    if(id==='jogo')return; /* a ronda ainda vai pintar as opções; o observador foca-as */
    var p=focaveis(scope)[0];
    if(p)focar(p);
  }
  /* rondas: quando #opcoes/#cena mudam e o foco não está numa opção, vai para a 1.ª */
  function aoMudarPalco(){
    if(!document.body.classList.contains('tv'))return;
    if(trap())return;
    var jogo=document.getElementById('jogo');
    if(!jogo||jogo.hidden)return;
    var a=document.activeElement,ops=document.getElementById('opcoes');
    if(a&&a!==document.body&&ops&&ops.contains(a))return;
    var alvo=primeiro(jogo,OPCOES);
    if(alvo)focar(alvo);
  }
  var agendado=false;
  function agendaMudanca(){
    if(agendado)return;
    agendado=true;
    var f=window.requestAnimationFrame||function(cb){return setTimeout(cb,16)};
    f(function(){agendado=false;aoMudarPalco()});
  }
  var ops=document.getElementById('opcoes'),cena=document.getElementById('cena');
  if(window.MutationObserver){
    var obs=new MutationObserver(agendaMudanca);
    if(ops)obs.observe(ops,{childList:true,subtree:true});
    if(cena)obs.observe(cena,{childList:true,subtree:true});
  }
  function mudaSelect(sel,dir){
    var l=sel.options;
    if(!l||!l.length)return;
    var i=sel.selectedIndex;
    for(var k=0;k<l.length;k++){
      i+=dir==='down'?1:-1;
      if(i<0||i>=l.length)return;
      if(!l[i].disabled){
        sel.selectedIndex=i;
        try{sel.dispatchEvent(new Event('change',{bubbles:true}))}catch(e){}
        return;
      }
    }
  }
  function chaveVoltar(e){
    var k=e.key||'',c=e.keyCode||e.which||0;
    var alvo=e.target,tag=(alvo&&alvo.tagName)||'';
    var texto=tag==='INPUT'||tag==='TEXTAREA';
    if(k==='Escape'||k==='Esc'||k==='BrowserBack'||k==='GoBack'||k==='XF86Back')return true;
    if(k==='Backspace'&&!texto)return true;
    if(c===27||c===461||c===10009||c===166)return true;
    if(c===8&&!texto)return true;
    return false;
  }
  document.addEventListener('keydown',function(e){
    if(!document.body.classList.contains('tv'))return;
    if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey)return;
    var alvo=e.target||document.activeElement,tag=(alvo&&alvo.tagName)||'';
    var dir=DIRS[e.key]||CODS[e.keyCode||e.which];
    if(dir){
      if(tag==='SELECT'&&(dir==='up'||dir==='down')){
        e.preventDefault();mudaSelect(alvo,dir);return;
      }
      if(tag==='TEXTAREA')return; /* setas nativas no texto */
      if(tag==='INPUT'){
        var tipo=(alvo.type||'text').toLowerCase();
        if(tipo!=='checkbox'&&tipo!=='radio'&&tipo!=='button'&&tipo!=='submit'){
          if(dir==='left'||dir==='right')return; /* cursor nativo no campo */
        }else return; /* caixas/botões: comportamento nativo */
      }
      if(mover(dir))e.preventDefault();
      return;
    }
    if(e.key==='Enter'||e.key==='Select'||e.keyCode===13){
      var a=document.activeElement;
      if(!a||a===document.body){
        var scope=ambito();
        var p=scope?primeiro(scope,SEL):null;
        if(p){e.preventDefault();focar(p)}
      }
      return;
    }
    if(chaveVoltar(e)){
      var tratou=false;
      try{tratou=typeof window.voltarEcra==='function'&&window.voltarEcra()}catch(err){}
      if(tratou)e.preventDefault();
    }
  });
  /* A app não arrancou? (p.ex. browser de TV antigo que não faz parse do app.js — o
     tv.js é ES5 e ainda corre, o app.js é ES2017). Em vez de um ecrã vazio, mostra um
     aviso legível com a razão e o que fazer. Só em modo TV. */
  function appViva(){
    return typeof window.renderHome==='function'||document.querySelectorAll('#entrada a').length>0;
  }
  function avisoBrowserAntigo(){
    try{
      if(document.getElementById('avisoAntigo'))return;
      var ua=navigator.userAgent||'';
      var en=String(navigator.language||'').toLowerCase().indexOf('en')===0;
      var m=/Chrome\/(\d+)/.exec(ua);
      var ver=m?m[1]:'';
      var st=document.createElement('style');
      st.textContent='#avisoAntigo{position:fixed;left:0;top:0;width:100%;height:100%;z-index:99999;background:#1B2A4A;color:#EDF2FF;font-family:"Trebuchet MS",Arial,sans-serif;display:flex;align-items:center;justify-content:center;padding:0}'+
        '#avisoAntigo .caixa{background:#FBF7EC;color:#101D33;width:84%;max-width:1100px;box-sizing:border-box;border-radius:28px;padding:56px 64px;text-align:center;font-size:32px;line-height:1.35;font-weight:bold;box-shadow:0 12px 0 rgba(6,11,22,.4)}'+
        '#avisoAntigo h1{margin:0 0 20px;font-size:60px;line-height:1.05;color:#101D33}'+
        '#avisoAntigo p{margin:0 0 16px}'+
        '#avisoAntigo small{display:block;font-size:22px;font-weight:normal;color:#3C4A62}';
      document.getElementsByTagName('head')[0].appendChild(st);
      var d=document.createElement('div');
      d.id='avisoAntigo';
      var t=en?'This TV’s browser is too old':'O browser desta TV é demasiado antigo';
      var p1=en?'Sabichão needs a newer browser. It works on a 2022 or newer TV, or on a computer, tablet or phone — at sabichao-jogos.vercel.app.'
        :'O Sabichão precisa de um browser mais recente. Funciona numa TV de 2022 ou mais recente, num computador, tablet ou telemóvel — em sabichao-jogos.vercel.app.';
      var p2=en?'(This TV has Chromium'+(ver?' '+ver:'')+'.)':'(Esta TV tem Chromium'+(ver?' '+ver:'')+'.)';
      d.innerHTML='<div class="caixa"><h1>'+t+'</h1><p>'+p1+'</p><small>'+p2+'</small></div>';
      document.body.appendChild(d);
      document.body.style.background='#1B2A4A';
      var prin=document.getElementById('principal');
      if(prin)prin.style.display='none';
    }catch(e){}
  }
  /* primeiro foco do arranque (o boot da app corre antes do DOMContentLoaded) */
  function iniciar(){
    if(!document.body.classList.contains('tv'))return;
    if(!appViva()){avisoBrowserAntigo();return}
    var a=document.activeElement;
    if(a&&a!==document.body)return;
    var scope=ecraVisivel();
    if(scope)mostrar(scope.id);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',iniciar);
  else setTimeout(iniciar,0);

  window.TV={tv:decideTV,ligar:ligar,ambito:ambito,focaveis:focaveis,mover:mover,focar:focar,mostrar:mostrar,iniciar:iniciar};
})();
