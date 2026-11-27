const { createFormPage } = require('../../../common/genform')

createFormPage({
  title: '主播',
  endpoint: '/sales/streamers/',
  fields: [{"k": "name", "label": "主播昵称", "type": "text", "required": true}, {"k": "real_name", "label": "实名", "type": "text"}, {"k": "platform", "label": "平台", "type": "picker", "required": true, "options": [{"label": "抖音", "value": "DOUYIN"}, {"label": "快手", "value": "KUAISHOU"}, {"label": "视频号", "value": "VIDEO"}, {"label": "小红书", "value": "RED"}, {"label": "其他", "value": "OTHER"}]}, {"k": "account", "label": "账号", "type": "text"}, {"k": "phone", "label": "电话", "type": "text"}, {"k": "fans_count", "label": "粉丝数", "type": "number"}, {"k": "commission_rate", "label": "分成比例(%)", "type": "number"}, {"k": "status", "label": "状态", "type": "picker", "options": [{"label": "开播中", "value": "ACTIVE"}, {"label": "停播", "value": "INACTIVE"}, {"label": "已离职", "value": "RESIGNED"}]}, {"k": "remark", "label": "备注", "type": "textarea"}]
})
