const { createFormPage } = require('../../../common/genform')

createFormPage({
  title: '调动申请',
  endpoint: '/hr/transfers/',
  fields: [{"k": "to_department", "label": "申请部门", "type": "dict", "optionApi": "/accounts/departments/?page_size=200", "optionLabel": "name", "required": true}, {"k": "to_position", "label": "申请岗位", "type": "dict", "optionApi": "/accounts/positions/?page_size=200", "optionLabel": "name"}, {"k": "reason", "label": "调动原因", "type": "textarea", "required": true}]
})
