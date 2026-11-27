const { createListPage } = require('../../../common/genlist')

createListPage({
  formPage: '/pages/growth/channelsForm/channelsForm/channelsForm',  addForm: '/pages/growth/channelsForm/channelsForm/channelsForm',
  endpoint: '/growth/channels/?all=1',
  rows: [{"k": "name", "t": "title"}, {"k": "code", "label": "编码", "t": "sub"}, {"k": "is_enabled", "label": "启用", "t": "tag"}, {"k": "is_reserved", "label": "预留", "t": "tag"}, {"k": "sort", "label": "排序", "t": "right"}],
  tagMap: {"True": "tag-green", "False": "tag-gray"},
  tabs: [],
  search: null,
  emptyText: '暂无渠道'
})
