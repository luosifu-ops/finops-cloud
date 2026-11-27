const { createListPage } = require('../../../common/genlist')

createListPage({
  formPage: '/pages/hr/commissionrulesForm/commissionrulesForm/commissionrulesForm',  addForm: '/pages/hr/commissionrulesForm/commissionrulesForm/commissionrulesForm',
  endpoint: '/sales/commission-rules/',
  rows: [{"k": "name", "t": "title"}, {"k": "rule_type_name", "label": "类型", "t": "tag", "codeKey": "rule_type"}, {"k": "department_name", "label": "部门", "t": "sub"}, {"k": "rate", "label": "比例", "t": "sub"}, {"k": "fixed_amount", "label": "固定", "t": "sub", "money": true}, {"k": "effective_month", "label": "生效月", "t": "right"}],
  tagMap: {},
  tabs: [],
  search: null,
  emptyText: '暂无提成规则'
})
