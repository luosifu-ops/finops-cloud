const { createListPage } = require('../../../common/genlist')

createListPage({
  endpoint: '/growth/leads/',
  rows: [{"k": "lead_name", "t": "title"}, {"k": "lead_phone", "label": "电话", "t": "sub"}, {"k": "channel_name", "label": "渠道", "t": "sub"}, {"k": "stage_label", "label": "阶段", "t": "tag", "codeKey": "stage_3570"}, {"k": "closer_name", "label": "成交师", "t": "sub"}, {"k": "created_at", "label": "时间", "t": "right", "date": true}],
  tagMap: {},
  tabs: [{"label": "全部", "value": ""}, {"label": "3", "value": "s3", "qs": "stage_3570=S3"}, {"label": "5", "value": "s5", "qs": "stage_3570=S5"}, {"label": "7", "value": "s7", "qs": "stage_3570=S7"}, {"label": "成交", "value": "deal", "qs": "stage_3570=DEAL"}],
  search: {"param": "search", "placeholder": "搜索线索"},
  emptyText: '暂无已承接线索'
})
