const { createListPage } = require('../../../common/genlist')

createListPage({
  addForm: '/pages/report/reviewForm/reviewForm/reviewForm',
  endpoint: '/reports/review-reports/',
  rows: [{"k": "title", "t": "title"}, {"k": "user_name", "label": "提交人", "t": "sub"}, {"k": "kind_name", "label": "类型", "t": "tag", "codeKey": "kind"}, {"k": "background", "label": "背景", "t": "sub"}, {"k": "cause", "label": "原因", "t": "sub"}, {"k": "improvement", "label": "改进", "t": "sub"}, {"k": "submitted_at", "label": "提交", "t": "right", "date": true}],
  tagMap: {},
  tabs: [],
  search: null,
  emptyText: '暂无复盘'
})
