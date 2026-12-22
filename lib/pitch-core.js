/* 评分卡、结构顺序检查、文字提示的核心逻辑（零依赖） */
(function (root, f) { var m = f(); if (typeof module === 'object' && module.exports) module.exports = m; else root.PitchCore = m; })(this, function () {
  'use strict';
  function filled(v) { return !(v === null || v === undefined || v === ''); }
  function total(scores) {
    var t = 0, missing = [];
    Object.keys(scores).forEach(function (k) { var v = scores[k]; if (!filled(v)) missing.push(k); else t += Math.max(0, Math.min(5, +v || 0)); });
    return { total: t, missing: missing, complete: missing.length === 0 };
  }
  function verdict(t, complete) {
    if (!complete) return '还有项目没打分';
    return t >= 24 ? '达到对话给的「优秀」线（≥24 分）' : '低于对话给的「优秀」线（≥24 分），差 ' + (24 - t) + ' 分';
  }
  function weakest(scores, crit) {
    var min = 6, out = [];
    crit.forEach(function (c) { var v = scores[c.id]; if (!filled(v)) return; v = +v; if (v < min) { min = v; out = [c]; } else if (v === min) out.push(c); });
    return { min: min, items: out };
  }
  function structure(order) {
    var missing = [], dup = [], seen = {}, inversions = [];
    order.forEach(function (p, i) { if (!filled(p)) missing.push(i); else { if (seen[p]) dup.push(+p); seen[p] = 1; } });
    var present = order.map(function (p, i) { return { i: i, p: +p }; }).filter(function (x) { return x.p; });
    for (var a = 0; a < present.length; a++) for (var b = a + 1; b < present.length; b++) {
      if (present[a].p > present[b].p) inversions.push([present[a].i, present[b].i]);
    }
    return { missing: missing, dup: dup, inversions: inversions, inOrder: !missing.length && !dup.length && !inversions.length };
  }
  var HYPE = ['领先', '革命性', '颠覆', '极致', '顶级', '最好', '最佳', '唯一', '完美', '史上最', '遥遥领先', '全球第一', '行业第一'];
  function splitSentences(text) {
    return String(text || '').split(/(?<=[。！？!?\n])/).map(function (s) { return s.trim(); }).filter(Boolean);
  }
  function hints(text) {
    return splitSentences(text).map(function (s, i) {
      var hype = HYPE.filter(function (w) { return s.indexOf(w) >= 0; });
      var num = /\d/.test(s);
      return { i: i, text: s, hype: hype, hasNumber: num, flag: hype.length > 0 && !num };
    });
  }
  function stats(text) {
    var h = hints(text);
    return { sentences: h.length, withNumber: h.filter(function (x) { return x.hasNumber; }).length, flagged: h.filter(function (x) { return x.flag; }).length };
  }
  return { total: total, verdict: verdict, weakest: weakest, structure: structure, hints: hints, stats: stats, HYPE: HYPE, splitSentences: splitSentences };
});
