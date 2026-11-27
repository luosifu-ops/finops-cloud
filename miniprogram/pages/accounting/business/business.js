const { createListPage } = require('../../../common/genlist')

createListPage({
  formPage: '/pages/accounting/businessForm/businessForm/businessForm',  addForm: '/pages/accounting/businessForm/businessForm/businessForm',
  endpoint: '/accounting/business-items/',
  rows: [{"k": "title", "t": "title"}, {"k": "client_name", "label": "客户", "t": "sub"}, {"k": "item_type_name", "label": "类型", "t": "tag", "codeKey": "item_type"}, {"k": "handler_name", "label": "经办", "t": "sub"}, {"k": "due_at", "label": "截止", "t": "sub", "date": true}, {"k": "fee", "label": "费用", "t": "sub", "money": true}, {"k": "status_name", "t": "tag", "codeKey": "status"}],
  tagMap: {"DONE": "tag-green", "DOING": "tag-blue", "TODO": "tag-orange", "STOPPED": "tag-gray"},
  tabs: [],
  search: null,
  emptyText: '暂无工商事项'
})
