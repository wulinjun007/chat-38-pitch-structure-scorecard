// t3：write-good、alex 检查示例英文标题；marp-cli 把示例讲稿大纲转成 HTML 幻灯片。用法：node t3.mjs
import fs from 'fs'; import { execFileSync } from 'child_process';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const ver = n => JSON.parse(fs.readFileSync('node_modules/' + n + '/package.json', 'utf8')).version;
const heads = ['The world\'s most revolutionary platform for teams', 'Invoices are paid 9 days faster on average in our pilot', 'It is believed that our solution is very unique', 'Cut onboarding from 3 weeks to 4 days', 'An amazing, best-in-class experience', 'Our guys will handle the rollout'];
const zh = ['全球领先的革命性平台', '试点中平均提前 9 天收款'];
const out = {};
try { const wg = require('write-good'); const r = heads.map(h => ({ h, n: wg(h).length, why: wg(h).map(s => s.reason.slice(0, 60)) })); out.writeGood = { ok: true, flagged: r.filter(x => x.n).length, total: heads.length, detail: r, zhFlagged: zh.filter(t => wg(t).length).length, version: ver('write-good') }; }
catch (e) { out.writeGood = { ok: false, err: String(e).slice(0, 200) }; }
try { const { text } = await import('alex'); const r = heads.map(h => text(h).messages.map(m => m.reason.slice(0, 80))); out.alex = { ok: true, flagged: r.filter(x => x.length).length, detail: r, version: ver('alex') }; }
catch (e) { out.alex = { ok: false, err: String(e).slice(0, 200) }; }
try {
  fs.writeFileSync('deck.md', '---\nmarp: true\n---\n\n# 世界变了\n示例：远程团队占比上升（示例文字）\n\n---\n\n# 现状的代价\n每周 3 小时花在对账（示例）\n\n---\n\n# 我们的做法\n一屏一观点\n\n---\n\n# 证据\n试点数字（示例）\n\n---\n\n# 下一步\n约 30 分钟演示\n');
  execFileSync(process.execPath, ['node_modules/@marp-team/marp-cli/marp-cli.js', 'deck.md', '-o', 'deck.html', '--html'], { stdio: 'pipe', timeout: 120000 });
  const h = fs.readFileSync('deck.html', 'utf8'); out.marp = { ok: true, slides: (h.match(/<section[ >]/g) || []).length, bytes: h.length, version: ver('@marp-team/marp-cli') };
} catch (e) { out.marp = { ok: false, err: String(e).slice(0, 300) }; }
fs.writeFileSync('../t3_result.json', JSON.stringify(out, null, 1)); console.log(JSON.stringify(out).slice(0, 1500));
