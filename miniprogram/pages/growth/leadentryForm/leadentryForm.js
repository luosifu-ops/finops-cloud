const { createFormPage } = require('../../../common/genform')

createFormPage({
  title: '线索录入',
  endpoint: '/growth/leads/',
  fields: [{"k": "channel", "label": "渠道", "type": "dict", "optionApi": "/growth/channels/?all=1", "optionLabel": "name", "required": true}, {"k": "source_account_no", "label": "来源账号", "type": "text"}, {"k": "name", "label": "客户姓名", "type": "text", "required": true}, {"k": "phone", "label": "电话", "type": "text", "required": true}, {"k": "wechat", "label": "微信", "type": "text"}, {"k": "company", "label": "公司", "type": "text"}, {"k": "contact_type", "label": "联系方式", "type": "picker", "options": [{"label": "微信", "value": "WECHAT"}, {"label": "电话", "value": "PHONE"}]}, {"k": "contact_value", "label": "联系账号", "type": "text"}, {"k": "customer_need", "label": "客户需求", "type": "textarea"}, {"k": "contact_person", "label": "联系人", "type": "text"}, {"k": "closer", "label": "成交师", "type": "dict", "optionApi": "/accounts/users/?page_size=200", "optionLabel": "display_name"}, {"k": "acquisition_cost", "label": "获客成本", "type": "number"}, {"k": "deal_amount", "label": "成交金额", "type": "number"}]
})
