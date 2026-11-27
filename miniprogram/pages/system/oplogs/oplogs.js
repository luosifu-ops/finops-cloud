const { createListPage } = require('../../../common/genlist')

createListPage({
  endpoint: '/common/op-logs/',
  rows: [{"k": "action_name", "t": "title"}, {"k": "user_name", "label": "操作人", "t": "sub"}, {"k": "module", "label": "模块", "t": "tag"}, {"k": "object_repr", "label": "对象", "t": "sub"}, {"k": "ip", "label": "IP", "t": "sub"}, {"k": "created_at", "label": "时间", "t": "right", "date": true}],
  tagMap: {},
  tabs: [],
  search: null,
  emptyText: '暂无日志'
})
