const { createListPage } = require('../../../common/genlist')

createListPage({
  formPage: '/pages/accounting/paymentsForm/paymentsForm/paymentsForm',  addForm: '/pages/accounting/paymentsForm/paymentsForm/paymentsForm',
  endpoint: '/accounting/client-payments/',
  rows: [{"k": "client_name", "t": "title"}, {"k": "period", "label": "属期", "t": "sub"}, {"k": "amount_due", "label": "应收", "t": "sub", "money": true}, {"k": "amount_paid", "label": "已收", "t": "sub", "money": true}, {"k": "amount_due_left", "label": "待收", "t": "sub", "money": true}, {"k": "paid_date", "label": "收款日", "t": "sub", "date": true}, {"k": "method_name", "label": "方式", "t": "sub"}, {"k": "status_name", "t": "tag", "codeKey": "status"}],
  tagMap: {"PAID": "tag-green", "PARTIAL": "tag-orange", "UNPAID": "tag-gray"},
  tabs: [],
  search: null,
  emptyText: '暂无收款台账'
})
