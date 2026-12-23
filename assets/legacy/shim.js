/* Sabichão — shim para browsers antigos (Chromium 38 / webOS 3.5, ES5).
   Carregado só no caminho legado, antes de assets/legacy/app.js:
   - Element.append / prepend (Chrome 38 não tem; o app usa .append em 135 sítios)
   - Element.closest / matches
   - classList.toggle(token, force)
   - KeyboardEvent.key (o comando da TV só manda keyCode: 40/38/13…; o app usa e.key
     para Esc/Tab e para o Enter do botão do nível — este getter reconstrói e.key)
   - <use href> → xlink:href (SVG2; sem isto não aparecem os desenhos no Chrome 38)
   - eventos pointer* → mouse* (o botão do nível usa pointerdown)
   - scrollIntoView({...}) → booleano (o Chrome 38 lê o objeto como true e salta ao topo)
   Escrito em ES5 puro (var/function); tools/legacy/verify.mjs verifica. */
(function () {
  'use strict';
  var w = window, d = document;

  function toNode(a) {
    return typeof a === 'string' ? d.createTextNode(a) : a;
  }
  function appendAll(parent, args, first) {
    var ref = parent.firstChild;
    for (var i = 0; i < args.length; i++) {
      var n = toNode(args[i]);
      if (first && ref) parent.insertBefore(n, ref);
      else parent.appendChild(n);
    }
  }
  if (w.Element && !Element.prototype.append) {
    Element.prototype.append = function () { appendAll(this, arguments, false); };
    Element.prototype.prepend = function () { appendAll(this, arguments, true); };
    if (w.DocumentFragment) {
      DocumentFragment.prototype.append = function () { appendAll(this, arguments, false); };
      DocumentFragment.prototype.prepend = function () { appendAll(this, arguments, true); };
    }
  }
  if (w.Element && !Element.prototype.matches) {
    Element.prototype.matches =
      Element.prototype.matchesSelector || Element.prototype.webkitMatchesSelector || Element.prototype.msMatchesSelector ||
      function (sel) {
        var m = (this.document || this.ownerDocument).querySelectorAll(sel), i = m.length;
        while (--i >= 0 && m[i] !== this) {}
        return i > -1;
      };
  }
  if (w.Element && !Element.prototype.closest) {
    Element.prototype.closest = function (sel) {
      var el = this;
      while (el && el.nodeType === 1) {
        if (el.matches(sel)) return el;
        el = el.parentElement || el.parentNode;
      }
      return null;
    };
  }
  if (w.DOMTokenList && DOMTokenList.prototype.toggle) {
    DOMTokenList.prototype.toggle = function (t, force) {
      if (arguments.length < 2) {
        if (this.contains(t)) { this.remove(t); return false; }
        this.add(t); return true;
      }
      if (force) { this.add(t); return true; }
      this.remove(t); return false;
    };
  }

  /* e.key a partir de e.keyCode (Chrome 38 não tem key) */
  var TECLAS = { 8: 'Backspace', 9: 'Tab', 13: 'Enter', 16: 'Shift', 17: 'Control', 18: 'Alt', 27: 'Escape', 32: ' ',
    33: 'PageUp', 34: 'PageDown', 35: 'End', 36: 'Home', 37: 'ArrowLeft', 38: 'ArrowUp', 39: 'ArrowRight', 40: 'ArrowDown',
    45: 'Insert', 46: 'Delete', 106: '*', 107: '+', 109: '-', 110: '.', 111: '/', 186: ';', 187: '+', 188: ',', 189: '-',
    190: '.', 191: '/', 192: '`', 219: '[', 220: '\\', 221: ']', 222: "'" };
  function chaveDe(e) {
    var c = e.keyCode || e.which || 0;
    if (TECLAS[c]) return TECLAS[c];
    if (c >= 48 && c <= 57) return String.fromCharCode(c);
    if (c >= 65 && c <= 90) return String.fromCharCode(c + 32);
    if (c >= 96 && c <= 105) return String.fromCharCode(c - 48);
    return '';
  }
  if (w.KeyboardEvent) {
    var precisa = true;
    try { precisa = !('key' in KeyboardEvent.prototype); } catch (e) { precisa = true; }
    if (precisa) {
      try {
        Object.defineProperty(KeyboardEvent.prototype, 'key', { configurable: true, get: function () { return chaveDe(this); } });
      } catch (e) {
        KeyboardEvent.prototype.key = ''; /* última tentativa: getter falhou */
      }
    }
  }

  /* <use href> → <use xlink:href> (SVG2 não existe no Chrome 38) */
  var XLINK = 'http://www.w3.org/1999/xlink';
  function corrigeUse(raiz) {
    try {
      var lista = [];
      if (raiz && raiz.nodeType === 1 && raiz.tagName && raiz.tagName.toLowerCase() === 'use' && raiz.getAttribute('href')) lista.push(raiz);
      if (raiz && raiz.querySelectorAll) {
        var mais = raiz.querySelectorAll('use[href]');
        for (var i = 0; i < mais.length; i++) lista.push(mais[i]);
      }
      for (var j = 0; j < lista.length; j++) {
        var u = lista[j];
        var id = u.getAttribute('href');
        if (id && id.charAt(0) === '#') {
          try { u.setAttributeNS(XLINK, 'xlink:href', id); } catch (e2) { u.setAttribute('xlink:href', id); }
        }
      }
    } catch (e) {}
  }
  function arrumaTudo() { corrigeUse(d); }

  /* pointer* → mouse* */
  if (!w.PointerEvent && w.EventTarget) {
    var add = EventTarget.prototype.addEventListener;
    var rem = EventTarget.prototype.removeEventListener;
    var EQ = { pointerdown: 'mousedown', pointerup: 'mouseup', pointerleave: 'mouseleave', pointercancel: 'mouseup' };
    EventTarget.prototype.addEventListener = function (t, f, o) {
      var a = EQ[t];
      if (a) { add.call(this, a, f, o); return; }
      add.call(this, t, f, o);
    };
    EventTarget.prototype.removeEventListener = function (t, f, o) {
      var a = EQ[t];
      if (a) { rem.call(this, a, f, o); return; }
      rem.call(this, t, f, o);
    };
  }

  /* scrollIntoView({...}) → booleano */
  if (w.Element && Element.prototype.scrollIntoView) {
    var sin = Element.prototype.scrollIntoView;
    Element.prototype.scrollIntoView = function (arg) {
      if (arg && typeof arg === 'object') arg = false;
      return sin.call(this, arg);
    };
  }

  if (w.MutationObserver) {
    try {
      var obs = new MutationObserver(function (regs) {
        for (var i = 0; i < regs.length; i++) {
          var an = regs[i].addedNodes;
          for (var j = 0; j < an.length; j++) {
            if (an[j].nodeType === 1) corrigeUse(an[j]);
          }
        }
      });
      obs.observe(d.documentElement, { childList: true, subtree: true });
    } catch (e) {}
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', arrumaTudo);
  else arrumaTudo();
})();
