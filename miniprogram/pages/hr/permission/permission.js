const { createListPage } = require('../../../common/genlist')

createListPage({
  endpoint: '/hr/addressbook-visibility/',
  rows: [{"k":"name","t":"title"},{"k":"role_name","label":"角色","t":"tag"},{"k":"see_all","label":"看全公司","t":"sub"},{"k":"see_self_dept","label":"仅本部门","t":"sub"}],
  tagMap: {},
  tabs: [],
  search: null,
  emptyText: '暂无可见性规则'
})
