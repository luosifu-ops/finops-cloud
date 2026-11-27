const { createFormPage } = require('../../../common/genform')

createFormPage({
  title: '角色分配',
  endpoint: '/growth/roles/',
  fields: [{"k": "user", "label": "成员", "type": "dict", "optionApi": "/accounts/users/?page_size=200", "optionLabel": "display_name", "required": true}, {"k": "role", "label": "角色", "type": "picker", "required": true, "options": [{"label": "运营", "value": "OPS"}, {"label": "成交师", "value": "CLOSER"}, {"label": "外勤", "value": "FIELD"}, {"label": "增值业务专员", "value": "VA_STAFF"}, {"label": "增值业务主管", "value": "VA_MANAGER"}, {"label": "观察者", "value": "OBSERVER"}]}, {"k": "dept_key", "label": "所属部门", "type": "picker", "options": [{"label": "运营部", "value": "OPS"}, {"label": "增值业务部", "value": "VALUE_ADDED"}, {"label": "外勤组", "value": "FIELD_WORK"}]}, {"k": "can_view_all", "label": "全局可见", "type": "picker", "options": [{"label": "是", "value": true}, {"label": "否", "value": false}]}]
})
