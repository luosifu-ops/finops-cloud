const { createFormPage } = require('../../../common/genform')

createFormPage({
  title: '渠道',
  endpoint: '/growth/channels/',
  fields: [{"k": "name", "label": "渠道名称", "type": "text", "required": true}, {"k": "code", "label": "渠道编码", "type": "text"}, {"k": "sort", "label": "排序", "type": "number"}, {"k": "is_enabled", "label": "是否启用", "type": "picker", "options": [{"label": "是", "value": true}, {"label": "否", "value": false}]}]
})
