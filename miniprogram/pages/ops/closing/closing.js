const app = getApp()
const { createListPage } = require('../../../common/genlist')

const STAGES = [
  { label: '标记 3（已联系）', value: 'S3' },
  { label: '标记 5（深度沟通）', value: 'S5' },
  { label: '标记 7（即将成交）', value: 'S7' },
  { label: '标记成交', value: 'DEAL' },
  { label: '退回公海', value: '__return_pool__' }
]

createListPage({
  endpoint: '/growth/leads/',
  rows: [{"k": "lead_name", "t": "title"}, {"k": "lead_phone", "label": "电话", "t": "sub"}, {"k": "channel_name", "label": "渠道", "t": "sub"}, {"k": "stage_label", "label": "阶段", "t": "tag", "codeKey": "stage_3570"}, {"k": "closer_name", "label": "成交师", "t": "sub"}, {"k": "created_at", "label": "时间", "t": "right", "date": true}],
  tagMap: {},
  tabs: [{"label": "全部", "value": ""}, {"label": "3", "value": "s3", "qs": "stage_3570=S3"}, {"label": "5", "value": "s5", "qs": "stage_3570=S5"}, {"label": "7", "value": "s7", "qs": "stage_3570=S7"}, {"label": "成交", "value": "deal", "qs": "stage_3570=DEAL"}],
  search: {"param": "search", "placeholder": "搜索线索"},
  emptyText: '暂无已承接线索',

  onItemTap(page, raw) {
    wx.showActionSheet({
      itemList: STAGES.map(s => s.label).concat(['📞 拨打电话']),
      success(rt) {
        // 最后一项：拨号
        if (rt.tapIndex >= STAGES.length) {
          wx.makePhoneCall({ phoneNumber: raw.lead_phone || '' })
          return
        }
        const stage = STAGES[rt.tapIndex]
        if (stage.value === '__return_pool__') {
          wx.showModal({
            title: '退回公海', content: '退回后该线索将进入公海，其他成交师可领取。确认？',
            confirmColor: '#FF5C8A',
            success(mr) {
              if (!mr.confirm) return
              app.request('/growth/leads/' + raw.id + '/return_pool/', 'POST', { reason: '移动端操作退回' })
                .then(() => { wx.showToast({ title: '已退回公海', icon: 'success' }); page.load() })
                .catch(() => {})
            }
          })
          return
        }
        app.request('/growth/leads/' + raw.id + '/set_stage/', 'POST', { stage: stage.value, remark: '移动端标记' })
          .then(() => { wx.showToast({ title: '已更新', icon: 'success' }); page.load() })
          .catch(() => {})
      }
    })
  }
})
