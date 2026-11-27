const app = getApp()

Page({
  data: { c: {}, error: '' },

  onShow() { this.load() },
  onPullDownRefresh() { this.load(() => wx.stopPullDownRefresh()) },

  load(done) {
    this.setData({ error: '' })
    app.request('/accounts/company/')
      .then(r => {
        const c = (r && r.data) ? r.data : (r || {})
        this.setData({ c })
      })
      .catch(err => this.setData({ error: (err && err.message) ? String(err.message) : '加载失败' }))
      .then(() => done && done())
  },

  call() {
    wx.makePhoneCall({ phoneNumber: this.data.c.phone || '' })
  }
})
