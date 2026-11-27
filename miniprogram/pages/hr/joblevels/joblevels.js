const { createListPage } = require('../../../common/genlist')

createListPage({
  formPage: '/pages/hr/joblevelsForm/joblevelsForm/joblevelsForm',  addForm: '/pages/hr/joblevelsForm/joblevelsForm/joblevelsForm',
  endpoint: '/hr/job-levels/',
  rows: [{"k": "name", "t": "title"}, {"k": "sequence_name", "label": "序列", "t": "tag"}, {"k": "level", "label": "职级", "t": "right"}, {"k": "description", "label": "说明", "t": "sub"}],
  tagMap: {},
  tabs: [],
  search: null,
  emptyText: '暂无职级'
})
