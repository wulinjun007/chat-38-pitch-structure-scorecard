# PROGRESS — 对话 38 商业表达结构评分卡（上海时间）

被中断后从第一个未勾选的步骤继续；已勾选的不要重做，已生成的图片不要重生成。

- [x] S0 读 BRIEF / 对话；建目录；登记视觉风格
- [x] S1 复核对话数据 + 公开来源核验
- [x] S2 仓库核验（≤20，flock 带超时）
- [x] S3 Top3 试跑
- [x] S4 生成 2 张图（间隔 ≥20s）
- [x] S5 工具代码 + 数据
- [x] S6 内容十项 + 生成 report/index + SVG
- [x] S7 本地测试 t1/t5（只跑一轮）
- [x] S8 5 轮去 AI 味（ROUND_LOG）
- [ ] S9 建仓库 + 推送 main + gh-pages（先确认上次是否已成功）
- [ ] S10 线上测试 + curl HEAD + 回推
  - S0 18:38 完成：风格已登记 STYLES_CLAIMED.md；目录与测试脚手架就绪
  - S1–S4 18:53：来源 samples/src-mailchimp-voice.md、src-netflix-culture.md；仓库 _shared3738/raw-info.json；t3 write-good/alex/marp-cli 通过（trials/t3_result.json）；图片 media/*-ai.jpg 不要重生成
  - S5 17:43 完成：data/pitch.js lib/pitch-core.js _tool.html app.js styles.css _shell.html
  - S6–S8 17:44 完成：report/index 生成；本地 t1 30/30、t5 通过；ROUND_LOG R1–R5；README/LICENSE/.nojekyll
