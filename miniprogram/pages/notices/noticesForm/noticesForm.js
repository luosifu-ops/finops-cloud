const { createFormPage } = require('common/genform')

createFormPage({
  title: '公告',
  endpoint: '/notices/',
  fields: [{"k": "title", "label": "公告标题", "type": "text", "required": true}, {"k": "content", "label": "公告内容", "type": "textarea", "required": true}]
})
