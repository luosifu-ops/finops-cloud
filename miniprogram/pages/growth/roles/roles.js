const { createListPage } = require('../../../common/genlist')

createListPage({
  formPage: '/pages/growth/rolesForm/rolesForm/rolesForm',  addForm: '/pages/growth/rolesForm/rolesForm/rolesForm',
  endpoint: '/growth/roles/',
  rows: [{"k": "user_name", "t": "title"}, {"k": "role_label", "label": "角色", "t": "tag"}, {"k": "dept_label", "label": "部门", "t": "sub"}, {"k": "can_view_all", "label": "全局可见", "t": "sub"}],
  tagMap: {},
  tabs: [],
  search: null,
  emptyText: '暂无角色分配'
})
