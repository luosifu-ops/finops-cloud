const { createListPage } = require('../../../common/genlist')

createListPage({
  endpoint: '/hr/user-attachments/',
  rows: [{"k": "user_name", "t": "title"}, {"k": "category_name", "label": "类别", "t": "tag"}, {"k": "file", "label": "附件", "t": "sub"}, {"k": "remark", "label": "备注", "t": "sub"}, {"k": "created_at", "label": "上传", "t": "right", "date": true}],
  tagMap: {},
  tabs: [],
  search: null,
  emptyText: '暂无证件附件'
})
