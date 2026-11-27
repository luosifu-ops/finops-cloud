const { createFormPage } = require('../../../common/genform')

createFormPage({
  title: '知识文章',
  endpoint: '/onboarding/articles/',
  fields: [{"k": "title", "label": "标题", "type": "text", "required": true}, {"k": "category", "label": "分类", "type": "picker", "required": true, "options": [{"label": "代理记账基础", "value": "AGENCY"}, {"label": "税务知识", "value": "TAX"}, {"label": "发票管理", "value": "INVOICE"}, {"label": "工商知识", "value": "BUSINESS"}, {"label": "社保公积金", "value": "SOCIAL"}, {"label": "财税法规", "value": "LAW"}, {"label": "软件操作", "value": "SOFTWARE"}, {"label": "销售话术", "value": "SALE"}, {"label": "投放运营", "value": "OPS"}]}, {"k": "level", "label": "难度", "type": "picker", "options": [{"label": "入门", "value": "BASIC"}, {"label": "进阶", "value": "MIDDLE"}, {"label": "高阶", "value": "ADVANCED"}]}, {"k": "summary", "label": "摘要", "type": "textarea"}, {"k": "content", "label": "正文", "type": "textarea"}, {"k": "tags", "label": "标签", "type": "text"}, {"k": "is_required", "label": "必修", "type": "picker", "options": [{"label": "是", "value": true}, {"label": "否", "value": false}]}, {"k": "sort", "label": "排序", "type": "number"}]
})
