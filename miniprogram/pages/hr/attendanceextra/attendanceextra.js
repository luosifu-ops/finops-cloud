const { createListPage } = require('../../../common/genlist')

createListPage({
  endpoint: '/hr/attendance-groups/',
  rows: [{"k": "name", "t": "title"}, {"k": "department_names", "label": "适用部门", "t": "sub"}, {"k": "rule_name", "label": "考勤规则", "t": "tag"}, {"k": "description", "label": "说明", "t": "sub"}],
  tagMap: {},
  tabs: [],
  search: null,
  emptyText: '暂无考勤组'
})
