const { createListPage } = require('../../../common/genlist')

createListPage({
  formPage: '/pages/ops/budgetForm/budgetForm/budgetForm',  addForm: '/pages/ops/budgetForm/budgetForm/budgetForm',
  endpoint: '/ops/budgets/',
  rows: [{"k": "month", "t": "title"}, {"k": "platform_name", "label": "平台", "t": "sub"}, {"k": "budget", "label": "预算", "t": "sub", "money": true}, {"k": "lead_target", "label": "线索目标", "t": "sub"}, {"k": "deal_target", "label": "成交目标", "t": "sub"}, {"k": "remark", "label": "备注", "t": "sub"}],
  tagMap: {},
  tabs: [],
  search: null,
  emptyText: '暂无预算'
})
