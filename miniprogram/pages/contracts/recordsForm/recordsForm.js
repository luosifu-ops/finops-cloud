const { createFormPage } = require('../../../common/genform')

createFormPage({
  title: '合同订单',
  endpoint: '/contracts/records/',
  fields: [{"k": "dept", "label": "归属部门", "type": "picker", "required": true, "options": [{"label": "电销部", "value": "SALES"}, {"label": "运营部", "value": "OPS"}]}, {"k": "company_name", "label": "公司名称", "type": "text", "required": true}, {"k": "credit_code", "label": "信用代码", "type": "text"}, {"k": "service_content", "label": "服务内容", "type": "textarea"}, {"k": "service_period", "label": "服务周期", "type": "text"}, {"k": "amount", "label": "合同金额", "type": "number", "required": true}, {"k": "signed_date", "label": "签订日期", "type": "date"}, {"k": "recv_account", "label": "收款账户", "type": "text"}, {"k": "customer_phone", "label": "客户电话", "type": "text"}, {"k": "status", "label": "状态", "type": "picker", "options": [{"label": "待付款", "value": "PENDING"}, {"label": "已付款", "value": "PAID"}, {"label": "服务中", "value": "EXECUTING"}, {"label": "已完成", "value": "FINISHED"}, {"label": "已作废", "value": "CANCELED"}]}, {"k": "remark", "label": "备注", "type": "textarea"}]
})
