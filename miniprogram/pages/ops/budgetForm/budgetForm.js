const { createFormPage } = require('../../../common/genform')

createFormPage({
  title: '预算',
  endpoint: '/ops/budgets/',
  fields: [{"k": "month", "label": "月份(YYYY-MM)", "type": "text", "required": true, "placeholder": "如 2026-11"}, {"k": "platform", "label": "平台", "type": "dict", "optionApi": "/ops/platforms/?page_size=100", "optionLabel": "name", "required": true}, {"k": "budget", "label": "预算金额", "type": "number", "required": true}, {"k": "lead_target", "label": "线索目标", "type": "number"}, {"k": "deal_target", "label": "成交目标", "type": "number"}, {"k": "remark", "label": "申请理由", "type": "textarea"}]
})
