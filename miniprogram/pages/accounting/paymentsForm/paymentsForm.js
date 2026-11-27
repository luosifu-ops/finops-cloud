const { createFormPage } = require('../../../common/genform')

createFormPage({
  title: '服务费收款',
  endpoint: '/accounting/client-payments/',
  fields: [{"k": "client", "label": "代账客户", "type": "dict", "optionApi": "/accounting/clients/?page_size=200", "optionLabel": "customer_name", "required": true}, {"k": "period", "label": "属期", "type": "text", "placeholder": "如 2026-11"}, {"k": "amount_due", "label": "应收金额", "type": "number", "required": true}, {"k": "amount_paid", "label": "已收金额", "type": "number"}, {"k": "paid_date", "label": "收款日期", "type": "date"}, {"k": "method", "label": "收款方式", "type": "picker", "options": [{"label": "对公转账", "value": "BANK"}, {"label": "微信", "value": "WX"}, {"label": "支付宝", "value": "ALIPAY"}, {"label": "现金", "value": "CASH"}, {"label": "其他", "value": "OTHER"}]}, {"k": "voucher_no", "label": "凭证号", "type": "text"}, {"k": "remark", "label": "备注", "type": "textarea"}]
})
