const { createListPage } = require('../../../common/genlist')

createListPage({
  formPage: '/pages/hr/externalcontactsForm/externalcontactsForm/externalcontactsForm',  addForm: '/pages/hr/externalcontactsForm/externalcontactsForm/externalcontactsForm',
  endpoint: '/hr/external-contacts/',
  rows: [{"k": "name", "t": "title"}, {"k": "company", "label": "公司", "t": "sub"}, {"k": "group_name", "label": "分组", "t": "tag"}, {"k": "position", "label": "职务", "t": "sub"}, {"k": "phone", "label": "电话", "t": "sub"}, {"k": "wechat", "label": "微信", "t": "sub"}, {"k": "owner_name", "label": "归属", "t": "sub"}],
  tagMap: {},
  tabs: [],
  search: {"param": "search", "placeholder": "搜索姓名/公司"},
  emptyText: '暂无外部联系人'
})
