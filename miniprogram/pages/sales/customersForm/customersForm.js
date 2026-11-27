const { createFormPage } = require('../../../common/genform')

createFormPage({
  title: '客户',
  endpoint: '/sales/customers/',
  fields: [{"k": "name", "label": "客户名称", "type": "text", "required": true}, {"k": "short_name", "label": "简称", "type": "text"}, {"k": "customer_type", "label": "客户类型", "type": "picker", "options": [{"label": "企业", "value": "ENTERPRISE"}, {"label": "个体工商户", "value": "INDIVIDUAL"}, {"label": "个人", "value": "PERSONAL"}]}, {"k": "contact", "label": "联系人", "type": "text"}, {"k": "phone", "label": "电话", "type": "text"}, {"k": "wechat", "label": "微信", "type": "text"}, {"k": "credit_code", "label": "信用代码", "type": "text"}, {"k": "industry", "label": "行业", "type": "text"}, {"k": "region", "label": "地区", "type": "text"}, {"k": "address", "label": "地址", "type": "text"}, {"k": "level", "label": "等级", "type": "picker", "options": [{"label": "A级", "value": "A"}, {"label": "B级", "value": "B"}, {"label": "C级", "value": "C"}, {"label": "D级", "value": "D"}]}, {"k": "status", "label": "状态", "type": "picker", "options": [{"label": "合作中", "value": "COOPERATING"}, {"label": "暂停", "value": "PAUSED"}, {"label": "已流失", "value": "CHURNED"}]}, {"k": "remark", "label": "备注", "type": "textarea"}]
})
