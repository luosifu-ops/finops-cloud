const app = getApp()
Page({
  data: {
    tools: [
      { icon: '🔍', label: '企业查询', desc: '查企业工商信息、经营风险', url: '/pages/enterprise/enterprise', grad: 'linear-gradient(135deg,#54A0FF,#74B9FF)' },
      { icon: '📞', label: '电销线索', desc: '我的线索与外呼记录', url: '/pages/sales/list', grad: 'linear-gradient(135deg,#FF9F43,#FFB86C)' },
      { icon: '⭐', label: '意向用户池', desc: '高意向客户跟进', url: '/pages/sales/list?status=INTENTION', grad: 'linear-gradient(135deg,#FECA57,#FFB86C)' },
      { icon: '🌊', label: '线索公海', desc: '待领取线索资源', url: '/pages/growth/pool', grad: 'linear-gradient(135deg,#54A0FF,#74B9FF)' },
      { icon: '🔗', label: '客户跟进', desc: '跟进记录与下次动作', url: '/pages/sales/followup', grad: 'linear-gradient(135deg,#1DD1A1,#48DBAF)' },
      { icon: '⏰', label: '续费预警', desc: '合同/服务到期提醒', url: '/pages/sales/renewal', grad: 'linear-gradient(135deg,#FF6B6B,#FF8E72)' }
    ]
  },
  go(e) { wx.navigateTo({ url: e.currentTarget.dataset.url }) },
  copy(e) {
    wx.setClipboardData({ data: e.currentTarget.dataset.link })
  }
})
