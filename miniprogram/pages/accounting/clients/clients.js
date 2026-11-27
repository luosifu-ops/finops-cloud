const { createListPage } = require('../../../common/genlist')

createListPage({
  formPage: '/pages/accounting/clientsForm/clientsForm/clientsForm',  addForm: '/pages/accounting/clientsForm/clientsForm/clientsForm',
  endpoint: '/accounting/clients/',
  rows: [{"k": "customer_name", "t": "title"}, {"k": "taxpayer_type_name", "label": "纳税人类型", "t": "tag", "codeKey": "taxpayer_type"}, {"k": "tax_no", "label": "税号", "t": "sub"}, {"k": "tax_bureau", "label": "税局", "t": "sub"}, {"k": "accountant_name", "label": "主办会计", "t": "sub"}, {"k": "assistant_name", "label": "助理", "t": "sub"}, {"k": "bank_name", "label": "开户行", "t": "sub"}],
  tagMap: {"SMALL": "tag-blue", "GENERAL": "tag-green"},
  tabs: [],
  search: {"param": "search", "placeholder": "搜索客户/税号"},
  emptyText: '暂无代账客户'
})
