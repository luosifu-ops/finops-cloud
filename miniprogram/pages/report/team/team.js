const { createListPage } = require('../../../common/genlist')

createListPage({
  endpoint: '/reports/team-summaries/',
  rows: [{"k": "title", "t": "title"}, {"k": "department_name", "label": "部门", "t": "sub"}, {"k": "kind_label", "label": "类型", "t": "tag"}, {"k": "period_label", "label": "周期", "t": "sub"}, {"k": "member_total", "label": "应交", "t": "right"}, {"k": "submitted_total", "label": "实交", "t": "right"}, {"k": "created_at", "label": "时间", "t": "sub", "date": true}],
  tagMap: {},
  tabs: [],
  search: null,
  emptyText: '暂无团队汇报'
})
