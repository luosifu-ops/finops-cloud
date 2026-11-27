const { createListPage } = require('../../../common/genlist')

createListPage({
  endpoint: '/dashboard/rank/',
  rows: [{"k": "name", "t": "title"}, {"k": "department", "label": "部门", "t": "sub"}, {"k": "team", "label": "小组", "t": "sub"}, {"k": "amount", "label": "业绩", "t": "sub", "money": true}, {"k": "orders", "label": "单数", "t": "sub"}, {"k": "calls", "label": "外呼", "t": "sub"}, {"k": "completion", "label": "完成率", "t": "right"}, {"k": "rank", "t": "tag"}],
  tagMap: {},
  tabs: [],
  search: null,
  emptyText: '暂无排行'
})
