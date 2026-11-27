const { createFormPage } = require('../../../common/genform')

createFormPage({
  title: '部门',
  endpoint: '/accounts/departments/',
  fields: [{"k": "name", "label": "部门名称", "type": "text", "required": true}, {"k": "code", "label": "部门编码", "type": "text", "required": true}, {"k": "leader", "label": "负责人", "type": "dict", "optionApi": "/accounts/users/?page_size=200", "optionLabel": "display_name"}, {"k": "parent", "label": "上级部门", "type": "dict", "optionApi": "/accounts/departments/?page_size=200", "optionLabel": "name"}, {"k": "order", "label": "排序", "type": "number"}, {"k": "description", "label": "说明", "type": "textarea"}]
})
