const { createListPage } = require('../../../common/genlist')

createListPage({
  endpoint: '/hr/change-logs/',
  rows: [{"k": "user_name", "t": "title"}, {"k": "action_name", "label": "动作", "t": "tag"}, {"k": "field", "label": "字段", "t": "sub"}, {"k": "old_value", "label": "旧值", "t": "sub"}, {"k": "new_value", "label": "新值", "t": "sub"}, {"k": "operator_name", "label": "操作人", "t": "sub"}, {"k": "created_at", "label": "时间", "t": "right", "date": true}],
  tagMap: {},
  tabs: [],
  search: null,
  emptyText: '暂无变更记录'
})
