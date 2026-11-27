const { createListPage } = require('../../../common/genlist')

createListPage({
  endpoint: '/hr/job-levels/',
  rows: [{"k": "name", "t": "title"}, {"k": "sequence_name", "label": "序列", "t": "tag"}, {"k": "level", "label": "职级", "t": "right"}, {"k": "description", "label": "说明", "t": "sub"}],
  tagMap: {},
  tabs: [],
  search: null,
  emptyText: '暂无职级'
})
