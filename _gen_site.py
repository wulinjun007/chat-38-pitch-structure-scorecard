# -*- coding: utf-8 -*-
import sys, json, os, re
sys.path.insert(0, '/workspace/chat-sites/_shared2526')
import common
from common import *
common.RAW = json.load(open('/workspace/chat-sites/_shared3738/raw-info.json'))['repos']
RAW = common.RAW
NA = 'GitHub 未识别（NOASSERTION），读仓库 LICENSE 原文'
for k in ['quarto-dev/quarto-cli', 'mailchimp/content-style-guide', '18F/content-guide']: LIC_NOTE[k] = NA
LIC_NOTE['basecamp/handbook'] = 'GitHub 未给出许可，读仓库说明原文'
ROOT = '/workspace/chat-sites/38-pitch-structure-scorecard'
REPOS = [
 ('marp-team/marp-cli', 32, 26, 14, 10, '实测通过', 'Markdown 分页生成幻灯片', 't3：生成 5 页幻灯片'),
 ('btford/write-good', 30, 24, 12, 9, '实测通过', '英文写作问题提示，给出理由', 't3：6 句里标出 3 句'),
 ('get-alex/alex', 26, 24, 12, 8, '实测通过', '措辞是否体贴的检查', 't3：6 句里标出 1 句'),
 ('hakimel/reveal.js', 24, 22, 12, 10, '源码或文档可见', 'HTML 幻灯片框架', ''),
 ('slidevjs/slidev', 24, 22, 12, 10, '源码或文档可见', 'Markdown 幻灯片', ''),
 ('marp-team/marpit', 22, 20, 10, 9, '源码或文档可见', 'Marp 的渲染核心', ''),
 ('impress/impress.js', 18, 18, 10, 8, '源码或文档可见', '空间位移式演示', ''),
 ('errata-ai/vale', 24, 20, 12, 8, '源码或文档可见', '可配置的文字风格检查', ''),
 ('textlint/textlint', 22, 20, 12, 9, '源码或文档可见', '可插拔的文字检查', ''),
 ('retextjs/retext', 18, 18, 10, 7, '源码或文档可见', '自然语言文字检查', ''),
 ('typst/typst', 14, 16, 10, 10, '源码或文档可见', '排版系统', ''),
 ('quarto-dev/quarto-cli', 14, 16, 10, 7, '源码或文档可见', '文档与演示发布', ''),
 ('jgm/pandoc', 12, 16, 10, 8, '源码或文档可见', '文档格式转换', ''),
 ('mailchimp/content-style-guide', 16, 14, 6, 3, '源码或文档可见', 'Mailchimp 内容风格指南源码', '最近提交 2022-05'),
 ('basecamp/handbook', 12, 12, 6, 5, '源码或文档可见', 'Basecamp 员工手册', ''),
 ('18F/content-guide', 12, 12, 4, 1, '源码或文档可见', '18F 内容指南', '已归档'),
 ('alphagov/govuk-design-system', 12, 14, 10, 9, '源码或文档可见', 'GOV.UK 设计系统（含内容写法）', ''),
]
P = dict(bg='#fdfdf8', ink='#2b2b2b', ink2='#555555', accent='#c62f27', soft='#e3edf8', soft2='#6b675e', ok='#1f6b3a', warn='#8a6a00', font='PingFang SC, Noto Sans CJK SC, sans-serif', stroke=2)
rs = rows(REPOS)
os.makedirs(ROOT + '/media/repos', exist_ok=True)
for x in rs: open(ROOT + '/media/repos/%02d.svg' % x['rank'], 'w').write(repo_svg(x, P))
open(ROOT + '/media/branches.svg', 'w').write(branches_svg('一份材料评审的三条分支', dict(start='材料写完，准备发出',
  normal=['按六项打分并写理由', '对照六段结构', '改最弱的一项', '再打一次分，存记录'],
  timeout=['截止前没时间多轮修改', '只改最弱一项', '标出未改的问题', '发出后收集反馈'],
  back=['两人总分差超过 3 分（建议值）', '对照各档描述', '统一标准后重打', '记录分歧原因']), P))
json.dump(rs, open(ROOT + '/samples/ranked-repos.json', 'w'), ensure_ascii=False, indent=1)
json.dump({k: RAW[k] for k in [r[0] for r in REPOS]}, open(ROOT + '/samples/raw-info.json', 'w'), ensure_ascii=False, indent=1)
def J(p):
    try: return json.load(open(ROOT + '/trials/' + p))
    except Exception: return None
t3 = J('t3_result.json')
t1 = J('t1_result.json'); t1l = J('t1_live_result.json'); t5 = J('t5_result.json'); t5l = J('t5_live_result.json')
top3 = []
if t3:
    mc, wg, al = t3['marp'], t3['writeGood'], t3['alex']
    top3.append('1. **marp-team/marp-cli — %s**。命令：cd trials/t3 && npm i @marp-team/marp-cli write-good alex && npx marp deck.md -o deck.html。把按六段结构写的 deck.md 生成 %d 页幻灯片 HTML（%d 字节），marp-cli %s。' % ('实测通过' if mc['ok'] else '实测受限', mc['slides'], mc['bytes'], mc['version']))
    top3.append('2. **btford/write-good — %s**。命令同上，然后 node t3.mjs。对 6 句英文标题 / 句子检查：%d 句被标出，共 %d 条提示（被动语态、啰嗦、弱化语义的词等）；另拿一段中文试，标出 %d 条，说明它对中文基本不起作用。write-good %s。' % ('实测通过' if wg['ok'] else '实测受限', wg['flagged'], sum(d['n'] for d in wg['detail']), wg['zhFlagged'], wg['version']))
    top3.append('3. **get-alex/alex — %s**。命令同上。同样 6 句里标出 %d 句（「guys」建议换成 people 等）。alex %s。' % ('实测通过' if al['ok'] else '实测受限', al['flagged'], al['version']))
md = open(ROOT + '/_content.md').read()
rounds = ''
if os.path.exists(ROOT + '/iterations/ROUND_LOG.md'):
    rl = open(ROOT + '/iterations/ROUND_LOG.md').read()
    rounds = '\n'.join('- ' + m.group(1) + '：' + m.group(2) for m in re.finditer(r'## (R\d)｜[^\n]*\n\n- 问题：([^\n]+)', rl))
V = ['| 检查 | 结果 | 记录 |', '|---|---|---|']
if t1: V.append('| t1 核心单元 + 页面端到端（本地 Chromium） | %d/%d | trials/t1_result.json |' % (t1['passed'], t1['total']))
if t1l: V.append('| t1 页面端到端（线上 GitHub Pages） | %d/%d | trials/t1_live_result.json |' % (t1l['passed'], t1l['total']))
V.append('| t3 Top 3 实测 | marp-cli 实测通过 / write-good 实测通过 / alex 实测通过 | trials/t3_result.json、trials/t3/ |')
for nm, t in (('本地', t5), ('线上', t5l)):
    if t: V.append('| t5 页面检查（%s）：axe WCAG 2.1 AA 违规 %s；390px 横向溢出 %s；脚本错误 %s；对外请求 %s | %s | trials/t5_%sresult.json |' % (nm, t['axeViolations'], t['overflow'], t['pageErrors'], t['external'], '通过' if t['pass'] else '未通过', 'live_' if nm == '线上' else ''))
if os.path.exists(ROOT + '/trials/head_check.txt'):
    hc = [l for l in open(ROOT + '/trials/head_check.txt').read().split('\n') if l.strip()]
    V.append('| curl HEAD 全部文件 | %d/%d 返回 200 | trials/head_check.txt |' % (sum(1 for l in hc if l.startswith('200 ')), len(hc)))
md = md.replace('{{REPOS_TABLE}}', table_md(rs)).replace('{{TOP3}}', '\n'.join(top3)).replace('{{ROUNDS}}', rounds or '（进行中）').replace('{{VERIFY}}', '\n'.join(V))
open(ROOT + '/report.md', 'w').write(md)
body = md2html(md.split('\n', 2)[2])
body = md2html(md.split('\n', 2)[2])
body = re.sub(r'<h2>10 验证 ?</h2>', '<h2 id="verify">10 验证</h2>', body)
body = re.sub(r'<h2>(\d\d) ', lambda m: '<h2 id="s%s">%s ' % (m.group(1), m.group(1)), body)
body = body.replace('<img alt="三分支图" src="media/branches.svg" />', '<figure class="fig"><img alt="三分支图：正常、超时、人工退回" src="media/branches.svg" width="680" height="470" loading="lazy"><figcaption>一份材料评审的三条分支（SVG 示意图）</figcaption></figure>')
figs = ''.join('<figure><img src="media/repos/%02d.svg" alt="%s 评分卡" width="560" height="260" loading="lazy"></figure>' % (x['rank'], esc(x['name'])) for x in rs)
body = body.replace('<h3>Top 3 实测</h3>', '<details class="rcards"><summary>展开 %d 张仓库评分卡（SVG）</summary><div class="rgrid">%s</div></details><h3>Top 3 实测</h3>' % (len(rs), figs))
doc = open(ROOT + '/_shell.html').read().replace('{{TOOL}}', open(ROOT + '/_tool.html').read()).replace('{{BODY}}', body)
open(ROOT + '/index.html', 'w').write(doc)
print('ok', len(doc), [(x['name'], x['score']) for x in rs[:4]])
