const app = getApp()
Page({
  data: { d: null, raw: '', error: '', meta: '' },
  onShow() { this.load() },
  onPullDownRefresh() { this.load(() => wx.stopPullDownRefresh()) },
  load(done) {
    this.setData({ error: '', meta: '请求中…' })
    app.request('/integrations/yunzhangfang/overview/')
      .then(r => {
        const d = (r && (r.account_count !== undefined || r.overview !== undefined)) ? r : ((r && r.data) || null)
        this.setData({ d, raw: d ? '' : JSON.stringify(r, null, 2), meta: '✅ 云账房数据已获取' })
      })
      .catch(err => this.setData({ error: (err && err.message) || '加载失败', meta: '❌ 失败' }))
      .then(() => done && done())
  }
})
