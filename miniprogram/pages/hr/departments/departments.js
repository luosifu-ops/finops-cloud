const { createListPage } = require('../../../common/genlist')

createListPage({
  formPage: '/pages/hr/departmentsForm/departmentsForm/departmentsForm',  addForm: '/pages/hr/departmentsForm/departmentsForm/departmentsForm',
  endpoint: '/accounts/departments/',
  rows: [{"k": "name", "t": "title"}, {"k": "code", "label": "编码", "t": "tag"}, {"k": "leader_name", "label": "负责人", "t": "sub"}, {"k": "member_count", "label": "人数", "t": "right"}, {"k": "description", "label": "说明", "t": "sub"}],
  tagMap: {},
  tabs: [],
  search: null,
  emptyText: '暂无部门'
})
