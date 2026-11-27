const { createListPage } = require('../../../common/genlist')

createListPage({
  endpoint: '/integrations/resources/',
  rows: [{"k": "name", "t": "title"}, {"k": "provider_label", "label": "云商", "t": "tag"}, {"k": "resource_type_label", "label": "类型", "t": "sub"}, {"k": "region", "label": "地域", "t": "sub"}, {"k": "bucket_or_instance", "label": "实例/桶", "t": "sub"}, {"k": "last_check_ok", "label": "最近检测", "t": "right"}, {"k": "capacity_gb", "label": "容量", "t": "sub"}],
  tagMap: {"True": "tag-green", "False": "tag-orange"},
  tabs: [],
  search: null,
  emptyText: '暂无云资源'
})
