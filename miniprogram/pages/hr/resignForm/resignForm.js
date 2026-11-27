const { createFormPage } = require('../../../common/genform')

createFormPage({
  title: '离职申请',
  endpoint: '/hr/resignations/',
  fields: [{"k": "resign_date", "label": "拟离职日期", "type": "date", "required": true}, {"k": "reason_type", "label": "离职类型", "type": "text", "placeholder": "如 个人原因 / 家庭原因"}, {"k": "reason", "label": "离职原因", "type": "textarea", "required": true}, {"k": "handover_to", "label": "交接人", "type": "dict", "optionApi": "/accounts/users/?page_size=200", "optionLabel": "display_name"}]
})
