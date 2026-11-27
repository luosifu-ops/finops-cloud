const { createFormPage } = require('../../../common/genform')

createFormPage({
  title: '员工',
  endpoint: '/accounts/users/',
  fields: [{"k": "username", "label": "登录账号", "type": "text", "required": true}, {"k": "password", "label": "初始密码", "type": "text", "required": true, "placeholder": "至少 6 位"}, {"k": "display_name", "label": "姓名", "type": "text", "required": true}, {"k": "phone", "label": "手机号", "type": "text"}, {"k": "email", "label": "邮箱", "type": "text"}, {"k": "department", "label": "部门", "type": "dict", "optionApi": "/accounts/departments/?page_size=200", "optionLabel": "name"}, {"k": "position", "label": "岗位", "type": "dict", "optionApi": "/accounts/positions/?page_size=200", "optionLabel": "name"}, {"k": "role", "label": "角色", "type": "picker", "required": true, "options": [{"label": "老板/总经理", "value": "BOSS"}, {"label": "部门经理", "value": "MANAGER"}, {"label": "组长/主管", "value": "LEADER"}, {"label": "员工", "value": "EMPLOYEE"}, {"label": "人事行政", "value": "HR"}]}, {"k": "status", "label": "在职状态", "type": "picker", "options": [{"label": "试用期", "value": "PROBATION"}, {"label": "正式", "value": "REGULAR"}, {"label": "实习", "value": "INTERN"}, {"label": "已离职", "value": "RESIGNED"}]}]
})
