const { createFormPage } = require('../../../common/genform')

createFormPage({
  title: '专项复盘',
  endpoint: '/reports/review-reports/',
  fields: [{"k": "kind", "label": "复盘类型", "type": "picker", "required": true, "options": [{"label": "丢单复盘", "value": "LOSE"}, {"label": "投诉复盘", "value": "COMPLAINT"}, {"label": "活动复盘", "value": "ACTIVITY"}, {"label": "项目复盘", "value": "PROJECT"}, {"label": "个人复盘", "value": "PERSONAL"}, {"label": "其他", "value": "OTHER"}]}, {"k": "title", "label": "标题", "type": "text", "required": true}, {"k": "background", "label": "背景", "type": "textarea"}, {"k": "process", "label": "过程", "type": "textarea"}, {"k": "cause", "label": "原因分析", "type": "textarea"}, {"k": "improvement", "label": "改进措施", "type": "textarea"}, {"k": "action_plan", "label": "行动计划", "type": "textarea"}]
})
