const app = getApp()
Page({
  data: { items: [], demo: false, error: '' },
  onShow() { this.load() },
  onPullDownRefresh() { this.load(() => wx.stopPullDownRefresh()) },
  load(done) {
    this.setData({ error: '' })
    app.request('/common/sys-config/')
      .then(r => { const d = Array.isArray(r) ? r : ((r && r.data) || []); this.setData({ items: d, demo: !!(r && r.demo_mode) }) })
      .catch(err => this.setData({ error: (err && err.message) || '加载失败（仅老板/管理员可管理第三方配置）' }))
      .then(() => done && done())
  }
})
