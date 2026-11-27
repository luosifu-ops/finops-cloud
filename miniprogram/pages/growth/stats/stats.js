const { createListPage } = require('../../../common/genlist')

createListPage({
  endpoint: '/growth/ad-spend/',
  rows: [{"k": "channel_name", "t": "title"}, {"k": "account_no", "label": "账户", "t": "sub"}, {"k": "stat_date", "label": "日期", "t": "sub", "date": true}, {"k": "cost", "label": "花费", "t": "sub", "money": true}, {"k": "impressions", "label": "曝光", "t": "sub"}, {"k": "clicks", "label": "点击", "t": "sub"}, {"k": "owner_name", "label": "负责人", "t": "sub"}],
  tagMap: {},
  tabs: [],
  search: null,
  emptyText: '暂无投放记录'
})
