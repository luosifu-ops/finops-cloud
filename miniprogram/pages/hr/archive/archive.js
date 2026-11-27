const { createListPage } = require('../../../common/genlist')

createListPage({
  endpoint: '/accounts/users/?page_size=200',
  rows: [{"k": "display_name", "t": "title"}, {"k": "department_name", "label": "部门", "t": "sub"}, {"k": "team_name", "label": "小组", "t": "sub"}, {"k": "position_name", "label": "岗位", "t": "sub"}, {"k": "job_level_name", "label": "职级", "t": "sub"}, {"k": "phone", "label": "电话", "t": "sub"}, {"k": "email", "label": "邮箱", "t": "sub"}],
  tagMap: {},
  tabs: [],
  search: {"param": "search", "placeholder": "搜索员工"},
  emptyText: '暂无档案'
})
