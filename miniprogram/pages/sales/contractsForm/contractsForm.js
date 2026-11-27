const { createFormPage } = require('../../../common/genform')

createFormPage({
  title: '合同',
  endpoint: '/sales/contracts/',
  fields: [{"k": "customer", "label": "客户", "type": "dict", "optionApi": "/sales/customers/?page_size=200", "optionLabel": "name", "required": true}, {"k": "title", "label": "合同标题", "type": "text", "required": true}, {"k": "biz_type", "label": "业务类型", "type": "picker", "required": true, "options": [{"label": "公司注册", "value": "REGISTER"}, {"label": "代理记账", "value": "AGENCY"}, {"label": "税务申报", "value": "TAX"}, {"label": "工商变更", "value": "CHANGE"}, {"label": "公司注销", "value": "CANCEL"}, {"label": "地址挂靠", "value": "ADDRESS"}, {"label": "社保代理", "value": "SOCIAL"}, {"label": "审计验资", "value": "AUDIT"}, {"label": "其他", "value": "OTHER"}]}, {"k": "amount", "label": "合同金额", "type": "number", "required": true}, {"k": "received", "label": "已收款", "type": "number"}, {"k": "pay_type", "label": "付款方式", "type": "picker", "options": [{"label": "全款", "value": "FULL"}, {"label": "定金+尾款", "value": "DEPOSIT"}, {"label": "分期", "value": "INSTALLMENT"}, {"label": "月付", "value": "MONTHLY"}]}, {"k": "signed_date", "label": "签订日期", "type": "date"}, {"k": "service_period", "label": "服务周期", "type": "text"}, {"k": "remark", "label": "备注", "type": "textarea"}]
})
