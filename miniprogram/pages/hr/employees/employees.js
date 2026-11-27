const { createListPage } = require('../../../common/genlist')

createListPage({
  formPage: '/pages/hr/employeesForm/employeesForm/employeesForm',  addForm: '/pages/hr/employeesForm/employeesForm/employeesForm',
  endpoint: '/accounts/users/?page_size=200',
  rows: [{"k": "display_name", "t": "title"}, {"k": "department_name", "label": "部门", "t": "sub"}, {"k": "position_name", "label": "岗位", "t": "sub"}, {"k": "phone", "label": "电话", "t": "sub"}, {"k": "role_label", "label": "角色", "t": "tag"}, {"k": "is_active", "label": "在职", "t": "tag"}],
  tagMap: {"True": "tag-green", "False": "tag-gray"},
  tabs: [],
  search: {"param": "search", "placeholder": "搜索员工"},
  emptyText: '暂无员工'
})
