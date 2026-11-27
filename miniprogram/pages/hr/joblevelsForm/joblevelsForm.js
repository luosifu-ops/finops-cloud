const { createFormPage } = require('../../../common/genform')

createFormPage({
  title: '职级',
  endpoint: '/hr/job-levels/',
  fields: [{"k": "name", "label": "职级名称", "type": "text", "required": true}, {"k": "sequence", "label": "序列", "type": "picker", "required": true, "options": [{"label": "管理序列", "value": "MANAGE"}, {"label": "销售序列", "value": "SALES"}, {"label": "财务会计序列", "value": "FINANCE"}, {"label": "运营主播序列", "value": "OPS_HOST"}, {"label": "职能支持序列", "value": "SUPPORT"}]}, {"k": "level", "label": "职级等级", "type": "text"}, {"k": "description", "label": "说明", "type": "textarea"}]
})
