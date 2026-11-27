const { createFormPage } = require('../../../common/genform')

createFormPage({
  title: '工商事项',
  endpoint: '/accounting/business-items/',
  fields: [{"k": "client", "label": "代账客户", "type": "dict", "optionApi": "/accounting/clients/?page_size=200", "optionLabel": "customer_name", "required": true}, {"k": "title", "label": "事项名称", "type": "text", "required": true}, {"k": "item_type", "label": "事项类型", "type": "picker", "required": true, "options": [{"label": "公司注册", "value": "REGISTER"}, {"label": "工商变更", "value": "CHANGE"}, {"label": "公司注销", "value": "CANCEL"}, {"label": "异常处理", "value": "ABNORMAL"}, {"label": "地址挂靠", "value": "ADDRESS"}, {"label": "执照补办", "value": "LICENSE"}, {"label": "分公司设立", "value": "BRANCH"}, {"label": "其他", "value": "OTHER"}]}, {"k": "handler", "label": "经办人", "type": "dict", "optionApi": "/accounts/users/?page_size=200", "optionLabel": "display_name"}, {"k": "due_at", "label": "截止日期", "type": "date"}, {"k": "fee", "label": "费用", "type": "number"}, {"k": "remark", "label": "备注", "type": "textarea"}]
})
