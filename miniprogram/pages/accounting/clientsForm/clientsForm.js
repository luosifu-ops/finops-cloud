const { createFormPage } = require('../../../common/genform')

createFormPage({
  title: '代账客户',
  endpoint: '/accounting/clients/',
  fields: [{"k": "customer", "label": "客户", "type": "dict", "optionApi": "/sales/customers/?page_size=200", "optionLabel": "name", "required": true}, {"k": "accountant", "label": "主办会计", "type": "dict", "optionApi": "/accounts/users/?page_size=200", "optionLabel": "display_name"}, {"k": "assistant", "label": "助理会计", "type": "dict", "optionApi": "/accounts/users/?page_size=200", "optionLabel": "display_name"}, {"k": "taxpayer_type", "label": "纳税人类型", "type": "picker", "options": [{"label": "一般纳税人", "value": "GENERAL"}, {"label": "小规模纳税人", "value": "SMALL"}, {"label": "个体工商户", "value": "INDIVIDUAL"}]}, {"k": "tax_no", "label": "税号", "type": "text"}, {"k": "tax_bureau", "label": "主管税局", "type": "text"}, {"k": "bank_name", "label": "开户行", "type": "text"}, {"k": "status", "label": "服务状态", "type": "picker", "options": [{"label": "正常服务", "value": "ACTIVE"}, {"label": "暂停", "value": "PAUSED"}, {"label": "已终止", "value": "STOPPED"}, {"label": "交接中", "value": "TRANSFERRING"}]}]
})
