const app = getApp()
Page({
  data: { list: [], error: '', meta: '' },
  onShow() { this.load() },
  onPullDownRefresh() { this.load(() => wx.stopPullDownRefresh()) },
  load(done) {
    this.setData({ error: '', meta: '请求中…' })
    app.request('/ops/daily-stats/platform-compare/')
      .then(r => { const { list } = app.parseList(r); this.setData({ list, meta: '✅ 平台 ' + list.length + ' 个' }) })
      .catch(err => this.setData({ error: (err && err.message) || '加载失败', meta: '❌ 失败' }))
      .then(() => done && done())
  }
})
