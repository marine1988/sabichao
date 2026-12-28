/* Sabichão — app legado (ES5, Chromium 38/webOS 3.5). GERADO por tools/legacy/build.mjs a partir de assets/app.js — não editar à mão. */
function _createForOfIteratorHelper(r, t) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!e) { if (Array.isArray(r) || (e = _unsupportedIterableToArray(r)) || t && r && "number" == typeof r.length) { e && (r = e); var _n2 = 0, F = function F() {}; return { s: F, n: function n() { return _n2 >= r.length ? { done: !0 } : { done: !1, value: r[_n2++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, i = !1; return { s: function s() { e = e.call(r); }, n: function n() { var r = e.next(); return a = r.done, r; }, e: function e(r) { i = !0, o = r; }, f: function f() { try { if (!a) { var r = e.return; if (null != r && (r = r.call(e), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (i) throw o; } } }; }
function _regenerator() { var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _callSpread(a, e, l) { return a.apply(e, l); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
var APP_NAME = 'Sabichão';
var APP_TAGLINE = 'Jogos para miúdos curiosos';
var API = location.protocol === 'file:' ? 'https://sabichao-jogos.vercel.app' : '';
var $ = function $(id) {
  return document.getElementById(id);
};
var el = function el(t, c) {
  var e = document.createElement(t);
  if (c) e.className = c;
  return e;
};
var pick = function pick(a) {
  return a[Math.floor(Math.random() * a.length)];
};
var shuffle = function shuffle(a) {
  a = a.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var _ref = [a[j], a[i]];
    a[i] = _ref[0];
    a[j] = _ref[1];
  }
  return a;
};
var sample = function sample(a, n) {
  return shuffle(a).slice(0, n);
};
var cap = function cap(s) {
  return s[0].toUpperCase() + s.slice(1);
};
var range = function range(a, b) {
  var r = [];
  for (var i = a; i <= b; i++) r.push(i);
  return r;
};
var des = function des(id) {
  return '<svg class="des" aria-hidden="true"><use href="#' + id + '"/></svg>';
};
var OBJ = ['d-maca', 'd-bola', 'd-peixe', 'd-estrela', 'd-carro', 'd-joaninha', 'd-banana', 'd-pato', 'd-flor', 'd-balao', 'd-morango'];
var GIDS = ['letras', 'juntar', 'contar', 'numeros', 'mais', 'somar', 'memoria', 'formas', 'palmas', 'comeca', 'rimar', 'ler', 'pontinhos', 'falta', 'diferente', 'cores', 'sequencia', 'sombra'];
var TRACO = 'stroke="#101D33" stroke-width="3" stroke-linejoin="round"';
function formaDesenho(id, cor) {
  if (id === 'circulo') return '<circle cx="50" cy="50" r="38" fill="' + cor + '" ' + TRACO + '/>';
  if (id === 'quadrado') return '<rect x="12" y="12" width="76" height="76" rx="6" fill="' + cor + '" ' + TRACO + '/>';
  if (id === 'retangulo') return '<rect x="5" y="27" width="90" height="46" rx="6" fill="' + cor + '" ' + TRACO + '/>';
  if (id === 'triangulo') return '<path d="M50 10 93 86 7 86Z" fill="' + cor + '" ' + TRACO + '/>';
  if (id === 'losango') return '<path d="M50 8 92 50 50 92 8 50Z" fill="' + cor + '" ' + TRACO + '/>';
  if (id === 'pentagono') return '<path d="M50 7 91 37 75 85 25 85 9 37Z" fill="' + cor + '" ' + TRACO + '/>';
  if (id === 'hexagono') return '<path d="M50 8 86 29 86 71 50 92 14 71 14 29Z" fill="' + cor + '" ' + TRACO + '/>';
  if (id === 'oval') return '<ellipse cx="50" cy="50" rx="43" ry="27" fill="' + cor + '" ' + TRACO + '/>';
  return '<path d="M50 6 62 36 94 40 70 61 77 93 50 75 23 93 30 61 6 40 38 36Z" fill="' + cor + '" ' + TRACO + '/>';
}
function formaSVG(id, cor, rot, esc) {
  var t = rot || esc ? ' transform="translate(50 50) rotate(' + (rot || 0) + ') scale(' + (esc || 1) + ') translate(-50 -50)"' : '';
  return '<svg class="forma" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><g' + t + '>' + formaDesenho(id, cor) + '</g></svg>';
}
var FORMA_NIVEIS = [{
  formas: 3,
  opcoes: 3,
  cor: 0,
  rot: 0,
  esc: [1, 1]
}, {
  formas: 5,
  opcoes: 3,
  cor: 0,
  rot: 0,
  esc: [1, 1]
}, {
  formas: 5,
  opcoes: 4,
  cor: 1,
  rot: 30,
  esc: [.64, .88]
}, {
  formas: 9,
  opcoes: 4,
  cor: 1,
  rot: 34,
  esc: [.6, .88]
}, {
  formas: 9,
  opcoes: 5,
  cor: 1,
  rot: 44,
  esc: [.56, .88],
  parecidas: 1
}];
var CORES_FORMA = ['#FFD479', '#2EC4B6', '#FF8A6B', '#8FD8FF', '#C4A7FF', '#7BE3A6', '#FF9ECF', '#FFB86B'];
var FORMA_PARES = {
  circulo: ['oval'],
  oval: ['circulo'],
  quadrado: ['retangulo', 'losango'],
  retangulo: ['quadrado', 'losango'],
  losango: ['quadrado', 'retangulo'],
  triangulo: ['pentagono', 'estrela'],
  pentagono: ['hexagono', 'triangulo'],
  hexagono: ['pentagono', 'oval'],
  estrela: ['pentagono', 'triangulo']
};
function formaRot(id, max) {
  if (!max) return 0;
  var r = pick([-max, -Math.round(max * .6), 0, Math.round(max * .6), max]);
  if ((id === 'quadrado' || id === 'losango') && Math.abs(Math.abs(r) - 45) < 14) return r > 0 ? 30 : -30;
  return r;
}
var MEMPT = [['🍎', 'maçã'], ['⚽', 'bola'], ['🐟', 'peixe'], ['⭐', 'estrela'], ['🚗', 'carro'], ['🍌', 'banana'], ['🦆', 'pato'], ['🌸', 'flor'], ['🎈', 'balão'], ['🍓', 'morango'], ['🐱', 'gato'], ['🌙', 'lua'], ['🐻', 'urso'], ['🚀', 'foguete'], ['🍇', 'uva'], ['☀️', 'sol']];
var MEMEN = [['🍎', 'apple'], ['⚽', 'ball'], ['🐟', 'fish'], ['⭐', 'star'], ['🚗', 'car'], ['🍌', 'banana'], ['🦆', 'duck'], ['🌸', 'flower'], ['🎈', 'balloon'], ['🍓', 'strawberry'], ['🐱', 'cat'], ['🌙', 'moon'], ['🐻', 'bear'], ['🚀', 'rocket'], ['🍇', 'grapes'], ['☀️', 'sun']];
var MEMPARS = [4, 6, 8, 9, 10];
var DIF_FACIL = [['🍎', '🚗'], ['🐶', '🌳'], ['⭐', '🐟'], ['🎈', '🍌'], ['☀️', '🐸'], ['🚀', '🍓'], ['🐘', '⚽'], ['🌸', '🚌'], ['🐱', '🍕'], ['🌙', '🦆'], ['🏠', '🐢'], ['🍇', '✏️']];
var DIF_PAREJOS = [['🍎', '🍓'], ['🐶', '🐺'], ['⭐', '🌟'], ['🍊', '🍋'], ['🚗', '🚙'], ['🌸', '🌼'], ['🐟', '🐠'], ['🐸', '🐢'], ['🐻', '🐨'], ['🌙', '🌛'], ['👟', '👞'], ['🚌', '🚐'], ['🍰', '🧁'], ['🐝', '🦋'], ['🐬', '🐳'], ['😺', '🐱'], ['🐰', '🐹'], ['🥕', '🌽']];
var DIF_NIVEIS = [{
  n: 4,
  facil: 1
}, {
  n: 6,
  facil: 1
}, {
  n: 6,
  facil: 0
}, {
  n: 9,
  facil: 0
}, {
  n: 12,
  facil: 0
}];
var CORES_JOGO = [['azul', 'azul', 'blue', '#2F7FD1', 'bolas', '●'], ['amarelo', 'amarelo', 'yellow', '#EFC02B', 'riscas', '★'], ['verde', 'verde', 'green', '#27A98B', 'tri', '▲'], ['vermelho', 'vermelho', 'red', '#E4574C', 'pontos', '♥'], ['laranja', 'laranja', 'orange', '#F08A3C', 'ondas', '◆'], ['roxo', 'roxo', 'purple', '#8B72E8', 'xadrez', '■'], ['rosa', 'rosa', 'pink', '#EE86B8', 'barras', '✿'], ['castanho', 'castanho', 'brown', '#A9764E', 'circulos', '☰']];
var CORES_NIVEIS = [{
  cores: 3,
  op: 3
}, {
  cores: 4,
  op: 4
}, {
  cores: 6,
  op: 4
}, {
  cores: 8,
  op: 4
}, {
  cores: 8,
  op: 5
}];
var SEQ_NIVEIS = [{
  p: [0, 1],
  n: 4
}, {
  p: [0, 1],
  n: 5
}, {
  p: [0, 0, 1],
  n: 5
}, {
  p: [0, 1, 2],
  n: 5
}, {
  p: [0, 0, 1, 1],
  n: 6
}];
var SOMBRA_NIVEIS = [{
  op: 3,
  rot: 0
}, {
  op: 4,
  rot: 0
}, {
  op: 4,
  rot: 1
}, {
  op: 5,
  rot: 1
}, {
  op: 5,
  rot: 2
}];
var LANG = 'pt',
  P = null,
  PRON = {},
  voice = null;
var nome = function nome(l) {
  return PRON[l] || P.NAMES[l];
};
var lt = function lt(c) {
  return [c, nome(c)];
};
function packPT() {
  var W = {
    A: [['abelha', '🐝'], ['avião', '✈️'], ['árvore', '🌳'], ['ananás', '🍍'], ['anel', '💍'], ['aranha', '🕷️'], ['autocarro', '🚌'], ['abacate', '🥑']],
    B: [['bola', '⚽'], ['banana', '🍌'], ['barco', '⛵'], ['borboleta', '🦋'], ['bolo', '🎂'], ['bicicleta', '🚲'], ['balão', '🎈'], ['bebé', '👶'], ['baleia', '🐳'], ['batata', '🥔']],
    C: [['cão', '🐶'], ['casa', '🏠'], ['cavalo', '🐴'], ['coelho', '🐰'], ['cama', '🛏️'], ['coração', '❤️'], ['comboio', '🚂'], ['carro', '🚗'], ['coroa', '👑'], ['cogumelo', '🍄']],
    D: [['dado', '🎲'], ['dente', '🦷'], ['dinossauro', '🦕'], ['dragão', '🐉'], ['diamante', '💎']],
    E: [['elefante', '🐘'], ['estrela', '⭐'], ['escola', '🏫'], ['erva', '🌿'], ['esquilo', '🐿️']],
    F: [['flor', '🌸'], ['fogo', '🔥'], ['formiga', '🐜'], ['folha', '🍃'], ['foguetão', '🚀'], ['fantasma', '👻'], ['fada', '🧚']],
    G: [['gato', '🐱'], ['galinha', '🐔'], ['guitarra', '🎸'], ['gorila', '🦍'], ['golfinho', '🐬'], ['galo', '🐓']],
    I: [['ilha', '🏝️'], ['igreja', '⛪'], ['ioiô', '🪀']],
    J: [['joaninha', '🐞'], ['janela', '🪟'], ['jornal', '📰']],
    L: [['leão', '🦁'], ['lua', '🌙'], ['lápis', '✏️'], ['laranja', '🍊'], ['limão', '🍋'], ['livro', '📖'], ['lobo', '🐺'], ['lagarta', '🐛'], ['lâmpada', '💡']],
    M: [['mota', '🏍️'], ['macaco', '🐵'], ['maçã', '🍎'], ['mão', '✋'], ['morango', '🍓'], ['milho', '🌽'], ['mel', '🍯'], ['melancia', '🍉'], ['martelo', '🔨']],
    N: [['nuvem', '☁️'], ['nove', '9️⃣'], ['noite', '🌃']],
    O: [['ovo', '🥚'], ['olho', '👁️'], ['ovelha', '🐑'], ['óculos', '👓'], ['osso', '🦴'], ['onda', '🌊'], ['oito', '8️⃣']],
    P: [['pato', '🦆'], ['peixe', '🐟'], ['pão', '🍞'], ['porco', '🐷'], ['pera', '🍐'], ['palhaço', '🤡'], ['pinguim', '🐧'], ['panda', '🐼'], ['pizza', '🍕'], ['polvo', '🐙'], ['prenda', '🎁']],
    R: [['relógio', '⏰'], ['rosa', '🌹'], ['robô', '🤖'], ['raposa', '🦊'], ['rinoceronte', '🦏'], ['régua', '📏']],
    S: [['sol', '☀️'], ['sapato', '👟'], ['sino', '🔔'], ['semáforo', '🚦'], ['sofá', '🛋️'], ['sereia', '🧜‍♀️'], ['sandes', '🥪']],
    T: [['tartaruga', '🐢'], ['tigre', '🐯'], ['tomate', '🍅'], ['telefone', '📞'], ['tambor', '🥁'], ['tesoura', '✂️'], ['trator', '🚜'], ['tubarão', '🦈']],
    U: [['uva', '🍇'], ['urso', '🐻'], ['unicórnio', '🦄'], ['um', '1️⃣']],
    V: [['vaca', '🐮'], ['vela', '🕯️'], ['violino', '🎻'], ['vulcão', '🌋'], ['vassoura', '🧹'], ['vestido', '👗']]
  };
  var NAMES = {
    A: 'á',
    B: 'bê',
    C: 'cê',
    D: 'dê',
    E: 'é',
    F: 'éfe',
    G: 'guê',
    I: 'i',
    J: 'jota',
    L: 'éle',
    M: 'éme',
    N: 'éne',
    O: 'oó',
    P: 'pê',
    R: 'érre',
    S: 'ésse',
    T: 'tê',
    U: 'ú',
    V: 'vê'
  };
  var ALT = {
    A: ['á', 'ah', 'a'],
    B: ['bê', 'bé'],
    C: ['cê', 'sê'],
    D: ['dê', 'dé'],
    E: ['é', 'eh', 'e'],
    F: ['éfe', 'efe'],
    G: ['guê', 'gê'],
    I: ['i', 'í', 'ih'],
    J: ['jota'],
    L: ['éle', 'ele'],
    M: ['éme', 'eme'],
    N: ['éne', 'ene'],
    O: ['oó', 'ó', 'oh', 'ô', 'o'],
    P: ['pê', 'pé'],
    R: ['érre', 'erre'],
    S: ['ésse', 'esse'],
    T: ['tê', 'té'],
    U: ['ú', 'uh', 'u'],
    V: ['vê', 'vé']
  };
  var NUM = ['zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze', 'treze', 'catorze', 'quinze', 'dezasseis', 'dezassete', 'dezoito', 'dezanove', 'vinte', 'vinte e um', 'vinte e dois', 'vinte e três', 'vinte e quatro', 'vinte e cinco', 'vinte e seis', 'vinte e sete', 'vinte e oito', 'vinte e nove', 'trinta', 'trinta e um', 'trinta e dois', 'trinta e três', 'trinta e quatro', 'trinta e cinco', 'trinta e seis', 'trinta e sete', 'trinta e oito', 'trinta e nove', 'quarenta', 'quarenta e um', 'quarenta e dois', 'quarenta e três', 'quarenta e quatro', 'quarenta e cinco', 'quarenta e seis', 'quarenta e sete', 'quarenta e oito', 'quarenta e nove', 'cinquenta'];
  var objs = {
    'd-maca': ['maçã', 'maçãs', 1],
    'd-bola': ['bola', 'bolas', 1],
    'd-peixe': ['peixe', 'peixes', 0],
    'd-estrela': ['estrela', 'estrelas', 1],
    'd-carro': ['carro', 'carros', 0],
    'd-joaninha': ['joaninha', 'joaninhas', 1],
    'd-banana': ['banana', 'bananas', 1],
    'd-pato': ['pato', 'patos', 0],
    'd-flor': ['flor', 'flores', 1],
    'd-balao': ['balão', 'balões', 0],
    'd-morango': ['morango', 'morangos', 0]
  };
  var fem = function fem(o) {
    return objs[o][2];
  };
  var gw = function gw(n, f) {
    return f && n === 1 ? 'uma' : f && n === 2 ? 'duas' : NUM[n];
  };
  var qt = function qt(n, o) {
    return gw(n, fem(o)) + ' ' + (n === 1 ? objs[o][0] : objs[o][1]);
  };
  var FORM = [['circulo', 'círculo', 'o', '#FFD479'], ['quadrado', 'quadrado', 'o', '#2EC4B6'], ['triangulo', 'triângulo', 'o', '#FF8A6B'], ['retangulo', 'retângulo', 'o', '#8FD8FF'], ['estrela', 'estrela', 'a', '#C4A7FF'], ['losango', 'losango', 'o', '#7BE3A6'], ['pentagono', 'pentágono', 'o', '#FFB86B'], ['hexagono', 'hexágono', 'o', '#FF9ECF'], ['oval', 'oval', 'o', '#9BD1FF']];
  var PAL = [{
    p: 'pé',
    e: '👣',
    s: ['pé']
  }, {
    p: 'sol',
    e: '☀️',
    s: ['sol']
  }, {
    p: 'pão',
    e: '🍞',
    s: ['pão']
  }, {
    p: 'mão',
    e: '✋',
    s: ['mão']
  }, {
    p: 'cão',
    e: '🐶',
    s: ['cão']
  }, {
    p: 'bola',
    e: '⚽',
    s: ['bo', 'la']
  }, {
    p: 'gato',
    e: '🐱',
    s: ['ga', 'to']
  }, {
    p: 'carro',
    e: '🚗',
    s: ['car', 'ro']
  }, {
    p: 'casa',
    e: '🏠',
    s: ['ca', 'sa']
  }, {
    p: 'pato',
    e: '🦆',
    s: ['pa', 'to']
  }, {
    p: 'peixe',
    e: '🐟',
    s: ['pei', 'xe']
  }, {
    p: 'sapato',
    e: '👟',
    s: ['sa', 'pa', 'to']
  }, {
    p: 'banana',
    e: '🍌',
    s: ['ba', 'na', 'na']
  }, {
    p: 'janela',
    e: '🪟',
    s: ['ja', 'ne', 'la']
  }, {
    p: 'cavalo',
    e: '🐴',
    s: ['ca', 'va', 'lo']
  }, {
    p: 'macaco',
    e: '🐵',
    s: ['ma', 'ca', 'co']
  }, {
    p: 'morango',
    e: '🍓',
    s: ['mo', 'ran', 'go']
  }, {
    p: 'borboleta',
    e: '🦋',
    s: ['bor', 'bo', 'le', 'ta']
  }, {
    p: 'bicicleta',
    e: '🚲',
    s: ['bi', 'ci', 'cle', 'ta']
  }, {
    p: 'elefante',
    e: '🐘',
    s: ['e', 'le', 'fan', 'te']
  }, {
    p: 'tartaruga',
    e: '🐢',
    s: ['tar', 'ta', 'ru', 'ga']
  }, {
    p: 'dinossauro',
    e: '🦕',
    s: ['di', 'nos', 'sau', 'ro']
  }, {
    p: 'autocarro',
    e: '🚌',
    s: ['au', 'to', 'car', 'ro']
  }];
  var PALN = ['', 'uma', 'duas', 'três', 'quatro'];
  var SOM = [{
    l: 'm',
    fala: 'mmm',
    pal: [['mão', '✋'], ['macaco', '🐵'], ['maçã', '🍎'], ['mesa', '🪑'], ['mala', '🧳']]
  }, {
    l: 's',
    fala: 'sss',
    pal: [['sapo', '🐸'], ['sol', '☀️'], ['sapato', '👟'], ['sino', '🔔']]
  }, {
    l: 'f',
    fala: 'ffff',
    pal: [['flor', '🌸'], ['foca', '🦭'], ['fada', '🧚'], ['fogo', '🔥']]
  }, {
    l: 'l',
    fala: 'lll',
    pal: [['lua', '🌙'], ['luva', '🧤'], ['lápis', '✏️'], ['leão', '🦁'], ['laranja', '🍊']]
  }, {
    l: 'v',
    fala: 'vvv',
    pal: [['vaca', '🐮'], ['vela', '🕯️'], ['violino', '🎻'], ['vaso', '🏺']]
  }, {
    l: 'r',
    fala: 'rrr',
    pal: [['rato', '🐭'], ['raposa', '🦊'], ['roda', '🛞'], ['rádio', '📻']]
  }, {
    l: 'b',
    fala: 'b',
    pal: [['bola', '⚽'], ['banana', '🍌'], ['barco', '⛵'], ['bicicleta', '🚲']]
  }, {
    l: 'd',
    fala: 'd',
    pal: [['dado', '🎲'], ['dente', '🦷'], ['dinossauro', '🦕'], ['dedo', '👆']]
  }, {
    l: 'p',
    fala: 'p',
    pal: [['pato', '🦆'], ['pão', '🍞'], ['peixe', '🐟'], ['porta', '🚪']]
  }, {
    l: 't',
    fala: 't',
    pal: [['tigre', '🐯'], ['tartaruga', '🐢'], ['trem', '🚂'], ['tambor', '🥁']]
  }, {
    l: 'g',
    fala: 'g',
    pal: [['gato', '🐱'], ['galo', '🐓'], ['guitarra', '🎸'], ['gorro', '🧢']]
  }, {
    l: 'c',
    fala: 'c',
    pal: [['casa', '🏠'], ['cavalo', '🐴'], ['carro', '🚗'], ['cão', '🐶']]
  }, {
    l: 'j',
    fala: 'j',
    pal: [['janela', '🪟'], ['jacaré', '🐊'], ['jipe', '🚙'], ['jardim', '🏡']]
  }, {
    l: 'ch',
    fala: 'chhh',
    pal: [['chave', '🔑'], ['chá', '🍵'], ['chuva', '🌧️'], ['chapéu', '🎩']]
  }];
  var RIM = [{
    n: 1,
    p: 'gato',
    e: '🐱',
    fim: 'ato',
    ok: ['pato', '🦆'],
    no: [['bola', '⚽'], ['peixe', '🐟']],
    mesmo: [['galo', '🐓'], ['guitarra', '🎸']]
  }, {
    n: 1,
    p: 'pão',
    e: '🍞',
    fim: 'ão',
    ok: ['mão', '✋'],
    no: [['sol', '☀️'], ['gato', '🐱']],
    mesmo: [['pato', '🦆'], ['pera', '🍐']]
  }, {
    n: 1,
    p: 'sol',
    e: '☀️',
    fim: 'ol',
    ok: ['caracol', '🐌'],
    no: [['lua', '🌙'], ['estrela', '⭐']],
    mesmo: [['sapo', '🐸'], ['sapato', '👟']]
  }, {
    n: 1,
    p: 'balão',
    e: '🎈',
    fim: 'ão',
    ok: ['leão', '🦁'],
    no: [['uva', '🍇'], ['carro', '🚗']],
    mesmo: [['bola', '⚽'], ['banana', '🍌']]
  }, {
    n: 1,
    p: 'avião',
    e: '✈️',
    fim: 'ão',
    ok: ['leão', '🦁'],
    no: [['peixe', '🐟'], ['bola', '⚽']],
    mesmo: [['abelha', '🐝'], ['aranha', '🕷️']]
  }, {
    n: 1,
    p: 'pato',
    e: '🦆',
    fim: 'ato',
    ok: ['rato', '🐭'],
    no: [['flor', '🌸'], ['carro', '🚗']],
    mesmo: [['pão', '🍞'], ['peixe', '🐟']]
  }, {
    n: 1,
    p: 'rato',
    e: '🐭',
    fim: 'ato',
    ok: ['gato', '🐱'],
    no: [['lua', '🌙'], ['banana', '🍌']],
    mesmo: [['raposa', '🦊'], ['roda', '🛞']]
  }, {
    n: 1,
    p: 'uva',
    e: '🍇',
    fim: 'uva',
    ok: ['chuva', '🌧️'],
    no: [['gato', '🐱'], ['flor', '🌸']],
    mesmo: [['urso', '🐻'], ['unicórnio', '🦄']]
  }, {
    n: 1,
    p: 'chuva',
    e: '🌧️',
    fim: 'uva',
    ok: ['uva', '🍇'],
    no: [['sol', '☀️'], ['bola', '⚽']],
    mesmo: [['chave', '🔑'], ['chapéu', '🎩']]
  }, {
    n: 1,
    p: 'caracol',
    e: '🐌',
    fim: 'ol',
    ok: ['sol', '☀️'],
    no: [['pato', '🦆'], ['uva', '🍇']],
    mesmo: [['casa', '🏠'], ['cão', '🐶']]
  }, {
    n: 1,
    p: 'leão',
    e: '🦁',
    fim: 'ão',
    ok: ['balão', '🎈'],
    no: [['uva', '🍇'], ['sol', '☀️']],
    mesmo: [['lua', '🌙'], ['lápis', '✏️']]
  }, {
    n: 3,
    p: 'janela',
    e: '🪟',
    fim: 'ela',
    ok: ['panela', '🍲'],
    no: [['bola', '⚽'], ['pato', '🦆']],
    mesmo: [['jardim', '🏡'], ['jacaré', '🐊']]
  }, {
    n: 3,
    p: 'panela',
    e: '🍲',
    fim: 'ela',
    ok: ['janela', '🪟'],
    no: [['uva', '🍇'], ['carro', '🚗']],
    mesmo: [['pato', '🦆'], ['peixe', '🐟']]
  }, {
    n: 3,
    p: 'menino',
    e: '👦',
    fim: 'ino',
    ok: ['sino', '🔔'],
    no: [['bola', '⚽'], ['flor', '🌸']],
    mesmo: [['mão', '✋'], ['maçã', '🍎']]
  }, {
    n: 3,
    p: 'sino',
    e: '🔔',
    fim: 'ino',
    ok: ['menino', '👦'],
    no: [['gato', '🐱'], ['flor', '🌸']],
    mesmo: [['sol', '☀️'], ['sapato', '👟']]
  }, {
    n: 3,
    p: 'cavalo',
    e: '🐴',
    fim: 'alo',
    ok: ['galo', '🐓'],
    no: [['peixe', '🐟'], ['uva', '🍇']],
    mesmo: [['casa', '🏠'], ['cão', '🐶']]
  }, {
    n: 3,
    p: 'galo',
    e: '🐓',
    fim: 'alo',
    ok: ['cavalo', '🐴'],
    no: [['uva', '🍇'], ['peixe', '🐟']],
    mesmo: [['gato', '🐱'], ['guitarra', '🎸']]
  }, {
    n: 3,
    p: 'caneta',
    e: '🖊️',
    fim: 'eta',
    ok: ['bicicleta', '🚲'],
    no: [['pato', '🦆'], ['uva', '🍇']],
    mesmo: [['casa', '🏠'], ['carro', '🚗']]
  }, {
    n: 3,
    p: 'bicicleta',
    e: '🚲',
    fim: 'eta',
    ok: ['borboleta', '🦋'],
    no: [['peixe', '🐟'], ['pato', '🦆']],
    mesmo: [['bola', '⚽'], ['banana', '🍌']]
  }, {
    n: 3,
    p: 'borboleta',
    e: '🦋',
    fim: 'eta',
    ok: ['bicicleta', '🚲'],
    no: [['sol', '☀️'], ['gato', '🐱']],
    mesmo: [['bola', '⚽'], ['banana', '🍌']]
  }];
  var LER = [{
    n: 1,
    e: '🐱',
    ok: 'gato',
    s: ['ga', 'to'],
    ops: ['gato', 'casa']
  }, {
    n: 1,
    e: '⚽',
    ok: 'bola',
    s: ['bo', 'la'],
    ops: ['bola', 'lua']
  }, {
    n: 1,
    e: '☀️',
    ok: 'sol',
    s: ['sol'],
    ops: ['sol', 'sino']
  }, {
    n: 1,
    e: '🦆',
    ok: 'pato',
    s: ['pa', 'to'],
    ops: ['pato', 'vela']
  }, {
    n: 1,
    e: '🏠',
    ok: 'casa',
    s: ['ca', 'sa'],
    ops: ['casa', 'bolo']
  }, {
    n: 1,
    e: '🎲',
    ok: 'dado',
    s: ['da', 'do'],
    ops: ['dado', 'uva']
  }, {
    n: 1,
    e: '🌙',
    ok: 'lua',
    s: ['lu', 'a'],
    ops: ['lua', 'rosa']
  }, {
    n: 1,
    e: '🍇',
    ok: 'uva',
    s: ['u', 'va'],
    ops: ['uva', 'sino']
  }, {
    n: 1,
    e: '🔔',
    ok: 'sino',
    s: ['si', 'no'],
    ops: ['sino', 'pato']
  }, {
    n: 1,
    e: '🌹',
    ok: 'rosa',
    s: ['ro', 'sa'],
    ops: ['rosa', 'fogo']
  }, {
    n: 1,
    e: '🔥',
    ok: 'fogo',
    s: ['fo', 'go'],
    ops: ['fogo', 'lua']
  }, {
    n: 1,
    e: '🕯️',
    ok: 'vela',
    s: ['ve', 'la'],
    ops: ['vela', 'casa']
  }, {
    n: 2,
    e: '🐱',
    ok: 'gato',
    s: ['ga', 'to'],
    ops: ['gato', 'casa', 'sol']
  }, {
    n: 2,
    e: '🏠',
    ok: 'casa',
    s: ['ca', 'sa'],
    ops: ['casa', 'pato', 'bola']
  }, {
    n: 2,
    e: '⚽',
    ok: 'bola',
    s: ['bo', 'la'],
    ops: ['bola', 'uva', 'sino']
  }, {
    n: 2,
    e: '🦆',
    ok: 'pato',
    s: ['pa', 'to'],
    ops: ['pato', 'lua', 'dado']
  }, {
    n: 2,
    e: '☀️',
    ok: 'sol',
    s: ['sol'],
    ops: ['sol', 'vela', 'fogo']
  }, {
    n: 2,
    e: '🌙',
    ok: 'lua',
    s: ['lu', 'a'],
    ops: ['lua', 'rosa', 'sino']
  }, {
    n: 2,
    e: '🍇',
    ok: 'uva',
    s: ['u', 'va'],
    ops: ['uva', 'gato', 'vela']
  }, {
    n: 2,
    e: '🔔',
    ok: 'sino',
    s: ['si', 'no'],
    ops: ['sino', 'casa', 'bola']
  }, {
    n: 2,
    e: '🌹',
    ok: 'rosa',
    s: ['ro', 'sa'],
    ops: ['rosa', 'pato', 'uva']
  }, {
    n: 2,
    e: '🔥',
    ok: 'fogo',
    s: ['fo', 'go'],
    ops: ['fogo', 'gato', 'lua']
  }, {
    n: 2,
    e: '🕯️',
    ok: 'vela',
    s: ['ve', 'la'],
    ops: ['vela', 'dado', 'rosa']
  }, {
    n: 2,
    e: '🐮',
    ok: 'vaca',
    s: ['va', 'ca'],
    ops: ['vaca', 'sino', 'pato']
  }, {
    n: 3,
    e: '🐱',
    ok: 'gato',
    s: ['ga', 'to'],
    ops: ['gato', 'pato', 'rato']
  }, {
    n: 3,
    e: '🐭',
    ok: 'rato',
    s: ['ra', 'to'],
    ops: ['rato', 'gato', 'pato']
  }, {
    n: 3,
    e: '⚽',
    ok: 'bola',
    s: ['bo', 'la'],
    ops: ['bola', 'bolo', 'bala']
  }, {
    n: 3,
    e: '🎂',
    ok: 'bolo',
    s: ['bo', 'lo'],
    ops: ['bolo', 'bola', 'bala']
  }, {
    n: 3,
    e: '🍬',
    ok: 'bala',
    s: ['ba', 'la'],
    ops: ['bala', 'bola', 'bolo']
  }, {
    n: 3,
    e: '🏠',
    ok: 'casa',
    s: ['ca', 'sa'],
    ops: ['casa', 'cama', 'capa']
  }, {
    n: 3,
    e: '🛏️',
    ok: 'cama',
    s: ['ca', 'ma'],
    ops: ['cama', 'casa', 'capa']
  }, {
    n: 3,
    e: '🐮',
    ok: 'vaca',
    s: ['va', 'ca'],
    ops: ['vaca', 'faca', 'fada']
  }, {
    n: 3,
    e: '🧚',
    ok: 'fada',
    s: ['fa', 'da'],
    ops: ['fada', 'faca', 'vaca']
  }, {
    n: 3,
    e: '🐓',
    ok: 'galo',
    s: ['ga', 'lo'],
    ops: ['galo', 'gato', 'gelo']
  }, {
    n: 3,
    e: '🎲',
    ok: 'dado',
    s: ['da', 'do'],
    ops: ['dado', 'dedo', 'gado']
  }, {
    n: 3,
    e: '👄',
    ok: 'boca',
    s: ['bo', 'ca'],
    ops: ['boca', 'bota', 'bola']
  }, {
    n: 4,
    e: '🚗',
    ok: 'carro',
    s: ['car', 'ro'],
    ops: ['carro', 'caro', 'corro', 'barro']
  }, {
    n: 4,
    e: '🐟',
    ok: 'peixe',
    s: ['pei', 'xe'],
    ops: ['peixe', 'caixa', 'chave', 'carro']
  }, {
    n: 4,
    e: '🐰',
    ok: 'coelho',
    s: ['co', 'e', 'lho'],
    ops: ['coelho', 'ovelha', 'abelha', 'agulha']
  }, {
    n: 4,
    e: '🪟',
    ok: 'janela',
    s: ['ja', 'ne', 'la'],
    ops: ['janela', 'panela', 'canela', 'caneca']
  }, {
    n: 4,
    e: '🔑',
    ok: 'chave',
    s: ['cha', 've'],
    ops: ['chave', 'chuva', 'capa', 'carro']
  }, {
    n: 4,
    e: '🌧️',
    ok: 'chuva',
    s: ['chu', 'va'],
    ops: ['chuva', 'chave', 'luva', 'uva']
  }, {
    n: 4,
    e: '🍃',
    ok: 'folha',
    s: ['fo', 'lha'],
    ops: ['folha', 'filho', 'velha', 'ilha']
  }, {
    n: 4,
    e: '👦',
    ok: 'filho',
    s: ['fi', 'lho'],
    ops: ['filho', 'folha', 'velho', 'ilha']
  }, {
    n: 4,
    e: '🌍',
    ok: 'terra',
    s: ['ter', 'ra'],
    ops: ['terra', 'torre', 'barro', 'carro']
  }, {
    n: 4,
    e: '🏺',
    ok: 'jarra',
    s: ['jar', 'ra'],
    ops: ['jarra', 'barra', 'carro', 'terra']
  }, {
    n: 4,
    e: '🧀',
    ok: 'queijo',
    s: ['quei', 'jo'],
    ops: ['queijo', 'peixe', 'carro', 'janela']
  }, {
    n: 4,
    e: '📦',
    ok: 'caixa',
    s: ['cai', 'xa'],
    ops: ['caixa', 'peixe', 'chave', 'carro']
  }, {
    n: 5,
    e: '🦋',
    ok: 'borboleta',
    s: ['bor', 'bo', 'le', 'ta'],
    ops: ['borboleta', 'bicicleta', 'boneca', 'balanço']
  }, {
    n: 5,
    e: '🚲',
    ok: 'bicicleta',
    s: ['bi', 'ci', 'cle', 'ta'],
    ops: ['bicicleta', 'borboleta', 'biscoito', 'bússola']
  }, {
    n: 5,
    e: '🐘',
    ok: 'elefante',
    s: ['e', 'le', 'fan', 'te'],
    ops: ['elefante', 'elegante', 'abacate', 'estante']
  }, {
    n: 5,
    e: '🐢',
    ok: 'tartaruga',
    s: ['tar', 'ta', 'ru', 'ga'],
    ops: ['tartaruga', 'tesoura', 'tangerina', 'tábua']
  }, {
    n: 5,
    e: '🦕',
    ok: 'dinossauro',
    s: ['di', 'nos', 'sau', 'ro'],
    ops: ['dinossauro', 'dinheiro', 'dominó', 'dourado']
  }, {
    n: 5,
    e: '🐊',
    ok: 'jacaré',
    s: ['ja', 'ca', 'ré'],
    ops: ['jacaré', 'jardim', 'janela', 'jogo']
  }, {
    n: 5,
    e: '🎸',
    ok: 'guitarra',
    s: ['gui', 'tar', 'ra'],
    ops: ['guitarra', 'garrafa', 'gaveta', 'gota']
  }, {
    n: 5,
    e: '🏰',
    ok: 'castelo',
    s: ['cas', 'te', 'lo'],
    ops: ['castelo', 'castanho', 'cadeira', 'camelo']
  }, {
    n: 5,
    e: '🦈',
    ok: 'tubarão',
    s: ['tu', 'ba', 'rão'],
    ops: ['tubarão', 'trovão', 'botão', 'camarão']
  }, {
    n: 5,
    e: '🥁',
    ok: 'tambor',
    s: ['tam', 'bor'],
    ops: ['tambor', 'tamborim', 'tábua', 'tinta']
  }];
  var SIL = [['PA', 'pá', 'pato', '🦆'], ['BO', 'bó', 'bola', '⚽'], ['GA', 'gá', 'gato', '🐱'], ['LU', 'lu', 'lua', '🌙'], ['VA', 'vá', 'vaca', '🐮'], ['FO', 'fô', 'fogo', '🔥'], ['DA', 'dá', 'dado', '🎲'], ['MO', 'mó', 'mota', '🏍️'], ['PE', 'pê', 'pera', '🍐'], ['CA', 'cá', 'casa', '🏠'], ['LI', 'li', 'livro', '📖'], ['RO', 'ró', 'rosa', '🌹'], ['TI', 'ti', 'tigre', '🐯'], ['VE', 'vé', 'vela', '🕯️'], ['SI', 'si', 'sino', '🔔'], ['FA', 'fá', 'fada', '🧚'], ['NU', 'nu', 'nuvem', '☁️'], ['MI', 'mi', 'milho', '🌽'], ['PI', 'pi', 'pizza', '🍕'], ['LO', 'lô', 'lobo', '🐺']];
  var P2 = [['pato', '🦆', [['PA', 'pá'], ['TO', 'to']]], ['bola', '⚽', [['BO', 'bó'], ['LA', 'la']]], ['gato', '🐱', [['GA', 'gá'], ['TO', 'to']]], ['vaca', '🐮', [['VA', 'vá'], ['CA', 'ca']]], ['fogo', '🔥', [['FO', 'fô'], ['GO', 'go']]], ['dado', '🎲', [['DA', 'dá'], ['DO', 'do']]], ['mota', '🏍️', [['MO', 'mó'], ['TA', 'ta']]], ['pera', '🍐', [['PE', 'pê'], ['RA', 'ra']]], ['casa', '🏠', [['CA', 'cá'], ['SA', 'za']]], ['rosa', '🌹', [['RO', 'ró'], ['SA', 'za']]], ['vela', '🕯️', [['VE', 'vé'], ['LA', 'la']]], ['sino', '🔔', [['SI', 'si'], ['NO', 'no']]], ['fada', '🧚', [['FA', 'fá'], ['DA', 'da']]], ['lobo', '🐺', [['LO', 'lô'], ['BO', 'bo']]], ['bolo', '🎂', [['BO', 'bô'], ['LO', 'lo']]], ['galo', '🐓', [['GA', 'gá'], ['LO', 'lo']]], ['lua', '🌙', [['LU', 'lu'], ['A', 'a']]]];
  var P3 = [['macaco', '🐵', [['MA', 'ma'], ['CA', 'cá'], ['CO', 'co']]], ['sapato', '👟', [['SA', 'sa'], ['PA', 'pá'], ['TO', 'to']]], ['tomate', '🍅', [['TO', 'to'], ['MA', 'má'], ['TE', 'te']]], ['banana', '🍌', [['BA', 'ba'], ['NA', 'nâ'], ['NA', 'na']]], ['cavalo', '🐴', [['CA', 'ca'], ['VA', 'vá'], ['LO', 'lo']]], ['janela', '🪟', [['JA', 'ja'], ['NE', 'né'], ['LA', 'la']]], ['batata', '🥔', [['BA', 'ba'], ['TA', 'tá'], ['TA', 'ta']]], ['camisa', '👕', [['CA', 'ca'], ['MI', 'mi'], ['SA', 'za']]], ['pepino', '🥒', [['PE', 'pe'], ['PI', 'pi'], ['NO', 'no']]]];
  var LW = [['sol', '☀️'], ['lua', '🌙'], ['uva', '🍇'], ['ovo', '🥚'], ['mel', '🍯'], ['pato', '🦆'], ['bola', '⚽'], ['gato', '🐱'], ['vaca', '🐮'], ['dado', '🎲'], ['mota', '🏍️'], ['casa', '🏠'], ['rosa', '🌹'], ['vela', '🕯️'], ['sino', '🔔'], ['fada', '🧚'], ['lobo', '🐺'], ['bolo', '🎂'], ['galo', '🐓'], ['pera', '🍐'], ['fogo', '🔥'], ['urso', '🐻']];
  var peca = function peca(pc) {
    return '[' + pc[0] + '|' + pc[1] + ']';
  };
  function juntar(level, choose) {
    var errL = function errL(pc) {
      return 'Essa é a letra {' + pc[0] + '}. Procura outra.';
    };
    if (level <= 2) {
      var s = choose(SIL, function (x) {
          return x[0];
        }),
        A = s[0][0],
        B = s[0][1],
        sy = '[' + s[0] + '|' + s[1] + ']';
      return {
        key: s[0],
        emoji: s[3],
        alvo: [lt(A), lt(B)],
        wrong: errL,
        extra: level === 2 ? [lt(pick('BCDFGLMNPRSTV'.split('').filter(function (c) {
          return c !== A;
        }))), lt(pick('AEIOU'.split('').filter(function (c) {
          return c !== B;
        })))] : [],
        prompt: 'Junta as letras para fazer ' + sy + ', como em ' + s[2] + '.',
        fim: '{' + A + '} com {' + B + '} faz ' + sy + ', como em ' + s[2] + '.'
      };
    }
    if (level <= 4) {
      var list = level === 3 ? P2 : P3,
        _w = choose(list, function (x) {
          return x[0];
        }),
        alvo = _w[2];
      var outras = [];
      list.forEach(function (x) {
        return x[2].forEach(function (pc) {
          if (!alvo.some(function (a) {
            return a[0] === pc[0];
          }) && !outras.some(function (a) {
            return a[0] === pc[0];
          })) outras.push(pc);
        });
      });
      return {
        key: _w[0],
        emoji: _w[1],
        alvo: alvo,
        extra: [pick(outras)],
        wrong: function wrong(pc) {
          return 'Aí diz ' + peca(pc) + '. Procura outra sílaba.';
        },
        prompt: 'Junta as sílabas para fazer ' + _w[0] + '.',
        fim: alvo.map(peca).join(', ') + ': ' + _w[0] + '.'
      };
    }
    var w = choose(LW, function (x) {
      return '=' + x[0];
    });
    return {
      key: '=' + w[0],
      emoji: w[1],
      alvo: w[0].toUpperCase().split('').map(lt),
      extra: [],
      wrong: errL,
      prompt: 'Junta as letras para escrever ' + w[0] + '.',
      fim: 'Escreveste ' + w[0] + '.'
    };
  }
  var m = {
    bem: 'Muito bem!',
    quem: 'Quem vai jogar?',
    agora: 'Agora és tu!',
    menu: function menu(n) {
      return 'O que vamos jogar, ' + n + '?';
    },
    fimT: function fimT(n) {
      return 'Muito bem, ' + n + '!';
    },
    fimS: function fimS(n, k) {
      return k ? 'Muito bem, ' + n + '! Apanhaste ' + k + (k === 1 ? ' estrela.' : ' estrelas.') : 'Muito bem, ' + n + '! Amanhã apanhamos mais estrelas.';
    },
    letraFrase: function letraFrase(v) {
      return v + '. Letra ' + v + '.';
    },
    lOk: function lOk(w, L) {
      return cap(w) + '! Muito bem! ' + cap(w) + ' começa por {' + L + '}.';
    },
    lNo: function lNo(w, X) {
      return cap(w) + ' começa por {' + X + '}. Tenta outra.';
    },
    lAjuda: function lAjuda(L, a) {
      return 'Letra {' + L + '}. {' + L + '}, como em ' + a + '. Qual destes começa por {' + L + '}?';
    },
    lSem: function lSem(L) {
      return 'Qual destes começa pela letra {' + L + '}?';
    },
    lrOk: function lrOk(w, L) {
      return 'Muito bem! ' + cap(w) + ' começa por {' + L + '}.';
    },
    lrNo: function lrNo(x) {
      return 'Essa é a letra {' + x + '}. Tenta outra.';
    },
    lrPrompt: function lrPrompt(w) {
      return cap(w) + '. Por que letra começa ' + w + '?';
    },
    lAria: function lAria(x) {
      return 'letra ' + x;
    },
    dl1: function dl1(L) {
      return 'Esta é a letra {' + L + '}. Vamos procurar o que começa por {' + L + '}.';
    },
    dl2: function dl2(w, X) {
      return cap(w) + ' começa por {' + X + '}. Não é o que procuramos.';
    },
    dl3: function dl3(w, L) {
      return cap(w) + ' começa por {' + L + '}. Encontrámos!';
    },
    dl4: 'Às vezes aparece a imagem e escolhes tu a letra.',
    cOk: function cOk(n, o) {
      return 'Muito bem! ' + (n === 1 ? 'É ' : 'São ') + qt(n, o) + '.';
    },
    cNo: function cNo(x) {
      return 'Esse é o ' + NUM[x] + '. Conta outra vez, devagar.';
    },
    cPrompt: function cPrompt(o) {
      return (fem(o) ? 'Quantas ' : 'Quantos ') + objs[o][1] + ' há? Toca em cada ' + (fem(o) ? 'uma' : 'um') + ' para contar.';
    },
    dc1: function dc1(o) {
      return 'Vamos contar ' + (fem(o) ? 'as ' : 'os ') + objs[o][1] + '. Toca em cada ' + (fem(o) ? 'uma' : 'um') + ', devagar.';
    },
    dc2: function dc2(n, o) {
      return 'São ' + qt(n, o) + '.';
    },
    nqOk: function nqOk(n, o) {
      return 'Muito bem! ' + cap(qt(n, o)) + '.';
    },
    nqNo: function nqNo(k, n, o) {
      return 'Aí ' + (k === 1 ? 'está ' : 'estão ') + qt(k, o) + '. Procura ' + qt(n, o) + '.';
    },
    nqPrompt: function nqPrompt(n, o) {
      return 'Este é o ' + NUM[n] + '. Onde ' + (n === 1 ? 'está ' : 'estão ') + qt(n, o) + '?';
    },
    nOk: function nOk(n) {
      return 'Muito bem! Este é o ' + NUM[n] + '.';
    },
    nNo: function nNo(x, n) {
      return 'Esse é o ' + NUM[x] + '. Procura o ' + NUM[n] + '.';
    },
    nPrompt: function nPrompt(n) {
      return 'Onde está o ' + NUM[n] + '?';
    },
    dn1: function dn1(lo, hi) {
      return 'Estes são os números de ' + NUM[lo] + ' a ' + NUM[hi] + '.';
    },
    dn3: 'Cada número diz quantas coisas há.',
    sFim: function sFim(a, b, s) {
      return cap(NUM[a]) + ' mais ' + NUM[b] + ' são ' + NUM[s] + '.';
    },
    sNo: function sNo(x, o) {
      return 'Esse é o ' + NUM[x] + '. Toca em ' + (fem(o) ? 'todas' : 'todos') + ' para contar.';
    },
    sPrompt: function sPrompt(a, b, o) {
      return cap(qt(a, o)) + ' e mais ' + gw(b, fem(o)) + '. ' + (fem(o) ? 'Quantas' : 'Quantos') + ' são ao todo?';
    },
    ds1: function ds1(a, o) {
      return cap(qt(a, o)) + '.';
    },
    ds2: function ds2(b, o) {
      return 'E mais ' + gw(b, fem(o)) + '.';
    },
    ds3: function ds3(o) {
      return (fem(o) ? 'Quantas' : 'Quantos') + ' são ao todo? Vamos contar.';
    },
    mnOk: function mnOk(n, k, mais) {
      return 'Muito bem! O ' + NUM[n] + ' é ' + (mais ? 'maior' : 'menor') + ' do que o ' + NUM[k] + '.';
    },
    mnNo: function mnNo(x, mais) {
      return 'Esse é o ' + NUM[x] + '. Procura o ' + (mais ? 'maior' : 'menor') + '.';
    },
    mnPrompt: function mnPrompt(mais) {
      return 'Qual é o número ' + (mais ? 'maior' : 'menor') + '?';
    },
    mgOk: function mgOk(n, k, o, mais) {
      return 'Muito bem! ' + cap(qt(n, o)) + (n === 1 ? ' é ' : ' são ') + (mais ? 'mais' : 'menos') + ' do que ' + qt(k, o) + '.';
    },
    mgNo: function mgNo(k, o, mais) {
      return 'Aí há ' + qt(k, o) + '. Procura onde há ' + (mais ? 'mais' : 'menos') + '.';
    },
    mgPrompt: function mgPrompt(o, mais) {
      return 'Onde há ' + (mais ? 'mais' : 'menos') + ' ' + objs[o][1] + '?';
    },
    dm1: function dm1(hi) {
      return 'Os números crescem de um até ' + NUM[hi] + '.';
    },
    dm2: function dm2(a) {
      return 'Este é o ' + NUM[a] + '.';
    },
    dm3: function dm3(b, a) {
      return 'Este é o ' + NUM[b] + '. Vem depois do ' + NUM[a] + '.';
    },
    dm4: function dm4(b, a) {
      return 'O ' + NUM[b] + ' é maior do que o ' + NUM[a] + '. O ' + NUM[a] + ' é menor.';
    },
    dg1: function dg1(n, o) {
      return 'Aqui há ' + qt(n, o) + '.';
    },
    dg2: function dg2(b, a, o) {
      return cap(qt(b, o)) + ' são mais do que ' + qt(a, o) + '.';
    },
    dg3: function dg3(a, b, o) {
      return cap(qt(a, o)) + ' são menos do que ' + qt(b, o) + '.';
    },
    memPrompt: 'Encontra os pares iguais. Toca em duas cartas.',
    memFim: 'Encontraste todos os pares!',
    formasPrompt: function formasPrompt(a, n) {
      return 'Onde está ' + a + ' ' + n + '?';
    },
    formasRodado: 'Algumas formas podem estar rodadas ou em tamanhos diferentes.',
    formasOk: function formasOk(a, n) {
      return 'Muito bem! É ' + a + ' ' + n + '.';
    },
    formasNo: function formasNo(ax, x, a, n) {
      return 'Aí está ' + ax + ' ' + x + '. Procura ' + a + ' ' + n + '.';
    },
    palmasPrompt: function palmasPrompt(w) {
      return 'Quantas palmas tem ' + w.p + '?';
    },
    palmasOk: function palmasOk(w, n) {
      return cap(w.s.join('-')) + ': ' + PALN[n] + (n === 1 ? ' palma!' : ' palmas!');
    },
    palmasNo: function palmasNo(w) {
      return 'Ouve outra vez: ' + w.s.join('-') + '.';
    },
    palmasCmp: function palmasCmp(a, b) {
      return 'Qual tem mais sílabas: ' + a + ' ou ' + b + '?';
    },
    palmasCmpOk: function palmasCmpOk(w, n) {
      return cap(w.p) + ' tem ' + PALN[n] + (n === 1 ? ' palma' : ' palmas') + ': ' + w.s.join('-') + '!';
    },
    palmasCmpNo: function palmasCmpNo(w, n) {
      return cap(w.p) + ' tem ' + PALN[n] + (n === 1 ? ' palma' : ' palmas') + '. Procura a que tem mais.';
    },
    palmasCmpMenos: function palmasCmpMenos(a, b) {
      return 'Qual tem menos sílabas: ' + a + ' ou ' + b + '?';
    },
    palmasCmpMenosNo: function palmasCmpMenosNo(w, n) {
      return cap(w.p) + ' tem ' + PALN[n] + (n === 1 ? ' palma' : ' palmas') + '. Procura a que tem menos.';
    },
    somPrompt1: function somPrompt1(nomes, modelo) {
      return 'Ouve bem: ' + nomes.join(', ') + '. Qual começa como ' + modelo + '?';
    },
    somPrompt2: function somPrompt2(nomes, fala, modelo) {
      return 'Ouve bem: ' + nomes.join(', ') + '. Qual começa pelo som desta letra? ' + cap(fala) + ', como em ' + modelo + '.';
    },
    somOk: function somOk(w, l) {
      return cap(w) + ' começa por ' + l + '.';
    },
    somNo: function somNo(fala, modelo) {
      return 'Ouve outra vez: ' + fala + ', como em ' + modelo + '.';
    },
    rimaPrompt: function rimaPrompt(alvo, n) {
      return 'Qual rima com ' + alvo + '? ' + cap(n[0]) + ', ' + n[1] + ' ou ' + n[2] + '.';
    },
    rimaPromptLivre: function rimaPromptLivre(alvo) {
      return 'Qual rima com ' + alvo + '?';
    },
    rimaOk: function rimaOk(a, b, fim) {
      return cap(a) + ' e ' + b + ' rimam: os dois acabam em -' + fim + '.';
    },
    rimaNo: function rimaNo(alvo, n) {
      return 'Ouve outra vez: ' + cap(n[0]) + ', ' + n[1] + ' ou ' + n[2] + '. Qual rima com ' + alvo + '?';
    },
    rimaNoLivre: function rimaNoLivre(alvo) {
      return 'Ouve outra vez. Qual rima com ' + alvo + '?';
    },
    lerPrompt: 'Lê e escolhe a palavra que está na imagem.',
    lerPrompt1: function lerPrompt1(w) {
      return 'Lê e escolhe a palavra que está na imagem. ' + cap(w) + '.';
    },
    lerOk: function lerOk(w) {
      return 'Muito bem! ' + cap(w) + '.';
    },
    lerNo: function lerNo(s) {
      return 'Quase. Lê devagar: ' + s + '.';
    },
    pontPrompt: 'Quantos pontos? Olha bem.',
    pontOk: function pontOk(n, g) {
      return g.length > 1 ? cap(NUM[n]) + ' pontos: ' + NUM[g[0]] + ' e ' + NUM[g[1]] + '.' : cap(NUM[n]) + (n === 1 ? ' ponto.' : ' pontos.');
    },
    pontDica: function pontDica(n, g) {
      return g.length > 1 ? 'Olha para os grupos: ' + NUM[g[0]] + ' e mais ' + NUM[g[1]] + '.' : 'Olha bem para os pontos e conta devagar.';
    },
    faltaPrompt: function faltaPrompt(f) {
      return f + ' Qual falta?';
    },
    faltaOk: function faltaOk(n) {
      return 'Faltava o ' + NUM[n] + '.';
    },
    faltaDica: function faltaDica(a, b) {
      return 'O número que falta está entre ' + a + ' e ' + b + '.';
    },
    faltaNo: function faltaNo(f, a, b) {
      return 'Ouve outra vez: ' + f + ' O número que falta está entre o ' + NUM[a] + ' e o ' + NUM[b] + '.';
    },
    difPrompt: 'Qual é diferente? Olha bem para todos.',
    difOk: 'Muito bem! Esse é diferente.',
    difNo: 'Esse é igual aos outros. Procura o diferente.',
    coresPrompt: function coresPrompt(n) {
      return 'Onde está o ' + n + '?';
    },
    coresOk: function coresOk(n) {
      return 'Muito bem! É o ' + n + '.';
    },
    coresNo: function coresNo(x, n) {
      return 'Aí está o ' + x + '. Procura o ' + n + '.';
    },
    seqPrompt: 'Qual vem a seguir?',
    seqOk: 'Muito bem! É esse.',
    seqNo: 'Não é esse. Olha bem para a sequência.',
    sombraPrompt: 'Qual é a sombra certa?',
    sombraOk: 'Muito bem! É essa.',
    sombraNo: 'Essa não é a sombra. Olha bem.',
    vez: function vez(n, s) {
      return 'Vez ' + (s === 'f' ? 'da ' : 'do ') + n;
    },
    dueloVenceu: function dueloVenceu(n, s) {
      return (s === 'f' ? 'A ' : 'O ') + n + ' ganhou!';
    },
    dueloEmpate: 'Empate!'
  };
  var ui = {
    sub: APP_TAGLINE + '. Letras e números, dos 3 aos 7 anos: escolhe um jogo para começar.',
    jogosAria: 'Jogos',
    paisH: 'Para os pais',
    info1: 'Uma voz faz as perguntas e ajuda quando a criança erra. Cada sessão tem poucas rondas e dura uns minutos.',
    info2: 'Cada criança tem o seu nível e o seu progresso.',
    info4: 'Em cada jogo, o botão da lâmpada mostra uma demonstração curta, adaptada ao nível da criança.',
    info5: 'Durante o jogo, as bolinhas por baixo do nome mostram o nível. Mantém-nas premidas para o mudar.',
    info6: 'No painel dos pais mudas os nomes, a dificuldade de cada jogo, as letras em jogo e a forma como a voz diz cada letra.',
    info7: 'O jogo existe em português e em inglês. Cada idioma tem as suas palavras e guarda o seu próprio progresso.',
    semvoz: 'Sem som? Este aparelho pode não ter voz em português. Um adulto pode ler as frases que aparecem no ecrã.',
    configAria: 'Definições (para adultos)',
    contaTitulo: 'Só para adultos',
    contaPergunta: function contaPergunta(a, b) {
      return 'Para entrar, resolve: ' + a + ' × ' + b;
    },
    contaRespRot: 'Resposta',
    contaEntrar: 'Entrar',
    contaCancelar: 'Cancelar',
    contaErrada: 'Tenta outra vez.',
    quemH: 'Quem vai jogar?',
    voltar: 'Voltar ao início',
    casaAria: 'Voltar aos jogos',
    comoJogar: 'Ver como se joga',
    repetirAria: 'Ouvir outra vez a pergunta',
    repetir: 'Ouvir outra vez',
    difCarta: function difCarta(n) {
      return 'cartão ' + n;
    },
    outra: 'Jogar outra vez',
    outroJogo: 'Escolher outro jogo',
    trocar: 'Trocar de jogador',
    demoFechar: 'Voltar ao jogo',
    nivelH: 'Nível de dificuldade',
    fechar: 'Fechar',
    jogadoresH: 'Jogadores de sistema',
    jogadoresP: 'Até 4 jogadores guardados. Toca no animal para o trocar. Ao abrir um jogo podes escolher estes ou escrever outros até 10; quem não está guardado aqui só joga nessa sessão.',
    addJog: 'Adicionar jogador',
    difH: 'Dificuldade',
    difP: 'Em automático, o nível sobe após 3 respostas certas à primeira e desce após 2 rondas com erro. Podes fixar um nível por jogo e por jogador.',
    letrasH: 'Letras em jogo na Caça às Letras',
    letrasP: 'Toca para ligar ou desligar. As barras mostram o domínio de cada jogador nessa letra. As letras mais fracas aparecem mais vezes.',
    vozH: 'Voz das letras',
    vozP: 'A voz muda de aparelho para aparelho. Toca numa letra para ouvir como é dita aqui. Se soar mal, escolhe outra forma ou escreve a tua. A escolha fica guardada só neste aparelho.',
    vozDica: 'Ainda não tocaste em nenhuma letra.',
    audioH: 'Áudio',
    audioP: 'A biblioteca usa vozes gravadas em português de Portugal; a voz do aparelho usa a voz instalada no telemóvel ou no computador.',
    audioLib: 'Áudio da biblioteca',
    audioTts: 'Voz do aparelho (TTS)',
    velAria: 'Velocidade da fala',
    velNormal: 'Normal',
    velDevagar: 'Devagar',
    mudo: 'Silenciar',
    mudoAria: 'Silenciar o som e a voz',
    mudoJogoAria: 'Silenciar o som e a voz',
    langH: 'Idioma',
    langP: 'Muda a língua dos jogos e dos textos. Fica guardado neste aparelho.',
    rondasH: 'Rondas por sessão',
    apagar: 'Apagar progresso',
    apagarConf: 'Confirmar: apagar tudo?',
    syncAparelho: 'As definições e o progresso ficam guardados neste aparelho.',
    jogador: function jogador(n) {
      return 'Jogador ' + n;
    },
    trocaAnimal: function trocaAnimal(n) {
      return 'Trocar o animal do jogador ' + n;
    },
    nomeAria: function nomeAria(n) {
      return 'Nome do jogador ' + n;
    },
    sexoH: 'Menino ou menina',
    sexoM: 'Menino',
    sexoF: 'Menina',
    sexoAria: function sexoAria(n) {
      return 'Menino ou menina: jogador ' + n;
    },
    onbTitulo: 'Olá! Sou o Sabichão',
    onbSub: 'Escolhe um jogo e diz-me quem vai jogar. Não é preciso conta e nada sai deste aparelho.',
    onbComecar: 'Começar',
    onbPronto: 'Está tudo pronto! Bons jogos.',
    faixa1: '3 a 4 anos',
    faixa2: '5 a 6 anos',
    faixa3: '7 anos ou mais',
    faixaDe: function faixaDe(n) {
      return 'Idade de ' + n;
    },
    pickNome: 'Nome do jogador',
    pickNomeAria: 'Nome do novo jogador',
    soloAdd: 'Adicionar e jogar',
    soloSub: 'Escolhe um jogador ou cria um novo.',
    marcaSistema: 'guardado',
    marcaExtra: 'extra',
    elencoConta: function elencoConta(n, t) {
      return n + ' de ' + t + ' jogadores';
    },
    elencoLimite: 'Já estão 10 jogadores nesta sessão. Para escolher outro nome, volta ao início e entra noutra vez no jogo.',
    dueloOutra: 'Jogar outra vez',
    companhiaHist: function companhiaHist(jogo, pares) {
      return 'Último jogo com companhia: ' + jogo + ' — ' + pares.join(', ') + '.';
    },
    companhiaSem: 'Ainda não houve nenhum jogo com companhia.',
    faixaH: 'Idade das crianças',
    faixaP: 'Cada criança tem a sua idade. Muda o ponto de partida da dificuldade; cada jogo continua a subir e a descer sozinho.',
    duelFaltam: 'Para jogar com companhia são precisos pelo menos dois jogadores. Escreve o nome de outro jogador e toca em «Adicionar jogador».',
    modoH: 'Quantos jogadores?',
    modo1: '1 jogador',
    modo1P: 'Só um — joga sozinho',
    modo2: '2 jogadores',
    modo2P: 'Um contra o outro',
    modo3: '3 jogadores',
    modo3P: 'Cada um por si',
    modo4: '4 jogadores',
    modo4P: 'Grupo cheio',
    quemSoH: 'Quem joga sozinho?',
    compH: 'Quem joga?',
    compSub: function compSub(n) {
      return 'Escolhe ' + n + ' jogadores.';
    },
    compComecar: 'Começar',
    compMin: function compMin(n) {
      return 'É preciso escolher exatamente ' + n + ' jogadores.';
    },
    compMax: function compMax(n) {
      return 'No máximo ' + n + ' jogadores.';
    },
    compSel: function compSel(n) {
      return n === 1 ? '1 jogador escolhido' : n + ' jogadores escolhidos';
    },
    compEscolha: function compEscolha(k, n) {
      return 'Escolhidos: ' + k + ' de ' + n;
    },
    compFaltam: function compFaltam(n) {
      return 'Faltam jogadores para ' + n + '. Escreve o nome de um jogador novo e toca em «Adicionar jogador».';
    },
    voltarBtn: 'Voltar',
    nivelAtual: function nivelAtual(L, mx) {
      return 'Nível ' + L + ' de ' + mx;
    },
    tvDica: 'Usa as setas do comando para escolher, OK para entrar e Voltar para sair.',
    remover: 'Remover',
    removerConf: 'Confirmar: remover?',
    auto: function auto(n) {
      return 'Automático (agora no nível ' + n + ')';
    },
    sempre: function sempre(n) {
      return 'Sempre no nível ' + n;
    },
    letraAria: function letraAria(L) {
      return 'Letra ' + L;
    },
    min3: 'Mantém pelo menos 3 letras em jogo.',
    ouvirLetra: function ouvirLetra(L) {
      return 'Ouvir a letra ' + L;
    },
    ditaComo: function ditaComo(L) {
      return 'Letra ' + L + ', dita como:';
    },
    outraForma: 'outra forma',
    outraFormaAria: function outraFormaAria(L) {
      return 'Escrever outra forma de dizer a letra ' + L;
    },
    nivelAria: function nivelAria(L, mx) {
      return 'Nível ' + L + ' de ' + mx + '. Pais: manter premido para mudar.';
    },
    modoFixo: 'Nível fixo: não muda sozinho. Para voltar ao automático, usa o painel dos pais no ecrã inicial.',
    modoAuto: 'Modo automático: a partir do nível que escolheres, continua a subir e a descer sozinho.',
    memBaixo: 'carta virada para baixo',
    memPar: 'par encontrado',
    memVolta: 'Não é par. As cartas voltam a virar.',
    palma: function palma(n) {
      return n === 1 ? '1 palma' : n + ' palmas';
    },
    lerImagem: 'Imagem para ler',
    outraLingua: 'English',
    outraLinguaAria: 'English — mudar para inglês',
    outraBandeira: 'b-en',
    idiomaAria: 'Idioma',
    rankAria: 'Ver o ranking',
    rankH: 'Ranking',
    rankJogoRot: 'Jogo',
    rankGeral: 'Geral',
    rankCarregando: 'A carregar…',
    rankVazio: 'Ainda não há pontuações.',
    rankErro: 'Sem ligação. Tenta outra vez.',
    rankRetry: 'Tentar outra vez',
    rankNivel: function rankNivel(x, y) {
      return 'Nível ' + x + ' de ' + y;
    },
    rankPontos: function rankPontos(x) {
      return x === 1 ? '1 ponto' : x + ' pontos';
    },
    contaH: 'Conta online',
    contaP: 'Cada criança pode ter uma conta online para as pontuações aparecerem no ranking. Guarda só o nome de jogador, o PIN e as pontuações — nada de emails nem dados pessoais. O jogo continua a funcionar sem conta.',
    contaSem: 'sem conta',
    contaTem: function contaTem(n) {
      return 'conta: ' + n;
    },
    contaCriar: 'Criar conta',
    contaLogin: 'Entrar',
    contaSair: 'Sair',
    contaApagar: 'Apagar conta',
    contaApagarConf: 'Confirmar: apagar conta?',
    contaCriarOk: 'Criar',
    contaTituloCriar: 'Criar conta de jogador',
    contaTituloEntrar: 'Entrar numa conta',
    contaNomeRot: 'Nome de jogador',
    contaPinRot: 'PIN (4 números)',
    contaPin2Rot: 'Repetir o PIN',
    contaQuem: function contaQuem(n) {
      return 'Jogador: ' + n;
    },
    contaErroNome: 'O nome tem de ter 3 a 12 caracteres.',
    contaErroNomeExiste: 'Esse nome já existe. Escolhe outro.',
    contaErroNomeProibido: 'Esse nome não pode ser usado.',
    contaErroPinFormato: 'O PIN tem de ter 4 números.',
    contaErroPins: 'Os PIN não são iguais.',
    contaErroPin: 'PIN errado.',
    contaErroBloqueado: function contaErroBloqueado(s) {
      return 'Demasiadas tentativas. Espera ' + s + ' s.';
    },
    contaErroSessao: 'A sessão terminou. Entra outra vez.',
    contaErroSemLigacao: 'Sem ligação à internet. Tenta outra vez.',
    contaErroServidor: 'Não foi possível. Tenta outra vez.'
  };
  var jogos = {
    letras: {
      nome: 'Caça às Letras',
      niveis: ['2 imagens, com palavra de ajuda', '3 imagens, com palavra de ajuda', '4 imagens, sem ajuda', 'Também da imagem para a letra', 'Cinco imagens, com letras que se confundem']
    },
    juntar: {
      nome: 'Juntar Letras',
      niveis: ['Sílabas: juntar 2 letras', 'Sílabas: escolher 2 letras entre 4', 'Palavras com 2 sílabas', 'Palavras com 3 sílabas', 'Palavras letra a letra']
    },
    contar: {
      nome: 'Contar',
      niveis: ['Contar até 5', 'Contar até 10', 'Contar de 6 a 20', 'Contar até 20, com quatro opções']
    },
    numeros: {
      nome: 'Encontrar Números',
      niveis: ['Ouvir e encontrar, de 1 a 5', 'Ouvir e encontrar, de 1 a 10', 'Do número para a quantidade, até 10', 'Ouvir e encontrar, de 11 a 20', 'Do número para a quantidade, até 20']
    },
    mais: {
      nome: 'Mais ou Menos',
      niveis: ['Onde há mais, até 5', 'Onde há mais ou menos, até 10', 'Número maior ou menor, até 10', 'Número maior ou menor, até 20', 'Números até 20, um a um']
    },
    somar: {
      nome: 'Somar',
      niveis: ['Mais um, até 5', 'Somas até 5', 'Somas de 6 a 10', 'Somas de 11 a 18']
    },
    memoria: {
      nome: 'Memória',
      niveis: ['4 pares', '6 pares', '8 pares', '9 pares', '10 pares']
    },
    formas: {
      nome: 'Formas',
      niveis: ['Círculo, quadrado e triângulo', 'Juntam-se o retângulo e a estrela', 'Rodadas, tamanhos diferentes e uma só cor', 'Chegam o losango, o pentágono, o hexágono e o oval', 'Cinco opções e as formas mais parecidas']
    },
    palmas: {
      nome: 'Bater Palmas',
      niveis: ['Palavras de 1 e 2 sílabas', 'Palavras de 3 sílabas', 'Palavras de 4 sílabas', '1 a 4 sílabas e «qual tem mais?»', 'Qual tem menos sílabas?']
    },
    comeca: {
      nome: 'Começa Por…',
      niveis: ['Qual começa como…? 3 imagens, sem letra', 'A letra aparece e ouve-se o som', '4 imagens, mais sons: j, ch, c, g', '5 imagens e todos os sons']
    },
    rimar: {
      nome: 'Rimar',
      niveis: ['Rimas claras e palavras conhecidas', 'Distratores que começam pelo mesmo som', 'Rimas de duas sílabas', 'Quatro opções e a voz só diz a palavra', 'Quatro opções, com os distratores do mesmo som']
    },
    ler: {
      nome: 'Lê e Escolhe',
      niveis: ['2 palavras muito diferentes, com a palavra dita', '3 palavras, sem ouvir a palavra', 'Pares mínimos: gato, pato, rato', 'Palavras com dígrafos e 5–6 letras', 'Palavras compridas: 4 opções e dígrafos']
    },
    pontinhos: {
      nome: 'Pontinhos',
      niveis: ['1 a 3 pontos', '1 a 5 pontos, em dado', '1 a 6 pontos, em dado', '5 a 10 pontos, em ten-frame']
    },
    falta: {
      nome: 'Qual Falta?',
      niveis: ['1 a 5, a contar para a frente', '1 a 10, a contar para a frente', '1 a 20, a contar para a frente', 'Contagem para trás, de 10 a 1', 'Saltos de 2, 5 e 10, até 50']
    },
    diferente: {
      nome: 'Qual é diferente?',
      niveis: ['4 cartões, um diferente', '6 cartões, um diferente', '6 cartões, diferenças pequenas', '9 cartões, diferenças pequenas', '12 cartões, diferenças pequenas']
    },
    cores: {
      nome: 'Cores',
      niveis: ['3 cores', '4 cores', '6 cores', '8 cores', '8 cores, cinco opções']
    },
    sequencia: {
      nome: 'Qual vem a seguir?',
      niveis: ['A, B, A, B…', 'Padrão mais comprido', 'A, A, B, A, A, B…', 'Três símbolos: A, B, C…', 'A, A, B, B…']
    },
    sombra: {
      nome: 'Sombras',
      niveis: ['3 opções', '4 opções', '4 opções e a sombra rodada', '5 opções e a sombra rodada', '5 opções e a sombra muito rodada']
    }
  };
  return {
    id: 'pt',
    html: 'pt-PT',
    fala: 'pt-PT',
    vozes: [/^pt[-_]PT/i, /^pt/i],
    vkey: 'sabichao-voz-v1',
    W: W,
    BANK: Object.keys(W),
    NAMES: NAMES,
    ALT: ALT,
    NUM: NUM,
    conf: {},
    letras0: ['A', 'E', 'I', 'O', 'U', 'M', 'P', 'B'],
    MEM: MEMPT,
    MEMPARS: MEMPARS,
    FORM: FORM,
    PAL: PAL,
    PALN: PALN,
    CMP5: [[0, 5], [5, 11], [11, 17], [8, 17], [2, 13], [13, 19], [4, 9], [9, 16], [16, 22], [3, 12], [12, 18], [10, 21]],
    CORES: CORES_JOGO.map(function (c) {
      return [c[0], c[1], c[3], c[4], c[5]];
    }),
    SOM: SOM,
    RIM: RIM,
    LER: LER,
    obj1: function obj1(o) {
      return objs[o][0];
    },
    qt: qt,
    juntar: juntar,
    m: m,
    ui: ui,
    jogos: jogos
  };
}
function packEN() {
  var W = {
    A: [['apple', '🍎'], ['ant', '🐜'], ['avocado', '🥑'], ['anchor', '⚓'], ['axe', '🪓']],
    B: [['ball', '⚽'], ['banana', '🍌'], ['boat', '⛵'], ['butterfly', '🦋'], ['bear', '🐻'], ['bee', '🐝'], ['bus', '🚌'], ['bike', '🚲'], ['balloon', '🎈'], ['bed', '🛏️'], ['book', '📖'], ['bird', '🐦'], ['baby', '👶'], ['bread', '🍞'], ['bell', '🔔']],
    C: [['cat', '🐱'], ['car', '🚗'], ['cow', '🐮'], ['cake', '🎂'], ['carrot', '🥕'], ['corn', '🌽'], ['crown', '👑'], ['candle', '🕯️'], ['clock', '⏰'], ['cloud', '☁️'], ['crab', '🦀'], ['camel', '🐫'], ['cookie', '🍪'], ['castle', '🏰']],
    D: [['dog', '🐶'], ['duck', '🦆'], ['dice', '🎲'], ['dinosaur', '🦕'], ['dragon', '🐉'], ['diamond', '💎'], ['dolphin', '🐬'], ['drum', '🥁'], ['door', '🚪'], ['donut', '🍩'], ['dress', '👗']],
    E: [['egg', '🥚'], ['elephant', '🐘'], ['envelope', '✉️'], ['eagle', '🦅'], ['ear', '👂']],
    F: [['fish', '🐟'], ['flower', '🌸'], ['fire', '🔥'], ['fox', '🦊'], ['frog', '🐸'], ['foot', '🦶'], ['fairy', '🧚'], ['fries', '🍟']],
    G: [['goat', '🐐'], ['gorilla', '🦍'], ['guitar', '🎸'], ['grapes', '🍇'], ['ghost', '👻'], ['glasses', '👓'], ['glove', '🧤']],
    H: [['horse', '🐴'], ['house', '🏠'], ['heart', '❤️'], ['hand', '✋'], ['hammer', '🔨'], ['honey', '🍯'], ['helicopter', '🚁'], ['hat', '🎩']],
    I: [['ice cream', '🍦'], ['island', '🏝️'], ['ice', '🧊']],
    J: [['juice', '🧃'], ['jeans', '👖'], ['jacket', '🧥']],
    K: [['key', '🔑'], ['koala', '🐨'], ['kangaroo', '🦘'], ['kiwi', '🥝'], ['kite', '🪁']],
    L: [['lion', '🦁'], ['lemon', '🍋'], ['leaf', '🍃'], ['lock', '🔒'], ['leg', '🦵'], ['lizard', '🦎'], ['lollipop', '🍭']],
    M: [['monkey', '🐵'], ['moon', '🌙'], ['mouse', '🐭'], ['milk', '🥛'], ['mushroom', '🍄'], ['mountain', '⛰️'], ['map', '🗺️'], ['mango', '🥭'], ['mouth', '👄']],
    N: [['nose', '👃'], ['night', '🌃'], ['nine', '9️⃣'], ['newspaper', '📰'], ['notebook', '📓']],
    O: [['octopus', '🐙'], ['orange', '🍊'], ['owl', '🦉'], ['onion', '🧅']],
    P: [['pig', '🐷'], ['penguin', '🐧'], ['pizza', '🍕'], ['pear', '🍐'], ['panda', '🐼'], ['pencil', '✏️'], ['pumpkin', '🎃'], ['pineapple', '🍍'], ['parrot', '🦜'], ['popcorn', '🍿'], ['piano', '🎹']],
    R: [['rabbit', '🐰'], ['robot', '🤖'], ['rainbow', '🌈'], ['rocket', '🚀'], ['rose', '🌹'], ['ring', '💍'], ['rain', '🌧️'], ['ruler', '📏'], ['radio', '📻']],
    S: [['sun', '☀️'], ['snake', '🐍'], ['star', '⭐'], ['sock', '🧦'], ['spider', '🕷️'], ['snail', '🐌'], ['sandwich', '🥪'], ['scissors', '✂️'], ['strawberry', '🍓'], ['snowman', '⛄'], ['spoon', '🥄']],
    T: [['tiger', '🐯'], ['turtle', '🐢'], ['tomato', '🍅'], ['train', '🚂'], ['tree', '🌳'], ['tractor', '🚜'], ['tooth', '🦷'], ['tent', '⛺'], ['taxi', '🚕'], ['trumpet', '🎺']],
    U: [['umbrella', '☂️'], ['unicorn', '🦄'], ['up', '⬆️']],
    V: [['violin', '🎻'], ['volcano', '🌋'], ['van', '🚐'], ['volleyball', '🏐'], ['vampire', '🧛']],
    W: [['watch', '⌚'], ['wolf', '🐺'], ['watermelon', '🍉'], ['wave', '🌊'], ['web', '🕸️'], ['window', '🪟'], ['waffle', '🧇']],
    Y: [['yo-yo', '🪀'], ['yarn', '🧶'], ['yellow', '🟡']],
    Z: [['zebra', '🦓'], ['zero', '0️⃣'], ['zombie', '🧟']]
  };
  var ALT = {
    A: ['A', 'ay', 'eh'],
    B: ['B', 'bee'],
    C: ['C', 'see'],
    D: ['D', 'dee'],
    E: ['E', 'ee'],
    F: ['F', 'eff'],
    G: ['G', 'gee'],
    H: ['H', 'aitch'],
    I: ['I', 'eye'],
    J: ['J', 'jay'],
    K: ['K', 'kay'],
    L: ['L', 'ell'],
    M: ['M', 'em'],
    N: ['N', 'en'],
    O: ['O', 'oh'],
    P: ['P', 'pee'],
    Q: ['Q', 'cue'],
    R: ['R', 'ar'],
    S: ['S', 'ess'],
    T: ['T', 'tee'],
    U: ['U', 'you'],
    V: ['V', 'vee'],
    W: ['W', 'double you'],
    X: ['X', 'ex'],
    Y: ['Y', 'why'],
    Z: ['Z', 'zed', 'zee']
  };
  var NAMES = {};
  Object.keys(ALT).forEach(function (k) {
    return NAMES[k] = k;
  });
  var NUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty', 'twenty-one', 'twenty-two', 'twenty-three', 'twenty-four', 'twenty-five', 'twenty-six', 'twenty-seven', 'twenty-eight', 'twenty-nine', 'thirty', 'thirty-one', 'thirty-two', 'thirty-three', 'thirty-four', 'thirty-five', 'thirty-six', 'thirty-seven', 'thirty-eight', 'thirty-nine', 'forty', 'forty-one', 'forty-two', 'forty-three', 'forty-four', 'forty-five', 'forty-six', 'forty-seven', 'forty-eight', 'forty-nine', 'fifty'];
  var uk = function uk() {
    return !/[-_](US|CA)$/i.test(voice && voice.lang || navigator.language || 'en-GB');
  };
  var objs = {
    'd-maca': ['apple', 'apples'],
    'd-bola': ['ball', 'balls'],
    'd-peixe': ['fish', 'fish'],
    'd-estrela': ['star', 'stars'],
    'd-carro': ['car', 'cars'],
    'd-banana': ['banana', 'bananas'],
    'd-pato': ['duck', 'ducks'],
    'd-flor': ['flower', 'flowers'],
    'd-balao': ['balloon', 'balloons'],
    'd-morango': ['strawberry', 'strawberries']
  };
  var ob = function ob(o) {
    return o === 'd-joaninha' ? uk() ? ['ladybird', 'ladybirds'] : ['ladybug', 'ladybugs'] : objs[o];
  };
  var FORM = [['circulo', 'circle', 'the', '#FFD479'], ['quadrado', 'square', 'the', '#2EC4B6'], ['triangulo', 'triangle', 'the', '#FF8A6B'], ['retangulo', 'rectangle', 'the', '#8FD8FF'], ['estrela', 'star', 'the', '#C4A7FF'], ['losango', 'diamond', 'the', '#7BE3A6'], ['pentagono', 'pentagon', 'the', '#FFB86B'], ['hexagono', 'hexagon', 'the', '#FF9ECF'], ['oval', 'oval', 'the', '#9BD1FF']];
  var PAL = [{
    p: 'sun',
    e: '☀️',
    s: ['sun']
  }, {
    p: 'cat',
    e: '🐱',
    s: ['cat']
  }, {
    p: 'dog',
    e: '🐶',
    s: ['dog']
  }, {
    p: 'bread',
    e: '🍞',
    s: ['bread']
  }, {
    p: 'fish',
    e: '🐟',
    s: ['fish']
  }, {
    p: 'apple',
    e: '🍎',
    s: ['ap', 'ple']
  }, {
    p: 'rabbit',
    e: '🐰',
    s: ['rab', 'bit']
  }, {
    p: 'monkey',
    e: '🐵',
    s: ['mon', 'key']
  }, {
    p: 'pencil',
    e: '✏️',
    s: ['pen', 'cil']
  }, {
    p: 'tiger',
    e: '🐯',
    s: ['ti', 'ger']
  }, {
    p: 'window',
    e: '🪟',
    s: ['win', 'dow']
  }, {
    p: 'banana',
    e: '🍌',
    s: ['ba', 'na', 'na']
  }, {
    p: 'elephant',
    e: '🐘',
    s: ['el', 'e', 'phant']
  }, {
    p: 'butterfly',
    e: '🦋',
    s: ['but', 'ter', 'fly']
  }, {
    p: 'bicycle',
    e: '🚲',
    s: ['bi', 'cy', 'cle']
  }, {
    p: 'tomato',
    e: '🍅',
    s: ['to', 'ma', 'to']
  }, {
    p: 'dinosaur',
    e: '🦕',
    s: ['di', 'no', 'saur']
  }, {
    p: 'caterpillar',
    e: '🐛',
    s: ['cat', 'er', 'pil', 'lar']
  }, {
    p: 'helicopter',
    e: '🚁',
    s: ['hel', 'i', 'cop', 'ter']
  }, {
    p: 'watermelon',
    e: '🍉',
    s: ['wa', 'ter', 'mel', 'on']
  }, {
    p: 'alligator',
    e: '🐊',
    s: ['al', 'li', 'ga', 'tor']
  }, {
    p: 'avocado',
    e: '🥑',
    s: ['av', 'o', 'ca', 'do']
  }, {
    p: 'television',
    e: '📺',
    s: ['tel', 'e', 'vi', 'sion']
  }];
  var PALN = ['', 'one', 'two', 'three', 'four'];
  var SOM = [{
    l: 'm',
    fala: 'mmm',
    pal: [['monkey', '🐵'], ['moon', '🌙'], ['milk', '🥛'], ['mouse', '🐭'], ['mango', '🥭']]
  }, {
    l: 's',
    fala: 'sss',
    pal: [['sun', '☀️'], ['sock', '🧦'], ['soap', '🧼'], ['sandwich', '🥪'], ['snake', '🐍']]
  }, {
    l: 'f',
    fala: 'fff',
    pal: [['fish', '🐟'], ['frog', '🐸'], ['flower', '🌸'], ['fire', '🔥'], ['fox', '🦊']]
  }, {
    l: 'l',
    fala: 'lll',
    pal: [['lion', '🦁'], ['leaf', '🍃'], ['lamp', '💡'], ['lemon', '🍋'], ['lock', '🔒']]
  }, {
    l: 'v',
    fala: 'vvv',
    pal: [['van', '🚐'], ['violin', '🎻'], ['vase', '🏺'], ['vest', '🦺']]
  }, {
    l: 'r',
    fala: 'rrr',
    pal: [['rabbit', '🐰'], ['rain', '🌧️'], ['ring', '💍'], ['robot', '🤖'], ['rocket', '🚀']]
  }, {
    l: 'b',
    fala: 'buh',
    pal: [['ball', '⚽'], ['banana', '🍌'], ['bus', '🚌'], ['bear', '🐻'], ['boat', '⛵']]
  }, {
    l: 'd',
    fala: 'duh',
    pal: [['dog', '🐶'], ['duck', '🦆'], ['drum', '🥁'], ['door', '🚪'], ['dinosaur', '🦕']]
  }, {
    l: 'p',
    fala: 'puh',
    pal: [['pig', '🐷'], ['pen', '🖊️'], ['pizza', '🍕'], ['pear', '🍐'], ['pencil', '✏️']]
  }, {
    l: 't',
    fala: 'tuh',
    pal: [['tiger', '🐯'], ['turtle', '🐢'], ['train', '🚂'], ['tree', '🌳'], ['tomato', '🍅']]
  }, {
    l: 'g',
    fala: 'guh',
    pal: [['goat', '🐐'], ['grapes', '🍇'], ['guitar', '🎸'], ['gift', '🎁']]
  }, {
    l: 'k',
    fala: 'kuh',
    pal: [['kite', '🪁'], ['key', '🔑'], ['king', '🤴'], ['kiwi', '🥝'], ['kangaroo', '🦘']]
  }, {
    l: 'j',
    fala: 'juh',
    pal: [['juice', '🧃'], ['jacket', '🧥'], ['jaguar', '🐆'], ['jeep', '🚙']]
  }, {
    l: 'ch',
    fala: 'chuh',
    pal: [['cheese', '🧀'], ['chair', '🪑'], ['cherry', '🍒'], ['chick', '🐤']]
  }, {
    l: 'sh',
    fala: 'shh',
    pal: [['ship', '🚢'], ['shoe', '👟'], ['sheep', '🐑'], ['shark', '🦈'], ['shell', '🐚']]
  }];
  var RIM = [{
    n: 1,
    p: 'cat',
    e: '🐱',
    fim: 'at',
    ok: ['hat', '🎩'],
    no: [['dog', '🐶'], ['fish', '🐟']],
    mesmo: [['cow', '🐮'], ['cake', '🎂']]
  }, {
    n: 1,
    p: 'hat',
    e: '🎩',
    fim: 'at',
    ok: ['cat', '🐱'],
    no: [['sun', '☀️'], ['fish', '🐟']],
    mesmo: [['house', '🏠'], ['horse', '🐴']]
  }, {
    n: 1,
    p: 'dog',
    e: '🐶',
    fim: 'og',
    ok: ['frog', '🐸'],
    no: [['star', '⭐'], ['bee', '🐝']],
    mesmo: [['door', '🚪'], ['duck', '🦆']]
  }, {
    n: 1,
    p: 'frog',
    e: '🐸',
    fim: 'og',
    ok: ['dog', '🐶'],
    no: [['cake', '🎂'], ['moon', '🌙']],
    mesmo: [['fish', '🐟'], ['flower', '🌸']]
  }, {
    n: 1,
    p: 'cake',
    e: '🎂',
    fim: 'ake',
    ok: ['snake', '🐍'],
    no: [['dog', '🐶'], ['star', '⭐']],
    mesmo: [['car', '🚗'], ['cat', '🐱']]
  }, {
    n: 1,
    p: 'snake',
    e: '🐍',
    fim: 'ake',
    ok: ['cake', '🎂'],
    no: [['moon', '🌙'], ['fish', '🐟']],
    mesmo: [['star', '⭐'], ['sun', '☀️']]
  }, {
    n: 1,
    p: 'bee',
    e: '🐝',
    fim: 'ee',
    ok: ['tree', '🌳'],
    no: [['dog', '🐶'], ['car', '🚗']],
    mesmo: [['bear', '🐻'], ['ball', '⚽']]
  }, {
    n: 1,
    p: 'tree',
    e: '🌳',
    fim: 'ee',
    ok: ['bee', '🐝'],
    no: [['fish', '🐟'], ['moon', '🌙']],
    mesmo: [['train', '🚂'], ['tiger', '🐯']]
  }, {
    n: 1,
    p: 'moon',
    e: '🌙',
    fim: 'oon',
    ok: ['spoon', '🥄'],
    no: [['star', '⭐'], ['hat', '🎩']],
    mesmo: [['mouse', '🐭'], ['monkey', '🐵']]
  }, {
    n: 1,
    p: 'spoon',
    e: '🥄',
    fim: 'oon',
    ok: ['moon', '🌙'],
    no: [['dog', '🐶'], ['tree', '🌳']],
    mesmo: [['star', '⭐'], ['snake', '🐍']]
  }, {
    n: 1,
    p: 'star',
    e: '⭐',
    fim: 'ar',
    ok: ['car', '🚗'],
    no: [['fish', '🐟'], ['tree', '🌳']],
    mesmo: [['snake', '🐍'], ['spoon', '🥄']]
  }, {
    n: 1,
    p: 'car',
    e: '🚗',
    fim: 'ar',
    ok: ['star', '⭐'],
    no: [['dog', '🐶'], ['bee', '🐝']],
    mesmo: [['cake', '🎂'], ['cow', '🐮']]
  }, {
    n: 1,
    p: 'fish',
    e: '🐟',
    fim: 'ish',
    ok: ['dish', '🍽️'],
    no: [['dog', '🐶'], ['tree', '🌳']],
    mesmo: [['flower', '🌸'], ['frog', '🐸']]
  }, {
    n: 1,
    p: 'dish',
    e: '🍽️',
    fim: 'ish',
    ok: ['fish', '🐟'],
    no: [['star', '⭐'], ['moon', '🌙']],
    mesmo: [['dog', '🐶'], ['duck', '🦆']]
  }, {
    n: 1,
    p: 'bear',
    e: '🐻',
    fim: 'air',
    ok: ['chair', '🪑'],
    no: [['fish', '🐟'], ['star', '⭐']],
    mesmo: [['ball', '⚽'], ['bee', '🐝']]
  }, {
    n: 1,
    p: 'chair',
    e: '🪑',
    fim: 'air',
    ok: ['bear', '🐻'],
    no: [['moon', '🌙'], ['car', '🚗']],
    mesmo: [['cheese', '🧀'], ['cherry', '🍒']]
  }, {
    n: 1,
    p: 'mouse',
    e: '🐭',
    fim: 'ouse',
    ok: ['house', '🏠'],
    no: [['star', '⭐'], ['tree', '🌳']],
    mesmo: [['moon', '🌙'], ['monkey', '🐵']]
  }, {
    n: 1,
    p: 'house',
    e: '🏠',
    fim: 'ouse',
    ok: ['mouse', '🐭'],
    no: [['fish', '🐟'], ['cake', '🎂']],
    mesmo: [['hat', '🎩'], ['horse', '🐴']]
  }, {
    n: 1,
    p: 'goat',
    e: '🐐',
    fim: 'oat',
    ok: ['boat', '⛵'],
    no: [['fish', '🐟'], ['moon', '🌙']],
    mesmo: [['grapes', '🍇'], ['guitar', '🎸']]
  }, {
    n: 1,
    p: 'boat',
    e: '⛵',
    fim: 'oat',
    ok: ['goat', '🐐'],
    no: [['star', '⭐'], ['bee', '🐝']],
    mesmo: [['bear', '🐻'], ['ball', '⚽']]
  }, {
    n: 3,
    p: 'flower',
    e: '🌸',
    fim: 'ower',
    ok: ['shower', '🚿'],
    no: [['dog', '🐶'], ['star', '⭐']],
    mesmo: [['fish', '🐟'], ['frog', '🐸']]
  }, {
    n: 3,
    p: 'shower',
    e: '🚿',
    fim: 'ower',
    ok: ['flower', '🌸'],
    no: [['cake', '🎂'], ['moon', '🌙']],
    mesmo: [['shoe', '👟'], ['sheep', '🐑']]
  }, {
    n: 3,
    p: 'carrot',
    e: '🥕',
    fim: 'arrot',
    ok: ['parrot', '🦜'],
    no: [['dog', '🐶'], ['bee', '🐝']],
    mesmo: [['cake', '🎂'], ['cat', '🐱']]
  }, {
    n: 3,
    p: 'parrot',
    e: '🦜',
    fim: 'arrot',
    ok: ['carrot', '🥕'],
    no: [['star', '⭐'], ['fish', '🐟']],
    mesmo: [['panda', '🐼'], ['pear', '🍐']]
  }, {
    n: 3,
    p: 'wizard',
    e: '🧙',
    fim: 'izard',
    ok: ['lizard', '🦎'],
    no: [['cake', '🎂'], ['star', '⭐']],
    mesmo: [['window', '🪟'], ['wolf', '🐺']]
  }, {
    n: 3,
    p: 'lizard',
    e: '🦎',
    fim: 'izard',
    ok: ['wizard', '🧙'],
    no: [['moon', '🌙'], ['bee', '🐝']],
    mesmo: [['lion', '🦁'], ['leaf', '🍃']]
  }, {
    n: 3,
    p: 'cupcake',
    e: '🧁',
    fim: 'cake',
    ok: ['pancake', '🥞'],
    no: [['star', '⭐'], ['fish', '🐟']],
    mesmo: [['cat', '🐱'], ['car', '🚗']]
  }, {
    n: 3,
    p: 'pancake',
    e: '🥞',
    fim: 'cake',
    ok: ['cupcake', '🧁'],
    no: [['tree', '🌳'], ['boat', '⛵']],
    mesmo: [['panda', '🐼'], ['pear', '🍐']]
  }, {
    n: 3,
    p: 'teapot',
    e: '🫖',
    fim: 'ot',
    ok: ['robot', '🤖'],
    no: [['fish', '🐟'], ['star', '⭐']],
    mesmo: [['tiger', '🐯'], ['train', '🚂']]
  }, {
    n: 3,
    p: 'robot',
    e: '🤖',
    fim: 'ot',
    ok: ['teapot', '🫖'],
    no: [['cake', '🎂'], ['bee', '🐝']],
    mesmo: [['rabbit', '🐰'], ['rain', '🌧️']]
  }];
  var LER = [{
    n: 1,
    e: '🐱',
    ok: 'cat',
    s: ['cat'],
    ops: ['cat', 'house']
  }, {
    n: 1,
    e: '🐶',
    ok: 'dog',
    s: ['dog'],
    ops: ['dog', 'sun']
  }, {
    n: 1,
    e: '☀️',
    ok: 'sun',
    s: ['sun'],
    ops: ['sun', 'fish']
  }, {
    n: 1,
    e: '🐟',
    ok: 'fish',
    s: ['fish'],
    ops: ['fish', 'car']
  }, {
    n: 1,
    e: '🚗',
    ok: 'car',
    s: ['car'],
    ops: ['car', 'duck']
  }, {
    n: 1,
    e: '🦆',
    ok: 'duck',
    s: ['duck'],
    ops: ['duck', 'star']
  }, {
    n: 1,
    e: '⭐',
    ok: 'star',
    s: ['star'],
    ops: ['star', 'bed']
  }, {
    n: 1,
    e: '🛏️',
    ok: 'bed',
    s: ['bed'],
    ops: ['bed', 'cake']
  }, {
    n: 1,
    e: '🎂',
    ok: 'cake',
    s: ['cake'],
    ops: ['cake', 'moon']
  }, {
    n: 1,
    e: '🌙',
    ok: 'moon',
    s: ['moon'],
    ops: ['moon', 'hat']
  }, {
    n: 1,
    e: '🎩',
    ok: 'hat',
    s: ['hat'],
    ops: ['hat', 'frog']
  }, {
    n: 1,
    e: '🐸',
    ok: 'frog',
    s: ['frog'],
    ops: ['frog', 'ball']
  }, {
    n: 2,
    e: '🐱',
    ok: 'cat',
    s: ['cat'],
    ops: ['cat', 'dog', 'sun']
  }, {
    n: 2,
    e: '🐶',
    ok: 'dog',
    s: ['dog'],
    ops: ['dog', 'fish', 'hat']
  }, {
    n: 2,
    e: '☀️',
    ok: 'sun',
    s: ['sun'],
    ops: ['sun', 'bed', 'cake']
  }, {
    n: 2,
    e: '🐟',
    ok: 'fish',
    s: ['fish'],
    ops: ['fish', 'car', 'star']
  }, {
    n: 2,
    e: '🚗',
    ok: 'car',
    s: ['car'],
    ops: ['car', 'duck', 'moon']
  }, {
    n: 2,
    e: '🦆',
    ok: 'duck',
    s: ['duck'],
    ops: ['duck', 'frog', 'ball']
  }, {
    n: 2,
    e: '⭐',
    ok: 'star',
    s: ['star'],
    ops: ['star', 'cake', 'fish']
  }, {
    n: 2,
    e: '🛏️',
    ok: 'bed',
    s: ['bed'],
    ops: ['bed', 'sun', 'car']
  }, {
    n: 2,
    e: '🎂',
    ok: 'cake',
    s: ['cake'],
    ops: ['cake', 'moon', 'duck']
  }, {
    n: 2,
    e: '🌙',
    ok: 'moon',
    s: ['moon'],
    ops: ['moon', 'hat', 'dog']
  }, {
    n: 2,
    e: '🎩',
    ok: 'hat',
    s: ['hat'],
    ops: ['hat', 'star', 'frog']
  }, {
    n: 2,
    e: '🐸',
    ok: 'frog',
    s: ['frog'],
    ops: ['frog', 'ball', 'cat']
  }, {
    n: 3,
    e: '🐱',
    ok: 'cat',
    s: ['cat'],
    ops: ['cat', 'hat', 'bat']
  }, {
    n: 3,
    e: '🎩',
    ok: 'hat',
    s: ['hat'],
    ops: ['hat', 'cat', 'bat']
  }, {
    n: 3,
    e: '🦇',
    ok: 'bat',
    s: ['bat'],
    ops: ['bat', 'cat', 'hat']
  }, {
    n: 3,
    e: '🐶',
    ok: 'dog',
    s: ['dog'],
    ops: ['dog', 'log', 'fog']
  }, {
    n: 3,
    e: '🐟',
    ok: 'fish',
    s: ['fish'],
    ops: ['fish', 'dish', 'wish']
  }, {
    n: 3,
    e: '🎂',
    ok: 'cake',
    s: ['cake'],
    ops: ['cake', 'lake', 'bake']
  }, {
    n: 3,
    e: '☀️',
    ok: 'sun',
    s: ['sun'],
    ops: ['sun', 'bun', 'run']
  }, {
    n: 3,
    e: '🛏️',
    ok: 'bed',
    s: ['bed'],
    ops: ['bed', 'red', 'led']
  }, {
    n: 3,
    e: '🚗',
    ok: 'car',
    s: ['car'],
    ops: ['car', 'far', 'jar']
  }, {
    n: 3,
    e: '🌙',
    ok: 'moon',
    s: ['moon'],
    ops: ['moon', 'soon', 'noon']
  }, {
    n: 3,
    e: '🦆',
    ok: 'duck',
    s: ['duck'],
    ops: ['duck', 'luck', 'buck']
  }, {
    n: 3,
    e: '⭐',
    ok: 'star',
    s: ['star'],
    ops: ['star', 'scar', 'stay']
  }, {
    n: 4,
    e: '🐑',
    ok: 'sheep',
    s: ['sheep'],
    ops: ['sheep', 'ship', 'sheet', 'shoe']
  }, {
    n: 4,
    e: '🪑',
    ok: 'chair',
    s: ['chair'],
    ops: ['chair', 'chick', 'cheese', 'chain']
  }, {
    n: 4,
    e: '🚂',
    ok: 'train',
    s: ['train'],
    ops: ['train', 'truck', 'tree', 'trail']
  }, {
    n: 4,
    e: '🌸',
    ok: 'flower',
    s: ['flow', 'er'],
    ops: ['flower', 'floor', 'flour', 'flow']
  }, {
    n: 4,
    e: '🚀',
    ok: 'rocket',
    s: ['rock', 'et'],
    ops: ['rocket', 'pocket', 'racket', 'bucket']
  }, {
    n: 4,
    e: '🐰',
    ok: 'rabbit',
    s: ['rab', 'bit'],
    ops: ['rabbit', 'carrot', 'basket', 'rocket']
  }, {
    n: 4,
    e: '🧀',
    ok: 'cheese',
    s: ['cheese'],
    ops: ['cheese', 'cherry', 'chick', 'chair']
  }, {
    n: 4,
    e: '🦈',
    ok: 'shark',
    s: ['shark'],
    ops: ['shark', 'shirt', 'shell', 'share']
  }, {
    n: 4,
    e: '👑',
    ok: 'queen',
    s: ['queen'],
    ops: ['queen', 'quick', 'quilt', 'queue']
  }, {
    n: 4,
    e: '3️⃣',
    ok: 'three',
    s: ['three'],
    ops: ['three', 'throw', 'thread', 'thick']
  }, {
    n: 4,
    e: '👍',
    ok: 'thumb',
    s: ['thumb'],
    ops: ['thumb', 'thick', 'three', 'thorn']
  }, {
    n: 4,
    e: '👻',
    ok: 'ghost',
    s: ['ghost'],
    ops: ['ghost', 'glass', 'glove', 'grass']
  }, {
    n: 5,
    e: '🐘',
    ok: 'elephant',
    s: ['el', 'e', 'phant'],
    ops: ['elephant', 'eleven', 'element', 'envelope']
  }, {
    n: 5,
    e: '🦋',
    ok: 'butterfly',
    s: ['but', 'ter', 'fly'],
    ops: ['butterfly', 'butter', 'battery', 'bottle']
  }, {
    n: 5,
    e: '🍉',
    ok: 'watermelon',
    s: ['wa', 'ter', 'mel', 'on'],
    ops: ['watermelon', 'waterfall', 'weather', 'water']
  }, {
    n: 5,
    e: '🐊',
    ok: 'alligator',
    s: ['al', 'li', 'ga', 'tor'],
    ops: ['alligator', 'alphabet', 'animal', 'apricot']
  }, {
    n: 5,
    e: '🥑',
    ok: 'avocado',
    s: ['a', 'vo', 'ca', 'do'],
    ops: ['avocado', 'apricot', 'animal', 'alphabet']
  }, {
    n: 5,
    e: '📺',
    ok: 'television',
    s: ['tel', 'e', 'vi', 'sion'],
    ops: ['television', 'telephone', 'telescope', 'telegram']
  }, {
    n: 5,
    e: '🚁',
    ok: 'helicopter',
    s: ['he', 'li', 'cop', 'ter'],
    ops: ['helicopter', 'hospital', 'hamburger', 'haystack']
  }, {
    n: 5,
    e: '🐊',
    ok: 'crocodile',
    s: ['croc', 'o', 'dile'],
    ops: ['crocodile', 'cupboard', 'cucumber', 'calendar']
  }];
  var qt = function qt(n, o) {
    return NUM[n] + ' ' + (n === 1 ? ob(o)[0] : ob(o)[1]);
  };
  var ha = function ha(n, o) {
    return 'There ' + (n === 1 ? 'is ' : 'are ') + qt(n, o);
  };
  var RIMAS = [['AT', 'at', 'cat', '🐱'], ['UN', 'un', 'sun', '☀️'], ['OG', 'og', 'dog', '🐶'], ['IG', 'ig', 'pig', '🐷'], ['EN', 'en', 'pen', '🖊️'], ['UG', 'ug', 'bug', '🐛'], ['AP', 'app', 'map', '🗺️'], ['OX', 'ox', 'fox', '🦊'], ['ED', 'ed', 'bed', '🛏️'], ['UP', 'up', 'cup', '🥤'], ['AN', 'an', 'van', '🚐'], ['IN', 'in', 'pin', '📌'], ['US', 'us', 'bus', '🚌'], ['EG', 'egg', 'leg', '🦵'], ['EB', 'ebb', 'web', '🕸️']];
  var CVC = [['cat', '🐱', 'C', 'AT', 'at'], ['sun', '☀️', 'S', 'UN', 'un'], ['dog', '🐶', 'D', 'OG', 'og'], ['pig', '🐷', 'P', 'IG', 'ig'], ['pen', '🖊️', 'P', 'EN', 'en'], ['bug', '🐛', 'B', 'UG', 'ug'], ['map', '🗺️', 'M', 'AP', 'app'], ['fox', '🦊', 'F', 'OX', 'ox'], ['bed', '🛏️', 'B', 'ED', 'ed'], ['cup', '🥤', 'C', 'UP', 'up'], ['van', '🚐', 'V', 'AN', 'an'], ['pin', '📌', 'P', 'IN', 'in'], ['bus', '🚌', 'B', 'US', 'us'], ['leg', '🦵', 'L', 'EG', 'egg'], ['web', '🕸️', 'W', 'EB', 'ebb'], ['hat', '🎩', 'H', 'AT', 'at'], ['bat', '🦇', 'B', 'AT', 'at'], ['box', '📦', 'B', 'OX', 'ox'], ['rat', '🐀', 'R', 'AT', 'at']];
  var S2 = [['rainbow', '🌈', [['RAIN', 'rain'], ['BOW', 'boe']]], ['snowman', '⛄', [['SNOW', 'snow'], ['MAN', 'man']]], ['popcorn', '🍿', [['POP', 'pop'], ['CORN', 'corn']]], ['cupcake', '🧁', [['CUP', 'cup'], ['CAKE', 'cake']]], ['sandwich', '🥪', [['SAND', 'sand'], ['WICH', 'witch']]], ['pumpkin', '🎃', [['PUMP', 'pump'], ['KIN', 'kin']]], ['rocket', '🚀', [['ROCK', 'rock'], ['ET', 'it']]], ['dragon', '🐉', [['DRAG', 'drag'], ['ON', 'un']]], ['robot', '🤖', [['RO', 'roe'], ['BOT', 'bot']]], ['rabbit', '🐰', [['RAB', 'rab'], ['BIT', 'bit']]], ['panda', '🐼', [['PAN', 'pan'], ['DA', 'duh']]], ['tiger', '🐯', [['TI', 'tie'], ['GER', 'gur']]], ['spider', '🕷️', [['SPI', 'spy'], ['DER', 'der']]], ['monkey', '🐵', [['MON', 'mun'], ['KEY', 'key']]], ['lemon', '🍋', [['LEM', 'lem'], ['ON', 'un']]], ['pencil', '✏️', [['PEN', 'pen'], ['CIL', 'sil']]], ['window', '🪟', [['WIN', 'win'], ['DOW', 'doe']]], ['baby', '👶', [['BA', 'bay'], ['BY', 'bee']]]];
  var LW = [['cat', '🐱'], ['dog', '🐶'], ['sun', '☀️'], ['pig', '🐷'], ['bus', '🚌'], ['fox', '🦊'], ['bed', '🛏️'], ['cup', '🥤'], ['bug', '🐛'], ['hat', '🎩'], ['map', '🗺️'], ['van', '🚐'], ['bat', '🦇'], ['ant', '🐜'], ['pen', '🖊️'], ['web', '🕸️'], ['box', '📦'], ['leg', '🦵'], ['egg', '🥚'], ['bee', '🐝'], ['cow', '🐮'], ['owl', '🦉'], ['key', '🔑'], ['pin', '📌'], ['rat', '🐀']];
  var peca = function peca(pc) {
    return '[' + pc[0] + '|' + pc[1] + ']';
  };
  function juntar(level, choose) {
    var errL = function errL(pc) {
      return 'That is the letter {' + pc[0] + '}. Try another one.';
    };
    var errP = function errP(pc) {
      return 'That says ' + peca(pc) + '. Try another part.';
    };
    if (level <= 2) {
      var s = choose(RIMAS, function (x) {
          return x[0];
        }),
        A = s[0][0],
        B = s[0][1],
        sy = '[' + s[0] + '|' + s[1] + ']';
      return {
        key: s[0],
        emoji: s[3],
        alvo: [lt(A), lt(B)],
        wrong: errL,
        extra: level === 2 ? [lt(pick('AEIOU'.split('').filter(function (c) {
          return c !== A;
        }))), lt(pick('BDGMNPST'.split('').filter(function (c) {
          return c !== B;
        })))] : [],
        prompt: 'Put the letters together to make ' + sy + ', as in ' + s[2] + '.',
        fim: '{' + A + '} and {' + B + '} make ' + sy + ', as in ' + s[2] + '.'
      };
    }
    if (level === 3) {
      var _w2 = choose(CVC, function (x) {
          return x[0];
        }),
        alvo = [lt(_w2[2]), [_w2[3], _w2[4]]];
      var outras = [];
      CVC.forEach(function (x) {
        return [lt(x[2]), [x[3], x[4]]].forEach(function (pc) {
          if (!alvo.some(function (a) {
            return a[0] === pc[0];
          }) && !outras.some(function (a) {
            return a[0] === pc[0];
          })) outras.push(pc);
        });
      });
      return {
        key: _w2[0],
        emoji: _w2[1],
        alvo: alvo,
        extra: [pick(outras)],
        wrong: errP,
        prompt: 'Put the two parts together to make ' + _w2[0] + '.',
        fim: '{' + _w2[2] + '} and ' + peca(alvo[1]) + ' make ' + _w2[0] + '.'
      };
    }
    if (level === 4) {
      var _w3 = choose(S2, function (x) {
          return x[0];
        }),
        _alvo = _w3[2];
      var _outras = [];
      S2.forEach(function (x) {
        return x[2].forEach(function (pc) {
          if (!_alvo.some(function (a) {
            return a[0] === pc[0];
          }) && !_outras.some(function (a) {
            return a[0] === pc[0];
          })) _outras.push(pc);
        });
      });
      return {
        key: _w3[0],
        emoji: _w3[1],
        alvo: _alvo,
        extra: [pick(_outras)],
        wrong: errP,
        prompt: 'Put the two parts together to make ' + _w3[0] + '.',
        fim: _alvo.map(peca).join(', ') + ': ' + _w3[0] + '.'
      };
    }
    var w = choose(LW, function (x) {
      return '=' + x[0];
    });
    return {
      key: '=' + w[0],
      emoji: w[1],
      alvo: w[0].toUpperCase().split('').map(lt),
      extra: [],
      wrong: errL,
      prompt: 'Put the letters together to spell ' + w[0] + '.',
      fim: 'You spelled ' + w[0] + '.'
    };
  }
  var m = {
    bem: 'Well done!',
    quem: 'Who is playing?',
    agora: 'Now it is your turn!',
    menu: function menu(n) {
      return 'What shall we play, ' + n + '?';
    },
    fimT: function fimT(n) {
      return 'Well done, ' + n + '!';
    },
    fimS: function fimS(n, k) {
      return k ? 'Well done, ' + n + '! You got ' + k + (k === 1 ? ' star.' : ' stars.') : 'Well done, ' + n + '! We will get more stars next time.';
    },
    letraFrase: function letraFrase(v) {
      return v + '. Letter ' + v + '.';
    },
    lOk: function lOk(w, L) {
      return cap(w) + '! Well done! ' + cap(w) + ' starts with {' + L + '}.';
    },
    lNo: function lNo(w, X) {
      return cap(w) + ' starts with {' + X + '}. Try another one.';
    },
    lAjuda: function lAjuda(L, a) {
      return 'Letter {' + L + '}. {' + L + '}, as in ' + a + '. Which one starts with {' + L + '}?';
    },
    lSem: function lSem(L) {
      return 'Which one starts with the letter {' + L + '}?';
    },
    lrOk: function lrOk(w, L) {
      return 'Well done! ' + cap(w) + ' starts with {' + L + '}.';
    },
    lrNo: function lrNo(x) {
      return 'That is the letter {' + x + '}. Try another one.';
    },
    lrPrompt: function lrPrompt(w) {
      return cap(w) + '. Which letter does ' + w + ' start with?';
    },
    lAria: function lAria(x) {
      return 'letter ' + x;
    },
    dl1: function dl1(L) {
      return 'This is the letter {' + L + '}. Let\'s find what starts with {' + L + '}.';
    },
    dl2: function dl2(w, X) {
      return cap(w) + ' starts with {' + X + '}. That is not the one.';
    },
    dl3: function dl3(w, L) {
      return cap(w) + ' starts with {' + L + '}. We found it!';
    },
    dl4: 'Sometimes you see the picture and you choose the letter.',
    cOk: function cOk(n, o) {
      return 'Well done! ' + ha(n, o) + '.';
    },
    cNo: function cNo(x) {
      return 'That is the number ' + NUM[x] + '. Count again, slowly.';
    },
    cPrompt: function cPrompt(o) {
      return 'How many ' + ob(o)[1] + ' are there? Tap each one to count.';
    },
    dc1: function dc1(o) {
      return 'Let\'s count the ' + ob(o)[1] + '. Tap each one, slowly.';
    },
    dc2: function dc2(n, o) {
      return ha(n, o) + '.';
    },
    nqOk: function nqOk(n, o) {
      return 'Well done! ' + cap(qt(n, o)) + '.';
    },
    nqNo: function nqNo(k, n, o) {
      return 'That card has ' + qt(k, o) + '. Look for ' + qt(n, o) + '.';
    },
    nqPrompt: function nqPrompt(n, o) {
      return 'This is the number ' + NUM[n] + '. Which card has ' + qt(n, o) + '?';
    },
    nOk: function nOk(n) {
      return 'Well done! This is the number ' + NUM[n] + '.';
    },
    nNo: function nNo(x, n) {
      return 'That is the number ' + NUM[x] + '. Look for the number ' + NUM[n] + '.';
    },
    nPrompt: function nPrompt(n) {
      return 'Where is the number ' + NUM[n] + '?';
    },
    dn1: function dn1(lo, hi) {
      return 'These are the numbers from ' + NUM[lo] + ' to ' + NUM[hi] + '.';
    },
    dn3: 'Each number tells you how many things there are.',
    sFim: function sFim(a, b, s) {
      return cap(NUM[a]) + ' plus ' + NUM[b] + ' makes ' + NUM[s] + '.';
    },
    sNo: function sNo(x, o) {
      return 'That is the number ' + NUM[x] + '. Tap them all to count.';
    },
    sPrompt: function sPrompt(a, b, o) {
      return cap(qt(a, o)) + ' and ' + NUM[b] + ' more. How many altogether?';
    },
    ds1: function ds1(a, o) {
      return cap(qt(a, o)) + '.';
    },
    ds2: function ds2(b, o) {
      return 'And ' + NUM[b] + ' more.';
    },
    ds3: function ds3(o) {
      return 'How many altogether? Let\'s count.';
    },
    mnOk: function mnOk(n, k, mais) {
      return 'Well done! ' + cap(NUM[n]) + ' is ' + (mais ? 'bigger' : 'smaller') + ' than ' + NUM[k] + '.';
    },
    mnNo: function mnNo(x, mais) {
      return 'That is the number ' + NUM[x] + '. Look for the ' + (mais ? 'bigger' : 'smaller') + ' one.';
    },
    mnPrompt: function mnPrompt(mais) {
      return 'Which number is ' + (mais ? 'bigger' : 'smaller') + '?';
    },
    mgOk: function mgOk(n, k, o, mais) {
      return 'Well done! ' + cap(qt(n, o)) + (n === 1 ? ' is ' : ' are ') + (mais ? 'more' : 'fewer') + ' than ' + qt(k, o) + '.';
    },
    mgNo: function mgNo(k, o, mais) {
      return 'That card has ' + qt(k, o) + '. Look for the card with ' + (mais ? 'more' : 'fewer') + '.';
    },
    mgPrompt: function mgPrompt(o, mais) {
      return 'Which card has ' + (mais ? 'more' : 'fewer') + ' ' + ob(o)[1] + '?';
    },
    dm1: function dm1(hi) {
      return 'The numbers grow from one to ' + NUM[hi] + '.';
    },
    dm2: function dm2(a) {
      return 'This is the number ' + NUM[a] + '.';
    },
    dm3: function dm3(b, a) {
      return 'This is the number ' + NUM[b] + '. It comes after ' + NUM[a] + '.';
    },
    dm4: function dm4(b, a) {
      return cap(NUM[b]) + ' is bigger than ' + NUM[a] + '. ' + cap(NUM[a]) + ' is smaller.';
    },
    dg1: function dg1(n, o) {
      return 'Here ' + (n === 1 ? 'is ' : 'are ') + qt(n, o) + '.';
    },
    dg2: function dg2(b, a, o) {
      return cap(qt(b, o)) + ' are more than ' + qt(a, o) + '.';
    },
    dg3: function dg3(a, b, o) {
      return cap(qt(a, o)) + ' are fewer than ' + qt(b, o) + '.';
    },
    memPrompt: 'Find the matching pairs. Tap two cards.',
    memFim: 'You found all the pairs!',
    formasPrompt: function formasPrompt(a, n) {
      return 'Where is the ' + n + '?';
    },
    formasRodado: 'Some shapes may be turned or a different size.',
    formasOk: function formasOk(a, n) {
      return 'Well done! It is the ' + n + '.';
    },
    formasNo: function formasNo(ax, x, a, n) {
      return 'That is the ' + x + '. Look for the ' + n + '.';
    },
    palmasPrompt: function palmasPrompt(w) {
      return 'How many claps does ' + w.p + ' have?';
    },
    palmasOk: function palmasOk(w, n) {
      return cap(w.s.join('-')) + ': ' + PALN[n] + (n === 1 ? ' clap!' : ' claps!');
    },
    palmasNo: function palmasNo(w) {
      return 'Listen again: ' + w.s.join('-') + '.';
    },
    palmasCmp: function palmasCmp(a, b) {
      return 'Which has more syllables: ' + a + ' or ' + b + '?';
    },
    palmasCmpOk: function palmasCmpOk(w, n) {
      return cap(w.p) + ' has ' + PALN[n] + (n === 1 ? ' clap' : ' claps') + ': ' + w.s.join('-') + '!';
    },
    palmasCmpNo: function palmasCmpNo(w, n) {
      return cap(w.p) + ' has ' + PALN[n] + (n === 1 ? ' clap' : ' claps') + '. Look for the one with more.';
    },
    palmasCmpMenos: function palmasCmpMenos(a, b) {
      return 'Which has fewer syllables: ' + a + ' or ' + b + '?';
    },
    palmasCmpMenosNo: function palmasCmpMenosNo(w, n) {
      return cap(w.p) + ' has ' + PALN[n] + (n === 1 ? ' clap' : ' claps') + '. Look for the one with fewer.';
    },
    somPrompt1: function somPrompt1(nomes, modelo) {
      return 'Listen: ' + nomes.join(', ') + '. Which one starts like ' + modelo + '?';
    },
    somPrompt2: function somPrompt2(nomes, fala, modelo) {
      return 'Listen: ' + nomes.join(', ') + '. Which one starts with the sound of this letter? ' + cap(fala) + ', as in ' + modelo + '.';
    },
    somOk: function somOk(w, l) {
      return cap(w) + ' starts with ' + l + '.';
    },
    somNo: function somNo(fala, modelo) {
      return 'Listen again: ' + fala + ', as in ' + modelo + '.';
    },
    rimaPrompt: function rimaPrompt(alvo, n) {
      return 'Which one rhymes with ' + alvo + '? ' + cap(n[0]) + ', ' + n[1] + ' or ' + n[2] + '.';
    },
    rimaPromptLivre: function rimaPromptLivre(alvo) {
      return 'Which one rhymes with ' + alvo + '?';
    },
    rimaOk: function rimaOk(a, b, fim) {
      return cap(a) + ' and ' + b + ' rhyme: they both end in -' + fim + '.';
    },
    rimaNo: function rimaNo(alvo, n) {
      return 'Listen again: ' + cap(n[0]) + ', ' + n[1] + ' or ' + n[2] + '. Which one rhymes with ' + alvo + '?';
    },
    rimaNoLivre: function rimaNoLivre(alvo) {
      return 'Listen again. Which one rhymes with ' + alvo + '?';
    },
    lerPrompt: 'Read and choose the word in the picture.',
    lerPrompt1: function lerPrompt1(w) {
      return 'Read and choose the word in the picture. ' + cap(w) + '.';
    },
    lerOk: function lerOk(w) {
      return 'Well done! ' + cap(w) + '.';
    },
    lerNo: function lerNo(s) {
      return 'Nearly. Read it slowly: ' + s + '.';
    },
    pontPrompt: 'How many dots? Look carefully.',
    pontOk: function pontOk(n, g) {
      return g.length > 1 ? cap(NUM[n]) + ' dots: ' + NUM[g[0]] + ' and ' + NUM[g[1]] + '.' : cap(NUM[n]) + (n === 1 ? ' dot.' : ' dots.');
    },
    pontDica: function pontDica(n, g) {
      return g.length > 1 ? 'Look at the groups: ' + NUM[g[0]] + ' and ' + NUM[g[1]] + ' more.' : 'Look carefully at the dots and count slowly.';
    },
    faltaPrompt: function faltaPrompt(f) {
      return f + " What's missing?";
    },
    faltaOk: function faltaOk(n) {
      return 'The missing number was ' + NUM[n] + '.';
    },
    faltaDica: function faltaDica(a, b) {
      return 'The missing number is between ' + a + ' and ' + b + '.';
    },
    faltaNo: function faltaNo(f, a, b) {
      return 'Listen again: ' + f + ' The missing number is between ' + NUM[a] + ' and ' + NUM[b] + '.';
    },
    difPrompt: 'Which one is different? Look at them all.',
    difOk: 'Well done! That one is different.',
    difNo: 'That one is the same as the others. Look for the different one.',
    coresPrompt: function coresPrompt(n) {
      return 'Where is the ' + n + ' one?';
    },
    coresOk: function coresOk(n) {
      return 'Well done! It is the ' + n + ' one.';
    },
    coresNo: function coresNo(x, n) {
      return 'That is the ' + x + ' one. Look for the ' + n + ' one.';
    },
    seqPrompt: 'Which one comes next?',
    seqOk: 'Well done! That is the one.',
    seqNo: 'Not that one. Look at the sequence again.',
    sombraPrompt: 'Which one is the right shadow?',
    sombraOk: 'Well done! That is the one.',
    sombraNo: 'That is not the shadow. Look carefully.',
    vez: function vez(n) {
      return 'Your turn, ' + n;
    },
    dueloVenceu: function dueloVenceu(n) {
      return n + ' wins!';
    },
    dueloEmpate: 'A draw!'
  };
  var ui = {
    sub: 'Games for curious kids. Letters and numbers, ages 3 to 7: pick a game to start.',
    jogosAria: 'Games',
    paisH: 'For parents',
    info1: 'A voice asks the questions and helps when the child gets one wrong. Each session has a few rounds and takes a few minutes.',
    info2: 'Each child has their own level and progress.',
    info4: 'In each game, the light bulb button shows a short demonstration, matched to the child\'s level.',
    info5: 'During a game, the dots under the name show the level. Press and hold them to change it.',
    info6: 'In the parents panel you can change the names, the difficulty of each game, the letters in play and how the voice says each letter.',
    info7: 'The game comes in Portuguese and in English. Each language has its own words and keeps its own progress.',
    semvoz: 'No sound? This device may not have an English voice. A grown-up can read the sentences shown on the screen.',
    configAria: 'Settings (for grown-ups)',
    contaTitulo: 'Grown-ups only',
    contaPergunta: function contaPergunta(a, b) {
      return 'To go in, solve: ' + a + ' × ' + b;
    },
    contaRespRot: 'Answer',
    contaEntrar: 'Enter',
    contaCancelar: 'Cancel',
    contaErrada: 'Try again.',
    quemH: 'Who is playing?',
    voltar: 'Back to the start',
    casaAria: 'Back to the games',
    comoJogar: 'See how to play',
    repetirAria: 'Hear it again, the question',
    repetir: 'Hear it again',
    difCarta: function difCarta(n) {
      return 'card ' + n;
    },
    outra: 'Play again',
    outroJogo: 'Choose another game',
    trocar: 'Change player',
    demoFechar: 'Back to the game',
    nivelH: 'Difficulty level',
    fechar: 'Close',
    jogadoresH: 'System players',
    jogadoresP: 'Up to 4 saved players. Tap the animal to change it. When you open a game you can pick these or type others up to 10; anyone not saved here only plays that session.',
    addJog: 'Add player',
    difH: 'Difficulty',
    difP: 'In automatic mode, the level goes up after 3 answers right first time and down after 2 rounds with a mistake. You can fix a level for each game and each player.',
    letrasH: 'Letters in play in Letter Hunt',
    letrasP: 'Tap to turn a letter on or off. The bars show how well each player knows that letter. Weaker letters come up more often.',
    vozH: 'Letter voice',
    vozP: 'The voice is different on every device. Tap a letter to hear how it is said here. If it sounds wrong, choose another form or type your own. The choice is saved on this device only.',
    vozDica: 'You have not tapped a letter yet.',
    audioH: 'Audio',
    audioP: 'The library uses recorded voices; the device voice uses the voice installed on the phone or computer.',
    audioLib: 'Library audio',
    audioTts: 'Device voice (TTS)',
    velAria: 'Speech speed',
    velNormal: 'Normal',
    velDevagar: 'Slow',
    mudo: 'Mute',
    mudoAria: 'Mute sound and voice',
    mudoJogoAria: 'Mute sound and voice',
    langH: 'Language',
    langP: 'Changes the language of the games and the texts. It is saved on this device.',
    rondasH: 'Rounds per session',
    apagar: 'Erase progress',
    apagarConf: 'Confirm: erase everything?',
    syncAparelho: 'Settings and progress are saved on this device.',
    jogador: function jogador(n) {
      return 'Player ' + n;
    },
    trocaAnimal: function trocaAnimal(n) {
      return 'Change the animal for player ' + n;
    },
    nomeAria: function nomeAria(n) {
      return 'Name of player ' + n;
    },
    sexoH: 'Boy or girl',
    sexoM: 'Boy',
    sexoF: 'Girl',
    sexoAria: function sexoAria(n) {
      return 'Boy or girl: player ' + n;
    },
    onbTitulo: 'Hi! I am Sabichão',
    onbSub: 'Pick a game and tell me who is playing. No account needed and nothing leaves this device.',
    onbComecar: 'Start',
    onbPronto: 'All set! Have fun.',
    faixa1: '3 to 4 years',
    faixa2: '5 to 6 years',
    faixa3: '7 years or older',
    faixaDe: function faixaDe(n) {
      return 'Age of ' + n;
    },
    pickNome: 'Player name',
    pickNomeAria: 'New player name',
    soloAdd: 'Add and play',
    soloSub: 'Choose a player or create a new one.',
    marcaSistema: 'saved',
    marcaExtra: 'extra',
    elencoConta: function elencoConta(n, t) {
      return n + ' of ' + t + ' players';
    },
    elencoLimite: 'There are already 10 players in this session. To choose another name, go back to the start and open the game again.',
    dueloOutra: 'Play again',
    companhiaHist: function companhiaHist(jogo, pares) {
      return 'Last game with company: ' + jogo + ' — ' + pares.join(', ') + '.';
    },
    companhiaSem: 'There have been no games with company yet.',
    faixaH: "Children\u2019s age",
    faixaP: 'Each child has their own age. It changes the starting difficulty; each game still goes up and down by itself.',
    duelFaltam: 'Playing with company needs at least two players. Type another player’s name and tap “Add player”.',
    modoH: 'How many players?',
    modo1: '1 player',
    modo1P: 'Just one — playing alone',
    modo2: '2 players',
    modo2P: 'One against the other',
    modo3: '3 players',
    modo3P: 'Every player for themselves',
    modo4: '4 players',
    modo4P: 'Full group',
    quemSoH: 'Who is playing alone?',
    compH: 'Who is playing?',
    compSub: function compSub(n) {
      return 'Choose ' + n + ' players.';
    },
    compComecar: 'Start',
    compMin: function compMin(n) {
      return 'Choose exactly ' + n + ' players.';
    },
    compMax: function compMax(n) {
      return 'At most ' + n + ' players.';
    },
    compSel: function compSel(n) {
      return n === 1 ? '1 player chosen' : n + ' players chosen';
    },
    compEscolha: function compEscolha(k, n) {
      return 'Chosen: ' + k + ' of ' + n;
    },
    compFaltam: function compFaltam(n) {
      return 'Not enough players for ' + n + '. Type a new player’s name and tap “Add player”.';
    },
    voltarBtn: 'Back',
    nivelAtual: function nivelAtual(L, mx) {
      return 'Level ' + L + ' of ' + mx;
    },
    tvDica: 'Use the remote arrows to choose, OK to enter and Back to leave.',
    remover: 'Remove',
    removerConf: 'Confirm: remove?',
    auto: function auto(n) {
      return 'Automatic (now at level ' + n + ')';
    },
    sempre: function sempre(n) {
      return 'Always at level ' + n;
    },
    letraAria: function letraAria(L) {
      return 'Letter ' + L;
    },
    min3: 'Keep at least 3 letters in play.',
    ouvirLetra: function ouvirLetra(L) {
      return 'Hear the letter ' + L;
    },
    ditaComo: function ditaComo(L) {
      return 'Letter ' + L + ', said as:';
    },
    outraForma: 'another form',
    outraFormaAria: function outraFormaAria(L) {
      return 'Type another way of saying the letter ' + L;
    },
    nivelAria: function nivelAria(L, mx) {
      return 'Level ' + L + ' of ' + mx + '. Parents: press and hold to change.';
    },
    modoFixo: 'Fixed level: it does not change by itself. To go back to automatic, use the parents panel on the start screen.',
    modoAuto: 'Automatic mode: from the level you choose, it keeps going up and down by itself.',
    memBaixo: 'card face down',
    memPar: 'pair found',
    memVolta: 'Not a pair. The cards turn back over.',
    palma: function palma(n) {
      return n === 1 ? '1 clap' : n + ' claps';
    },
    lerImagem: 'Picture to read',
    outraLingua: 'Português',
    outraLinguaAria: 'Português — mudar para português',
    outraBandeira: 'b-pt',
    idiomaAria: 'Language',
    rankAria: 'See the leaderboard',
    rankH: 'Leaderboard',
    rankJogoRot: 'Game',
    rankGeral: 'Overall',
    rankCarregando: 'Loading…',
    rankVazio: 'No scores yet.',
    rankErro: 'No connection. Try again.',
    rankRetry: 'Try again',
    rankNivel: function rankNivel(x, y) {
      return 'Level ' + x + ' of ' + y;
    },
    rankPontos: function rankPontos(x) {
      return x === 1 ? '1 point' : x + ' points';
    },
    contaH: 'Online account',
    contaP: 'Each child can have an online account so their scores show on the leaderboard. It stores only the player name, the PIN and the scores — no emails or personal data. The game still works without an account.',
    contaSem: 'no account',
    contaTem: function contaTem(n) {
      return 'account: ' + n;
    },
    contaCriar: 'Create account',
    contaLogin: 'Sign in',
    contaSair: 'Sign out',
    contaApagar: 'Delete account',
    contaApagarConf: 'Confirm: delete account?',
    contaCriarOk: 'Create',
    contaTituloCriar: 'Create player account',
    contaTituloEntrar: 'Sign in to an account',
    contaNomeRot: 'Player name',
    contaPinRot: 'PIN (4 numbers)',
    contaPin2Rot: 'Repeat the PIN',
    contaQuem: function contaQuem(n) {
      return 'Player: ' + n;
    },
    contaErroNome: 'The name must be 3 to 12 characters.',
    contaErroNomeExiste: 'That name is already taken. Choose another.',
    contaErroNomeProibido: 'That name cannot be used.',
    contaErroPinFormato: 'The PIN must be 4 digits.',
    contaErroPins: 'The PINs do not match.',
    contaErroPin: 'Wrong PIN.',
    contaErroBloqueado: function contaErroBloqueado(s) {
      return 'Too many attempts. Wait ' + s + ' s.';
    },
    contaErroSessao: 'The session has ended. Sign in again.',
    contaErroSemLigacao: 'No internet connection. Try again.',
    contaErroServidor: 'That did not work. Try again.'
  };
  var jogos = {
    letras: {
      nome: 'Letter Hunt',
      niveis: ['2 pictures, with a helper word', '3 pictures, with a helper word', '4 pictures, no help', 'Also from picture to letter', 'Five pictures, with look-alike letters']
    },
    juntar: {
      nome: 'Build Words',
      niveis: ['Word endings: join 2 letters', 'Word endings: choose 2 letters out of 4', 'Short words: first letter and ending', 'Longer words in two parts', 'Short words, letter by letter']
    },
    contar: {
      nome: 'Counting',
      niveis: ['Count up to 5', 'Count up to 10', 'Count from 6 to 20', 'Count up to 20, with four options']
    },
    numeros: {
      nome: 'Find the Number',
      niveis: ['Listen and find, 1 to 5', 'Listen and find, 1 to 10', 'From number to amount, up to 10', 'Listen and find, 11 to 20', 'From number to amount, up to 20']
    },
    mais: {
      nome: 'More or Less',
      niveis: ['Which has more, up to 5', 'More or fewer, up to 10', 'Bigger or smaller number, up to 10', 'Bigger or smaller number, up to 20', 'Numbers up to 20, one by one']
    },
    somar: {
      nome: 'Adding',
      niveis: ['One more, up to 5', 'Adding up to 5', 'Adding from 6 to 10', 'Adding from 11 to 18']
    },
    memoria: {
      nome: 'Memory',
      niveis: ['4 pairs', '6 pairs', '8 pairs', '9 pairs', '10 pairs']
    },
    formas: {
      nome: 'Shapes',
      niveis: ['Circle, square and triangle', 'Rectangle and star join in', 'Turned, different sizes and one colour', 'Diamond, pentagon, hexagon and oval join in', 'Five options and the most alike shapes']
    },
    palmas: {
      nome: 'Clap the Syllables',
      niveis: ['Words with 1 and 2 syllables', 'Words with 3 syllables', 'Words with 4 syllables', '1 to 4 syllables, and “which has more?”', 'Which one has fewer syllables?']
    },
    comeca: {
      nome: 'Starts With…',
      niveis: ['Which one starts like…? 3 pictures, no letter', 'The letter appears and you hear the sound', '4 pictures, more sounds: j, ch, sh', '5 pictures and every sound']
    },
    rimar: {
      nome: 'Rhyme Time',
      niveis: ['Clear rhymes and familiar words', 'Distractors that start with the same sound', 'Two-syllable rhymes', 'Four options, only the word is spoken', 'Four options, distractors with the same first sound']
    },
    ler: {
      nome: 'Read and Choose',
      niveis: ['2 very different words, with the word spoken', '3 words, without hearing the word', 'Minimal pairs: cat, hat, bat', 'Words with digraphs and 5–6 letters', 'Long words: 4 options and digraphs']
    },
    pontinhos: {
      nome: 'Dots',
      niveis: ['1 to 3 dots', '1 to 5 dots, dice pattern', '1 to 6 dots, dice pattern', '5 to 10 dots, in a ten-frame']
    },
    falta: {
      nome: "What's Missing?",
      niveis: ['1 to 5, counting up', '1 to 10, counting up', '1 to 20, counting up', 'Counting back, from 10 to 1', 'Steps of 2, 5 and 10, up to 50']
    },
    diferente: {
      nome: 'Which is different?',
      niveis: ['4 cards, one is different', '6 cards, one is different', '6 cards, small differences', '9 cards, small differences', '12 cards, small differences']
    },
    cores: {
      nome: 'Colours',
      niveis: ['3 colours', '4 colours', '6 colours', '8 colours', '8 colours, five options']
    },
    sequencia: {
      nome: 'What comes next?',
      niveis: ['A, B, A, B…', 'A longer pattern', 'A, A, B, A, A, B…', 'Three symbols: A, B, C…', 'A, A, B, B…']
    },
    sombra: {
      nome: 'Shadows',
      niveis: ['3 options', '4 options', '4 options and a turned shadow', '5 options and a turned shadow', '5 options and a tilted shadow']
    }
  };
  return {
    id: 'en',
    html: 'en',
    fala: 'en-GB',
    vozes: [/^en[-_]GB/i, /^en[-_]US/i, /^en/i],
    vkey: 'sabichao-voz-en-v1',
    W: W,
    BANK: Object.keys(W),
    NAMES: NAMES,
    ALT: ALT,
    NUM: NUM,
    conf: {
      C: 'K',
      K: 'C'
    },
    letras0: ['S', 'A', 'T', 'P', 'I', 'N', 'M', 'D'],
    MEM: MEMEN,
    MEMPARS: MEMPARS,
    FORM: FORM,
    PAL: PAL,
    PALN: PALN,
    CMP5: [[0, 5], [5, 11], [11, 17], [8, 17], [2, 13], [13, 19], [4, 9], [9, 16], [16, 22], [3, 12], [12, 18], [10, 21]],
    CORES: CORES_JOGO.map(function (c) {
      return [c[0], c[2], c[3], c[4], c[5]];
    }),
    SOM: SOM,
    RIM: RIM,
    LER: LER,
    obj1: function obj1(o) {
      return ob(o)[0];
    },
    qt: qt,
    juntar: juntar,
    m: m,
    ui: ui,
    jogos: jogos
  };
}
var PACKS = {
  pt: packPT(),
  en: packEN()
};
var LKEY = 'sabichao-lingua';
(function () {
  var l = null;
  try {
    l = new URLSearchParams(location.search).get('lang');
  } catch (e) {}
  if (l !== 'pt' && l !== 'en') {
    try {
      l = localStorage.getItem(LKEY);
    } catch (e) {}
  }
  if (l !== 'pt' && l !== 'en') {
    var bl = (navigator.language || '').toLowerCase();
    l = bl.startsWith('en') ? 'en' : 'pt';
  }
  LANG = l === 'en' ? 'en' : 'pt';
  P = PACKS[LANG];
})();
function loadPron() {
  var o = {};
  try {
    var r = JSON.parse(localStorage.getItem(P.vkey));
    if (r && _typeof(r) === 'object') Object.keys(r).forEach(function (k) {
      if (P.NAMES[k] && typeof r[k] === 'string' && r[k].trim()) o[k] = r[k].trim().slice(0, 12);
    });
  } catch (e) {}
  return o;
}
function setPron(l, v) {
  if (!v || v === P.NAMES[l]) delete PRON[l];else PRON[l] = v;
  try {
    localStorage.setItem(P.vkey, JSON.stringify(PRON));
  } catch (e) {}
}
PRON = loadPron();
var AVD = {
  '🦊': 'a-raposa',
  '🐼': 'a-panda',
  '🦁': 'a-leao',
  '🐸': 'a-sapo',
  '🐙': 'a-polvo',
  '🦄': 'a-unicornio',
  '🐯': 'a-tigre',
  '🐨': 'a-coala'
};
var avHTML = function avHTML(av) {
  return des(AVD[av] || 'a-raposa');
};
var AVS = ['🦊', '🐼', '🦁', '🐸', '🐙', '🦄', '🐯', '🐨'];
var KEY = 'caca-letras-v1';
var ONBKEY = 'sabichao-onb-v2',
  ONBKEY_V1 = 'sabichao-onb-v1';
var FAIXAS = ['3-4', '5-6', '7+'];
var NIVEL_FAIXA = {
  '3-4': 1,
  '5-6': 2,
  '7+': 3
};
var NOME_MAX = 12;
function wpick(keys, m, last) {
  var pool = keys.filter(function (k) {
    return k !== last;
  });
  if (!pool.length) pool = keys;
  var ws = pool.map(function (k) {
    return 6 - (m[k] || 0);
  });
  var r = Math.random() * ws.reduce(function (a, b) {
    return a + b;
  }, 0);
  for (var i = 0; i < pool.length; i++) {
    r -= ws[i];
    if (r <= 0) return pool[i];
  }
  return pool[pool.length - 1];
}
function perto(n, lo, hi, k) {
  return shuffle(range(Math.max(lo, n - 3), Math.min(hi, n + 3)).filter(function (x) {
    return x !== n;
  })).slice(0, k);
}
function lupaHTML(inner, id) {
  return '<div class="lupa"><div class="cabo"></div><div class="lente"' + (id ? ' id="' + id + '"' : '') + '>' + inner + '</div></div>';
}
function lupa(inner) {
  $('cena').innerHTML = lupaHTML(inner, 'lente');
}
function letterHTML(L) {
  return '<span class="letra">' + L + '<small>' + L.toLowerCase() + '</small></span>';
}
function numHTML(n) {
  return '<span class="letra">' + n + '</span>';
}
function miniHTML(n, o) {
  var s = '<span class="mini" style="--c:' + Math.min(n, 5) + '">';
  for (var i = 0; i < n; i++) s += '<span>' + des(o) + '</span>';
  return s + '</span>';
}
function grupo(n, o, cols, total, demo) {
  var d = el('div', 'grupo');
  d.style.gridTemplateColumns = 'repeat(' + cols + ',auto)';
  d.style.setProperty('--tam', total <= 5 ? 'clamp(36px,9vmin,64px)' : total <= 10 ? 'clamp(30px,7.5vmin,54px)' : 'clamp(22px,5.4vmin,40px)');
  var _loop = function _loop() {
    var b = el(demo ? 'span' : 'button', 'obj');
    var s = el('span');
    s.innerHTML = des(o);
    b.append(s);
    if (demo) {
      d.append(b);
      return 1;
    }
    b.type = 'button';
    b.setAttribute('aria-label', P.obj1(o));
    b.addEventListener('click', function () {
      if (!G || G.locked || b.classList.contains('contado') || G.count >= 20) return;
      G.count++;
      b.classList.add('contado');
      say(cap(P.NUM[G.count]));
      arm();
    });
    d.append(b);
  };
  for (var i = 0; i < n; i++) {
    if (_loop()) continue;
  }
  return d;
}
function resetCount() {
  G.count = 0;
  document.querySelectorAll('.obj.contado').forEach(function (b) {
    return b.classList.remove('contado');
  });
}
function numCards(n, others, okMsg, wrongMsg) {
  shuffle([n].concat(others)).forEach(function (x) {
    return $('opcoes').append(card(numHTML(x), x === n, x === n ? okMsg : wrongMsg(x), numLabel(x)));
  });
}
var numLabel = function numLabel(x) {
  return x + ', ' + P.NUM[x];
};
function pecaEl(tag, pc) {
  var b = el(tag, 'carta peca' + (pc[0].length >= 4 ? ' longa' : ''));
  b.innerHTML = '<span class="letra">' + pc[0] + '</span>';
  return b;
}
function pecas(box, d) {
  var vagas = el('div', 'vagas');
  d.alvo.forEach(function () {
    return vagas.append(el('span', 'vaga'));
  });
  box.append(vagas);
  var pos = 0;
  shuffle(d.alvo.concat(d.extra)).forEach(function (pc) {
    var b = pecaEl('button', pc);
    b.type = 'button';
    b.setAttribute('aria-label', pc[0]);
    b.addEventListener('click', function () {
      if (!G || G.locked || b.classList.contains('usada')) return;
      if (pc[0] === d.alvo[pos][0]) {
        b.classList.add('usada');
        var v = vagas.children[pos];
        v.textContent = pc[0];
        v.classList.add('cheia');
        pos++;
        if (pos === d.alvo.length) win(P.m.bem + ' ' + d.fim, vagas);else {
          say('[' + pc[0] + '|' + pc[1] + ']');
          arm();
        }
      } else {
        G.tries++;
        b.classList.remove('err');
        void b.offsetWidth;
        b.classList.add('err');
        if (G.mode === 'companhia') {
          var tok = G.tok;
          G.locked = true;
          disarm();
          d.alvo.forEach(function (p, i) {
            var v = vagas.children[i];
            if (!v.classList.contains('cheia')) {
              v.textContent = p[0];
              v.classList.add('cheia', 'ok');
            }
          });
          $('opcoes').querySelectorAll('button').forEach(function (x) {
            x.disabled = true;
            x.setAttribute('aria-disabled', 'true');
          });
          say(d.wrong(pc)).then(function () {
            if (G && G.tok === tok) proximaVez();
          });
        } else {
          say(d.wrong(pc));
          arm();
        }
      }
    });
    $('opcoes').append(b);
  });
}
function viraMem(b, item) {
  var u = P.ui,
    mem = G && G.mem;
  if (!G || G.locked || !mem || mem.bloq || b.classList.contains('vista')) return;
  mem.abertas.push({
    b: b,
    item: item
  });
  b.classList.add('vista');
  b.setAttribute('aria-label', item);
  say(item, 600);
  if (mem.abertas.length < 2) return;
  var x = mem.abertas[0],
    y = mem.abertas[1];
  mem.abertas = [];
  if (x.item === y.item) {
    mem.pares++;
    [x, y].forEach(function (c) {
      c.b.classList.add('par');
      c.b.setAttribute('aria-label', c.item + ', ' + u.memPar);
    });
    $('vivo').textContent = u.memPar;
    if (G.mode === 'companhia') {
      G.pts[G.turn]++;
      drawPlacar();
      if (mem.pares === mem.total) {
        mem.bloq = true;
        var tok = G.tok;
        setTimeout(function () {
          if (G && G.tok === tok) memFim(y.b);
        }, 700);
      } else {
        var n = nomeJ(CUR);
        G.prompt = P.m.vez(n, sexJ(CUR));
        say(G.prompt);
      }
    } else if (mem.pares === mem.total) {
      mem.bloq = true;
      var _tok = G.tok;
      setTimeout(function () {
        if (G && G.tok === _tok) memFim(y.b);
      }, 700);
    }
  } else {
    G.tries++;
    mem.bloq = true;
    setTimeout(function () {
      if (!G || G.mem !== mem) return;
      [x, y].forEach(function (c) {
        c.b.classList.remove('vista');
        c.b.setAttribute('aria-label', u.memBaixo);
      });
      mem.bloq = false;
      $('legenda').textContent = u.memVolta;
      $('vivo').textContent = u.memVolta;
      if (G.mode === 'companhia') {
        G.turn = (G.turn + 1) % G.jog.length;
        CUR = G.jog[G.turn];
        setQuem();
        drawNivel();
        drawPlacar();
        var _n = nomeJ(CUR);
        G.prompt = P.m.vez(_n, sexJ(CUR)) + '. ' + P.m.memPrompt;
        say(G.prompt);
      }
    }, 800);
  }
}
function memFim(origem) {
  if (!G || G.game !== 'memoria' || !G.mem || G.locked) return;
  G.locked = true;
  if (G.mode === 'companhia') {
    festa(2, origem);
    return fimCompanhia();
  }
  var first = G.tries === 0,
    tok = G.tok,
    L0 = G.lv;
  disarm();
  score(first);
  drawNivel();
  G.stars.push(first);
  drawStars();
  G.subiu = G.lv > L0;
  festa(first ? Math.round(1 + 3 * (((gsAtual().fixed || gsAtual().level) - 1) / (GAMES.memoria.nv - 1))) : 0, origem);
  G.fimTitulo = P.m.memFim;
  G.fimFala = P.m.memFim;
  say(P.m.memFim).then(function () {
    if (G && G.tok === tok) endGame();
  });
}
var palmasHTML = function palmasHTML(n) {
  return '<span class="palmas" style="--n:' + n + '">' + Array.from({
    length: n
  }, function () {
    return '<span aria-hidden="true">👏</span>';
  }).join('') + '</span>';
};
var palmasCartao = function palmasCartao(w) {
  return '<span class="emoji" aria-hidden="true">' + w.e + '</span><span class="palavra-p">' + w.p + '</span><span class="silabas">' + w.s.join(' · ') + '</span>';
};
var somPool = function somPool(level) {
  return P.SOM.filter(function (s) {
    return level >= 3 || !['j', 'ch', 'sh'].includes(s.l);
  });
};
var somParte = function somParte(p, l) {
  return '<span class="emoji" aria-hidden="true">' + p[1] + '</span><span class="palavra"><b>' + p[0].slice(0, l.length) + '</b>' + p[0].slice(l.length) + '</span>';
};
var rimPool = function rimPool(level) {
  return P.RIM.filter(function (r) {
    return r.n === (level >= 3 ? 3 : 1);
  });
};
var rimaDistratores = function rimaDistratores(level, set) {
  return level === 1 || level === 3 ? set.no : level === 2 ? set.mesmo : level === 4 ? [set.no[0], set.no[1], set.mesmo[0]] : [set.mesmo[0], set.mesmo[1], set.no[0]];
};
var rimarLivre = function rimarLivre(level) {
  return level >= 4;
};
var rimaPalavra = function rimaPalavra(w, fim) {
  return w.slice(0, w.length - fim.length) + '<b>' + w.slice(w.length - fim.length) + '</b>';
};
var rimaCartao = function rimaCartao(w, e, fim, cls) {
  return '<span class="emoji" aria-hidden="true">' + e + '</span><span class="' + cls + '">' + rimaPalavra(w, fim) + '</span>';
};
function rimaParEl(set) {
  var box = el('div', 'rimasPar');
  box.dataset.final = set.fim;
  box.innerHTML = '<p><span class="emoji" aria-hidden="true">' + set.e + '</span><span class="palavra-p">' + rimaPalavra(set.p, set.fim) + '</span></p>' + '<span class="rimaMais" aria-hidden="true">+</span>' + '<p><span class="emoji" aria-hidden="true">' + set.ok[1] + '</span><span class="palavra-p">' + rimaPalavra(set.ok[0], set.fim) + '</span></p>' + '<p class="rimaFim">-' + set.fim + '</p>';
  return box;
}
var lerPool = function lerPool(level) {
  return P.LER.filter(function (r) {
    return r.n === level;
  });
};
var lerSilabas = function lerSilabas(set) {
  return set.s && set.s.length ? set.s : [set.ok];
};
var lerLento = function lerLento(set) {
  return lerSilabas(set).join('-');
};
var lerLetras = function lerLetras(w) {
  return '<span class="lerPalavra">' + w.split('').map(function (c, i) {
    return '<span class="lerLetra" style="--i:' + i + '">' + c + '</span>';
  }).join('') + '</span>';
};
function lerDicaEl(set) {
  var box = el('div', 'lerDica');
  box.dataset.palavra = set.ok;
  box.innerHTML = lerSilabas(set).map(function (sil, i) {
    return i === 0 ? '<b>' + sil[0] + '</b>' + sil.slice(1) : sil;
  }).join('-');
  return box;
}
var DADO_G = {
  1: [[4]],
  2: [[0, 8]],
  3: [[0, 4, 8]],
  4: [[0, 2], [6, 8]],
  5: [[0, 2, 6, 8], [4]],
  6: [[0, 3, 6], [2, 5, 8]]
};
var PONT_LIM = [[1, 3], [1, 5], [1, 6], [5, 10]];
var pontGrupos = function pontGrupos(n, padrao) {
  return padrao === 'tenframe' ? n <= 5 ? [n] : [5, n - 5] : DADO_G[n].map(function (g) {
    return g.length;
  });
};
function pontosHTML(n, padrao) {
  var ten = padrao === 'tenframe';
  var s = '<span class="pontosTab ' + (ten ? 'tenframe' : 'dado') + '" aria-hidden="true">';
  if (ten) {
    for (var i = 0; i < 10; i++) {
      var g = i < 5 ? 0 : 1,
        cheia = i < n;
      s += '<span class="pontoCasa' + (cheia ? ' cheia' : '') + '" data-casa="' + i + '">' + (cheia ? '<i class="ponto" data-g="' + g + '" style="--g:' + g + '"></i>' : '') + '</span>';
    }
    return s + '</span>';
  }
  var grelha = {};
  DADO_G[n].forEach(function (gs, gi) {
    return gs.forEach(function (c) {
      grelha[c] = gi;
    });
  });
  for (var _i = 0; _i < 9; _i++) {
    var _g = grelha[_i];
    s += '<span class="pontoCasa' + (_g === undefined ? '' : ' cheia') + '" data-casa="' + _i + '">' + (_g === undefined ? '' : '<i class="ponto" data-g="' + _g + '" style="--g:' + _g + '"></i>') + '</span>';
  }
  return s + '</span>';
}
function pontosDicaEl(n, gs) {
  var box = el('div', 'pontosDica');
  box.dataset.n = String(n);
  box.textContent = gs.join(' + ');
  return box;
}
function faltaTermos(lo, hi, passo, dir) {
  var t = [];
  for (var x = lo; x <= hi; x += passo) t.push(x);
  return dir < 0 ? t.reverse() : t;
}
function faltaSeqBanco(lo, hi, passo, dir) {
  var t = faltaTermos(lo, hi, passo, dir),
    out = [];
  [4, 5].forEach(function (len) {
    for (var i = 0; i + len <= t.length; i++) {
      var nums = t.slice(i, i + len);
      for (var miss = 1; miss < len - 1; miss++) out.push({
        nums: nums,
        miss: miss
      });
    }
  });
  return out;
}
var FALTA_BANCO = [faltaSeqBanco(1, 5, 1, 1), faltaSeqBanco(1, 10, 1, 1), faltaSeqBanco(1, 20, 1, 1), faltaSeqBanco(1, 10, 1, -1), [].concat(faltaSeqBanco(2, 20, 2, 1), faltaSeqBanco(5, 30, 5, 1), faltaSeqBanco(10, 50, 10, 1))];
var faltaChave = function faltaChave(s) {
  return s.nums.join('-') + '@' + s.miss;
};
function faltaFrase(nums, miss) {
  var s = cap(P.NUM[nums[0]]);
  for (var i = 1; i < nums.length; i++) {
    if (i === miss) s += '…';else s += (i === miss + 1 ? ' ' : ', ') + P.NUM[nums[i]];
  }
  return s + '.';
}
function faltaFilaLabel(nums, miss) {
  return nums.map(function (x, i) {
    return i === miss ? '?' : String(x);
  }).join(', ');
}
function faltaFilaEl(nums, miss) {
  var box = el('div', 'faltaFila');
  box.dataset.miss = String(miss);
  box.setAttribute('role', 'img');
  box.setAttribute('aria-label', faltaFilaLabel(nums, miss));
  nums.forEach(function (x, i) {
    var c = el('span', 'faltaCard' + (i === miss ? ' faltaVazia' : ''));
    c.dataset.i = String(i);
    if (i === miss) c.textContent = '?';else {
      c.dataset.n = String(x);
      c.textContent = String(x);
    }
    box.append(c);
  });
  return box;
}
function faltaOkFila(box, nums, miss) {
  var n = nums[miss],
    c = box.querySelector('.faltaCard.faltaVazia');
  if (c) {
    c.textContent = String(n);
    c.dataset.n = String(n);
    c.classList.add('ok');
  }
  box.classList.add('ok');
  box.setAttribute('aria-label', faltaFilaLabel(nums, -1));
}
function faltaDicaEl(a, b) {
  var box = el('div', 'faltaDica');
  box.dataset.antes = String(a);
  box.dataset.depois = String(b);
  box.textContent = P.m.faltaDica(a, b);
  return box;
}
var FALTA_DEMO = [{
  nums: [1, 2, 3, 4, 5],
  miss: 2,
  no: [2, 4]
}, {
  nums: [3, 4, 5, 6, 7],
  miss: 2,
  no: [4, 6]
}, {
  nums: [12, 13, 14, 15, 16],
  miss: 2,
  no: [13, 15]
}, {
  nums: [5, 4, 3, 2, 1],
  miss: 2,
  no: [4, 2]
}, {
  nums: [2, 4, 6, 8, 10],
  miss: 2,
  no: [5, 7]
}];
var GAMES = {
  letras: {
    icon: 'j-letras',
    cor: ['#1B2A4A', '#15233C', '#0C1526', '#FFD479'],
    nv: 5,
    round: function round(gs, level) {
      var m = P.m,
        W = P.W,
        ls = _letras(),
        fora = function fora(x) {
          return x !== L && !(P.conf[L] || '').includes(x);
        };
      var L = wpick(ls, gs.m, G.last);
      G.last = L;
      G.key = L;
      var alvo = pick(W[L]),
        ops = $('opcoes');
      if (level === 4 && G.round % 2 === 0) {
        lupa('<span class="emoji">' + alvo[1] + '</span>');
        var pool = ls.filter(fora);
        if (pool.length < 2) pool = P.BANK.filter(fora);
        shuffle([L].concat(sample(pool, 2))).forEach(function (x) {
          return ops.append(card(letterHTML(x), x === L, x === L ? m.lrOk(alvo[0], L) : m.lrNo(x), x + x.toLowerCase() + ' — ' + m.lAria(x)));
        });
        G.prompt = m.lrPrompt(alvo[0]);
      } else {
        lupa(letterHTML(L));
        var n = [2, 3, 4, 4, 5][level - 1];
        var ds = sample(P.BANK.filter(level === 5 ? function (x) {
          return x !== L;
        } : fora), n - 1).map(function (x) {
          return {
            L: x,
            w: pick(W[x])
          };
        });
        shuffle([{
          L: L,
          w: alvo
        }].concat(ds)).forEach(function (o) {
          var w = o.w[0];
          ops.append(card('<span class="emoji">' + o.w[1] + '</span><span class="palavra"><b>' + w[0] + '</b>' + w.slice(1) + '</span>', o.L === L, o.L === L ? m.lOk(w, L) : m.lNo(w, o.L), w));
        });
        var anc = pick(W[L].filter(function (w) {
          return w !== alvo;
        }));
        G.prompt = level <= 2 ? m.lAjuda(L, anc[0]) : m.lSem(L);
      }
    }
  },
  contar: {
    icon: 'j-contar',
    cor: ['#1C2E52', '#152340', '#0C1526', '#FF9E64'],
    nv: 4,
    round: function round(gs, level) {
      var m = P.m,
        lim = [[1, 5], [1, 10], [6, 20], [1, 20]][level - 1];
      var n = wpick(range(lim[0], lim[1]), gs.m, G.last);
      G.last = n;
      G.key = n;
      var o = pick(OBJ);
      $('cena').append(grupo(n, o, 5, n));
      numCards(n, perto(n, 1, lim[1], level === 4 ? 3 : 2), m.cOk(n, o), m.cNo);
      G.onWrong = resetCount;
      G.prompt = m.cPrompt(o);
    }
  },
  numeros: {
    icon: 'j-numeros',
    cor: ['#16334A', '#11283A', '#0A1725', '#2EC4B6'],
    nv: 5,
    round: function round(gs, level) {
      var m = P.m,
        lim = [[1, 5], [1, 10], [1, 10], [11, 20], [11, 20]][level - 1];
      var n = wpick(range(lim[0], lim[1]), gs.m, G.last);
      G.last = n;
      G.key = n;
      if (level === 3 || level === 5) {
        var o = pick(OBJ);
        lupa(numHTML(n));
        shuffle([n].concat(perto(n, lim[0], lim[1], 2))).forEach(function (k) {
          return $('opcoes').append(card(miniHTML(k, o), k === n, k === n ? m.nqOk(n, o) : m.nqNo(k, n, o), P.qt(k, o)));
        });
        G.prompt = m.nqPrompt(n, o);
      } else {
        lupa('<span class="letra">?</span>');
        numCards(n, perto(n, lim[0], lim[1], level === 1 ? 2 : 3), m.nOk(n), function (x) {
          return m.nNo(x, n);
        });
        G.onOk = function () {
          $('lente').innerHTML = numHTML(n);
        };
        G.prompt = m.nPrompt(n);
      }
    }
  },
  somar: {
    icon: 'j-somar',
    cor: ['#2A2340', '#211B33', '#171226', '#FF8A6B'],
    nv: 4,
    round: function round(gs, level) {
      var m = P.m,
        lim = level === 4 ? [11, 18] : level === 3 ? [6, 10] : [2, 5];
      var sum = wpick(range(lim[0], lim[1]), gs.m, G.last);
      G.last = sum;
      G.key = sum;
      var lo = Math.max(1, sum - 9),
        hi = Math.min(9, sum - 1);
      var a = level === 1 ? sum - 1 : lo + Math.floor(Math.random() * (hi - lo + 1)),
        b = sum - a;
      var o = pick(OBJ);
      var box = el('div', 'soma'),
        mais = el('span', 'mais'),
        conta = el('div', 'conta');
      mais.textContent = '+';
      conta.textContent = a + ' + ' + b + ' = ' + sum;
      box.append(grupo(a, o, Math.min(a, 5), sum), mais, grupo(b, o, Math.min(b, 5), sum), conta);
      $('cena').append(box);
      numCards(sum, perto(sum, lim[0], lim[1], 2), m.bem + ' ' + m.sFim(a, b, sum), function (x) {
        return m.sNo(x, o);
      });
      G.onOk = function () {
        return conta.classList.add('ver');
      };
      G.onWrong = resetCount;
      G.prompt = m.sPrompt(a, b, o);
    }
  },
  mais: {
    icon: 'j-mais',
    cor: ['#2B2640', '#221D33', '#171226', '#8FD8FF'],
    nv: 5,
    round: function round(gs, level) {
      var m = P.m,
        hi = [5, 10, 10, 20, 20][level - 1];
      var n = wpick(range(level === 1 ? 3 : level === 5 ? 2 : 1, hi), gs.m, G.last);
      G.last = n;
      G.key = n;
      var mais = level === 1 || n === hi || n !== 1 && Math.random() < .5,
        k;
      if (level === 5) {
        mais = Math.random() < .5;
        k = mais ? n - 1 : n + 1;
        if (k < 1) {
          k = n + 1;
          mais = false;
        } else if (k > 20) {
          k = n - 1;
          mais = true;
        }
      } else k = mais ? 1 + Math.floor(Math.random() * (level === 1 ? n - 2 : n - 1)) : n + 1 + Math.floor(Math.random() * (hi - n));
      if (level >= 3) {
        lupa('<span class="letra">?</span>');
        shuffle([n, k]).forEach(function (x) {
          return $('opcoes').append(card(numHTML(x), x === n, x === n ? m.mnOk(n, k, mais) : m.mnNo(x, mais), numLabel(x)));
        });
        G.prompt = m.mnPrompt(mais);
      } else {
        var o = pick(OBJ);
        lupa('<span class="emoji">' + des(o) + '</span>');
        shuffle([n, k]).forEach(function (x) {
          return $('opcoes').append(card(miniHTML(x, o), x === n, x === n ? m.mgOk(n, k, o, mais) : m.mgNo(x, o, mais), P.qt(x, o)));
        });
        G.prompt = m.mgPrompt(o, mais);
      }
    }
  },
  juntar: {
    icon: 'j-juntar',
    cor: ['#241F45', '#1C1838', '#131028', '#C4A7FF'],
    nv: 5,
    round: function round(gs, level) {
      var d = P.juntar(level, function (list, kf) {
        var keys = list.map(kf),
          k = wpick(keys, gs.m, G.last);
        G.last = k;
        return list[keys.indexOf(k)];
      });
      G.key = d.key;
      var box = el('div', 'pilha'),
        em = el('span', 'emoji');
      em.textContent = d.emoji;
      box.append(em);
      $('cena').append(box);
      pecas(box, d);
      G.prompt = d.prompt;
    }
  },
  memoria: {
    icon: 'j-memoria',
    cor: ['#232B52', '#1B2242', '#101A2E', '#C4A7FF'],
    nv: MEMPARS.length,
    rondas: 1,
    round: function round(gs, level) {
      var u = P.ui,
        npares = P.MEMPARS[level - 1],
        itens = sample(P.MEM, npares);
      G.key = 'mem';
      G.mem = {
        abertas: [],
        pares: 0,
        total: npares,
        bloq: false
      };
      G.prompt = P.m.memPrompt;
      var ops = $('opcoes');
      ops.classList.add('memoria');
      shuffle(itens.concat(itens)).forEach(function (it) {
        var emoji = it[0],
          nome = it[1];
        var b = el('button', 'carta memCarta');
        b.type = 'button';
        b.dataset.item = nome;
        b.innerHTML = '<span class="costa" aria-hidden="true">★</span><span class="frente" aria-hidden="true">' + emoji + '</span>';
        b.setAttribute('aria-label', u.memBaixo);
        b.addEventListener('click', function () {
          return viraMem(b, nome);
        });
        ops.append(b);
      });
    }
  },
  formas: {
    icon: 'j-formas',
    cor: ['#2B2740', '#221F35', '#171528', '#FFD479'],
    nv: FORMA_NIVEIS.length,
    round: function round(gs, level) {
      var m = P.m,
        F = P.FORM,
        n = FORMA_NIVEIS[level - 1];
      var ativas = F.slice(0, n.formas),
        alvo = pick(ativas);
      G.key = alvo[0];
      var resto = ativas.filter(function (x) {
        return x[0] !== alvo[0];
      });
      var cor = n.cor ? pick(CORES_FORMA) : 0;
      var outras;
      if (n.parecidas) {
        var _perto = resto.filter(function (x) {
          return (FORMA_PARES[alvo[0]] || []).indexOf(x[0]) >= 0;
        });
        outras = sample(_perto, Math.min(_perto.length, Math.round((n.opcoes - 1) / 2)));
        outras = outras.concat(sample(resto.filter(function (x) {
          return outras.indexOf(x) < 0;
        }), n.opcoes - 1 - outras.length));
      } else outras = sample(resto, n.opcoes - 1);
      shuffle([alvo].concat(outras)).forEach(function (s) {
        var esc = n.esc[0] === 1 ? 1 : +(n.esc[0] + Math.random() * (n.esc[1] - n.esc[0])).toFixed(2);
        var b = card(formaSVG(s[0], cor || s[3], formaRot(s[0], n.rot), esc), s[0] === alvo[0], s[0] === alvo[0] ? m.formasOk(alvo[2], alvo[1]) : m.formasNo(s[2], s[1], alvo[2], alvo[1]), s[1]);
        b.dataset.forma = s[0];
        b.classList.add('formaCarta');
        $('opcoes').append(b);
      });
      $('opcoes').dataset.formas = ativas.map(function (x) {
        return x[0];
      }).join(' ');
      G.prompt = m.formasPrompt(alvo[2], alvo[1]);
      if (n.rot && !G.aviso[level]) {
        G.aviso[level] = 1;
        var nota = el('p', 'nota formaNota');
        nota.textContent = m.formasRodado;
        $('cena').append(nota);
      }
    }
  },
  palmas: {
    icon: 'j-palmas',
    cor: ['#1E3050', '#162640', '#0B1628', '#FFD479'],
    nv: 5,
    round: function round(gs, level) {
      var m = P.m,
        u = P.ui,
        bank = P.PAL,
        nSyl = function nSyl(w) {
          return w.s.length;
        },
        ops = $('opcoes');
      ops.classList.add('palmasOps');
      if (level === 5) {
        var par = pick(P.CMP5),
          a = bank[par[0]],
          b = bank[par[1]];
        var menos = nSyl(a) < nSyl(b) ? a : b;
        G.key = menos.p;
        G.last = menos.p;
        var ordem = shuffle([a, b]);
        ordem.forEach(function (w) {
          var c = card('<span class="emoji" aria-hidden="true">' + w.e + '</span><span class="palavra-p">' + w.p + '</span>', w === menos, w === menos ? m.palmasCmpOk(w, nSyl(w)) : m.palmasCmpMenosNo(w, nSyl(w)), w.p);
          c.classList.add('palmaOpt');
          c.dataset.palavra = w.p;
          c.dataset.silabas = String(nSyl(w));
          ops.append(c);
        });
        G.onOk = function () {
          var box = el('div', 'palmasSplit');
          ordem.forEach(function (w) {
            var p = el('p'),
              b = el('b');
            b.textContent = w.p;
            p.append(b);
            if (nSyl(w) > 1) {
              var sp = el('span');
              sp.textContent = w.s.join(' · ');
              p.append(sp);
            }
            box.append(p);
          });
          $('cena').append(box);
        };
        G.prompt = m.palmasCmpMenos(ordem[0].p, ordem[1].p);
      } else if (level >= 4 && G.round % 2 === 0) {
        var _a = pick(bank),
          _b = pick(bank.filter(function (w) {
            return nSyl(w) !== nSyl(_a);
          }));
        var mais = nSyl(_a) > nSyl(_b) ? _a : _b;
        G.key = mais.p;
        G.last = mais.p;
        var _ordem = shuffle([_a, _b]);
        _ordem.forEach(function (w) {
          var c = card('<span class="emoji" aria-hidden="true">' + w.e + '</span><span class="palavra-p">' + w.p + '</span>', w === mais, w === mais ? m.palmasCmpOk(w, nSyl(w)) : m.palmasCmpNo(w, nSyl(w)), w.p);
          c.classList.add('palmaOpt');
          c.dataset.palavra = w.p;
          c.dataset.silabas = String(nSyl(w));
          ops.append(c);
        });
        G.onOk = function () {
          var box = el('div', 'palmasSplit');
          _ordem.forEach(function (w) {
            var p = el('p'),
              b = el('b');
            b.textContent = w.p;
            p.append(b);
            if (nSyl(w) > 1) {
              var s = el('span');
              s.textContent = w.s.join(' · ');
              p.append(s);
            }
            box.append(p);
          });
          $('cena').append(box);
        };
        G.prompt = m.palmasCmp(_ordem[0].p, _ordem[1].p);
      } else {
        var pool = level === 1 ? bank.filter(function (w) {
          return nSyl(w) <= 2;
        }) : level === 2 ? bank.filter(function (w) {
          return nSyl(w) === 3;
        }) : level === 3 ? bank.filter(function (w) {
          return nSyl(w) === 4;
        }) : bank;
        var keys = pool.map(function (w) {
            return w.p;
          }),
          k = wpick(keys, gs.m, G.last);
        G.last = k;
        var w = pool[keys.indexOf(k)];
        G.key = k;
        var box = el('div', 'palmasPalavra');
        box.dataset.palavra = w.p;
        box.dataset.silabas = String(nSyl(w));
        box.innerHTML = palmasCartao(w);
        $('cena').append(box);
        shuffle(range(1, 4)).forEach(function (n) {
          var c = card(palmasHTML(n), n === nSyl(w), n === nSyl(w) ? m.palmasOk(w, n) : m.palmasNo(w), u.palma(n));
          c.classList.add('palmaNum');
          c.dataset.palmas = String(n);
          ops.append(c);
        });
        G.onOk = function () {
          box.classList.add('ver');
          box.querySelector('.silabas').classList.add('ver');
        };
        G.prompt = m.palmasPrompt(w);
      }
    }
  },
  comeca: {
    icon: 'j-comeca',
    cor: ['#1D2F4E', '#15253E', '#0B1628', '#FFD479'],
    nv: 4,
    round: function round(gs, level) {
      var m = P.m,
        pool = somPool(level),
        keys = pool.map(function (s) {
          return s.l;
        });
      var k = wpick(keys, gs.m, G.last);
      G.last = k;
      var alvo = pool[keys.indexOf(k)];
      G.key = k;
      var modelo = pick(alvo.pal),
        alvoP = pick(alvo.pal.filter(function (w) {
          return w !== modelo;
        }));
      var outras = sample(pool.filter(function (s) {
        return s.l !== k;
      }), level === 4 ? 4 : level === 3 ? 3 : 2);
      var itens = shuffle([{
        s: alvo,
        p: alvoP
      }].concat(outras.map(function (s) {
        return {
          s: s,
          p: pick(s.pal)
        };
      })));
      var ops = $('opcoes');
      ops.dataset.som = alvo.l;
      ops.dataset.modelo = modelo[0];
      if (level >= 2) lupa('<span class="letra">' + alvo.l + '</span>');
      itens.forEach(function (o) {
        var ok = o.s === alvo,
          msg = ok ? m.somOk(o.p[0], alvo.l) : m.somNo(alvo.fala, modelo[0]);
        var b = card(somParte(o.p, o.s.l), ok, msg, o.p[0]);
        b.classList.add('somCarta');
        b.dataset.som = o.s.l;
        b.dataset.palavra = o.p[0];
        ops.append(b);
      });
      G.onWrong = function () {
        document.querySelectorAll('#opcoes .somCarta.no').forEach(function (b) {
          b.disabled = true;
        });
      };
      var nomes = itens.map(function (o) {
        return o.p[0];
      });
      G.prompt = level === 1 ? m.somPrompt1(nomes, modelo[0]) : m.somPrompt2(nomes, alvo.fala, modelo[0]);
    }
  },
  rimar: {
    icon: 'j-rimar',
    cor: ['#223159', '#1A2646', '#101A30', '#FF8A6B'],
    nv: 5,
    round: function round(gs, level) {
      var m = P.m,
        pool = rimPool(level),
        keys = pool.map(function (r) {
          return r.p;
        });
      var k = wpick(keys, gs.m, G.last);
      G.last = k;
      var set = pool[keys.indexOf(k)];
      G.key = k;
      var no = rimaDistratores(level, set),
        livre = rimarLivre(level);
      var itens = shuffle([{
        p: set.ok,
        ok: true
      }].concat(no.map(function (p) {
        return {
          p: p,
          ok: false
        };
      })));
      var nomes = itens.map(function (o) {
        return o.p[0];
      });
      var box = el('div', 'rimasAlvo');
      box.dataset.palavra = set.p;
      box.dataset.final = set.fim;
      box.innerHTML = rimaCartao(set.p, set.e, set.fim, 'palavra-p');
      $('cena').append(box);
      itens.forEach(function (o) {
        var b = card(rimaCartao(o.p[0], o.p[1], set.fim, 'palavra'), o.ok, o.ok ? m.rimaOk(set.p, o.p[0], set.fim) : livre ? m.rimaNoLivre(set.p) : m.rimaNo(set.p, nomes), o.p[0]);
        b.classList.add('rimaOpt');
        b.dataset.palavra = o.p[0];
        b.dataset.rima = o.ok ? '1' : '0';
        $('opcoes').append(b);
      });
      G.onOk = function () {
        $('cena').append(rimaParEl(set));
      };
      G.onWrong = function () {
        document.querySelectorAll('#opcoes .rimaOpt.no').forEach(function (b) {
          return b.disabled = true;
        });
      };
      G.prompt = livre ? m.rimaPromptLivre(set.p) : m.rimaPrompt(set.p, nomes);
    }
  },
  ler: {
    icon: 'j-ler',
    cor: ['#1F2E4E', '#172540', '#0C172A', '#8FD8FF'],
    nv: 5,
    round: function round(gs, level) {
      var m = P.m,
        u = P.ui,
        pool = lerPool(level),
        keys = pool.map(function (r) {
          return r.ok;
        });
      var k = wpick(keys, gs.m, G.last);
      G.last = k;
      var set = pool[keys.indexOf(k)];
      G.key = k;
      var box = el('div', 'lerAlvo');
      box.dataset.palavra = set.ok;
      box.dataset.nivel = String(level);
      box.setAttribute('role', 'img');
      box.setAttribute('aria-label', u.lerImagem);
      box.innerHTML = '<span class="emoji" aria-hidden="true">' + set.e + '</span>';
      $('cena').append(box);
      var ops = $('opcoes');
      ops.classList.add('lerOps');
      shuffle(set.ops.slice()).forEach(function (w) {
        var b = card(lerLetras(w), w === set.ok, w === set.ok ? m.lerOk(w) : m.lerNo(lerLento(set)), w);
        b.classList.add('lerOpt');
        b.dataset.palavra = w;
        b.dataset.certo = w === set.ok ? '1' : '0';
        ops.append(b);
      });
      G.onOk = function () {
        var d = $('cena').querySelector('.lerDica');
        if (d) d.remove();
      };
      G.onWrong = function () {
        document.querySelectorAll('#opcoes .lerOpt.no').forEach(function (b) {
          return b.disabled = true;
        });
        if (!$('cena').querySelector('.lerDica')) $('cena').append(lerDicaEl(set));
      };
      G.prompt = level === 1 ? m.lerPrompt1(set.ok) : m.lerPrompt;
    }
  },
  pontinhos: {
    icon: 'j-pontinhos',
    cor: ['#1E3050', '#162640', '#0B1628', '#FFD479'],
    nv: 4,
    round: function round(gs, level) {
      var m = P.m,
        lim = PONT_LIM[level - 1],
        padrao = level >= 4 ? 'tenframe' : 'dado';
      var n = wpick(range(lim[0], lim[1]), gs.m, G.last);
      G.last = n;
      G.key = n;
      var grupos = pontGrupos(n, padrao);
      var box = el('div', 'pontosCartao');
      box.dataset.n = String(n);
      box.dataset.padrao = padrao;
      box.dataset.nivel = String(level);
      box.innerHTML = pontosHTML(n, padrao);
      $('cena').append(box);
      var ops = $('opcoes');
      ops.classList.add('pontosOps');
      shuffle([n].concat(perto(n, lim[0], lim[1], 2))).forEach(function (x) {
        var b = card(numHTML(x), x === n, x === n ? m.pontOk(n, grupos) : m.pontDica(n, grupos), numLabel(x));
        b.classList.add('pontosOpt');
        b.dataset.n = String(x);
        b.dataset.certo = x === n ? '1' : '0';
        ops.append(b);
      });
      G.onOk = function () {
        box.classList.add('ok');
        var d = $('cena').querySelector('.pontosDica');
        if (d) d.remove();
      };
      G.onWrong = function () {
        document.querySelectorAll('#opcoes .pontosOpt.no').forEach(function (b) {
          return b.disabled = true;
        });
        if (grupos.length > 1 && !$('cena').querySelector('.pontosDica')) $('cena').append(pontosDicaEl(n, grupos));
      };
      G.prompt = m.pontPrompt;
    }
  },
  falta: {
    icon: 'j-falta',
    cor: ['#1F3157', '#172643', '#0B172B', '#C4A7FF'],
    nv: 5,
    round: function round(gs, level) {
      var m = P.m,
        banco = FALTA_BANCO[level - 1],
        chaves = banco.map(faltaChave);
      var k = wpick(chaves, gs.m, G.last);
      G.last = k;
      G.key = k;
      var seq = banco[chaves.indexOf(k)],
        nums = seq.nums,
        miss = seq.miss;
      var n = nums[miss],
        antes = nums[miss - 1],
        depois = nums[miss + 1];
      var box = faltaFilaEl(nums, miss);
      box.dataset.nivel = String(level);
      box.dataset.resposta = String(n);
      $('cena').append(box);
      var ops = $('opcoes');
      ops.classList.add('faltaOps');
      var lo = Math.min.apply(Math, _toConsumableArray(nums)),
        hi = Math.max.apply(Math, _toConsumableArray(nums));
      shuffle([n].concat(perto(n, lo, hi, 2))).forEach(function (x) {
        var b = card(numHTML(x), x === n, x === n ? m.faltaOk(n) : m.faltaNo(faltaFrase(nums, miss), antes, depois), numLabel(x));
        b.classList.add('faltaOpt');
        b.dataset.n = String(x);
        b.dataset.certo = x === n ? '1' : '0';
        ops.append(b);
      });
      G.onOk = function () {
        faltaOkFila(box, nums, miss);
        var d = $('cena').querySelector('.faltaDica');
        if (d) d.remove();
      };
      G.onWrong = function () {
        document.querySelectorAll('#opcoes .faltaOpt.no').forEach(function (b) {
          return b.disabled = true;
        });
        if (!$('cena').querySelector('.faltaDica')) $('cena').append(faltaDicaEl(antes, depois));
      };
      G.prompt = m.faltaPrompt(faltaFrase(nums, miss));
    }
  },
  diferente: {
    icon: 'j-diferente',
    cor: ['#2A2440', '#221D33', '#15121F', '#FFD479'],
    nv: DIF_NIVEIS.length,
    round: function round(gs, level) {
      var m = P.m,
        N = DIF_NIVEIS[level - 1],
        banco = N.facil ? DIF_FACIL : DIF_PAREJOS;
      var i = Math.floor(Math.random() * banco.length);
      if (banco[i] === G.last) i = (i + 1) % banco.length;
      G.last = banco[i];
      var base = banco[i],
        _ref2 = Math.random() < .5 ? [base[0], base[1]] : [base[1], base[0]],
        _ref3 = _slicedToArray(_ref2, 2),
        a = _ref3[0],
        b = _ref3[1];
      var ops = $('opcoes'),
        alvo = Math.floor(Math.random() * N.n);
      G.key = base.join('|');
      ops.classList.add('difOps');
      ops.style.setProperty('--cols', String(N.n === 4 ? 2 : N.n === 12 ? 4 : 3));
      for (var k = 0; k < N.n; k++) {
        var c = card('<span class="emoji" aria-hidden="true">' + (k === alvo ? b : a) + '</span>', k === alvo, k === alvo ? m.difOk : m.difNo, P.ui.difCarta(k + 1));
        c.classList.add('difCarta');
        c.dataset.dif = k === alvo ? '1' : '0';
        ops.append(c);
      }
      G.prompt = m.difPrompt;
    }
  },
  cores: {
    icon: 'j-cores',
    cor: ['#1E2E4E', '#172540', '#0C172A', '#FF9ECF'],
    nv: CORES_NIVEIS.length,
    round: function round(gs, level) {
      var m = P.m,
        C = P.CORES,
        N = CORES_NIVEIS[level - 1],
        ativas = C.slice(0, N.cores),
        alvo = pick(ativas);
      G.key = alvo[0];
      var outras = sample(ativas.filter(function (x) {
        return x !== alvo;
      }), N.op - 1);
      shuffle([alvo].concat(outras)).forEach(function (c) {
        var b = card('<span class="corBlob" style="background:' + c[2] + ';--cor:' + c[2] + '"><i class="corPad ' + c[3] + '" aria-hidden="true"></i><b class="corSym" aria-hidden="true">' + c[4] + '</b></span>', c === alvo, c === alvo ? m.coresOk(alvo[1]) : m.coresNo(c[1], alvo[1]), c[1]);
        b.classList.add('corCarta');
        b.dataset.cor = c[0];
        $('opcoes').append(b);
      });
      G.prompt = m.coresPrompt(alvo[1]);
    }
  },
  sequencia: {
    icon: 'j-sequencia',
    cor: ['#22304E', '#1B2740', '#0F1728', '#8FD8FF'],
    nv: SEQ_NIVEIS.length,
    round: function round(gs, level) {
      var m = P.m,
        N = SEQ_NIVEIS[level - 1],
        p = N.p,
        k = Math.max.apply(Math, _toConsumableArray(p)) + 1;
      var itens = shuffle(P.MEM.slice()).slice(0, k),
        seq = [];
      for (var i = 0; i < N.n; i++) seq.push(itens[p[i % p.length]]);
      var resp = itens[p[N.n % p.length]];
      G.key = resp[1];
      var fila = el('div', 'seqFila');
      seq.forEach(function (it, i) {
        var c = el('span', 'seqCasa');
        c.dataset.seq = String(i);
        c.setAttribute('aria-hidden', 'true');
        c.textContent = it[0];
        fila.append(c);
      });
      var q = el('span', 'seqCasa seqQ');
      q.textContent = '?';
      q.setAttribute('aria-hidden', 'true');
      fila.append(q);
      $('cena').append(fila);
      shuffle([resp].concat(sample(P.MEM.filter(function (x) {
        return x !== resp;
      }), 2))).forEach(function (it) {
        var b = card('<span class="emoji" aria-hidden="true">' + it[0] + '</span>', it === resp, it === resp ? m.seqOk : m.seqNo, it[1]);
        b.classList.add('seqOpt');
        b.dataset.seqResp = it === resp ? '1' : '0';
        $('opcoes').append(b);
      });
      G.prompt = m.seqPrompt;
    }
  },
  sombra: {
    icon: 'j-sombra',
    cor: ['#1F2A46', '#18213A', '#0C1324', '#C4A7FF'],
    nv: SOMBRA_NIVEIS.length,
    round: function round(gs, level) {
      var m = P.m,
        N = SOMBRA_NIVEIS[level - 1],
        alvo = pick(P.MEM);
      G.key = alvo[1];
      lupa('<span class="emoji sombraAlvo' + (N.rot ? ' rot' + N.rot : '') + '" aria-hidden="true">' + alvo[0] + '</span>');
      shuffle([alvo].concat(sample(P.MEM.filter(function (x) {
        return x !== alvo;
      }), N.op - 1))).forEach(function (it) {
        var b = card('<span class="emoji sombraOp" aria-hidden="true">' + it[0] + '</span>', it === alvo, it === alvo ? m.sombraOk : m.sombraNo, it[1]);
        b.classList.add('sombraCarta');
        b.dataset.sombra = it === alvo ? '1' : '0';
        $('opcoes').append(b);
      });
      G.prompt = m.sombraPrompt;
    }
  }
};
var meta = function meta(k) {
  return P.jogos[k];
};
var rondasDe = function rondasDe(k) {
  return GAMES[k].rondas || S.rounds;
};
var gs0 = function gs0() {
  return {
    level: 1,
    up: 0,
    down: 0,
    fixed: 0,
    m: {}
  };
};
function fixP(p, i) {
  if (typeof p.name !== 'string' || /^(Jogador|Player|Criança|Child) (?:[1-9]|10)$/.test(p.name)) p.name = '';
  p.name = p.name.slice(0, NOME_MAX);
  p.av = AVD[p.av] ? p.av : AVS[i % AVS.length];
  p.sexo = p.sexo === 'f' ? 'f' : 'm';
  p.faixa = FAIXAS.includes(p.faixa) ? p.faixa : '5-6';
  p.duelos = Array.isArray(p.duelos) ? p.duelos.filter(function (d) {
    return d && _typeof(d) === 'object' && isFinite(d.pontos);
  }).slice(-10).map(function (d) {
    return {
      t: +d.t || 0,
      pontos: Math.max(0, Math.min(5, d.pontos | 0)),
      rival: String(d.rival || '').slice(0, NOME_MAX),
      venceu: !!d.venceu
    };
  }) : [];
  p.companhia = Array.isArray(p.companhia) ? p.companhia.filter(function (d) {
    return d && _typeof(d) === 'object' && isFinite(d.pontos);
  }).slice(-10).map(function (d) {
    return {
      t: +d.t || 0,
      jogo: GIDS.includes(d.jogo) ? d.jogo : 'letras',
      pontos: Math.max(0, Math.min(20, d.pontos | 0)),
      max: Math.max(1, Math.min(20, d.max | 0)) || 5,
      jogadores: Array.isArray(d.jogadores) ? d.jogadores.slice(0, 4).map(function (x) {
        return String(x).slice(0, NOME_MAX);
      }) : [],
      venceu: !!d.venceu
    };
  }) : [];
  if (!p.g) {
    p.g = {
      letras: {
        level: p.level || 1,
        up: p.up || 0,
        down: p.down || 0,
        fixed: 0,
        m: p.m || {}
      }
    };
    delete p.level;
    delete p.up;
    delete p.down;
    delete p.m;
  }
  if (p.online && _typeof(p.online) === 'object' && typeof p.online.token === 'string' && p.online.token && typeof p.online.nome === 'string') {
    p.online = {
      token: p.online.token,
      nome: p.online.nome,
      avatar: typeof p.online.avatar === 'string' ? p.online.avatar : ''
    };
  } else p.online = null;
  ['g', 'ge'].forEach(function (c) {
    if (!p[c] || _typeof(p[c]) !== 'object') p[c] = {};
    GIDS.forEach(function (k) {
      if (!p[c][k]) p[c][k] = gs0();
      var g = p[c][k],
        mx = GAMES[k].nv;
      g.level = Math.min(Math.max(1, g.level | 0), mx);
      g.fixed = Math.min(Math.max(0, g.fixed | 0), mx);
      g.up = g.up | 0;
      g.down = g.down | 0;
      g.m = g.m || {};
    });
  });
  return p;
}
var def = function def() {
  return {
    t: 0,
    players: [fixP({}, 0)],
    letters: PACKS.pt.letras0.slice(),
    lettersEn: PACKS.en.letras0.slice(),
    rounds: 8,
    faixa: '5-6',
    audio: 'lib',
    velocidade: 'normal',
    mudo: false,
    lastGame: ''
  };
};
function limpa(r) {
  try {
    if (r && Array.isArray(r.players) && r.players.length && Array.isArray(r.letters)) {
      r.letters = r.letters.filter(function (l) {
        return PACKS.pt.W[l];
      });
      r.lettersEn = Array.isArray(r.lettersEn) ? r.lettersEn.filter(function (l) {
        return PACKS.en.W[l];
      }) : [];
      if (r.lettersEn.length < 3) r.lettersEn = PACKS.en.letras0.slice();
      r.players = r.players.slice(0, 4).map(function (p, i) {
        var tinha = !!p && FAIXAS.includes(p.faixa);
        var q = fixP(p && _typeof(p) === 'object' ? p : {}, i);
        if (!tinha) q.faixa = FAIXAS.includes(r.faixa) ? r.faixa : '5-6';
        return q;
      });
      r.rounds = [6, 8, 10].includes(r.rounds) ? r.rounds : 8;
      r.t = +r.t || 1;
      r.faixa = FAIXAS.includes(r.faixa) ? r.faixa : '5-6';
      r.audio = r.audio === 'tts' ? 'tts' : 'lib';
      r.velocidade = r.velocidade === 'devagar' ? 'devagar' : 'normal';
      r.mudo = r.mudo === true;
      r.lastGame = GIDS.includes(r.lastGame) ? r.lastGame : '';
      if (r.letters.length >= 3) return r;
    }
  } catch (e) {}
  return null;
}
function load() {
  var r = null;
  try {
    r = JSON.parse(localStorage.getItem(KEY));
  } catch (e) {}
  return limpa(r) || def();
}
function saveLocal() {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch (e) {}
}
function save() {
  S.t = Date.now();
  saveLocal();
  agendaEnvio();
}
var S = load();
var GK = function GK() {
  return LANG === 'en' ? 'ge' : 'g';
};
var LK = function LK() {
  return LANG === 'en' ? 'lettersEn' : 'letters';
};
var gsDe = function gsDe(p, k) {
  return p[GK()][k];
};
var _letras = function letras() {
  return S[LK()];
};
var SYS_MAX = 4,
  ELENCO_MAX = 10;
var EXTRAS = [];
var elenco = function elenco() {
  return S.players.concat(EXTRAS);
};
var eExtra = function eExtra(i) {
  return i >= S.players.length;
};
var pjAt = function pjAt(i) {
  return eExtra(i) ? EXTRAS[i - S.players.length] || S.players[S.players.length - 1] : S.players[i];
};
var nomeJ = function nomeJ(i) {
  var p = pjAt(i);
  return p && p.name || P.ui.jogador(i + 1);
};
var sexJ = function sexJ(i) {
  var p = pjAt(i);
  return p && p.name && p.sexo === 'f' ? 'f' : 'm';
};
var synth = 'speechSynthesis' in window ? window.speechSynthesis : null;
function findVoice() {
  if (!synth) return;
  var vs = [];
  try {
    vs = synth.getVoices() || [];
  } catch (e) {}
  var nl = (navigator.language || '').replace('_', '-').toLowerCase();
  voice = null;
  if (LANG === 'en' && /^en/.test(nl)) voice = vs.find(function (v) {
    return (v.lang || '').replace('_', '-').toLowerCase() === nl;
  }) || null;
  var _loop2 = function _loop2(i) {
    voice = vs.find(function (v) {
      return P.vozes[i].test(v.lang || '');
    }) || null;
  };
  for (var i = 0; !voice && i < P.vozes.length; i++) {
    _loop2(i);
  }
  if (voice) $('semvoz').hidden = true;
}
if (synth) {
  try {
    synth.addEventListener('voiceschanged', findVoice);
  } catch (e) {}
}
var avisoT = null;
function avisoVoz() {
  clearTimeout(avisoT);
  $('semvoz').hidden = true;
  avisoT = setTimeout(function () {
    $('semvoz').hidden = !!voice;
  }, 2500);
}
var VEL_DEVAGAR = .8,
  VEL_TTS = .85;
var velocidadeAudio = function velocidadeAudio() {
  return S.velocidade === 'devagar' ? VEL_DEVAGAR : 1;
};
function fala(t) {
  var u = new SpeechSynthesisUtterance(t);
  u.lang = voice && voice.lang || P.fala;
  if (voice) u.voice = voice;
  u.rate = VEL_TTS * velocidadeAudio();
  return u;
}
var AUDIO = {},
  audioAtual = null;
var MANIFESTS = {},
  MANIFEST_RAW = {},
  MANIFEST_OK = {},
  MANIFEST_TIMEOUT = 800;
var mkey = function mkey(nome, lang) {
  return (lang || LANG) + '|' + nome;
};
function loadManifest(nome) {
  var k = mkey(nome);
  if (MANIFESTS[k]) return MANIFESTS[k];
  var lang = LANG;
  var url = 'assets/audio/' + lang + '/manifest.' + nome + '.json';
  var p = (typeof fetch === 'function' ? fetch(url) : Promise.reject()).then(function (r) {
    return r && r.ok ? r.json() : null;
  }).then(function (m) {
    if (m && _typeof(m) === 'object') {
      MANIFEST_RAW[k] = m;
      if (lang === LANG) for (var h in m) if (typeof m[h] === 'string') AUDIO[h] = m[h];
      MANIFEST_OK[k] = true;
      return true;
    }
    return false;
  }).catch(function () {
    return false;
  });
  MANIFESTS[k] = p;
  return p;
}
var manifestPronto = function manifestPronto(jogo) {
  return !!MANIFEST_OK[mkey('comum')] && (!jogo || !GIDS.includes(jogo) || !!MANIFEST_OK[mkey(jogo)]);
};
function manifestReady(jogo) {
  var ps = [loadManifest('comum')];
  if (jogo && GIDS.includes(jogo)) ps.push(loadManifest(jogo));
  return Promise.race([Promise.all(ps).then(function () {
    return true;
  }, function () {
    return false;
  }), new Promise(function (res) {
    return setTimeout(function () {
      return res(false);
    }, MANIFEST_TIMEOUT);
  })]);
}
loadManifest('comum');
function trocaIdiomaAudio() {
  pararPrefetch();
  pararAudio();
  AUDIO = {};
  for (var k in MANIFEST_RAW) {
    if (!k.startsWith(LANG + '|')) continue;
    var m = MANIFEST_RAW[k];
    for (var h in m) if (typeof m[h] === 'string') AUDIO[h] = m[h];
  }
  if (!MANIFEST_OK[mkey('comum')]) loadManifest('comum');
}
var PRE = {
  tok: 0,
  id: 0
};
function pararPrefetch() {
  PRE.tok++;
  try {
    if (PRE.id) cancelIdleCallback(PRE.id);
  } catch (e) {}
  try {
    if (PRE.id) clearTimeout(PRE.id);
  } catch (e) {}
  PRE.id = 0;
}
function prefetchPermitido() {
  if (typeof fetch !== 'function' || typeof caches === 'undefined') return false;
  try {
    if (!/^https?:$/.test(location.protocol)) return false;
  } catch (e) {
    return false;
  }
  try {
    var c = navigator.connection;
    if (c && (c.saveData === true || /^(slow-)?2g$/.test(c.effectiveType || ''))) return false;
  } catch (e) {}
  return true;
}
function prefetchJogo(jogo) {
  if (!jogo || !GIDS.includes(jogo)) return;
  pararPrefetch();
  if (!prefetchPermitido()) return;
  var tok = PRE.tok;
  var depois = function depois() {
    if (tok !== PRE.tok || !G || G.game !== jogo) return;
    var m = MANIFEST_RAW[mkey(jogo)];
    if (!m) return;
    var fila = [],
      vistos = {};
    for (var h in m) {
      var rel = m[h];
      if (typeof rel === 'string' && !vistos[rel]) {
        vistos[rel] = 1;
        fila.push(rel);
      }
    }
    var ativos = 0;
    var ocioso = function ocioso(fn) {
      if (tok !== PRE.tok) return;
      if (typeof requestIdleCallback === 'function') {
        try {
          PRE.id = requestIdleCallback(fn, {
            timeout: 1000
          });
          return;
        } catch (e) {}
      }
      PRE.id = setTimeout(fn, 0);
    };
    var _bomba = function bomba() {
      if (tok !== PRE.tok) return;
      while (ativos < 3 && fila.length) {
        var url = fila.shift();
        ativos++;
        var _p = void 0;
        try {
          _p = fetch(url);
        } catch (e) {
          _p = Promise.reject(e);
        }
        _p.catch(function () {}).then(function () {
          ativos--;
          if (tok === PRE.tok) _bomba();
        });
      }
    };
    ocioso(_bomba);
  };
  var p = loadManifest(jogo);
  if (p && typeof p.then === 'function') p.then(depois, depois);else depois();
}
function sha1Hex(str) {
  try {
    var b = new TextEncoder().encode(str),
      len = b.length,
      total = len + 9 + 63 & ~63;
    var buf = new Uint8Array(total);
    buf.set(b);
    buf[len] = 0x80;
    var dv = new DataView(buf.buffer);
    dv.setUint32(total - 8, len >>> 29, false);
    dv.setUint32(total - 4, len * 8 >>> 0, false);
    var h0 = 0x67452301,
      h1 = 0xEFCDAB89,
      h2 = 0x98BADCFE,
      h3 = 0x10325476,
      h4 = 0xC3D2E1F0;
    var w = new Int32Array(80);
    for (var off = 0; off < total; off += 64) {
      for (var i = 0; i < 16; i++) w[i] = dv.getInt32(off + i * 4, false);
      for (var _i2 = 16; _i2 < 80; _i2++) {
        var x = w[_i2 - 3] ^ w[_i2 - 8] ^ w[_i2 - 14] ^ w[_i2 - 16];
        w[_i2] = x << 1 | x >>> 31;
      }
      var a = h0,
        bb = h1,
        c = h2,
        d = h3,
        e = h4;
      for (var _i3 = 0; _i3 < 80; _i3++) {
        var f = void 0,
          k = void 0;
        if (_i3 < 20) {
          f = bb & c | ~bb & d;
          k = 0x5A827999;
        } else if (_i3 < 40) {
          f = bb ^ c ^ d;
          k = 0x6ED9EBA1;
        } else if (_i3 < 60) {
          f = bb & c | bb & d | c & d;
          k = 0x8F1BBCDC;
        } else {
          f = bb ^ c ^ d;
          k = 0xCA62C1D6;
        }
        var t = (a << 5 | a >>> 27 | 0) + f + e + k + w[_i3];
        e = d;
        d = c;
        c = bb << 30 | bb >>> 2;
        bb = a;
        a = t;
      }
      h0 = h0 + a | 0;
      h1 = h1 + bb | 0;
      h2 = h2 + c | 0;
      h3 = h3 + d | 0;
      h4 = h4 + e | 0;
    }
    return [h0, h1, h2, h3, h4].map(function (x) {
      return (x >>> 0).toString(16).padStart(8, '0');
    }).join('');
  } catch (e) {
    return '';
  }
}
var sayId = 0;
function pararAudio() {
  var a = audioAtual;
  audioAtual = null;
  if (!a) return;
  a.onended = a.onerror = a.onloadedmetadata = null;
  try {
    a.pause();
  } catch (e) {}
}
function pararVoz() {
  sayId++;
  try {
    synth && synth.cancel();
  } catch (e) {}
  pararAudio();
}
function audioDaFrase(t) {
  if (S.audio === 'tts') return '';
  var h = sha1Hex(t);
  return h && AUDIO && typeof AUDIO[h] === 'string' ? AUDIO[h] : '';
}
function say(msg, min) {
  min = min || 900;
  var show = msg.replace(/\[([^|\]]*)\|([^\]]*)\]/g, '$1').replace(/\{(\w)\}/g, '$1');
  var speak = msg.replace(/\[([^|\]]*)\|([^\]]*)\]/g, '$2').replace(/\{(\w)\}/g, function (_, l) {
    return nome(l);
  });
  $('legenda').textContent = show;
  $('demoLegenda').textContent = show;
  $('vivo').textContent = show;
  var id = ++sayId,
    t0 = Date.now();
  var jogo = G && G.game ? G.game : null;
  return new Promise(function (res) {
    var done = false,
      to = null,
      seg = null;
    var fin = function fin() {
      if (done) return;
      done = true;
      clearTimeout(to);
      clearTimeout(seg);
      setTimeout(res, Math.max(0, min - (Date.now() - t0)));
    };
    to = setTimeout(fin, (min < 900 ? 700 : 1500) + speak.length * 85);
    try {
      synth && synth.cancel();
    } catch (e) {}
    pararAudio();
    if (S.mudo) {
      fin();
      return;
    }
    var tts = function tts() {
      if (done || id !== sayId || !synth) return;
      try {
        var u = fala(speak);
        u.onend = function () {
          if (id === sayId) fin();
        };
        u.onerror = function () {
          if (id === sayId) fin();
        };
        synth.speak(u);
      } catch (e) {}
    };
    var arranca = function arranca() {
      if (done || id !== sayId) return;
      var url = audioDaFrase(speak);
      if (url) {
        try {
          var a = new Audio(url);
          audioAtual = a;
          var vel = velocidadeAudio();
          try {
            a.playbackRate = vel;
          } catch (e) {}
          var solta = function solta() {
            if (audioAtual === a) audioAtual = null;
          };
          a.onended = function () {
            solta();
            if (id === sayId) fin();
          };
          a.onerror = function () {
            solta();
            if (id === sayId) tts();
          };
          a.onloadedmetadata = function () {
            clearTimeout(to);
            var d = isFinite(a.duration) && a.duration > 0 ? a.duration : speak.length * .09 + 1;
            seg = setTimeout(function () {
              if (id === sayId) {
                solta();
                fin();
              }
            }, d / vel * 1000 + 1000);
          };
          var p = a.play();
          if (p && p.then) p.then(null, function () {
            solta();
            if (id === sayId) tts();
          });
          return;
        } catch (e) {}
      }
      tts();
    };
    if (manifestPronto(jogo)) arranca();else manifestReady(jogo).then(arranca);
  });
}
function falar(t) {
  sayId++;
  try {
    synth && synth.cancel();
  } catch (e) {}
  pararAudio();
  if (S.mudo) return;
  var url = audioDaFrase(t);
  if (url) {
    try {
      var a = new Audio(url);
      audioAtual = a;
      try {
        a.playbackRate = velocidadeAudio();
      } catch (e) {}
      var caiu = false;
      var solta = function solta() {
        if (audioAtual === a) audioAtual = null;
      };
      var tts = function tts() {
        if (caiu) return;
        caiu = true;
        solta();
        if (!synth) return;
        try {
          synth.speak(fala(t));
        } catch (e) {}
      };
      a.onended = function () {
        if (audioAtual === a) audioAtual = null;
        caiu = true;
      };
      a.onerror = tts;
      var p = a.play();
      if (p && p.catch) p.catch(tts);
      return;
    } catch (e) {}
  }
  if (!synth) return;
  try {
    synth.speak(fala(t));
  } catch (e) {}
}
function quiet() {
  pararVoz();
}
var FOCO = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
var TRAP = null;
function focaveis(box) {
  return Array.from(box.querySelectorAll(FOCO)).filter(function (e) {
    return e.getClientRects().length > 0;
  });
}
function abrirModal(box, origem) {
  TRAP = {
    box: box,
    origem: origem || document.activeElement
  };
  if ($('principal')) $('principal').inert = true;
  var f = focaveis(box);
  (f[0] || box).focus();
}
function fecharModal(box, devolverFoco) {
  if (!TRAP || TRAP.box !== box) return;
  var o = TRAP.origem;
  TRAP = null;
  if ($('principal')) $('principal').inert = false;
  if (devolverFoco !== false && o && o.focus && document.contains(o)) o.focus();
}
document.addEventListener('keydown', function (e) {
  if (!TRAP) return;
  if (e.key === 'Escape' || e.key === 'Esc') {
    e.preventDefault();
    if (TRAP.box === $('demo')) closeDemo();else if (TRAP.box === $('nivelPainel')) closeNivel(false);else if (TRAP.box === $('conta')) fecharPorta();else if (TRAP.box === $('dlgCriar')) fecharDlg('criar');else if (TRAP.box === $('dlgEntrar')) fecharDlg('entrar');else if (TRAP.box === $('pais')) fecharPais();
    return;
  }
  if (e.key !== 'Tab') return;
  var f = focaveis(TRAP.box),
    a = document.activeElement;
  if (!f.length) {
    e.preventDefault();
    return;
  }
  var primeiro = f[0],
    ultimo = f[f.length - 1];
  if (!TRAP.box.contains(a)) {
    e.preventDefault();
    (e.shiftKey ? ultimo : primeiro).focus();
    return;
  }
  if (e.shiftKey && a === primeiro) {
    e.preventDefault();
    ultimo.focus();
  } else if (!e.shiftKey && a === ultimo) {
    e.preventDefault();
    primeiro.focus();
  }
});
var G = null,
  TOK = 0,
  CUR = 0,
  PEND = null,
  DT = 0,
  IDLE = null,
  VSEL = null,
  QUEM = null,
  REPLAY = null;
function disarm() {
  clearTimeout(IDLE);
  $('repetir').classList.remove('chama');
}
function arm() {
  disarm();
  if (G && !G.locked && $('demo').hidden) IDLE = setTimeout(function () {
    return $('repetir').classList.add('chama');
  }, 12000);
}
function show(id) {
  DT++;
  if (!$('demo').hidden) {
    $('demo').hidden = true;
    fecharModal($('demo'), false);
  }
  if (!$('nivelPainel').hidden) {
    $('nivelPainel').hidden = true;
    fecharModal($('nivelPainel'), false);
  }
  if (!$('conta').hidden) {
    $('conta').hidden = true;
    fecharModal($('conta'), false);
  }
  if (!$('dlgCriar').hidden) {
    $('dlgCriar').hidden = true;
    fecharModal($('dlgCriar'), false);
  }
  if (!$('dlgEntrar').hidden) {
    $('dlgEntrar').hidden = true;
    fecharModal($('dlgEntrar'), false);
  }
  disarm();
  FP = [];
  BIG = null;
  ['inicio', 'modo', 'companhia', 'escolha', 'menu', 'jogo', 'fim', 'onboarding', 'dueloFim', 'ranking'].forEach(function (x) {
    return $(x).hidden = x !== id;
  });
  document.body.classList.toggle('em-onb', id === 'onboarding');
  if (window.TV && window.TV.mostrar) window.TV.mostrar(id);
}
function gameCard(k, tag) {
  var d = GAMES[k],
    t = meta(k),
    b = el(tag, 'jogador');
  b.style.setProperty('--a', d.cor[3]);
  b.dataset.jogo = k;
  var a = el('span', 'av');
  a.innerHTML = des(d.icon);
  var n = el('span');
  n.textContent = t.nome;
  b.append(a, n);
  return b;
}
function renderHome() {
  var box = $('entrada');
  box.innerHTML = '';
  GIDS.forEach(function (k) {
    var b = gameCard(k, 'a');
    b.href = '#' + k;
    b.addEventListener('click', function (e) {
      e.preventDefault();
      openModo(k);
    });
    box.append(b);
  });
}
function openModo(k, silent) {
  if (!GIDS.includes(k)) k = 'letras';
  pararPrefetch();
  quiet();
  G = null;
  TOK++;
  PEND = k;
  S.lastGame = k;
  save();
  tema(k);
  setHash(k);
  $('modoJogo').textContent = meta(k).nome;
  show('modo');
  try {
    $('modo1').focus({
      preventScroll: true
    });
  } catch (e) {}
  if (!silent) say(P.ui.modoH);
}
var podeJogadorNovo = function podeJogadorNovo() {
  return elenco().length < ELENCO_MAX;
};
function marcaJogador(i) {
  var m = el('span', 'marcaJog ' + (eExtra(i) ? 'extra' : 'sistema'));
  m.textContent = eExtra(i) ? P.ui.marcaExtra : P.ui.marcaSistema;
  return m;
}
function novoJogadorNoPicker(nome) {
  var bruto = String(nome || '').trim().slice(0, NOME_MAX);
  if (!bruto) return -1;
  var lista = elenco();
  var igual = lista.findIndex(function (p) {
    return String(p.name || '').trim().toLowerCase() === bruto.toLowerCase();
  });
  if (igual >= 0) return igual;
  var i = S.players.findIndex(function (p) {
    return p.name === '';
  });
  if (i >= 0) {
    S.players[i].name = bruto;
    save();
    return i;
  }
  if (S.players.length < SYS_MAX) {
    i = S.players.length;
    S.players.push(fixP({
      name: bruto
    }, i));
    save();
    return i;
  }
  if (lista.length >= ELENCO_MAX) return -1;
  i = lista.length;
  EXTRAS.push(fixP({
    name: bruto
  }, i));
  return i;
}
function renderEscolha() {
  var box = $('jogadores');
  box.innerHTML = '';
  var lista = elenco();
  lista.forEach(function (p, i) {
    var b = el('button', 'jogador');
    b.type = 'button';
    b.dataset.jogador = String(i);
    b.dataset.extra = eExtra(i) ? '1' : '0';
    var a = el('span', 'av');
    a.innerHTML = avHTML(p.av);
    a.setAttribute('aria-hidden', 'true');
    var n = el('span');
    n.textContent = nomeJ(i);
    b.append(a, n, marcaJogador(i));
    b.addEventListener('click', function () {
      CUR = i;
      startGame(PEND || S.lastGame || 'letras');
    });
    box.append(b);
  });
  var pode = podeJogadorNovo();
  $('escolhaConta').textContent = P.ui.elencoConta(lista.length, ELENCO_MAX);
  $('escolhaLimite').hidden = pode;
  $('escolhaNome').value = '';
  $('escolhaNovo').hidden = !pode;
  escolhaForm();
}
function escolhaForm() {
  var inp = $('escolhaNome');
  $('escolhaAdd').disabled = !inp.value.trim();
}
$('escolhaNome').addEventListener('input', escolhaForm);
$('escolhaNovo').addEventListener('submit', function (e) {
  e.preventDefault();
  var i = novoJogadorNoPicker($('escolhaNome').value);
  if (i < 0) return;
  CUR = i;
  startGame(PEND || S.lastGame || 'letras');
});
function openQuem(n, aviso) {
  quiet();
  var k = PEND || S.lastGame || 'letras';
  var alvo = Math.max(2, Math.min(4, +(n | 0) || 2));
  var lista = elenco();
  var sel = new Set();
  for (var i = 0; i < Math.min(alvo, lista.length); i++) sel.add(i);
  QUEM = {
    jogo: k,
    n: alvo,
    sel: sel
  };
  $('compH').textContent = P.ui.compH;
  $('compSub').textContent = P.ui.compSub(alvo);
  $('quemNome').value = '';
  renderQuem();
  show('companhia');
  var dica = lista.length < alvo ? P.ui.compFaltam(alvo) : P.ui.compSub(alvo);
  say(P.ui.compH + '. ' + (aviso ? aviso + ' ' + dica : dica));
  try {
    ($('quemComecar').disabled ? $('quemNome') : $('quemComecar')).focus({
      preventScroll: true
    });
  } catch (e) {}
}
function renderQuem() {
  var box = $('quemLista');
  box.innerHTML = '';
  var lista = elenco();
  lista.forEach(function (p, i) {
    var on = QUEM.sel.has(i);
    var b = el('button', 'jogador quemJogador');
    b.type = 'button';
    b.dataset.jogador = String(i);
    b.dataset.extra = eExtra(i) ? '1' : '0';
    b.setAttribute('aria-pressed', String(on));
    if (on) b.classList.add('sel');
    var a = el('span', 'av');
    a.innerHTML = avHTML(p.av);
    a.setAttribute('aria-hidden', 'true');
    var txt = el('span', 'quemTxt');
    var n = el('span');
    n.textContent = nomeJ(i);
    txt.append(n, marcaJogador(i));
    var m = el('span', 'quemMar');
    m.setAttribute('aria-hidden', 'true');
    m.textContent = on ? '✓' : '';
    b.append(a, txt, m);
    b.addEventListener('click', function () {
      return toggleQuem(i);
    });
    box.append(b);
  });
  var pode = podeJogadorNovo();
  $('quemConta').textContent = P.ui.elencoConta(lista.length, ELENCO_MAX);
  $('quemLimite').hidden = pode;
  $('quemEscolha').textContent = P.ui.compEscolha(QUEM.sel.size, QUEM.n);
  $('quemAviso').textContent = P.ui.compFaltam(QUEM.n);
  $('quemAviso').hidden = lista.length >= QUEM.n;
  $('quemComecar').disabled = QUEM.sel.size !== QUEM.n;
  $('quemNovo').hidden = !pode;
  quemForm();
}
function quemForm() {
  var inp = $('quemNome');
  $('quemAdd').disabled = !inp.value.trim();
}
$('quemNome').addEventListener('input', quemForm);
function addJogadorQuem() {
  if (!QUEM) return;
  var i = novoJogadorNoPicker($('quemNome').value);
  if (i < 0) return;
  $('quemNome').value = '';
  var n = QUEM.n;
  if (QUEM.sel.size < n) {
    QUEM.sel.add(i);
    $('vivo').textContent = P.ui.compSel(QUEM.sel.size);
  } else $('vivo').textContent = P.ui.compMax(n);
  renderQuem();
  var b = $('quemLista').querySelector('[data-jogador="' + i + '"]');
  if (b) b.focus({
    preventScroll: true
  });
}
$('quemNovo').addEventListener('submit', function (e) {
  e.preventDefault();
  addJogadorQuem();
});
function toggleQuem(i) {
  if (!QUEM) return;
  var n = QUEM.n;
  if (QUEM.sel.has(i)) {
    if (QUEM.sel.size < n) {
      $('vivo').textContent = P.ui.compMin(n);
      return;
    }
    QUEM.sel.delete(i);
  } else {
    if (QUEM.sel.size >= n) {
      $('vivo').textContent = P.ui.compMax(n);
      return;
    }
    QUEM.sel.add(i);
  }
  renderQuem();
  var b = $('quemLista').querySelector('[data-jogador="' + i + '"]');
  if (b) b.focus({
    preventScroll: true
  });
  $('vivo').textContent = P.ui.compSel(QUEM.sel.size);
}
$('modo1').addEventListener('click', function () {
  return chooseGame(PEND || S.lastGame || 'letras');
});
[2, 3, 4].forEach(function (n) {
  return $('modo' + n).addEventListener('click', function () {
    return openQuem(n);
  });
});
$('modoVoltar').addEventListener('click', goHome);
$('quemVoltar').addEventListener('click', function () {
  return openQuemVoltar();
});
function openQuemVoltar() {
  var k = QUEM && QUEM.jogo || PEND || S.lastGame || 'letras';
  QUEM = null;
  openModo(k);
}
$('quemComecar').addEventListener('click', function () {
  if (!QUEM) return;
  var n = QUEM.n;
  if (QUEM.sel.size !== n) return;
  var jog = Array.from(QUEM.sel).sort(function (a, b) {
    return a - b;
  }).slice(0, n);
  if (jog.length < 2) return;
  var jogo = QUEM.jogo;
  QUEM = null;
  startCompanhia(jogo, jog);
});
function aplicaMarca() {
  document.title = APP_NAME;
  var h = $('marcaNome');
  if (h) h.textContent = APP_NAME;
  document.querySelectorAll('meta[property="og:title"],meta[property="og:site_name"],meta[name="twitter:title"],meta[name="apple-mobile-web-app-title"],meta[name="author"]').forEach(function (m) {
    return m.setAttribute('content', APP_NAME);
  });
}
function setSync() {
  $('sync').textContent = P.ui.syncAparelho;
}
function aplicaTextos() {
  var u = P.ui;
  document.documentElement.lang = P.html;
  document.querySelectorAll('[data-t]').forEach(function (e) {
    e.textContent = u[e.dataset.t];
  });
  document.querySelectorAll('[data-ta]').forEach(function (e) {
    return e.setAttribute('aria-label', u[e.dataset.ta]);
  });
  document.querySelectorAll('[data-tp]').forEach(function (e) {
    e.placeholder = u[e.dataset.tp];
  });
  aplicarMudo();
  $('lingua').querySelectorAll('button[data-lang]').forEach(function (b) {
    return b.setAttribute('aria-pressed', String(b.dataset.lang === LANG));
  });
  $('lingua').setAttribute('aria-label', u.idiomaAria);
  $('apagar').textContent = u.apagar;
  $('apagar').dataset.c = '';
  setSync();
  aplicaRanki();
}
function setLang(l) {
  LANG = l === 'en' ? 'en' : 'pt';
  P = PACKS[LANG];
  PRON = loadPron();
  VSEL = null;
  trocaIdiomaAudio();
  try {
    localStorage.setItem(LKEY, LANG);
  } catch (e) {}
  quiet();
  aplicaTextos();
  findVoice();
  avisoVoz();
  renderHome();
  if (!$('pais').hidden) renderPais('[data-lang="' + LANG + '"]');
}
$('lingua').querySelectorAll('button[data-lang]').forEach(function (b) {
  return b.addEventListener('click', function () {
    if (b.dataset.lang !== LANG) setLang(b.dataset.lang);
  });
});
function setHash(k) {
  try {
    var h = location.hash.slice(1);
    if (h === k) return;
    if (k) location.hash = k;else history.replaceState(null, '', location.pathname + location.search);
  } catch (e) {}
}
function tema(k) {
  var st = document.body.style,
    c = k && GAMES[k] ? GAMES[k].cor : null;
  ['--noite', '--colina1', '--colina2', '--acento'].forEach(function (v, i) {
    if (c) st.setProperty(v, c[i]);else st.removeProperty(v);
  });
}
function setQuem() {
  var q = $('quem');
  q.innerHTML = avHTML(pjAt(CUR).av);
  q.append(nomeJ(CUR));
}
function goHome() {
  pararPrefetch();
  quiet();
  G = null;
  PEND = null;
  QUEM = null;
  TOK++;
  tema(null);
  setHash('');
  EXTRAS = [];
  if (CUR >= S.players.length) CUR = 0;
  renderHome();
  $('placarJogo').hidden = true;
  $('placarJogo').innerHTML = '';
  $('estrelas').hidden = false;
  $('nivel').disabled = false;
  show('inicio');
}
function chooseGame(k, silent) {
  pararPrefetch();
  quiet();
  G = null;
  TOK++;
  PEND = k;
  S.lastGame = k;
  save();
  tema(k);
  setHash(k);
  if (GIDS.includes(k)) loadManifest(k);
  $('escolhaJogo').textContent = meta(k).nome;
  renderEscolha();
  show('escolha');
  if (!silent) say(P.m.quem);
}
function route(first) {
  var k = location.hash.slice(1);
  if (k === 'ranking') {
    if ($('ranking').hidden) openRanking(true);
    return;
  }
  if (GIDS.includes(k)) {
    if (!(G && G.game === k) && PEND !== k) chooseGame(k, true);
  } else if (k) {
    if (!first && $('inicio').hidden && $('onboarding').hidden) goHome();else setHash('');
  } else if (!first && $('inicio').hidden && $('onboarding').hidden) goHome();
}
function openMenu(pi) {
  tema(null);
  quiet();
  G = null;
  TOK++;
  CUR = Math.max(0, Math.min(pi, elenco().length - 1));
  $('placarJogo').hidden = true;
  $('placarJogo').innerHTML = '';
  $('estrelas').hidden = false;
  $('nivel').disabled = false;
  $('menuTitulo').textContent = P.m.menu(nomeJ(CUR));
  var box = $('jogos');
  box.innerHTML = '';
  GIDS.forEach(function (k) {
    var b = gameCard(k, 'button');
    b.type = 'button';
    b.addEventListener('click', function () {
      return startGame(k);
    });
    box.append(b);
  });
  show('menu');
  say(P.m.menu(nomeJ(CUR)));
}
function voltarEcra() {
  if (TRAP) {
    var b = TRAP.box;
    if (b === $('demo')) {
      closeDemo();
      return true;
    }
    if (b === $('nivelPainel')) {
      closeNivel(false);
      return true;
    }
    if (b === $('conta')) {
      fecharPorta();
      return true;
    }
    if (b === $('dlgCriar')) {
      fecharDlg('criar');
      return true;
    }
    if (b === $('dlgEntrar')) {
      fecharDlg('entrar');
      return true;
    }
    if (b === $('pais')) {
      fecharPais();
      return true;
    }
    return false;
  }
  if (!$('onboarding').hidden) return false;
  if (!$('inicio').hidden) return false;
  if (!$('modo').hidden) {
    goHome();
    return true;
  }
  if (!$('escolha').hidden) {
    goHome();
    return true;
  }
  if (!$('companhia').hidden) {
    openQuemVoltar();
    return true;
  }
  if (!$('ranking').hidden) {
    goHome();
    return true;
  }
  if (!$('menu').hidden) {
    goHome();
    return true;
  }
  if (!$('jogo').hidden) {
    openMenu(CUR);
    return true;
  }
  if (!$('fim').hidden || !$('dueloFim').hidden) {
    goHome();
    return true;
  }
  return false;
}
var CORES = ['#ffc83a', '#ff6a48', '#2f8fd6', '#35b56a', '#8a6be0'];
var CALMO = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches);
var FP = [],
  BIG = null,
  FRAF = 0,
  FLAST = 0;
function estrela(c, x, y, r, rot) {
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  c.beginPath();
  for (var i = 0; i < 10; i++) {
    var a = i * Math.PI / 5 - Math.PI / 2,
      q = i % 2 ? r * .45 : r;
    c.lineTo(Math.cos(a) * q, Math.sin(a) * q);
  }
  c.closePath();
  c.fill();
  c.restore();
}
function festa(tier, origem) {
  if (CALMO) return;
  var cv = $('festa');
  var ctx = null;
  try {
    ctx = cv.getContext('2d');
  } catch (e) {}
  if (!ctx) return;
  var Wd = window.innerWidth,
    Ht = window.innerHeight,
    dpr = Math.min(2, window.devicePixelRatio || 1),
    u = Math.min(Wd, Ht) / 100;
  if (cv.width !== Math.round(Wd * dpr) || cv.height !== Math.round(Ht * dpr)) {
    cv.width = Math.round(Wd * dpr);
    cv.height = Math.round(Ht * dpr);
  }
  var r = origem && origem.getBoundingClientRect ? origem.getBoundingClientRect() : null;
  var ox = r ? r.left + r.width / 2 : Wd / 2,
    oy = r ? r.top + r.height / 2 : Ht / 2;
  var add = function add(x, y, vx, vy, fita, life) {
    return FP.push({
      x: x,
      y: y,
      vx: vx,
      vy: vy,
      fita: fita,
      life: life,
      age: 0,
      rot: Math.random() * 6.28,
      vr: (Math.random() - .5) * 10,
      size: (fita ? 1.6 + Math.random() * 1.4 : 2 + Math.random() * 2.4) * u,
      color: pick(CORES)
    });
  };
  var salta = function salta(n, v, life) {
    for (var i = 0; i < n; i++) {
      var a = Math.random() * 6.283,
        s = v * (.4 + Math.random() * .8) * u;
      add(ox, oy, Math.cos(a) * s, Math.sin(a) * s - v * .5 * u, i % 3 === 0, life);
    }
  };
  var chove = function chove(n) {
    for (var i = 0; i < n; i++) add(Math.random() * Wd, -Math.random() * Ht * .4, (Math.random() - .5) * 18 * u, (25 + Math.random() * 35) * u, true, 2.6);
  };
  if (tier <= 0) salta(6, 40, .8);else if (tier === 1) salta(14, 55, 1);else if (tier === 2) salta(30, 72, 1.3);else if (tier === 3) {
    salta(34, 78, 1.4);
    chove(70);
  } else {
    salta(44, 88, 1.5);
    chove(130);
    BIG = {
      age: 0
    };
  }
  if (!FRAF) {
    FLAST = performance.now();
    FRAF = requestAnimationFrame(quadro);
  }
}
function quadro(t) {
  var cv = $('festa'),
    ctx = cv.getContext('2d'),
    Wd = window.innerWidth,
    Ht = window.innerHeight,
    u = Math.min(Wd, Ht) / 100;
  var dt = Math.min(.05, (t - FLAST) / 1000);
  FLAST = t;
  ctx.setTransform(cv.width / Wd, 0, 0, cv.height / Ht, 0, 0);
  ctx.clearRect(0, 0, Wd, Ht);
  FP = FP.filter(function (p) {
    return p.age < p.life && p.y < Ht + 40;
  });
  FP.forEach(function (p) {
    p.age += dt;
    p.vy += 90 * u * dt * (p.fita ? .35 : 1);
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.rot += p.vr * dt;
    ctx.globalAlpha = Math.max(0, Math.min(1, (p.life - p.age) / .3));
    ctx.fillStyle = p.color;
    if (p.fita) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      ctx.restore();
    } else estrela(ctx, p.x, p.y, p.size, p.rot);
  });
  if (BIG) {
    BIG.age += dt;
    var k = BIG.age / 1.5;
    if (k >= 1) BIG = null;else {
      var s = Math.min(1, k * 4),
        R = 20 * u * (.3 + .7 * (1 - Math.pow(1 - s, 3))),
        rot = (1 - s) * -.6;
      ctx.globalAlpha = k > .7 ? (1 - k) / .3 : 1;
      ctx.fillStyle = '#14302e';
      estrela(ctx, Wd / 2, Ht * .42, R * 1.1, rot);
      ctx.fillStyle = '#ffc83a';
      estrela(ctx, Wd / 2, Ht * .42, R, rot);
    }
  }
  ctx.globalAlpha = 1;
  if (FP.length || BIG) FRAF = requestAnimationFrame(quadro);else {
    FRAF = 0;
    ctx.clearRect(0, 0, Wd, Ht);
  }
}
var COMP_RONDAS = 5;
var gsAtual = function gsAtual() {
  return gsDe(pjAt(CUR), G.game);
};
function startGame(game) {
  PEND = game;
  tema(game);
  setHash(game);
  loadManifest(game);
  G = {
    game: game,
    mode: 'solo',
    round: 0,
    stars: [],
    last: null,
    tok: 0,
    count: 0,
    okCard: null,
    subiu: false,
    aviso: {}
  };
  $('jogoTitulo').textContent = meta(game).nome;
  $('estrelas').hidden = false;
  $('nivel').disabled = false;
  $('placarJogo').hidden = true;
  $('placarJogo').innerHTML = '';
  setQuem();
  show('jogo');
  prefetchJogo(game);
  nextRound();
}
function resetRonda() {
  G.tries = 0;
  G.locked = false;
  G.count = 0;
  G.onOk = null;
  G.onWrong = null;
  G.okCard = null;
  G.fimTitulo = null;
  G.fimFala = null;
  G.tok = ++TOK;
  $('cena').innerHTML = '';
  $('opcoes').innerHTML = '';
  $('opcoes').className = 'opcoes';
  delete $('opcoes').dataset.n;
  delete $('opcoes').dataset.som;
  delete $('opcoes').dataset.modelo;
  delete $('opcoes').dataset.formas;
}
function nextRound() {
  if (G.mode === 'companhia') return nextRoundComp();
  var gs = gsAtual();
  if (G.round >= rondasDe(G.game)) return endGame();
  G.round++;
  resetRonda();
  GAMES[G.game].round(gs, gs.fixed || gs.level);
  $('opcoes').dataset.n = $('opcoes').children.length;
  drawNivel();
  drawStars();
  say(G.prompt);
  arm();
}
function drawPlacar() {
  var box = $('placarJogo');
  if (!box) return;
  if (!G || G.mode !== 'companhia') {
    box.hidden = true;
    box.innerHTML = '';
    return;
  }
  box.hidden = false;
  box.innerHTML = '';
  G.jog.forEach(function (pi, slot) {
    var s = el('span', 'placarItem' + (slot === G.turn ? ' agora' : ''));
    var a = el('span', 'av');
    a.innerHTML = avHTML(pjAt(pi).av);
    var n = el('span', 'placarNome');
    n.textContent = nomeJ(pi);
    var p = el('b');
    p.textContent = G.pts[slot];
    s.append(a, n, p);
    box.append(s);
  });
}
function startCompanhia(game, jog) {
  if (!jog || jog.length < 2) return false;
  jog = jog.slice(0, 4);
  quiet();
  TOK++;
  PEND = null;
  QUEM = null;
  S.lastGame = game;
  save();
  loadManifest(game);
  CUR = jog[0];
  tema(game);
  setHash(game);
  G = {
    game: game,
    mode: 'companhia',
    jog: jog,
    turn: 0,
    cnt: jog.map(function () {
      return 0;
    }),
    pts: jog.map(function () {
      return 0;
    }),
    round: 0,
    stars: [],
    last: null,
    tok: 0,
    count: 0,
    okCard: null,
    aviso: {}
  };
  $('jogoTitulo').textContent = meta(game).nome;
  $('estrelas').hidden = true;
  $('nivel').disabled = true;
  setQuem();
  drawNivel();
  drawPlacar();
  show('jogo');
  prefetchJogo(game);
  if (game === 'memoria') {
    var minL = _callSpread(Math.min, Math, _toConsumableArray(jog.map(function (pi) {
      var g = gsDe(pjAt(pi), game);
      return g.fixed || g.level;
    })));
    resetRonda();
    GAMES.memoria.round({
      level: minL,
      fixed: minL,
      m: {}
    }, minL);
    $('opcoes').dataset.n = $('opcoes').children.length;
    G.prompt = P.m.vez(nomeJ(CUR), sexJ(CUR)) + '. ' + G.prompt;
    drawPlacar();
    say(G.prompt);
    arm();
    return true;
  }
  nextRoundComp();
  return true;
}
function nextRoundComp() {
  if (!G || G.mode !== 'companhia' || G.game === 'memoria') return;
  if (G.cnt.every(function (c) {
    return c >= COMP_RONDAS;
  })) return fimCompanhia();
  var k = 0;
  while (G.cnt[G.turn] >= COMP_RONDAS && k++ < G.jog.length) G.turn = (G.turn + 1) % G.jog.length;
  G.round++;
  G.cnt[G.turn]++;
  CUR = G.jog[G.turn];
  resetRonda();
  var gs = gsAtual();
  GAMES[G.game].round(gs, gs.fixed || gs.level);
  $('opcoes').dataset.n = $('opcoes').children.length;
  setQuem();
  drawNivel();
  drawPlacar();
  G.prompt = P.m.vez(nomeJ(CUR), sexJ(CUR)) + '. ' + G.prompt;
  say(G.prompt);
  arm();
}
function proximaVez() {
  if (!G || G.mode !== 'companhia' || G.game === 'memoria') return;
  if (G.cnt.every(function (c) {
    return c >= COMP_RONDAS;
  })) return fimCompanhia();
  G.turn = (G.turn + 1) % G.jog.length;
  nextRoundComp();
}
function perdeu(msg) {
  if (!G || G.mode !== 'companhia') return;
  var tok = G.tok;
  G.locked = true;
  disarm();
  if (G.okCard) G.okCard.classList.add('vista', 'ok');
  $('opcoes').querySelectorAll('button').forEach(function (b) {
    b.disabled = true;
    b.setAttribute('aria-disabled', 'true');
  });
  say(msg).then(function () {
    if (G && G.tok === tok) proximaVez();
  });
}
function win(msg, origem) {
  var tok = G.tok,
    first = G.tries === 0,
    gs = gsAtual(),
    mx = GAMES[G.game].nv;
  festa(first ? Math.round(1 + 3 * ((gs.fixed || gs.level) - 1) / (mx - 1)) : 0, origem);
  G.locked = true;
  disarm();
  if (G.mode === 'companhia') {
    if (first) G.pts[G.turn]++;
    drawPlacar();
    if (G.onOk) G.onOk();
    say(msg).then(function () {
      if (G && G.tok === tok) proximaVez();
    });
    return;
  }
  score(first);
  G.stars.push(first);
  drawStars();
  if (G.onOk) G.onOk();
  say(msg).then(function () {
    if (G && G.tok === tok) nextRound();
  });
}
function drawNivel() {
  var gs = gsAtual(),
    mx = GAMES[G.game].nv,
    L = gs.fixed || gs.level,
    b = $('nivel');
  b.innerHTML = '';
  for (var i = 1; i <= mx; i++) {
    var d = el('i', i <= L ? 'on' : '');
    b.append(d);
  }
  b.setAttribute('aria-label', G.mode === 'companhia' ? P.ui.nivelAtual(L, mx) : P.ui.nivelAria(L, mx));
  b.classList.remove('mudou');
  if (G.lv && G.lv !== L) {
    void b.offsetWidth;
    b.classList.add('mudou');
  }
  G.lv = L;
}
function openNivel() {
  if (!G || G.locked || G.mode === 'companhia' || !$('demo').hidden) return;
  quiet();
  disarm();
  var t = meta(G.game),
    gs = gsAtual(),
    L = gs.fixed || gs.level,
    box = $('nivelLista');
  $('nivelJogo').textContent = t.nome + ' · ' + nomeJ(CUR);
  box.innerHTML = '';
  t.niveis.forEach(function (txt, j) {
    var b = el('button');
    b.type = 'button';
    b.setAttribute('aria-pressed', j + 1 === L);
    var n = el('b');
    n.textContent = j + 1;
    var s = el('span');
    s.textContent = txt;
    b.append(n, s);
    b.addEventListener('click', function () {
      if (gs.fixed) gs.fixed = j + 1;else gs.level = j + 1;
      gs.up = 0;
      gs.down = 0;
      save();
      closeNivel(j + 1 !== L);
    });
    box.append(b);
  });
  $('nivelModo').textContent = gs.fixed ? P.ui.modoFixo : P.ui.modoAuto;
  $('nivelPainel').hidden = false;
  abrirModal($('nivelPainel'), $('nivel'));
}
function closeNivel(mudou) {
  var aberto = !$('nivelPainel').hidden;
  $('nivelPainel').hidden = true;
  if (aberto) fecharModal($('nivelPainel'));
  if (!G) return;
  if (mudou) {
    G.round--;
    G.last = null;
    nextRound();
  } else if (G.prompt) {
    say(G.prompt);
    arm();
  }
}
function card(html, ok, msg, label) {
  var b = el('button', 'carta');
  b.type = 'button';
  b.innerHTML = html;
  b.setAttribute('aria-label', label);
  if (ok && G) G.okCard = b;
  b.addEventListener('click', function () {
    if (!G || G.locked || b.classList.contains('no')) return;
    b.classList.add('vista');
    if (ok) {
      b.classList.add('ok');
      win(msg, b);
    } else {
      G.tries++;
      b.classList.add('no');
      if (G.onWrong) G.onWrong();
      if (G.mode === 'companhia') perdeu(msg);else {
        say(msg);
        arm();
      }
    }
  });
  return b;
}
function score(first) {
  var gs = gsAtual(),
    mx = GAMES[G.game].nv,
    m = gs.m[G.key] || 0;
  if (G.game !== 'memoria') gs.m[G.key] = first ? Math.min(5, m + 1) : Math.max(0, m - 1);
  if (!gs.fixed) {
    if (first) {
      gs.up++;
      gs.down = 0;
      if (gs.up >= 3 && gs.level < mx) {
        gs.level++;
        gs.up = 0;
      }
    } else {
      gs.down++;
      gs.up = 0;
      if (gs.down >= 2 && gs.level > 1) {
        gs.level--;
        gs.down = 0;
      }
    }
  }
  save();
}
function drawStars() {
  var box = $('estrelas');
  box.innerHTML = '';
  var total = G && G.game === 'memoria' && G.mode !== 'companhia' ? 3 : rondasDe(G.game);
  for (var i = 0; i < total; i++) {
    var s = el('span');
    s.textContent = '★';
    if (i < Math.min(3, G.stars.length)) s.className = G.stars[i] ? 'cheia' : 'meia';
    box.append(s);
  }
}
function endGame() {
  if (G && G.mode !== 'companhia' && G.game === 'memoria') {
    var fim = G.fimTitulo || P.m.memFim,
      estrelas = G.subiu ? [] : G.stars.slice();
    startGame('memoria');
    $('legenda').textContent = fim;
    G.stars = estrelas;
    drawStars();
    return;
  }
  var n = G.stars.filter(Boolean).length;
  G.tok = ++TOK;
  $('fimTitulo').textContent = G.fimTitulo || P.m.fimT(nomeJ(CUR));
  var pr = $('premio');
  pr.innerHTML = '';
  G.stars.forEach(function (x) {
    var s = el(x ? 'span' : 'i');
    s.textContent = '★';
    pr.append(s);
  });
  $('trocar').hidden = elenco().length < 2;
  show('fim');
  say(G.fimFala || P.m.fimS(nomeJ(CUR), n));
}
function fimRanking(o) {
  var jog = o.jog,
    pts = o.pts,
    maxP = Math.max.apply(Math, _toConsumableArray(pts));
  var tops = jog.map(function (_, s) {
    return s;
  }).filter(function (s) {
    return pts[s] === maxP;
  });
  var venc = tops.length === 1 ? tops[0] : -1;
  var titulo = venc < 0 ? P.m.dueloEmpate : P.m.dueloVenceu(nomeJ(jog[venc]), sexJ(jog[venc]));
  var box = $('dueloPlacarFim');
  box.innerHTML = '';
  var ordem = jog.map(function (_, s) {
    return s;
  }).sort(function (a, b) {
    return pts[b] - pts[a] || a - b;
  });
  ordem.forEach(function (s) {
    var pi = jog[s];
    var c = el('div', 'placarLado' + (venc === s ? ' venceu' : ''));
    var a = el('span', 'av');
    a.innerHTML = avHTML(pjAt(pi).av);
    var n = el('span', 'placarNome');
    n.textContent = nomeJ(pi);
    var p = el('span', 'placarPontos');
    p.textContent = pts[s] + '/' + o.max;
    c.append(a, n, p);
    if (venc === s) {
      var m = el('span', 'medalha');
      m.textContent = '🏆';
      m.setAttribute('aria-hidden', 'true');
      c.append(m);
    }
    box.append(c);
  });
  $('dueloFimTitulo').textContent = titulo;
  show('dueloFim');
  festa(venc < 0 ? 2 : 3, $('dueloFimTitulo'));
  say(titulo);
  try {
    $('dueloOutra').focus({
      preventScroll: true
    });
  } catch (e) {}
  return venc;
}
function fimCompanhia() {
  if (!G) return;
  var game = G.game,
    jog = G.jog.slice(),
    pts = G.pts.slice();
  var max = game === 'memoria' ? G.mem ? G.mem.total : 4 : COMP_RONDAS;
  G.tok = ++TOK;
  G.locked = true;
  disarm();
  REPLAY = {
    tipo: 'jogo',
    game: game,
    jog: jog.slice()
  };
  var venc = fimRanking({
    jog: jog,
    pts: pts,
    max: max
  });
  var t = Date.now(),
    nomes = jog.map(function (pi) {
      return nomeJ(pi);
    });
  jog.forEach(function (pi, slot) {
    if (eExtra(pi)) return;
    var p = S.players[pi];
    p.companhia = (p.companhia || []).concat({
      t: t,
      jogo: game,
      pontos: pts[slot],
      max: max,
      jogadores: nomes,
      venceu: venc === slot
    }).slice(-10);
  });
  save();
}
$('casa').addEventListener('click', function () {
  return openMenu(CUR);
});
$('menuVoltar').addEventListener('click', goHome);
$('trocar').addEventListener('click', function () {
  return chooseGame(G ? G.game : PEND || 'letras');
});
$('escolhaVoltar').addEventListener('click', goHome);
$('outroJogo').addEventListener('click', function () {
  return openMenu(CUR);
});
$('outra').addEventListener('click', function () {
  return startGame(G ? G.game : 'letras');
});
$('repetir').addEventListener('click', function () {
  if (G && !G.locked && G.prompt) {
    say(G.prompt);
    arm();
  }
});
var DEMOS = {
  letras: function letras(level, step, cena) {
    return _asyncToGenerator(_regenerator().m(function _callee() {
      var m, W, ls, pool, L, X, w1, w2, ops, mk, c2, c1, lp;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            m = P.m, W = P.W, ls = _letras(), pool = ls.filter(function (l) {
              return l !== G.key;
            }), L = pick(pool.length ? pool : ls);
            X = pick(P.BANK.filter(function (x) {
              return x !== L && !(P.conf[L] || '').includes(x);
            }));
            w1 = pick(W[L]), w2 = pick(W[X]);
            ops = el('div', 'opcoes');
            ops.dataset.n = 2;
            mk = function mk(w) {
              var c = el('div', 'carta');
              c.innerHTML = '<span class="emoji">' + w[1] + '</span><span class="palavra"><b>' + w[0][0] + '</b>' + w[0].slice(1) + '</span>';
              ops.append(c);
              return c;
            };
            c2 = mk(w2), c1 = mk(w1);
            lp = el('div');
            lp.innerHTML = lupaHTML(letterHTML(L));
            cena.append(lp.firstChild, ops);
            _context.n = 1;
            return step(m.dl1(L));
          case 1:
            c2.classList.add('vista', 'no');
            _context.n = 2;
            return step(m.dl2(w2[0], X));
          case 2:
            c1.classList.add('vista', 'ok');
            _context.n = 3;
            return step(m.dl3(w1[0], L));
          case 3:
            if (!(level >= 4)) {
              _context.n = 4;
              break;
            }
            _context.n = 4;
            return step(m.dl4);
          case 4:
            return _context.a(2);
        }
      }, _callee);
    }))();
  },
  contar: function contar(level, step, cena) {
    return _asyncToGenerator(_regenerator().m(function _callee2() {
      var m, N, o, g, num, box, i;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            m = P.m, N = [5, 10, 20, 20][level - 1], o = pick(OBJ);
            g = grupo(N, o, 5, N, true), num = el('div', 'total'), box = el('div', 'pilha');
            num.textContent = N;
            box.append(g, num);
            cena.append(box);
            _context2.n = 1;
            return step(m.dc1(o));
          case 1:
            i = 1;
          case 2:
            if (!(i <= N)) {
              _context2.n = 4;
              break;
            }
            g.children[i - 1].classList.add('contado');
            _context2.n = 3;
            return step(cap(P.NUM[i]), 650);
          case 3:
            i++;
            _context2.n = 2;
            break;
          case 4:
            num.classList.add('ver');
            _context2.n = 5;
            return step(m.dc2(N, o));
          case 5:
            return _context2.a(2);
        }
      }, _callee2);
    }))();
  },
  numeros: function numeros(level, step, cena) {
    return _asyncToGenerator(_regenerator().m(function _callee3() {
      var m, lim, o, tira, box, g, n, c;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            m = P.m, lim = [[1, 5], [1, 10], [1, 10], [11, 20], [11, 20]][level - 1], o = pick(OBJ);
            tira = el('div', 'tira'), box = el('div', 'pilha');
            range(lim[0], lim[1]).forEach(function (n) {
              var s = el('span');
              s.textContent = n;
              tira.append(s);
            });
            box.append(tira);
            g = null;
            if (level === 3) {
              g = grupo(10, o, 5, 10, true);
              Array.from(g.children).forEach(function (c) {
                return c.style.visibility = 'hidden';
              });
              box.append(g);
            }
            cena.append(box);
            _context3.n = 1;
            return step(level === 3 || level === 5 ? m.dn3 : m.dn1(lim[0], lim[1]));
          case 1:
            n = lim[0];
          case 2:
            if (!(n <= lim[1])) {
              _context3.n = 4;
              break;
            }
            c = tira.children[n - lim[0]];
            if (c.previousElementSibling) c.previousElementSibling.className = 'feito';
            c.className = 'ativo';
            if (g) g.children[n - 1].style.visibility = '';
            _context3.n = 3;
            return step(cap(P.NUM[n]), 650);
          case 3:
            n++;
            _context3.n = 2;
            break;
          case 4:
            tira.lastElementChild.className = 'feito';
          case 5:
            return _context3.a(2);
        }
      }, _callee3);
    }))();
  },
  somar: function somar(level, step, cena) {
    return _asyncToGenerator(_regenerator().m(function _callee4() {
      var m, ab, a, b, sum, o, box, mais, conta, ga, gb, all, i;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.n) {
          case 0:
            m = P.m, ab = [[4, 1], [3, 2], [6, 4], [7, 5]][level - 1], a = ab[0], b = ab[1], sum = a + b, o = pick(OBJ);
            box = el('div', 'soma'), mais = el('span', 'mais'), conta = el('div', 'conta');
            mais.textContent = '+';
            conta.textContent = a + ' + ' + b + ' = ' + sum;
            ga = grupo(a, o, Math.min(a, 5), sum, true), gb = grupo(b, o, Math.min(b, 5), sum, true);
            mais.style.visibility = gb.style.visibility = 'hidden';
            box.append(ga, mais, gb, conta);
            cena.append(box);
            _context4.n = 1;
            return step(m.ds1(a, o));
          case 1:
            mais.style.visibility = gb.style.visibility = '';
            _context4.n = 2;
            return step(m.ds2(b, o));
          case 2:
            _context4.n = 3;
            return step(m.ds3(o));
          case 3:
            all = Array.from(ga.children).concat(Array.from(gb.children));
            i = 0;
          case 4:
            if (!(i < sum)) {
              _context4.n = 6;
              break;
            }
            all[i].classList.add('contado');
            _context4.n = 5;
            return step(cap(P.NUM[i + 1]), 650);
          case 5:
            i++;
            _context4.n = 4;
            break;
          case 6:
            conta.classList.add('ver');
            _context4.n = 7;
            return step(m.sFim(a, b, sum));
          case 7:
            return _context4.a(2);
        }
      }, _callee4);
    }))();
  },
  mais: function mais(level, step, cena) {
    return _asyncToGenerator(_regenerator().m(function _callee5() {
      var m, hi, a, b, tira, o, _a2, _b2, box, mk, ta, tb;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.n) {
          case 0:
            m = P.m;
            if (!(level >= 3)) {
              _context5.n = 5;
              break;
            }
            hi = level === 3 ? 10 : 20, a = level === 3 ? 4 : 12, b = level === 3 ? 7 : 17, tira = el('div', 'tira');
            range(1, hi).forEach(function (n) {
              var s = el('span', 'feito');
              s.textContent = n;
              tira.append(s);
            });
            cena.append(tira);
            _context5.n = 1;
            return step(m.dm1(hi));
          case 1:
            tira.children[a - 1].className = 'ativo';
            _context5.n = 2;
            return step(m.dm2(a));
          case 2:
            tira.children[b - 1].className = 'ativo';
            _context5.n = 3;
            return step(m.dm3(b, a));
          case 3:
            _context5.n = 4;
            return step(m.dm4(b, a));
          case 4:
            _context5.n = 9;
            break;
          case 5:
            o = pick(OBJ), _a2 = level === 1 ? 2 : 6, _b2 = level === 1 ? 5 : 9, box = el('div', 'soma');
            mk = function mk(n) {
              var p = el('div', 'pilha'),
                t = el('div', 'total');
              t.textContent = n;
              p.append(grupo(n, o, 5, 10, true), t);
              box.append(p);
              return t;
            };
            ta = mk(_a2), tb = mk(_b2);
            cena.append(box);
            ta.classList.add('ver');
            _context5.n = 6;
            return step(m.dg1(_a2, o));
          case 6:
            tb.classList.add('ver');
            _context5.n = 7;
            return step(m.dg1(_b2, o));
          case 7:
            _context5.n = 8;
            return step(m.dg2(_b2, _a2, o));
          case 8:
            if (!(level === 2)) {
              _context5.n = 9;
              break;
            }
            _context5.n = 9;
            return step(m.dg3(_a2, _b2, o));
          case 9:
            return _context5.a(2);
        }
      }, _callee5);
    }))();
  },
  juntar: function juntar(level, step, cena) {
    return _asyncToGenerator(_regenerator().m(function _callee6() {
      var d, box, em, vagas, ops, tiles, i, pc, v;
      return _regenerator().w(function (_context6) {
        while (1) switch (_context6.n) {
          case 0:
            d = P.juntar(level, function (list) {
              return pick(list);
            });
            box = el('div', 'pilha'), em = el('span', 'emoji'), vagas = el('div', 'vagas'), ops = el('div', 'opcoes');
            em.textContent = d.emoji;
            d.alvo.forEach(function () {
              return vagas.append(el('span', 'vaga'));
            });
            box.append(em, vagas);
            tiles = d.alvo.map(function (pc) {
              return pecaEl('div', pc);
            });
            shuffle(tiles).forEach(function (c) {
              return ops.append(c);
            });
            ops.dataset.n = tiles.length;
            cena.append(box, ops);
            _context6.n = 1;
            return step(d.prompt);
          case 1:
            i = 0;
          case 2:
            if (!(i < d.alvo.length)) {
              _context6.n = 4;
              break;
            }
            pc = d.alvo[i], v = vagas.children[i];
            tiles[i].classList.add('usada');
            v.textContent = pc[0];
            v.classList.add('cheia');
            _context6.n = 3;
            return step('[' + pc[0] + '|' + pc[1] + ']', 650);
          case 3:
            i++;
            _context6.n = 2;
            break;
          case 4:
            _context6.n = 5;
            return step(d.fim);
          case 5:
            return _context6.a(2);
        }
      }, _callee6);
    }))();
  },
  memoria: function memoria(level, step, cena) {
    return _asyncToGenerator(_regenerator().m(function _callee7() {
      var u, itens, tab;
      return _regenerator().w(function (_context7) {
        while (1) switch (_context7.n) {
          case 0:
            u = P.ui, itens = P.MEM.slice(0, 2), tab = el('div', 'opcoes memoria');
            shuffle(itens.concat(itens)).forEach(function (it) {
              var c = el('div', 'carta memCarta');
              c.dataset.item = it[1];
              c.innerHTML = '<span class="costa" aria-hidden="true">★</span><span class="frente" aria-hidden="true">' + it[0] + '</span>';
              tab.append(c);
            });
            cena.append(tab);
            _context7.n = 1;
            return step(P.m.memPrompt);
          case 1:
            Array.from(tab.children).filter(function (c) {
              return c.dataset.item === itens[0][1];
            }).forEach(function (c) {
              return c.classList.add('vista');
            });
            _context7.n = 2;
            return step(itens[0][1]);
          case 2:
            Array.from(tab.children).filter(function (c) {
              return c.dataset.item === itens[0][1];
            }).forEach(function (c) {
              return c.classList.add('par');
            });
            _context7.n = 3;
            return step(u.memPar);
          case 3:
            return _context7.a(2);
        }
      }, _callee7);
    }))();
  },
  formas: function formas(level, step, cena) {
    return _asyncToGenerator(_regenerator().m(function _callee8() {
      var m, n, F, alvo, cor, ops, cartas, cAlvo, cErrada, errada;
      return _regenerator().w(function (_context8) {
        while (1) switch (_context8.n) {
          case 0:
            m = P.m, n = FORMA_NIVEIS[level - 1], F = P.FORM.slice(0, n.formas), alvo = F[0];
            cor = n.cor ? pick(CORES_FORMA) : 0;
            ops = el('div', 'opcoes');
            ops.dataset.n = String(n.opcoes);
            cartas = shuffle([alvo].concat(sample(F.slice(1), n.opcoes - 1))).map(function (s) {
              var c = el('div', 'carta formaCarta');
              c.dataset.forma = s[0];
              c.innerHTML = formaSVG(s[0], cor || s[3], formaRot(s[0], n.rot), n.esc[0] === 1 ? 1 : n.esc[1]);
              ops.append(c);
              return c;
            });
            cena.append(ops);
            _context8.n = 1;
            return step(m.formasPrompt(alvo[2], alvo[1]));
          case 1:
            cAlvo = cartas.filter(function (c) {
              return c.dataset.forma === alvo[0];
            })[0];
            cErrada = cartas.filter(function (c) {
              return c.dataset.forma !== alvo[0];
            })[0];
            errada = F.filter(function (x) {
              return x[0] === cErrada.dataset.forma;
            })[0];
            cErrada.classList.add('vista', 'no');
            _context8.n = 2;
            return step(m.formasNo(errada[2], errada[1], alvo[2], alvo[1]));
          case 2:
            cAlvo.classList.add('vista', 'ok');
            _context8.n = 3;
            return step(m.formasOk(alvo[2], alvo[1]));
          case 3:
            return _context8.a(2);
        }
      }, _callee8);
    }))();
  },
  palmas: function palmas(level, step, cena) {
    return _asyncToGenerator(_regenerator().m(function _callee9() {
      var m, palN, querMenos, a, b, mais, menos, certa, errada, _ops, mk, cartas, ordem, cBoa, cMau, pool, w, box, ops, row, i, h;
      return _regenerator().w(function (_context9) {
        while (1) switch (_context9.n) {
          case 0:
            m = P.m, palN = P.PALN;
            if (!(level >= 4)) {
              _context9.n = 4;
              break;
            }
            querMenos = level === 5;
            a = pick(P.PAL), b = pick(P.PAL.filter(function (w) {
              return w.s.length !== a.s.length;
            }));
            mais = a.s.length > b.s.length ? a : b, menos = mais === a ? b : a;
            certa = querMenos ? menos : mais, errada = querMenos ? mais : menos;
            _ops = el('div', 'opcoes palmasOps');
            _ops.dataset.n = '2';
            mk = function mk(w) {
              var c = el('div', 'carta palmaOpt');
              c.dataset.palavra = w.p;
              c.innerHTML = '<span class="emoji" aria-hidden="true">' + w.e + '</span><span class="palavra-p">' + w.p + '</span><span class="silabas">' + w.s.join(' · ') + '</span>';
              return c;
            };
            cartas = [a, b].map(mk);
            shuffle(cartas).forEach(function (c) {
              return _ops.append(c);
            });
            cena.append(_ops);
            ordem = cartas.map(function (c) {
              return c.dataset.palavra;
            });
            _context9.n = 1;
            return step(querMenos ? m.palmasCmpMenos(ordem[0], ordem[1]) : m.palmasCmp(ordem[0], ordem[1]));
          case 1:
            cBoa = cartas.find(function (c) {
              return c.dataset.palavra === certa.p;
            }), cMau = cartas.find(function (c) {
              return c.dataset.palavra === errada.p;
            });
            cMau.classList.add('vista', 'no');
            _context9.n = 2;
            return step(querMenos ? m.palmasCmpMenosNo(errada, errada.s.length) : m.palmasCmpNo(errada, errada.s.length));
          case 2:
            cBoa.classList.add('vista', 'ok');
            [cBoa, cMau].forEach(function (c) {
              return c.querySelector('.silabas').classList.add('ver');
            });
            _context9.n = 3;
            return step(m.palmasCmpOk(certa, certa.s.length));
          case 3:
            return _context9.a(2);
          case 4:
            pool = level === 1 ? P.PAL.filter(function (w) {
              return w.s.length <= 2;
            }) : level === 2 ? P.PAL.filter(function (w) {
              return w.s.length === 3;
            }) : P.PAL.filter(function (w) {
              return w.s.length === 4;
            });
            w = pick(pool);
            box = el('div', 'palmasPalavra');
            box.dataset.palavra = w.p;
            box.innerHTML = palmasCartao(w);
            ops = el('div', 'opcoes palmasOps');
            ops.dataset.n = '4';
            range(1, 4).forEach(function (n) {
              var c = el('div', 'carta palmaNum');
              c.dataset.palmas = String(n);
              c.innerHTML = palmasHTML(n);
              ops.append(c);
            });
            cena.append(box, ops);
            _context9.n = 5;
            return step(m.palmasPrompt(w));
          case 5:
            row = el('span', 'palmas');
            row.style.setProperty('--n', String(w.s.length));
            box.append(row);
            i = 0;
          case 6:
            if (!(i < w.s.length)) {
              _context9.n = 8;
              break;
            }
            h = el('span');
            h.setAttribute('aria-hidden', 'true');
            h.textContent = '👏';
            row.append(h);
            _context9.n = 7;
            return step(cap(palN[i + 1]), 650);
          case 7:
            i++;
            _context9.n = 6;
            break;
          case 8:
            box.classList.add('ver');
            box.querySelector('.silabas').classList.add('ver');
            ops.children[w.s.length - 1].classList.add('vista', 'ok');
            _context9.n = 9;
            return step(m.palmasOk(w, w.s.length));
          case 9:
            return _context9.a(2);
        }
      }, _callee9);
    }))();
  },
  comeca: function comeca(level, step, cena) {
    return _asyncToGenerator(_regenerator().m(function _callee0() {
      var m, pool, alvo, modelo, alvoP, outras, itens, ops, cAlvo, errados, lp, nomes;
      return _regenerator().w(function (_context0) {
        while (1) switch (_context0.n) {
          case 0:
            m = P.m, pool = somPool(level);
            alvo = pick(pool), modelo = pick(alvo.pal), alvoP = pick(alvo.pal.filter(function (w) {
              return w !== modelo;
            }));
            outras = sample(pool.filter(function (s) {
              return s.l !== alvo.l;
            }), level === 3 ? 3 : 2);
            itens = shuffle([{
              s: alvo,
              p: alvoP
            }].concat(outras.map(function (s) {
              return {
                s: s,
                p: pick(s.pal)
              };
            })));
            ops = el('div', 'opcoes');
            ops.dataset.n = String(itens.length);
            cAlvo = null;
            errados = [];
            itens.forEach(function (o) {
              var c = el('div', 'carta somCarta');
              c.innerHTML = somParte(o.p, o.s.l);
              ops.append(c);
              if (o.s === alvo) cAlvo = c;else errados.push(c);
            });
            if (level >= 2) {
              lp = el('div');
              lp.innerHTML = lupaHTML('<span class="letra">' + alvo.l + '</span>');
              cena.append(lp.firstChild);
            }
            cena.append(ops);
            nomes = itens.map(function (o) {
              return o.p[0];
            });
            _context0.n = 1;
            return step(level === 1 ? m.somPrompt1(nomes, modelo[0]) : m.somPrompt2(nomes, alvo.fala, modelo[0]));
          case 1:
            errados[0].classList.add('vista', 'no');
            _context0.n = 2;
            return step(m.somNo(alvo.fala, modelo[0]));
          case 2:
            cAlvo.classList.add('vista', 'ok');
            _context0.n = 3;
            return step(m.somOk(alvoP[0], alvo.l));
          case 3:
            return _context0.a(2);
        }
      }, _callee0);
    }))();
  },
  rimar: function rimar(level, step, cena) {
    return _asyncToGenerator(_regenerator().m(function _callee1() {
      var m, set, no, livre, itens, nomes, box, ops, cAlvo, errados;
      return _regenerator().w(function (_context1) {
        while (1) switch (_context1.n) {
          case 0:
            m = P.m, set = pick(rimPool(level));
            no = rimaDistratores(level, set), livre = rimarLivre(level);
            itens = shuffle([{
              p: set.ok,
              ok: true
            }].concat(no.map(function (p) {
              return {
                p: p,
                ok: false
              };
            })));
            nomes = itens.map(function (o) {
              return o.p[0];
            });
            box = el('div', 'rimasAlvo');
            box.dataset.palavra = set.p;
            box.dataset.final = set.fim;
            box.innerHTML = rimaCartao(set.p, set.e, set.fim, 'palavra-p');
            ops = el('div', 'opcoes');
            ops.dataset.n = String(itens.length);
            cAlvo = null;
            errados = [];
            itens.forEach(function (o) {
              var c = el('div', 'carta rimaOpt');
              c.dataset.palavra = o.p[0];
              c.dataset.rima = o.ok ? '1' : '0';
              c.innerHTML = rimaCartao(o.p[0], o.p[1], set.fim, 'palavra');
              if (o.ok) cAlvo = c;else errados.push(c);
              ops.append(c);
            });
            cena.append(box, ops);
            _context1.n = 1;
            return step(livre ? m.rimaPromptLivre(set.p) : m.rimaPrompt(set.p, nomes));
          case 1:
            errados[0].classList.add('vista', 'no');
            _context1.n = 2;
            return step(livre ? m.rimaNoLivre(set.p) : m.rimaNo(set.p, nomes));
          case 2:
            cAlvo.classList.add('vista', 'ok');
            cena.append(rimaParEl(set));
            _context1.n = 3;
            return step(m.rimaOk(set.p, set.ok[0], set.fim));
          case 3:
            return _context1.a(2);
        }
      }, _callee1);
    }))();
  },
  ler: function ler(level, step, cena) {
    return _asyncToGenerator(_regenerator().m(function _callee10() {
      var m, set, ops, box, cAlvo, errados;
      return _regenerator().w(function (_context10) {
        while (1) switch (_context10.n) {
          case 0:
            m = P.m, set = pick(lerPool(level)), ops = el('div', 'opcoes lerOps');
            ops.dataset.n = String(set.ops.length);
            box = el('div', 'lerAlvo');
            box.dataset.palavra = set.ok;
            box.dataset.nivel = String(level);
            box.innerHTML = '<span class="emoji" aria-hidden="true">' + set.e + '</span>';
            cAlvo = null;
            errados = [];
            shuffle(set.ops.slice()).forEach(function (w) {
              var c = el('div', 'carta lerOpt');
              c.dataset.palavra = w;
              c.innerHTML = lerLetras(w);
              if (w === set.ok) cAlvo = c;else errados.push(c);
              ops.append(c);
            });
            cena.append(box, ops);
            _context10.n = 1;
            return step(level === 1 ? m.lerPrompt1(set.ok) : m.lerPrompt);
          case 1:
            errados[0].classList.add('vista', 'no');
            cena.append(lerDicaEl(set));
            _context10.n = 2;
            return step(m.lerNo(lerLento(set)));
          case 2:
            cAlvo.classList.add('vista', 'ok');
            _context10.n = 3;
            return step(m.lerOk(set.ok));
          case 3:
            return _context10.a(2);
        }
      }, _callee10);
    }))();
  },
  pontinhos: function pontinhos(level, step, cena) {
    return _asyncToGenerator(_regenerator().m(function _callee11() {
      var m, lim, padrao, n, grupos, box, ops, cAlvo, errados, d;
      return _regenerator().w(function (_context11) {
        while (1) switch (_context11.n) {
          case 0:
            m = P.m, lim = PONT_LIM[level - 1], padrao = level >= 4 ? 'tenframe' : 'dado';
            n = [3, 4, 6, 7][level - 1], grupos = pontGrupos(n, padrao);
            box = el('div', 'pontosCartao');
            box.dataset.n = String(n);
            box.dataset.padrao = padrao;
            box.dataset.nivel = String(level);
            box.innerHTML = pontosHTML(n, padrao);
            ops = el('div', 'opcoes pontosOps');
            ops.dataset.n = '3';
            cAlvo = null;
            errados = [];
            shuffle([n].concat(perto(n, lim[0], lim[1], 2))).forEach(function (x) {
              var c = el('div', 'carta pontosOpt');
              c.dataset.n = String(x);
              c.dataset.certo = x === n ? '1' : '0';
              c.innerHTML = numHTML(x);
              if (x === n) cAlvo = c;else errados.push(c);
              ops.append(c);
            });
            cena.append(box, ops);
            _context11.n = 1;
            return step(m.pontPrompt);
          case 1:
            errados[0].classList.add('vista', 'no');
            if (grupos.length > 1) cena.append(pontosDicaEl(n, grupos));
            _context11.n = 2;
            return step(m.pontDica(n, grupos));
          case 2:
            cAlvo.classList.add('vista', 'ok');
            d = cena.querySelector('.pontosDica');
            if (d) d.remove();
            box.classList.add('ok');
            _context11.n = 3;
            return step(m.pontOk(n, grupos));
          case 3:
            return _context11.a(2);
        }
      }, _callee11);
    }))();
  },
  falta: function falta(level, step, cena) {
    return _asyncToGenerator(_regenerator().m(function _callee12() {
      var m, _FALTA_DEMO, nums, miss, n, antes, depois, fila, ops, cAlvo, errados, dica;
      return _regenerator().w(function (_context12) {
        while (1) switch (_context12.n) {
          case 0:
            m = P.m, _FALTA_DEMO = FALTA_DEMO[level - 1], nums = _FALTA_DEMO.nums, miss = _FALTA_DEMO.miss;
            n = nums[miss], antes = nums[miss - 1], depois = nums[miss + 1];
            fila = faltaFilaEl(nums, miss);
            fila.dataset.nivel = String(level);
            ops = el('div', 'opcoes faltaOps');
            ops.dataset.n = '3';
            cAlvo = null;
            errados = [];
            shuffle([n].concat(FALTA_DEMO[level - 1].no)).forEach(function (x) {
              var c = el('div', 'carta faltaOpt');
              c.dataset.n = String(x);
              c.dataset.certo = x === n ? '1' : '0';
              c.innerHTML = numHTML(x);
              if (x === n) cAlvo = c;else errados.push(c);
              ops.append(c);
            });
            cena.append(fila, ops);
            _context12.n = 1;
            return step(m.faltaPrompt(faltaFrase(nums, miss)));
          case 1:
            errados[0].classList.add('vista', 'no');
            cena.append(faltaDicaEl(antes, depois));
            _context12.n = 2;
            return step(m.faltaNo(faltaFrase(nums, miss), antes, depois));
          case 2:
            dica = cena.querySelector('.faltaDica');
            if (dica) dica.remove();
            cAlvo.classList.add('vista', 'ok');
            faltaOkFila(fila, nums, miss);
            _context12.n = 3;
            return step(m.faltaOk(n));
          case 3:
            return _context12.a(2);
        }
      }, _callee12);
    }))();
  },
  diferente: function diferente(level, step, cena) {
    return _asyncToGenerator(_regenerator().m(function _callee13() {
      var m, N, base, ops, cartas, i, c;
      return _regenerator().w(function (_context13) {
        while (1) switch (_context13.n) {
          case 0:
            m = P.m, N = DIF_NIVEIS[level - 1], base = N.facil ? DIF_FACIL[0] : DIF_PAREJOS[0];
            ops = el('div', 'opcoes difOps');
            ops.style.setProperty('--cols', String(N.n === 4 ? 2 : N.n === 12 ? 4 : 3));
            ops.dataset.n = String(N.n);
            cartas = [];
            for (i = 0; i < N.n; i++) {
              c = el('div', 'carta difCarta');
              c.innerHTML = '<span class="emoji" aria-hidden="true">' + (i === N.n - 1 ? base[1] : base[0]) + '</span>';
              ops.append(c);
              cartas.push(c);
            }
            cena.append(ops);
            _context13.n = 1;
            return step(m.difPrompt);
          case 1:
            cartas[0].classList.add('vista', 'no');
            _context13.n = 2;
            return step(m.difNo);
          case 2:
            cartas[N.n - 1].classList.add('vista', 'ok');
            _context13.n = 3;
            return step(m.difOk);
          case 3:
            return _context13.a(2);
        }
      }, _callee13);
    }))();
  },
  cores: function cores(level, step, cena) {
    return _asyncToGenerator(_regenerator().m(function _callee14() {
      var m, C, N, ativas, alvo, ops, outras, cartas, cMau, cBom, mau;
      return _regenerator().w(function (_context14) {
        while (1) switch (_context14.n) {
          case 0:
            m = P.m, C = P.CORES, N = CORES_NIVEIS[level - 1], ativas = C.slice(0, N.cores), alvo = ativas[0];
            ops = el('div', 'opcoes');
            ops.dataset.n = String(N.op);
            outras = sample(ativas.slice(1), Math.min(N.op - 1, ativas.length - 1));
            cartas = shuffle([alvo].concat(outras)).map(function (c) {
              var b = el('div', 'carta corCarta');
              b.dataset.cor = c[0];
              b.innerHTML = '<span class="corBlob" style="background:' + c[2] + ';--cor:' + c[2] + '"><i class="corPad ' + c[3] + '" aria-hidden="true"></i><b class="corSym" aria-hidden="true">' + c[4] + '</b></span>';
              ops.append(b);
              return b;
            });
            cena.append(ops);
            _context14.n = 1;
            return step(m.coresPrompt(alvo[1]));
          case 1:
            cMau = cartas.filter(function (c) {
              return c.dataset.cor !== alvo[0];
            })[0], cBom = cartas.filter(function (c) {
              return c.dataset.cor === alvo[0];
            })[0];
            mau = C.filter(function (c) {
              return c[0] === cMau.dataset.cor;
            })[0];
            cMau.classList.add('vista', 'no');
            _context14.n = 2;
            return step(m.coresNo(mau[1], alvo[1]));
          case 2:
            cBom.classList.add('vista', 'ok');
            _context14.n = 3;
            return step(m.coresOk(alvo[1]));
          case 3:
            return _context14.a(2);
        }
      }, _callee14);
    }))();
  },
  sequencia: function sequencia(level, step, cena) {
    return _asyncToGenerator(_regenerator().m(function _callee15() {
      var m, N, p, k, itens, fila, i, c, q, resp, ops, cartas, mau, bom;
      return _regenerator().w(function (_context15) {
        while (1) switch (_context15.n) {
          case 0:
            m = P.m, N = SEQ_NIVEIS[level - 1], p = N.p, k = Math.max.apply(Math, _toConsumableArray(p)) + 1, itens = P.MEM.slice(0, k);
            fila = el('div', 'seqFila');
            for (i = 0; i < N.n; i++) {
              c = el('span', 'seqCasa');
              c.setAttribute('aria-hidden', 'true');
              c.textContent = itens[p[i % p.length]][0];
              fila.append(c);
            }
            q = el('span', 'seqCasa seqQ');
            q.textContent = '?';
            q.setAttribute('aria-hidden', 'true');
            fila.append(q);
            resp = itens[p[N.n % p.length]];
            ops = el('div', 'opcoes');
            ops.dataset.n = '3';
            cartas = shuffle([resp].concat(P.MEM.filter(function (x) {
              return x !== resp;
            }).slice(0, 2))).map(function (it) {
              var c = el('div', 'carta');
              c.innerHTML = '<span class="emoji" aria-hidden="true">' + it[0] + '</span>';
              ops.append(c);
              return {
                c: c,
                it: it
              };
            });
            cena.append(fila, ops);
            _context15.n = 1;
            return step(m.seqPrompt);
          case 1:
            mau = cartas.filter(function (x) {
              return x.it !== resp;
            })[0], bom = cartas.filter(function (x) {
              return x.it === resp;
            })[0];
            mau.c.classList.add('vista', 'no');
            _context15.n = 2;
            return step(m.seqNo);
          case 2:
            bom.c.classList.add('vista', 'ok');
            _context15.n = 3;
            return step(m.seqOk);
          case 3:
            return _context15.a(2);
        }
      }, _callee15);
    }))();
  },
  sombra: function sombra(level, step, cena) {
    return _asyncToGenerator(_regenerator().m(function _callee16() {
      var m, N, alvo, lp, ops, cartas, mau, bom;
      return _regenerator().w(function (_context16) {
        while (1) switch (_context16.n) {
          case 0:
            m = P.m, N = SOMBRA_NIVEIS[level - 1], alvo = P.MEM[0];
            lp = el('div');
            lp.innerHTML = lupaHTML('<span class="emoji sombraAlvo" aria-hidden="true">' + alvo[0] + '</span>');
            if (lp.firstChild) cena.append(lp.firstChild);
            ops = el('div', 'opcoes');
            ops.dataset.n = String(N.op);
            cartas = shuffle([alvo].concat(P.MEM.slice(1, N.op))).map(function (it) {
              var c = el('div', 'carta sombraCarta');
              c.innerHTML = '<span class="emoji sombraOp" aria-hidden="true">' + it[0] + '</span>';
              ops.append(c);
              return {
                c: c,
                it: it
              };
            });
            cena.append(ops);
            _context16.n = 1;
            return step(m.sombraPrompt);
          case 1:
            mau = cartas.filter(function (x) {
              return x.it !== alvo;
            })[0], bom = cartas.filter(function (x) {
              return x.it === alvo;
            })[0];
            mau.c.classList.add('vista', 'no');
            _context16.n = 2;
            return step(m.sombraNo);
          case 2:
            bom.c.classList.add('vista', 'ok');
            _context16.n = 3;
            return step(m.sombraOk);
          case 3:
            return _context16.a(2);
        }
      }, _callee16);
    }))();
  }
};
function runDemo() {
  return _runDemo.apply(this, arguments);
}
function _runDemo() {
  _runDemo = _asyncToGenerator(_regenerator().m(function _callee18() {
    var t, cena, gs, step, _t;
    return _regenerator().w(function (_context18) {
      while (1) switch (_context18.p = _context18.n) {
        case 0:
          if (!(!G || G.locked)) {
            _context18.n = 1;
            break;
          }
          return _context18.a(2);
        case 1:
          t = ++DT, cena = $('demoCena'), gs = gsAtual();
          disarm();
          cena.innerHTML = '';
          $('demo').hidden = false;
          abrirModal($('demo'), $('ajuda'));
          step = function () {
            var _ref0 = _asyncToGenerator(_regenerator().m(function _callee17(msg, min) {
              return _regenerator().w(function (_context17) {
                while (1) switch (_context17.n) {
                  case 0:
                    _context17.n = 1;
                    return say(msg, min);
                  case 1:
                    if (!(t !== DT)) {
                      _context17.n = 2;
                      break;
                    }
                    throw 0;
                  case 2:
                    return _context17.a(2);
                }
              }, _callee17);
            }));
            return function step(_x0, _x1) {
              return _ref0.apply(this, arguments);
            };
          }();
          _context18.p = 2;
          _context18.n = 3;
          return DEMOS[G.game](gs.fixed || gs.level, step, cena);
        case 3:
          _context18.n = 4;
          return step(P.m.agora);
        case 4:
          closeDemo();
          _context18.n = 6;
          break;
        case 5:
          _context18.p = 5;
          _t = _context18.v;
          if (!(_t !== 0)) {
            _context18.n = 6;
            break;
          }
          throw _t;
        case 6:
          return _context18.a(2);
      }
    }, _callee18, null, [[2, 5]]);
  }));
  return _runDemo.apply(this, arguments);
}
function closeDemo() {
  DT++;
  quiet();
  $('demo').hidden = true;
  fecharModal($('demo'));
  if (G && !G.locked && G.prompt) {
    say(G.prompt);
    arm();
  }
}
$('ajuda').addEventListener('click', runDemo);
$('demoFechar').addEventListener('click', closeDemo);
var ONB = null;
function lerOnb() {
  try {
    if (localStorage.getItem(ONBKEY) === '1') return true;
    if (localStorage.getItem(ONBKEY_V1) === '1') {
      localStorage.setItem(ONBKEY, '1');
      return true;
    }
  } catch (e) {}
  return false;
}
function marcaOnb() {
  ONB = true;
  try {
    localStorage.setItem(ONBKEY, '1');
  } catch (e) {}
}
function faixaTexto(f) {
  return f === '3-4' ? P.ui.faixa1 : f === '5-6' ? P.ui.faixa2 : P.ui.faixa3;
}
function abrirOnb() {
  quiet();
  pararPrefetch();
  G = null;
  PEND = null;
  TOK++;
  tema(null);
  setHash('');
  show('onboarding');
  say(P.ui.onbSub);
  try {
    $('onbComecar').focus({
      preventScroll: true
    });
  } catch (e) {}
}
function onbComecar() {
  marcaOnb();
  save();
  renderHome();
  show('inicio');
  var alvo = $('entrada') && $('entrada').firstElementChild;
  if (alvo && alvo.focus) {
    try {
      alvo.focus({
        preventScroll: true
      });
    } catch (e) {}
  }
  say(P.ui.onbPronto);
}
function aplicaFaixa(so) {
  S.players.forEach(function (p, i) {
    if (so != null && i !== so) return;
    var lv = NIVEL_FAIXA[p.faixa] || 2;
    ['g', 'ge'].forEach(function (c) {
      if (!p[c]) return;
      GIDS.forEach(function (k) {
        var g = p[c][k];
        if (!g) return;
        g.level = Math.min(lv, GAMES[k].nv);
        g.up = 0;
        g.down = 0;
      });
    });
  });
}
$('onbComecar').addEventListener('click', onbComecar);
$('dueloFimCasa').addEventListener('click', function () {
  return goHome();
});
$('dueloOutra').addEventListener('click', function () {
  if (REPLAY && REPLAY.tipo === 'jogo') startCompanhia(REPLAY.game, REPLAY.jog);
});
var ENVIO_MS = 1200;
var envioT = null,
  envioAlvo = null,
  rankSeq = 0,
  rankData = null,
  CONTA_AVISO = false,
  DLG = {
    tipo: null,
    i: 0,
    origem: null
  };
var ENVIADOS = {},
  EM_SINCRONIA = new Set();
function api(_x, _x2) {
  return _api.apply(this, arguments);
}
function _api() {
  _api = _asyncToGenerator(_regenerator().m(function _callee19(rota, opt) {
    var ctl, to, headers, res, data, _t2, _t3;
    return _regenerator().w(function (_context19) {
      while (1) switch (_context19.p = _context19.n) {
        case 0:
          opt = opt || {};
          ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
          to = setTimeout(function () {
            try {
              ctl && ctl.abort();
            } catch (e) {}
          }, 8000);
          headers = {
            'Accept': 'application/json'
          };
          if (opt.body !== undefined) headers['Content-Type'] = 'application/json';
          if (opt.token) headers['Authorization'] = 'Bearer ' + opt.token;
          _context19.p = 1;
          _context19.n = 2;
          return fetch(API + rota, {
            method: opt.method || 'GET',
            headers: headers,
            body: opt.body !== undefined ? JSON.stringify(opt.body) : undefined,
            signal: ctl ? ctl.signal : undefined
          });
        case 2:
          res = _context19.v;
          clearTimeout(to);
          data = null;
          if (!(res.status !== 204)) {
            _context19.n = 6;
            break;
          }
          _context19.p = 3;
          _context19.n = 4;
          return res.json();
        case 4:
          data = _context19.v;
          _context19.n = 6;
          break;
        case 5:
          _context19.p = 5;
          _t2 = _context19.v;
        case 6:
          return _context19.a(2, {
            ok: res.ok,
            status: res.status,
            data: data
          });
        case 7:
          _context19.p = 7;
          _t3 = _context19.v;
          clearTimeout(to);
          return _context19.a(2, {
            ok: false,
            status: 0,
            data: null
          });
      }
    }, _callee19, null, [[3, 5], [1, 7]]);
  }));
  return _api.apply(this, arguments);
}
function renderRankSelect() {
  var sel = $('rankJogo');
  if (!sel) return;
  var cur = sel.value || 'geral';
  sel.innerHTML = '';
  var g = el('option');
  g.value = 'geral';
  g.textContent = P.ui.rankGeral;
  sel.append(g);
  GIDS.forEach(function (k) {
    var o = el('option');
    o.value = k;
    o.textContent = P.jogos[k].nome;
    sel.append(o);
  });
  sel.value = cur === 'geral' || GIDS.includes(cur) ? cur : 'geral';
}
function aplicaRanki() {
  if (!$('rankJogo')) return;
  renderRankSelect();
  if (rankData) renderRankLista();
}
function renderRankLista() {
  var ol = $('rankLista');
  if (!ol) return;
  ol.innerHTML = '';
  if (!rankData) return;
  var top = rankData.top,
    jogo = rankData.jogo;
  if (!top.length) {
    $('rankEstado').textContent = P.ui.rankVazio;
    return;
  }
  $('rankEstado').textContent = '';
  top.slice(0, 20).forEach(function (x) {
    var li = el('li', 'rankItem');
    var pos = el('span', 'rankPos');
    pos.textContent = String(x && x.posicao != null ? x.posicao : 0);
    li.append(pos);
    var av = el('span', 'rankAv');
    av.setAttribute('aria-hidden', 'true');
    av.textContent = x && typeof x.avatar === 'string' ? x.avatar : '';
    li.append(av);
    var nome = el('span', 'rankNome');
    nome.textContent = String(x && x.nome != null ? x.nome : '');
    var val = el('span', 'rankVal');
    if (jogo === 'geral') val.textContent = P.ui.rankPontos((x && x.total) | 0);else val.textContent = P.ui.rankNivel((x && x.nivel) | 0, GAMES[jogo] ? GAMES[jogo].nv : 1);
    li.append(nome, val);
    ol.append(li);
  });
}
function cargaRank() {
  var sel = $('rankJogo'),
    jogo = sel ? sel.value : 'geral';
  var seq = ++rankSeq;
  rankData = null;
  $('rankLista').innerHTML = '';
  $('rankRetry').hidden = true;
  $('rankEstado').textContent = P.ui.rankCarregando;
  api('/api/ranking?jogo=' + encodeURIComponent(jogo)).then(function (r) {
    if (seq !== rankSeq) return;
    if (!r.ok || !r.data || !Array.isArray(r.data.top)) {
      $('rankEstado').textContent = P.ui.rankErro;
      $('rankRetry').hidden = false;
      return;
    }
    rankData = {
      jogo: jogo,
      top: r.data.top
    };
    renderRankLista();
  });
}
function openRanking(silent) {
  pararPrefetch();
  quiet();
  G = null;
  PEND = null;
  QUEM = null;
  TOK++;
  tema(null);
  setHash('ranking');
  renderRankSelect();
  $('rankJogo').value = 'geral';
  show('ranking');
  cargaRank();
  try {
    $('rankJogo').focus({
      preventScroll: true
    });
  } catch (e) {}
}
function pontuacoesDe(p) {
  var out = {};
  GIDS.forEach(function (k) {
    var a = p.g && p.g[k] || {},
      b = p.ge && p.ge[k] || {};
    var n = Math.max(1, a.level | 0, a.fixed | 0, b.level | 0, b.fixed | 0);
    out[k] = Math.min(Math.max(1, n), GAMES[k].nv);
  });
  return out;
}
function fundirPont(p, srv) {
  if (!srv || _typeof(srv) !== 'object') return false;
  var mudou = false;
  GIDS.forEach(function (k) {
    var raw = srv[k];
    if (typeof raw !== 'number' || !isFinite(raw)) return;
    var s = Math.min(Math.max(1, raw | 0), GAMES[k].nv);
    ['g', 'ge'].forEach(function (c) {
      var q = p[c] && p[c][k];
      if (!q) return;
      if (s > q.level) {
        q.level = s;
        q.up = 0;
        q.down = 0;
        mudou = true;
      }
    });
  });
  return mudou;
}
function guarda() {
  S.t = Date.now();
  saveLocal();
}
function agendaEnvio() {
  if (!S || !S.players) return;
  var p = S.players[CUR];
  if (!p || !p.online || typeof p.online.token !== 'string' || !p.online.token) return;
  if (EM_SINCRONIA.has(p.online.token)) return;
  if (envioT) clearTimeout(envioT);
  envioAlvo = {
    i: CUR,
    tok: p.online.token
  };
  envioT = setTimeout(function () {
    envioT = null;
    var a = envioAlvo;
    envioAlvo = null;
    if (!a) return;
    var q = S.players[a.i];
    if (!q || !q.online || q.online.token !== a.tok) return;
    void enviarPontuacoes(q);
  }, ENVIO_MS);
}
function enviarPontuacoes(_x3) {
  return _enviarPontuacoes.apply(this, arguments);
}
function _enviarPontuacoes() {
  _enviarPontuacoes = _asyncToGenerator(_regenerator().m(function _callee20(p) {
    var tok, body, key, r;
    return _regenerator().w(function (_context20) {
      while (1) switch (_context20.n) {
        case 0:
          if (!(!p || !p.online)) {
            _context20.n = 1;
            break;
          }
          return _context20.a(2, false);
        case 1:
          tok = p.online.token, body = pontuacoesDe(p), key = JSON.stringify(body);
          if (!(ENVIADOS[tok] === key)) {
            _context20.n = 2;
            break;
          }
          return _context20.a(2, true);
        case 2:
          _context20.n = 3;
          return api('/api/pontuacao', {
            method: 'POST',
            token: tok,
            body: {
              pontuacoes: body
            }
          });
        case 3:
          r = _context20.v;
          if (!(!p.online || p.online.token !== tok)) {
            _context20.n = 4;
            break;
          }
          return _context20.a(2, false);
        case 4:
          if (!(r.status === 401)) {
            _context20.n = 5;
            break;
          }
          sessaoTerminou(p);
          return _context20.a(2, false);
        case 5:
          if (r.ok) {
            _context20.n = 6;
            break;
          }
          return _context20.a(2, false);
        case 6:
          ENVIADOS[tok] = key;
          return _context20.a(2, true);
      }
    }, _callee20);
  }));
  return _enviarPontuacoes.apply(this, arguments);
}
function sessaoTerminou(p) {
  if (p && p.online) {
    delete ENVIADOS[p.online.token];
    p.online = null;
  }
  CONTA_AVISO = true;
  guarda();
  if (!$('pais').hidden) renderPais();
}
function aplicarContaServidor(p, d) {
  if (!d || !d.conta) return;
  if (typeof d.conta.nome === 'string' && d.conta.nome) p.online.nome = d.conta.nome;
  if (typeof d.conta.avatar === 'string' && d.conta.avatar) p.online.avatar = d.conta.avatar;
}
function sincronizarAposConta(_x4) {
  return _sincronizarAposConta.apply(this, arguments);
}
function _sincronizarAposConta() {
  _sincronizarAposConta = _asyncToGenerator(_regenerator().m(function _callee21(p) {
    var tok, local, env, r;
    return _regenerator().w(function (_context21) {
      while (1) switch (_context21.n) {
        case 0:
          if (!(!p || !p.online)) {
            _context21.n = 1;
            break;
          }
          return _context21.a(2, false);
        case 1:
          tok = p.online.token, local = pontuacoesDe(p);
          _context21.n = 2;
          return api('/api/pontuacao', {
            method: 'POST',
            token: tok,
            body: {
              pontuacoes: local
            }
          });
        case 2:
          env = _context21.v;
          if (!(env.status === 401)) {
            _context21.n = 3;
            break;
          }
          sessaoTerminou(p);
          return _context21.a(2, false);
        case 3:
          if (env.ok) ENVIADOS[tok] = JSON.stringify(local);
          _context21.n = 4;
          return api('/api/conta', {
            token: tok
          });
        case 4:
          r = _context21.v;
          if (!(!p.online || p.online.token !== tok)) {
            _context21.n = 5;
            break;
          }
          return _context21.a(2, false);
        case 5:
          if (!(r.status === 401)) {
            _context21.n = 6;
            break;
          }
          sessaoTerminou(p);
          return _context21.a(2, false);
        case 6:
          if (!(!r.ok || !r.data)) {
            _context21.n = 7;
            break;
          }
          return _context21.a(2, false);
        case 7:
          aplicarContaServidor(p, r.data);
          fundirPont(p, r.data.pontuacoes);
          ENVIADOS[tok] = JSON.stringify(pontuacoesDe(p));
          guarda();
          return _context21.a(2, true);
      }
    }, _callee21);
  }));
  return _sincronizarAposConta.apply(this, arguments);
}
function ligarConta(_x5, _x6) {
  return _ligarConta.apply(this, arguments);
}
function _ligarConta() {
  _ligarConta = _asyncToGenerator(_regenerator().m(function _callee22(i, data) {
    var p, conta;
    return _regenerator().w(function (_context22) {
      while (1) switch (_context22.p = _context22.n) {
        case 0:
          p = S.players[i];
          if (!(!p || !data || typeof data.token !== 'string' || !data.token)) {
            _context22.n = 1;
            break;
          }
          return _context22.a(2, false);
        case 1:
          conta = data.conta && _typeof(data.conta) === 'object' ? data.conta : {};
          p.online = {
            token: data.token,
            nome: typeof conta.nome === 'string' ? conta.nome : '',
            avatar: typeof conta.avatar === 'string' && conta.avatar ? conta.avatar : p.av
          };
          CONTA_AVISO = false;
          EM_SINCRONIA.add(data.token);
          save();
          if (!$('pais').hidden) renderPais('.contaRow[data-jogador="' + i + '"] button');
          _context22.p = 2;
          _context22.n = 3;
          return sincronizarAposConta(p);
        case 3:
          _context22.p = 3;
          EM_SINCRONIA.delete(data.token);
          return _context22.f(3);
        case 4:
          if (!$('pais').hidden) renderPais('.contaRow[data-jogador="' + i + '"] button');
          return _context22.a(2, true);
      }
    }, _callee22, null, [[2,, 3, 4]]);
  }));
  return _ligarConta.apply(this, arguments);
}
function arranqueContas() {
  S.players.forEach(function (p) {
    if (p && p.online && p.online.token) void sincronizaArranque(p);
  });
}
function sincronizaArranque(_x7) {
  return _sincronizaArranque.apply(this, arguments);
}
function _sincronizaArranque() {
  _sincronizaArranque = _asyncToGenerator(_regenerator().m(function _callee23(p) {
    var tok, r, local, srv, maior, env;
    return _regenerator().w(function (_context23) {
      while (1) switch (_context23.p = _context23.n) {
        case 0:
          if (!(!p || !p.online)) {
            _context23.n = 1;
            break;
          }
          return _context23.a(2);
        case 1:
          tok = p.online.token;
          EM_SINCRONIA.add(tok);
          _context23.p = 2;
          _context23.n = 3;
          return api('/api/conta', {
            token: tok
          });
        case 3:
          r = _context23.v;
          if (!(!p.online || p.online.token !== tok)) {
            _context23.n = 4;
            break;
          }
          return _context23.a(2);
        case 4:
          if (!(r.status === 401)) {
            _context23.n = 5;
            break;
          }
          sessaoTerminou(p);
          return _context23.a(2);
        case 5:
          if (!(!r.ok || !r.data)) {
            _context23.n = 6;
            break;
          }
          return _context23.a(2);
        case 6:
          aplicarContaServidor(p, r.data);
          local = pontuacoesDe(p), srv = r.data.pontuacoes && _typeof(r.data.pontuacoes) === 'object' ? r.data.pontuacoes : {};
          maior = false;
          GIDS.forEach(function (k) {
            if ((local[k] | 0) > (srv[k] | 0)) maior = true;
          });
          fundirPont(p, srv);
          if (!maior) {
            _context23.n = 10;
            break;
          }
          _context23.n = 7;
          return api('/api/pontuacao', {
            method: 'POST',
            token: tok,
            body: {
              pontuacoes: pontuacoesDe(p)
            }
          });
        case 7:
          env = _context23.v;
          if (!(!p.online || p.online.token !== tok)) {
            _context23.n = 8;
            break;
          }
          return _context23.a(2);
        case 8:
          if (!(env.status === 401)) {
            _context23.n = 9;
            break;
          }
          sessaoTerminou(p);
          return _context23.a(2);
        case 9:
          if (env.ok) ENVIADOS[tok] = JSON.stringify(pontuacoesDe(p));
          _context23.n = 11;
          break;
        case 10:
          ENVIADOS[tok] = JSON.stringify(pontuacoesDe(p));
        case 11:
          guarda();
          if (!$('pais').hidden) renderPais();
        case 12:
          _context23.p = 12;
          EM_SINCRONIA.delete(tok);
          return _context23.f(12);
        case 13:
          return _context23.a(2);
      }
    }, _callee23, null, [[2,, 12, 13]]);
  }));
  return _sincronizaArranque.apply(this, arguments);
}
function sairConta(_x8) {
  return _sairConta.apply(this, arguments);
}
function _sairConta() {
  _sairConta = _asyncToGenerator(_regenerator().m(function _callee24(i) {
    var p, tok;
    return _regenerator().w(function (_context24) {
      while (1) switch (_context24.n) {
        case 0:
          p = S.players[i];
          if (!(!p || !p.online)) {
            _context24.n = 1;
            break;
          }
          return _context24.a(2);
        case 1:
          tok = p.online.token;
          if (envioAlvo && envioAlvo.tok === tok) {
            if (envioT) clearTimeout(envioT);
            envioT = null;
            envioAlvo = null;
          }
          delete ENVIADOS[tok];
          p.online = null;
          CONTA_AVISO = false;
          save();
          if (!$('pais').hidden) renderPais('.contaRow[data-jogador="' + i + '"] button');
          _context24.n = 2;
          return api('/api/sair', {
            method: 'POST',
            token: tok
          });
        case 2:
          return _context24.a(2);
      }
    }, _callee24);
  }));
  return _sairConta.apply(this, arguments);
}
function apagarConta(_x9) {
  return _apagarConta.apply(this, arguments);
}
function _apagarConta() {
  _apagarConta = _asyncToGenerator(_regenerator().m(function _callee25(i) {
    var p, tok, r;
    return _regenerator().w(function (_context25) {
      while (1) switch (_context25.n) {
        case 0:
          p = S.players[i];
          if (!(!p || !p.online)) {
            _context25.n = 1;
            break;
          }
          return _context25.a(2);
        case 1:
          tok = p.online.token;
          _context25.n = 2;
          return api('/api/conta', {
            method: 'DELETE',
            token: tok
          });
        case 2:
          r = _context25.v;
          if (r.status === 204 || r.status === 200 || r.status === 401) {
            if (envioAlvo && envioAlvo.tok === tok) {
              if (envioT) clearTimeout(envioT);
              envioT = null;
              envioAlvo = null;
            }
            delete ENVIADOS[tok];
            p.online = null;
            CONTA_AVISO = false;
            save();
            if (!$('pais').hidden) renderPais('.contaRow[data-jogador="' + i + '"] button');
          } else if (!$('pais').hidden) {
            $('contaAviso').textContent = P.ui.contaErroSemLigacao;
          }
        case 3:
          return _context25.a(2);
      }
    }, _callee25);
  }));
  return _apagarConta.apply(this, arguments);
}
function renderContaOnline() {
  var box = $('contaLista');
  if (!box) return;
  var u = P.ui;
  box.innerHTML = '';
  S.players.forEach(function (p, i) {
    var row = el('div', 'linha contaRow');
    row.dataset.jogador = String(i);
    var n = el('span', 'quemdif');
    n.textContent = nomeJ(i);
    var st = el('span', 'contaEstado');
    st.textContent = p.online ? u.contaTem(p.online.nome) : u.contaSem;
    row.append(n, st);
    if (p.online) {
      var s = el('button', 'acao');
      s.type = 'button';
      s.textContent = u.contaSair;
      s.dataset.conta = 'sair';
      s.dataset.i = String(i);
      var d = el('button', 'acao perigo');
      d.type = 'button';
      d.textContent = u.contaApagar;
      d.dataset.conta = 'apagar';
      d.dataset.i = String(i);
      row.append(s, d);
    } else {
      var c = el('button', 'acao');
      c.type = 'button';
      c.textContent = u.contaCriar;
      c.dataset.conta = 'criar';
      c.dataset.i = String(i);
      var e = el('button', 'acao');
      e.type = 'button';
      e.textContent = u.contaLogin;
      e.dataset.conta = 'entrar';
      e.dataset.i = String(i);
      row.append(c, e);
    }
    box.append(row);
  });
  $('contaAviso').textContent = CONTA_AVISO ? u.contaErroSessao : '';
}
function abrirDlgConta(tipo, i, origem) {
  var p = S.players[i];
  if (!p) return;
  DLG = {
    tipo: tipo,
    i: i,
    origem: origem || document.activeElement
  };
  var box = tipo === 'criar' ? $('dlgCriar') : $('dlgEntrar');
  if (tipo === 'criar') {
    $('criarQuem').textContent = P.ui.contaQuem(nomeJ(i));
    $('criarNome').value = nomeJ(i);
    $('criarPin').value = '';
    $('criarPin2').value = '';
    $('criarErro').textContent = '';
  } else {
    $('entrarQuem').textContent = P.ui.contaQuem(nomeJ(i));
    $('entrarNome').value = p.name || '';
    $('entrarPin').value = '';
    $('entrarErro').textContent = '';
  }
  box.hidden = false;
  abrirModal(box, origem);
  try {
    (tipo === 'criar' ? $('criarNome') : $('entrarNome')).focus();
  } catch (e) {}
}
function fecharDlg(tipo, devolver) {
  var box = tipo === 'criar' ? $('dlgCriar') : $('dlgEntrar');
  var o = TRAP && TRAP.box === box ? TRAP.origem : null;
  box.hidden = true;
  if (!$('pais').hidden) {
    TRAP = {
      box: $('pais'),
      origem: $('config')
    };
    if ($('principal')) $('principal').inert = true;
    if (devolver !== false && o && document.contains(o)) {
      try {
        o.focus({
          preventScroll: true
        });
      } catch (e) {}
    }
  } else {
    TRAP = null;
    if ($('principal')) $('principal').inert = false;
  }
}
function erroApi(r) {
  var e = r && r.data && r.data.erro;
  if (!r || r.status === 0) return P.ui.contaErroSemLigacao;
  if (e === 'bloqueado') return P.ui.contaErroBloqueado(Math.max(1, r.data.segundos | 0));
  switch (e) {
    case 'nome_existe':
      return P.ui.contaErroNomeExiste;
    case 'nome':
      return P.ui.contaErroNome;
    case 'nome_proibido':
      return P.ui.contaErroNomeProibido;
    case 'pin_formato':
      return P.ui.contaErroPinFormato;
    case 'pin':
      return P.ui.contaErroPin;
    case 'sessao':
      return P.ui.contaErroSessao;
    default:
      return P.ui.contaErroServidor;
  }
}
function criarConta() {
  return _criarConta.apply(this, arguments);
}
function _criarConta() {
  _criarConta = _asyncToGenerator(_regenerator().m(function _callee26() {
    var i, p, err, nome, pin, pin2, btn, r, _t4;
    return _regenerator().w(function (_context26) {
      while (1) switch (_context26.p = _context26.n) {
        case 0:
          i = DLG.i, p = S.players[i], err = $('criarErro');
          if (p) {
            _context26.n = 1;
            break;
          }
          return _context26.a(2);
        case 1:
          nome = $('criarNome').value.trim(), pin = $('criarPin').value.trim(), pin2 = $('criarPin2').value.trim();
          if (!(nome.length < 3 || nome.length > NOME_MAX)) {
            _context26.n = 2;
            break;
          }
          err.textContent = P.ui.contaErroNome;
          return _context26.a(2);
        case 2:
          if (/^\d{4}$/.test(pin)) {
            _context26.n = 3;
            break;
          }
          err.textContent = P.ui.contaErroPinFormato;
          return _context26.a(2);
        case 3:
          if (!(pin !== pin2)) {
            _context26.n = 4;
            break;
          }
          err.textContent = P.ui.contaErroPins;
          return _context26.a(2);
        case 4:
          btn = $('criarOk');
          if (!btn.disabled) {
            _context26.n = 5;
            break;
          }
          return _context26.a(2);
        case 5:
          btn.disabled = true;
          _context26.p = 6;
          _context26.n = 7;
          return api('/api/conta', {
            method: 'POST',
            body: {
              nome: nome,
              pin: pin,
              avatar: p.av
            }
          });
        case 7:
          r = _context26.v;
          if (!(!r.ok || !r.data || typeof r.data.token !== 'string')) {
            _context26.n = 8;
            break;
          }
          err.textContent = erroApi(r);
          return _context26.a(2);
        case 8:
          fecharDlg('criar');
          _context26.n = 9;
          return ligarConta(i, r.data);
        case 9:
          _context26.n = 11;
          break;
        case 10:
          _context26.p = 10;
          _t4 = _context26.v;
          err.textContent = P.ui.contaErroSemLigacao;
        case 11:
          _context26.p = 11;
          btn.disabled = false;
          return _context26.f(11);
        case 12:
          return _context26.a(2);
      }
    }, _callee26, null, [[6, 10, 11, 12]]);
  }));
  return _criarConta.apply(this, arguments);
}
function entrarConta() {
  return _entrarConta.apply(this, arguments);
}
function _entrarConta() {
  _entrarConta = _asyncToGenerator(_regenerator().m(function _callee27() {
    var i, p, err, nome, pin, btn, r, _t5;
    return _regenerator().w(function (_context27) {
      while (1) switch (_context27.p = _context27.n) {
        case 0:
          i = DLG.i, p = S.players[i], err = $('entrarErro');
          if (p) {
            _context27.n = 1;
            break;
          }
          return _context27.a(2);
        case 1:
          nome = $('entrarNome').value.trim(), pin = $('entrarPin').value.trim();
          if (!(nome.length < 3 || nome.length > NOME_MAX)) {
            _context27.n = 2;
            break;
          }
          err.textContent = P.ui.contaErroNome;
          return _context27.a(2);
        case 2:
          if (/^\d{4}$/.test(pin)) {
            _context27.n = 3;
            break;
          }
          err.textContent = P.ui.contaErroPinFormato;
          return _context27.a(2);
        case 3:
          btn = $('entrarOk');
          if (!btn.disabled) {
            _context27.n = 4;
            break;
          }
          return _context27.a(2);
        case 4:
          btn.disabled = true;
          _context27.p = 5;
          _context27.n = 6;
          return api('/api/entrar', {
            method: 'POST',
            body: {
              nome: nome,
              pin: pin
            }
          });
        case 6:
          r = _context27.v;
          if (!(!r.ok || !r.data || typeof r.data.token !== 'string')) {
            _context27.n = 7;
            break;
          }
          err.textContent = erroApi(r);
          return _context27.a(2);
        case 7:
          fecharDlg('entrar');
          _context27.n = 8;
          return ligarConta(i, r.data);
        case 8:
          _context27.n = 10;
          break;
        case 9:
          _context27.p = 9;
          _t5 = _context27.v;
          err.textContent = P.ui.contaErroSemLigacao;
        case 10:
          _context27.p = 10;
          btn.disabled = false;
          return _context27.f(10);
        case 11:
          return _context27.a(2);
      }
    }, _callee27, null, [[5, 9, 10, 11]]);
  }));
  return _entrarConta.apply(this, arguments);
}
$('rankBtn').addEventListener('click', function () {
  return openRanking();
});
$('rankVoltar').addEventListener('click', goHome);
$('rankRetry').addEventListener('click', cargaRank);
$('rankJogo').addEventListener('change', cargaRank);
$('contaLista').addEventListener('click', function (e) {
  var b = e.target.closest('button[data-conta]');
  if (!b) return;
  var i = +b.dataset.i,
    p = S.players[i];
  if (!p) return;
  var a = b.dataset.conta;
  if (a === 'criar' || a === 'entrar') abrirDlgConta(a, i, b);else if (a === 'sair') void sairConta(i);else if (a === 'apagar') {
    if (!b.dataset.c) {
      b.dataset.c = '1';
      b.textContent = P.ui.contaApagarConf;
      return;
    }
    void apagarConta(i);
  }
});
$('criarForm').addEventListener('submit', function (e) {
  e.preventDefault();
  void criarConta();
});
$('entrarForm').addEventListener('submit', function (e) {
  e.preventDefault();
  void entrarConta();
});
$('criarCancelar').addEventListener('click', function () {
  return fecharDlg('criar');
});
$('entrarCancelar').addEventListener('click', function () {
  return fecharDlg('entrar');
});
[['criarPin', 'criarErro'], ['criarPin2', 'criarErro'], ['entrarPin', 'entrarErro']].forEach(function (_ref4) {
  var _ref5 = _slicedToArray(_ref4, 2),
    id = _ref5[0],
    er = _ref5[1];
  $(id).addEventListener('input', function () {
    var x = $(id);
    x.value = x.value.replace(/\D/g, '').slice(0, 4);
    $(er).textContent = '';
  });
});
[['criarNome', 'criarErro'], ['entrarNome', 'entrarErro']].forEach(function (_ref6) {
  var _ref7 = _slicedToArray(_ref6, 2),
    id = _ref7[0],
    er = _ref7[1];
  $(id).addEventListener('input', function () {
    $(er).textContent = '';
  });
});
function focaEm(sel) {
  if (typeof sel !== 'string') return;
  var t = sel.charAt(0) === '#' ? $(sel.slice(1)) : $('pais').querySelector(sel);
  if (t && t.focus) {
    try {
      t.focus({
        preventScroll: true
      });
    } catch (e) {}
  }
}
function renderNomeJogador(i) {
  var p = S.players[i];
  if (!p) return;
  var n = nomeJ(i);
  var linhas = $('dif').querySelectorAll('.linha');
  var _iterator = _createForOfIteratorHelper(linhas),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var l = _step.value;
      var f = l.htmlFor || '';
      if (f.slice(0, 4) === 'dif-' && f.slice(f.lastIndexOf('-') + 1) === String(i)) {
        var q = l.querySelector('.quemdif');
        if (q) q.textContent = n;
      }
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
}
function renderPais(foco) {
  var u = P.ui,
    pj = $('pj');
  var st = $('pais').scrollTop;
  pj.innerHTML = '';
  S.players.forEach(function (p, i) {
    var row = el('div', 'linha');
    var c = el('span', 'cor j' + i);
    var av = el('button', 'avbtn');
    av.type = 'button';
    av.innerHTML = avHTML(p.av);
    av.setAttribute('aria-label', u.trocaAnimal(i + 1));
    av.addEventListener('click', function () {
      p.av = AVS[(AVS.indexOf(p.av) + 1) % AVS.length];
      save();
      av.innerHTML = avHTML(p.av);
    });
    var inp = el('input');
    inp.id = 'nome' + i;
    inp.type = 'text';
    inp.value = p.name;
    inp.placeholder = u.jogador(i + 1);
    inp.maxLength = NOME_MAX;
    inp.setAttribute('aria-label', u.nomeAria(i + 1));
    inp.addEventListener('input', function () {
      p.name = inp.value.trim();
      save();
    });
    inp.addEventListener('change', function () {
      p.name = inp.value.trim();
      save();
      renderNomeJogador(i);
    });
    var sx = el('select');
    sx.id = 'sexo' + i;
    sx.setAttribute('aria-label', u.sexoAria(i + 1));
    [['m', u.sexoM], ['f', u.sexoF]].forEach(function (_ref8) {
      var _ref9 = _slicedToArray(_ref8, 2),
        v = _ref9[0],
        t = _ref9[1];
      var o = el('option');
      o.value = v;
      o.textContent = t;
      sx.append(o);
    });
    sx.value = p.sexo;
    sx.addEventListener('change', function () {
      p.sexo = sx.value === 'f' ? 'f' : 'm';
      save();
    });
    row.append(c, av, inp, sx);
    if (S.players.length > 1) {
      var rm = el('button', 'acao perigo');
      rm.type = 'button';
      rm.textContent = u.remover;
      rm.addEventListener('click', function () {
        if (!rm.dataset.c) {
          rm.dataset.c = '1';
          rm.textContent = u.removerConf;
          return;
        }
        S.players.splice(i, 1);
        CUR = 0;
        save();
        renderPais('#addJog');
      });
      row.append(rm);
    }
    pj.append(row);
  });
  $('addJog').hidden = S.players.length >= 4;
  var fb = $('faixa');
  fb.innerHTML = '';
  S.players.forEach(function (p, i) {
    var linha = el('div', 'linha faixaJ');
    var n = el('span', 'quemdif');
    n.textContent = nomeJ(i);
    var seg = el('div', 'seg');
    seg.setAttribute('role', 'group');
    seg.setAttribute('aria-label', u.faixaDe(nomeJ(i)));
    FAIXAS.forEach(function (f) {
      var b = el('button');
      b.type = 'button';
      b.dataset.faixa = f;
      b.dataset.jogador = String(i);
      b.setAttribute('aria-pressed', p.faixa === f);
      b.textContent = faixaTexto(f);
      b.addEventListener('click', function () {
        p.faixa = f;
        S.faixa = S.players[0].faixa;
        aplicaFaixa(i);
        save();
        renderPais('[data-jogador="' + i + '"][data-faixa="' + f + '"]');
      });
      seg.append(b);
    });
    linha.append(n, seg);
    fb.append(linha);
  });
  var dh = $('dueloHist');
  var ult = null;
  S.players.forEach(function (p) {
    return (p.companhia || []).forEach(function (d) {
      if (!ult || d.t > ult.t) ult = {
        t: d.t,
        jogo: d.jogo
      };
    });
  });
  if (ult) {
    var pares = [];
    S.players.forEach(function (p, i) {
      var d = (p.companhia || []).find(function (x) {
        return x.t === ult.t;
      });
      if (d) pares.push({
        nome: nomeJ(i),
        pontos: d.pontos,
        max: d.max,
        i: i
      });
    });
    pares.sort(function (a, b) {
      return b.pontos - a.pontos || a.i - b.i;
    });
    dh.textContent = pares.length ? P.ui.companhiaHist(meta(ult.jogo).nome, pares.map(function (x) {
      return x.nome + ' ' + x.pontos + '/' + x.max;
    })) : P.ui.companhiaSem;
  } else dh.textContent = P.ui.companhiaSem;
  var dif = $('dif');
  dif.innerHTML = '';
  GIDS.forEach(function (k) {
    var t = meta(k),
      box = el('div', 'bloco');
    var h = el('h4');
    h.textContent = t.nome;
    var ol = el('ol');
    t.niveis.forEach(function (x) {
      var li = el('li');
      li.textContent = x;
      ol.append(li);
    });
    box.append(h, ol);
    S.players.forEach(function (p, i) {
      var g = gsDe(p, k),
        row = el('label', 'linha');
      row.htmlFor = 'dif-' + k + '-' + i;
      var c = el('span', 'cor j' + i),
        n = el('span', 'quemdif');
      n.textContent = nomeJ(i);
      var s = el('select');
      s.id = 'dif-' + k + '-' + i;
      var o0 = el('option');
      o0.value = '0';
      o0.textContent = u.auto(g.level);
      s.append(o0);
      t.niveis.forEach(function (x, j) {
        var o = el('option');
        o.value = String(j + 1);
        o.textContent = u.sempre(j + 1);
        s.append(o);
      });
      s.value = String(g.fixed);
      s.addEventListener('change', function () {
        g.fixed = +s.value;
        save();
      });
      row.append(c, n, s);
      box.append(row);
    });
    dif.append(box);
  });
  var gl = $('gl');
  gl.innerHTML = '';
  P.BANK.forEach(function (L) {
    var b = el('button', 'tecla');
    b.type = 'button';
    b.dataset.foco = 'gl-' + L;
    b.setAttribute('aria-pressed', _letras().includes(L));
    b.setAttribute('aria-label', u.letraAria(L));
    var s = el('span');
    s.textContent = L;
    b.append(s);
    S.players.forEach(function (p, i) {
      var m = el('i', 'med j' + i);
      m.style.setProperty('--m', (gsDe(p, 'letras').m[L] || 0) / 5);
      b.append(m);
    });
    b.addEventListener('click', function () {
      if (_letras().includes(L)) {
        if (_letras().length <= 3) {
          $('aviso').textContent = u.min3;
          return;
        }
        S[LK()] = _letras().filter(function (x) {
          return x !== L;
        });
      } else _letras().push(L);
      $('aviso').textContent = '';
      save();
      renderPais('[data-foco="gl-' + L + '"]');
    });
    gl.append(b);
  });
  document.querySelectorAll('[data-r]').forEach(function (b) {
    return b.setAttribute('aria-pressed', +b.dataset.r === S.rounds);
  });
  document.querySelectorAll('[data-audio]').forEach(function (b) {
    return b.setAttribute('aria-pressed', b.dataset.audio === S.audio);
  });
  document.querySelectorAll('[data-vel]').forEach(function (b) {
    return b.setAttribute('aria-pressed', b.dataset.vel === S.velocidade);
  });
  aplicarMudo();
  var ap = $('apagar');
  ap.textContent = u.apagar;
  ap.dataset.c = '';
  renderVoz();
  renderContaOnline();
  $('pais').scrollTop = st;
  focaEm(foco);
}
function renderVoz(foco) {
  var u = P.ui,
    vl = $('vl');
  vl.innerHTML = '';
  Object.keys(P.NAMES).forEach(function (L) {
    var b = el('button', 'tecla');
    b.type = 'button';
    b.setAttribute('aria-pressed', L === VSEL);
    b.dataset.foco = 'vz-' + L;
    b.setAttribute('aria-label', L + nome(L) + ' — ' + u.ouvirLetra(L));
    var s = el('span');
    s.textContent = L;
    var t = el('small');
    t.textContent = nome(L);
    b.append(s, t);
    b.addEventListener('click', function () {
      VSEL = L;
      falar(P.m.letraFrase(nome(L)));
      renderVoz('[data-foco="vz-' + L + '"]');
    });
    vl.append(b);
  });
  var box = $('vozOps');
  box.innerHTML = '';
  if (!VSEL) {
    $('vozDica').hidden = false;
    focaEm(foco);
    return;
  }
  $('vozDica').hidden = true;
  var lab = el('span', 'quemdif');
  lab.textContent = u.ditaComo(VSEL);
  box.append(lab);
  var ops = P.ALT[VSEL].slice();
  if (PRON[VSEL] && !ops.includes(PRON[VSEL])) ops.push(PRON[VSEL]);
  ops.forEach(function (v, k) {
    var c = el('button', 'acao');
    c.type = 'button';
    c.textContent = v;
    c.setAttribute('aria-pressed', v === nome(VSEL));
    c.dataset.foco = 'vo-' + k;
    c.addEventListener('click', function () {
      setPron(VSEL, v);
      falar(P.m.letraFrase(v));
      renderVoz('[data-foco="vo-' + k + '"]');
    });
    box.append(c);
  });
  var inp = el('input');
  inp.id = 'vozOutra';
  inp.type = 'text';
  inp.maxLength = 12;
  inp.placeholder = u.outraForma;
  inp.dataset.foco = 'vi';
  inp.setAttribute('aria-label', u.outraFormaAria(VSEL));
  inp.addEventListener('change', function () {
    var v = inp.value.trim();
    if (v) {
      setPron(VSEL, v);
      falar(P.m.letraFrase(v));
      renderVoz('[data-foco="vi"]');
    }
  });
  box.append(inp);
  focaEm(foco);
}
function openPais() {
  quiet();
  renderPais();
  $('pais').hidden = false;
  abrirModal($('pais'), $('config'));
}
function fecharPais() {
  $('pais').hidden = true;
  fecharModal($('pais'));
  renderHome();
  if (QUEM && !$('companhia').hidden) {
    QUEM.sel = new Set(S.players.map(function (_, i) {
      return i;
    }));
    renderQuem();
  }
}
$('addJog').addEventListener('click', function () {
  if (S.players.length < 4) {
    S.players.push(fixP({}, S.players.length));
    save();
    renderPais('#nome' + (S.players.length - 1));
  }
});
document.querySelectorAll('[data-r]').forEach(function (b) {
  return b.addEventListener('click', function () {
    S.rounds = +b.dataset.r;
    save();
    renderPais();
  });
});
document.querySelectorAll('[data-audio]').forEach(function (b) {
  return b.addEventListener('click', function () {
    S.audio = b.dataset.audio === 'tts' ? 'tts' : 'lib';
    save();
    renderPais('[data-audio="' + b.dataset.audio + '"]');
  });
});
document.querySelectorAll('[data-vel]').forEach(function (b) {
  return b.addEventListener('click', function () {
    S.velocidade = b.dataset.vel === 'devagar' ? 'devagar' : 'normal';
    save();
    renderPais('[data-vel="' + b.dataset.vel + '"]');
  });
});
function aplicarMudo() {
  var on = S.mudo ? 'true' : 'false';
  document.querySelectorAll('[data-mudo]').forEach(function (b) {
    return b.setAttribute('aria-pressed', on);
  });
}
function alternarMudo() {
  S.mudo = !S.mudo;
  save();
  if (S.mudo) quiet();
  aplicarMudo();
}
document.querySelectorAll('[data-mudo]').forEach(function (b) {
  return b.addEventListener('click', alternarMudo);
});
$('apagar').addEventListener('click', function (e) {
  var b = e.currentTarget;
  if (!b.dataset.c) {
    b.dataset.c = '1';
    b.textContent = P.ui.apagarConf;
    return;
  }
  S.players.forEach(function (p) {
    ['g', 'ge'].forEach(function (c) {
      return GIDS.forEach(function (k) {
        var f = p[c][k].fixed;
        p[c][k] = gs0();
        p[c][k].fixed = f;
      });
    });
  });
  save();
  renderPais();
});
$('fecharPais').addEventListener('click', fecharPais);
var CONTA = null;
function novaConta() {
  var a = 3 + Math.floor(Math.random() * 7),
    b = 3 + Math.floor(Math.random() * 7);
  CONTA = {
    a: a,
    b: b,
    r: a * b
  };
  $('contaPergunta').textContent = P.ui.contaPergunta(a, b);
  return CONTA;
}
function abrirPorta() {
  quiet();
  novaConta();
  $('contaResp').value = '';
  $('contaErro').textContent = '';
  $('conta').hidden = false;
  abrirModal($('conta'), $('config'));
  try {
    $('contaResp').focus();
  } catch (e) {}
}
function fecharPorta() {
  $('conta').hidden = true;
  fecharModal($('conta'));
}
function entrarPorta() {
  var v = $('contaResp').value.trim();
  if (CONTA && /^\d+$/.test(v) && Number(v) === CONTA.r) {
    $('conta').hidden = true;
    fecharModal($('conta'), false);
    openPais();
    return;
  }
  $('contaErro').textContent = P.ui.contaErrada;
  novaConta();
  $('contaResp').value = '';
  try {
    $('contaResp').focus();
  } catch (e) {}
}
$('config').addEventListener('click', abrirPorta);
$('contaCancelar').addEventListener('click', fecharPorta);
$('contaResp').addEventListener('input', function () {
  $('contaErro').textContent = '';
});
$('contaForm').addEventListener('submit', function (e) {
  e.preventDefault();
  entrarPorta();
});
function segura(b, fn) {
  var t = null;
  var stop = function stop() {
    clearTimeout(t);
    t = null;
    b.classList.remove('premir');
  };
  b.addEventListener('pointerdown', function () {
    b.classList.add('premir');
    t = setTimeout(function () {
      stop();
      fn();
    }, 1200);
  });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) {
    return b.addEventListener(ev, stop);
  });
  b.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
      e.preventDefault();
      fn();
    }
  });
  b.addEventListener('contextmenu', function (e) {
    return e.preventDefault();
  });
}
segura($('nivel'), openNivel);
$('nivelFechar').addEventListener('click', function () {
  return closeNivel(false);
});
window.addEventListener('hashchange', function () {
  return route(false);
});
function boot() {
  ONB = lerOnb();
  aplicaMarca();
  aplicaTextos();
  findVoice();
  avisoVoz();
  renderHome();
  if (!ONB) return abrirOnb();
  route(true);
  arranqueContas();
}
boot();
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  });
}
