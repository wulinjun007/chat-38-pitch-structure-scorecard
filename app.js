(function () {
  'use strict';
  var C = window.PitchCore, D = window.PITCH_DATA, $ = function (s) { return document.querySelector(s); };
  var KEY = 'chat38-state-v1', HKEY = 'chat38-hist-v1', st, hist;
  function fresh() { var s = { scores: {}, order: ['', '', '', '', '', ''], notes: ['', '', '', '', '', ''], name: '', kind: D.KINDS[0], text: '' }; D.CRIT.forEach(function (c) { s.scores[c.id] = ''; }); return s; }
  try { st = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { st = fresh(); }
  try { hist = JSON.parse(localStorage.getItem(HKEY)) || []; } catch (e) { hist = []; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); localStorage.setItem(HKEY, JSON.stringify(hist)); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  $('#m-kind').innerHTML = D.KINDS.map(function (k) { return '<option>' + esc(k) + '</option>'; }).join('');
  $('#crit').innerHTML = D.CRIT.map(function (c, i) {
    return '<fieldset class="cr" data-id="' + c.id + '"><legend><b>' + (i + 1) + '. ' + esc(c.name) + '</b> <span>' + esc(c.q) + '</span></legend><div class="lv">' +
      [0, 1, 2, 3, 4, 5].map(function (v) { return '<label><input type="radio" name="s-' + c.id + '" value="' + v + '"><span class="n">' + v + '</span><small>' + esc(D.LEVELS[v]) + '</small></label>'; }).join('') + '</div></fieldset>';
  }).join('');
  $('#stages tbody').innerHTML = D.STAGES.map(function (s, i) {
    return '<tr><td>' + (i + 1) + '. ' + esc(s) + '</td><td><select data-st="' + i + '" aria-label="' + esc(s) + '出现顺序"><option value="">没有</option>' + [1, 2, 3, 4, 5, 6].map(function (n) { return '<option>' + n + '</option>'; }).join('') + '</select></td><td><input data-note="' + i + '" aria-label="' + esc(s) + '对应内容" maxlength="80"></td></tr>';
  }).join('');
  $('#cases tbody').innerHTML = D.CASES.map(function (c) { return '<tr><td>' + esc(c[0]) + '</td><td>' + esc(c[1]) + '</td></tr>'; }).join('');
  function syncInputs() {
    $('#m-name').value = st.name; $('#m-kind').value = st.kind; $('#c-text').value = st.text;
    D.CRIT.forEach(function (c) { document.querySelectorAll('input[name="s-' + c.id + '"]').forEach(function (r) { r.checked = String(st.scores[c.id]) === r.value; }); });
    st.order.forEach(function (p, i) { document.querySelector('select[data-st="' + i + '"]').value = p; document.querySelector('input[data-note="' + i + '"]').value = st.notes[i] || ''; });
  }
  function drawA() {
    var t = C.total(st.scores), w = C.weakest(st.scores, D.CRIT);
    var pct = Math.round(t.total / D.MAX * 100);
    $('#a-out').innerHTML = '<div class="score"><span class="big">' + t.total + '</span><span>/ ' + D.MAX + '</span><span class="bar" role="img" aria-label="得分进度，红线是 24 分优秀线"><i style="width:' + pct + '%"></i><b style="left:' + Math.round(D.GOOD / D.MAX * 100) + '%"></b></span><small class="fine">红线 = 24 分</small></div>' +
      '<p class="verdict ' + (t.complete && t.total >= D.GOOD ? 'yes' : 'no') + '">' + esc(C.verdict(t.total, t.complete)) + '</p>' +
      (t.missing.length ? '<p>未打分：' + t.missing.map(function (id) { return esc(D.CRIT.filter(function (c) { return c.id === id; })[0].name); }).join('、') + '</p>' : '') +
      (w.items.length && t.missing.length < 6 ? '<p>最弱的一项：' + w.items.map(function (c) { return esc(c.name) + '（' + w.min + ' 分）'; }).join('、') + '。先改这里。</p>' : '');
  }
  function drawB() {
    var r = C.structure(st.order), msg = [];
    if (r.missing.length === 6) { $('#b-out').innerHTML = '<p class="fine">还没填。给材料里有的段落选一个出现顺序。</p>'; return; }
    if (r.inOrder) msg.push('<p class="verdict yes">六段都有，顺序和通用结构一致。</p>');
    if (r.missing.length) msg.push('<p>缺：' + r.missing.map(function (i) { return esc(D.STAGES[i]); }).join('、') + '。</p>');
    if (r.dup.length) msg.push('<p class="warn">出现顺序有重复：' + r.dup.join('、') + '。</p>');
    if (r.inversions.length) msg.push('<p>顺序和通用结构不同：' + r.inversions.map(function (p) { return '「' + esc(D.STAGES[p[0]]) + '」排在「' + esc(D.STAGES[p[1]]) + '」前面'; }).join('；') + '。不一定是错，但值得想想为什么这样排。</p>');
    $('#b-out').innerHTML = msg.join('');
  }
  function drawC() {
    var h = C.hints(st.text), s = C.stats(st.text);
    if (!h.length) { $('#c-out').innerHTML = '<p class="fine">还没有文字。</p>'; return; }
    $('#c-out').innerHTML = '<p class="count">共 ' + s.sentences + ' 句，含数字 ' + s.withNumber + ' 句，有形容但没数字 ' + s.flagged + ' 句。</p><ol class="sents">' + h.map(function (x) {
      return '<li class="' + (x.flag ? 'flag' : x.hasNumber ? 'num' : '') + '">' + (x.flag ? '<mark>' + esc(x.text) + '</mark>' : esc(x.text)) + (x.flag ? ' <small>← 形容：' + esc(x.hype.join('、')) + '，这句没有数字</small>' : '') + '</li>';
    }).join('') + '</ol>';
  }
  function drawHist() {
    $('#hist tbody').innerHTML = hist.map(function (h, i) {
      return '<tr><td>' + esc(h.at) + '</td><td>' + esc(h.name || '（未命名）') + '</td><td>' + esc(h.kind) + '</td><td>' + D.CRIT.map(function (c) { return h.scores[c.id]; }).join(' / ') + '</td><td><b>' + h.total + '</b></td><td><button type="button" class="ghost sm" data-load="' + i + '">载入</button> <button type="button" class="ghost sm" data-del="' + i + '">删除</button></td></tr>';
    }).join('') || '<tr><td colspan="6">还没有记录</td></tr>';
  }
  function readInputs(e) {
    var t = e.target;
    if (t.name && t.name.indexOf('s-') === 0) st.scores[t.name.slice(2)] = t.value;
    if (t.dataset && t.dataset.st !== undefined) st.order[+t.dataset.st] = t.value;
    if (t.dataset && t.dataset.note !== undefined) st.notes[+t.dataset.note] = t.value;
    if (t.id === 'm-name') st.name = t.value;
    if (t.id === 'm-kind') st.kind = t.value;
    if (t.id === 'c-text') st.text = t.value;
  }
  document.querySelector('.tool').addEventListener('input', function (e) { readInputs(e); drawA(); drawB(); drawC(); save(); });
  document.querySelector('.tool').addEventListener('change', function (e) { readInputs(e); drawA(); drawB(); drawC(); save(); });
  $('#b-save').addEventListener('click', function () {
    var t = C.total(st.scores);
    if (!t.complete) { $('#a-out').insertAdjacentHTML('beforeend', '<p class="warn">六项都打完分再存。</p>'); return; }
    var d = new Date();
    hist.unshift({ at: d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'), name: st.name, kind: st.kind, scores: Object.assign({}, st.scores), total: t.total });
    hist = hist.slice(0, 20); drawHist(); save();
  });
  $('#hist').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.del !== undefined) { hist.splice(+b.dataset.del, 1); }
    if (b.dataset.load !== undefined) { var h = hist[+b.dataset.load]; st.scores = Object.assign({}, h.scores); st.name = h.name; st.kind = h.kind; syncInputs(); drawA(); }
    drawHist(); save();
  });
  $('#b-reset').addEventListener('click', function () { var f = fresh(); st.scores = f.scores; syncInputs(); drawA(); save(); });
  $('#b-json').addEventListener('click', function () {
    var t = C.total(st.scores);
    var o = { name: st.name, kind: st.kind, scores: st.scores, total: t.total, max: D.MAX, goodLine: D.GOOD, structure: st.order, history: hist, note: '评分卡六项与阈值来源：用户 Grok 对话，未独立核验；各档描述为本站建议值' };
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(o, null, 2)], { type: 'application/json' })); a.download = 'pitch-scorecard.json'; document.body.appendChild(a); a.click(); a.remove();
  });
  $('#c-sample').addEventListener('click', function () { st.text = '远程办公的团队越来越多。\n财务每周花 3 小时手工对账。\n我们是行业领先的智能平台。\n试点客户平均提前 9 天完成对账。\n体验极致，值得拥有。\n预约 30 分钟演示。'; $('#c-text').value = st.text; drawC(); save(); });
  syncInputs(); drawA(); drawB(); drawC(); drawHist();
})();
