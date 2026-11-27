const { createListPage } = require('../../../common/genlist')

createListPage({
  formPage: '/pages/ops/anchorsForm/anchorsForm/anchorsForm',  addForm: '/pages/ops/anchorsForm/anchorsForm/anchorsForm',
  endpoint: '/sales/streamers/',
  rows: [{"k": "name", "t": "title"}, {"k": "real_name", "label": "实名", "t": "sub"}, {"k": "platform_name", "label": "平台", "t": "tag"}, {"k": "account", "label": "账号", "t": "sub"}, {"k": "fans_count", "label": "粉丝", "t": "right"}, {"k": "status_name", "t": "tag", "codeKey": "status"}],
  tagMap: {"ACTIVE": "tag-green", "SIGNED": "tag-blue", "LEFT": "tag-gray"},
  tabs: [],
  search: {"param": "search", "placeholder": "搜索主播"},
  emptyText: '暂无主播'
})
