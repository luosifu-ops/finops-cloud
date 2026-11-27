const { createListPage } = require('../../../common/genlist')

createListPage({
  addForm: '/pages/contracts/recordsForm/recordsForm',
  onItemTap(page, raw) { wx.navigateTo({ url: '/pages/contracts/recordsDetail/recordsDetail?id=' + raw.id }) },
  endpoint: '/contracts/records/',
  rows: [{"k": "company_name", "t": "title"}, {"k": "dept_label", "label": "部门", "t": "tag"}, {"k": "service_content", "label": "服务内容", "t": "sub"}, {"k": "amount", "label": "金额", "t": "sub", "money": true}, {"k": "signed_date", "label": "签订", "t": "sub", "date": true}, {"k": "signer_name", "label": "签订人", "t": "sub"}, {"k": "status_label", "t": "tag", "codeKey": "status"}],
  tagMap: {"ACTIVE": "tag-green", "TERMINATED": "tag-gray"},
  tabs: [{"label": "电销部", "value": "SALES", "qs": "dept=SALES"}, {"label": "运营部", "value": "OPS", "qs": "dept=OPS"}, {"label": "全部", "value": "ALL", "qs": ""}],
  search: null,
  emptyText: '暂无合同订单'
})
