const { createListPage } = require('../../../common/genlist')

createListPage({
  endpoint: '/hr/performance-plans/',
  rows: [{"k":"name","t":"title"},{"k":"department_name","label":"部门","t":"sub"},{"k":"cycle_name","label":"周期","t":"tag"},{"k":"is_active","label":"启用","t":"tag"}],
  tagMap: {"True":"tag-green","False":"tag-gray"},
  tabs: [],
  search: null,
  emptyText: '暂无绩效方案'
})
