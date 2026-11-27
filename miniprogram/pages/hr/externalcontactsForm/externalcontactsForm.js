const { createFormPage } = require('../../../common/genform')

createFormPage({
  title: '外部联系人',
  endpoint: '/hr/external-contacts/',
  fields: [{"k": "name", "label": "姓名", "type": "text", "required": true}, {"k": "group", "label": "分组", "type": "picker", "options": [{"label": "客户", "value": "CUSTOMER"}, {"label": "渠道合作方", "value": "CHANNEL"}, {"label": "其他", "value": "OTHER"}]}, {"k": "company", "label": "公司", "type": "text"}, {"k": "phone", "label": "电话", "type": "text"}, {"k": "wechat", "label": "微信", "type": "text"}, {"k": "position", "label": "职务", "type": "text"}, {"k": "owner", "label": "归属人", "type": "dict", "optionApi": "/accounts/users/?page_size=200", "optionLabel": "display_name"}, {"k": "remark", "label": "备注", "type": "textarea"}]
})
