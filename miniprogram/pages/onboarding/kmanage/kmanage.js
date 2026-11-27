const { createListPage } = require('../../../common/genlist')

createListPage({
  formPage: '/pages/onboarding/kmanageForm/kmanageForm/kmanageForm',  addForm: '/pages/onboarding/kmanageForm/kmanageForm/kmanageForm',
  endpoint: '/onboarding/articles/',
  rows: [{"k": "title", "t": "title"}, {"k": "category_name", "label": "分类", "t": "tag"}, {"k": "is_required", "label": "必修", "t": "tag"}, {"k": "sort", "label": "排序", "t": "right"}, {"k": "view_count", "label": "浏览", "t": "right"}],
  tagMap: {"True": "tag-green", "False": "tag-gray"},
  tabs: [],
  search: {"param": "search", "placeholder": "搜索文章"},
  emptyText: '暂无知识库文章'
})
