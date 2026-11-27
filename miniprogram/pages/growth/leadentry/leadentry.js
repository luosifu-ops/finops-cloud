const { createListPage } = require('../../../common/genlist')

createListPage({
  addForm: '/pages/growth/leadentryForm/leadentryForm/leadentryForm',
  endpoint: '/growth/leads/',
  rows: [{"k": "lead_name", "t": "title"}, {"k": "lead_phone", "label": "电话", "t": "sub"}, {"k": "channel_name", "label": "渠道", "t": "sub"}, {"k": "stage_label", "label": "3570阶段", "t": "tag", "codeKey": "stage_3570"}, {"k": "ops_owner_name", "label": "运营", "t": "sub"}, {"k": "closer_name", "label": "成交师", "t": "sub"}, {"k": "created_at", "label": "时间", "t": "right", "date": true}],
  tagMap: {},
  tabs: [{"label": "全部", "value": ""}, {"label": "3", "value": "s3", "qs": "stage_3570=S3"}, {"label": "5", "value": "s5", "qs": "stage_3570=S5"}, {"label": "7", "value": "s7", "qs": "stage_3570=S7"}],
  search: {"param": "search", "placeholder": "搜索线索"},
  emptyText: '暂无转化线索'
})
