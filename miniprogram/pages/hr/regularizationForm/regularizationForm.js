const { createFormPage } = require('../../../common/genform')

createFormPage({
  title: '转正申请',
  endpoint: '/hr/regularizations/',
  fields: [{"k": "probation_end", "label": "试用期截止", "type": "date"}, {"k": "apply_date", "label": "申请日期", "type": "date"}, {"k": "summary", "label": "转正述职", "type": "textarea", "required": true}]
})
