const { createFormPage } = require('../../../common/genform')

createFormPage({
  title: '提成规则',
  endpoint: '/sales/commission-rules/',
  fields: [{"k": "name", "label": "规则名称", "type": "text", "required": true}, {"k": "department", "label": "适用部门", "type": "dict", "optionApi": "/accounts/departments/?page_size=200", "optionLabel": "name"}, {"k": "rule_type", "label": "规则类型", "type": "picker", "required": true, "options": [{"label": "按金额比例", "value": "RATE"}, {"label": "按单固定", "value": "FIXED"}, {"label": "阶梯提成", "value": "LADDER"}]}, {"k": "rate", "label": "比例(%)", "type": "number"}, {"k": "fixed_amount", "label": "固定金额", "type": "number"}, {"k": "effective_month", "label": "生效月份", "type": "text", "placeholder": "如 2026-11"}]
})
