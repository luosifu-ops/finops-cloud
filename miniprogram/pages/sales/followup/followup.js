const { createListPage } = require('../../../common/genlist')

createListPage({
  formPage: '/pages/sales/followupForm/followupForm/followupForm',  addForm: '/pages/sales/followupForm/followupForm/followupForm',
  endpoint: '/sales/followups/',
  rows: [{"k": "lead_name", "t": "title"}, {"k": "customer_name", "label": "客户", "t": "sub"}, {"k": "user_name", "label": "跟进人", "t": "sub"}, {"k": "way_name", "label": "方式", "t": "tag"}, {"k": "content", "label": "内容", "t": "sub"}, {"k": "next_at", "label": "下次跟进", "t": "right", "date": true}],
  tagMap: {},
  tabs: [],
  search: {"param": "search", "placeholder": "搜索线索/客户"},
  emptyText: '暂无跟进记录'
})
