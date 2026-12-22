/* 评分卡六项与通用结构来自用户 Grok 对话（来源：用户 Grok 对话，未独立核验）。对话说每项怎么打分、优秀阈值 ≥24 分（满分 30），但没写每档的具体标准；各档描述为本站拟定，标「建议值」。 */
(function (root) {
  var CHAT = '来源：用户 Grok 对话，未独立核验';
  var CRIT = [
    { id: 'problem', name: '问题清晰度', q: '读者能不能一眼看出：谁，在什么情况下，遇到了什么问题？' },
    { id: 'diff', name: '差异明确度', q: '和现有做法相比，不同在哪，能不能用一句话说清？' },
    { id: 'evidence', name: '证据强度', q: '关键说法后面有没有数字、案例或可核对的来源？' },
    { id: 'trust', name: '信任机制', q: '有没有让人相信的依据：来源、资质、客户、方法说明？' },
    { id: 'action', name: '决策引导', q: '读完以后，读者知道下一步做什么吗？' },
    { id: 'economy', name: '结构经济性', q: '有没有重复、跑题或一屏塞了几个观点？' }
  ];
  var LEVELS = ['没有', '很少', '部分', '基本做到', '做到', '清楚且一致'];
  var STAGES = ['世界变化 / 问题', '现状代价', '差异化愿景', '证据与机制', '信任锚点', '决策引导'];
  var KINDS = ['企业发布会', '产品介绍页', '融资演示', '招聘材料', '品牌手册', '商业计划书', '销售资料'];
  var PRINCIPLES = ['一屏一观点', '证据先于形容词', '先问题后产品'];
  var CASES = [
    ['发布会', 'Apple（Jobs 时代）：痛点 → 演示 → 数字'],
    ['发布会', 'Tesla Cybertruck：挑战百年现状 → 视觉冲击 → 物理测试'],
    ['产品页', 'Stripe：结果导向标题 + 数字证据'],
    ['产品页', 'Linear：产品界面即证明'],
    ['融资演示', 'Airbnb 问题-解决方案镜像、Uber 痛点聚焦、Sequoia 框架、Buffer/Front 牵引力优先'],
    ['招聘材料', 'Netflix Culture Deck（明确权衡与筛选）、HubSpot Culture Code'],
    ['品牌手册', 'Mailchimp（Voice 固定 vs Tone 变化，清晰优先）'],
    ['销售资料', 'Zuora 五要素叙事（命名世界变化 → 赢家输家 → 应许之地 → 功能作为魔法礼物 → 证据）'],
    ['商业计划书', '标准结构与早期叙事差异']
  ];
  var D = { CHAT: CHAT, CRIT: CRIT, LEVELS: LEVELS, STAGES: STAGES, KINDS: KINDS, PRINCIPLES: PRINCIPLES, CASES: CASES, MAX: 30, GOOD: 24 };
  if (typeof module === 'object' && module.exports) module.exports = D; else root.PITCH_DATA = D;
})(this);
