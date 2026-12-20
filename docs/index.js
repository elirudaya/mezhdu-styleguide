/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }

var typeStyles = {
  desktop: [['H1. Headline', 'Semi Bold', 50, 60], ['H2. Headline', 'Semi Bold', 32, 39], ['H3. Headline', 'Bold', 30, 36], ['H4. Headline', 'Bold', 22, 27], ['MT1. Main text', 'Regular', 18, 22], ['C1. CAPTION', 'Regular', 20, 23], ['C2. CAPTION', 'Regular', 12, 14], ['C3. Caption', 'Regular', 14, 17], ['B1. Button', 'Bold', 14, 17], ['B2. Button', 'Regular', 14, 17], ['L1. Link', 'Bold', 14, 17], ['CH1. Chips', 'Regular', 14, 17]],
  mobile: [['H1. Headline', 'Semi Bold', 32, 39], ['H2. Headline', 'Semi Bold', 24, 29], ['H3. Headline', 'Bold', 30, 36], ['H4. Headline', 'Bold', 18, 22], ['MT1. Main text', 'Regular', 16, 19], ['C1. CAPTION', 'Regular', 14, 17], ['C2. CAPTION', 'Regular', 12, 15], ['C3. Caption', 'Regular', 9, 11], ['B1. Button', 'Bold', 12, 15], ['L1. Link', 'Bold', 12, 15], ['CH1. Chips', 'Regular', 12, 15]],
  tablet: [['H1. Headline', 'Semi Bold', 40, 48], ['H2. Headline', 'Semi Bold', 28, 34], ['H3. Headline', 'Bold', 26, 31], ['H4. Headline', 'Bold', 20, 24], ['MT1. Main text', 'Regular', 17, 24], ['C1. CAPTION', 'Regular', 16, 20], ['C2. CAPTION', 'Regular', 12, 16], ['C3. Caption', 'Regular', 13, 16], ['B1. Button', 'Bold', 14, 18], ['B2. Button', 'Regular', 14, 18], ['L1. Link', 'Bold', 14, 18], ['CH1. Chips', 'Regular', 14, 18]]
};
var fontWeights = {
  Regular: 400,
  'Semi Bold': 600,
  Bold: 700
};
var groupSeparators = {
  desktop: [3, 4, 7, 9, 10, 11],
  mobile: [3, 4, 7, 8, 9, 10],
  tablet: [3, 4, 7, 9, 10, 11]
};
function createTypographyTable(mode, styles) {
  var tableBody = document.getElementById("type-".concat(mode));
  if (!tableBody) {
    return;
  }
  var separators = new Set(groupSeparators[mode]);
  styles.forEach(function (_ref, index) {
    var _ref2 = _slicedToArray(_ref, 4),
      name = _ref2[0],
      weight = _ref2[1],
      size = _ref2[2],
      line = _ref2[3];
    var row = document.createElement('tr');
    if (separators.has(index)) {
      row.classList.add('group-end');
    }
    var values = [name, weight, size, line, 0];
    values.forEach(function (value, column) {
      var cell = document.createElement('td');
      cell.textContent = value;
      if (column === 0) {
        cell.classList.add('type-sample');
        cell.style.setProperty('--type-size', "".concat(size, "px"));
        cell.style.setProperty('--type-line', "".concat(line, "px"));
        cell.style.setProperty('--type-weight', fontWeights[weight]);
      }
      row.appendChild(cell);
    });
    tableBody.appendChild(row);
  });
}
document.addEventListener('DOMContentLoaded', function () {
  Object.entries(typeStyles).forEach(function (_ref3) {
    var _ref4 = _slicedToArray(_ref3, 2),
      mode = _ref4[0],
      styles = _ref4[1];
    createTypographyTable(mode, styles);
  });
});
/******/ })()
;