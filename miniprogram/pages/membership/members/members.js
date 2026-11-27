const { createListPage } = require('../../../common/genlist')

createListPage({
  endpoint: '/membership/subscriptions/',
  rows: [{"k": "company_name", "t": "title"}, {"k": "contact_name", "label": "联系人", "t": "sub"}, {"k": "phone", "label": "电话", "t": "sub"}, {"k": "plan_name", "label": "套餐", "t": "sub"}, {"k": "amount", "label": "金额", "t": "sub", "money": true}, {"k": "status_display", "t": "tag", "codeKey": "status"}],
  tagMap: {"ACTIVE": "tag-green", "PENDING": "tag-orange", "EXPIRED": "tag-gray", "CANCELLED": "tag-gray"},
  tabs: [],
  search: null,
  emptyText: '暂无会员'
})
