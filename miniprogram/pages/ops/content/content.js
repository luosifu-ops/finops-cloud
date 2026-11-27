const { createListPage } = require('../../../common/genlist')

createListPage({
  formPage: '/pages/ops/contentForm/contentForm/contentForm',  addForm: '/pages/ops/contentForm/contentForm/contentForm',
  endpoint: '/ops/content-posts/',
  rows: [{"k": "title", "t": "title"}, {"k": "platform_name", "label": "平台", "t": "sub"}, {"k": "kind_name", "label": "形式", "t": "tag", "codeKey": "kind"}, {"k": "author_name", "label": "作者", "t": "sub"}, {"k": "publish_at", "label": "发布", "t": "sub", "date": true}, {"k": "status_name", "t": "tag", "codeKey": "status"}],
  tagMap: {"PUBLISHED": "tag-green", "DRAFT": "tag-gray", "PLANNED": "tag-blue"},
  tabs: [],
  search: null,
  emptyText: '暂无内容'
})
