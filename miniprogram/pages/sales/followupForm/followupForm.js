const { createFormPage } = require('../../../common/genform')

createFormPage({
  title: '跟进记录',
  endpoint: '/sales/followups/',
  fields: [{"k": "lead", "label": "线索", "type": "dict", "optionApi": "/sales/leads/?page_size=200", "optionLabel": "name", "required": true}, {"k": "way", "label": "跟进方式", "type": "picker", "required": true, "options": [{"label": "电话", "value": "PHONE"}, {"label": "微信", "value": "WECHAT"}, {"label": "上门", "value": "VISIT"}, {"label": "会议", "value": "MEETING"}, {"label": "其他", "value": "OTHER"}]}, {"k": "content", "label": "跟进内容", "type": "textarea", "required": true}, {"k": "next_at", "label": "下次跟进日期", "type": "date"}, {"k": "next_action", "label": "下一步动作", "type": "text"}]
})
