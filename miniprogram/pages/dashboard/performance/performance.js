const app = getApp()
Page({
  data: { month: '', perf: {}, trend: [], error: '', meta: '' },
  onShow() { this.load() },
  onPullDownRefresh() { this.load(() => wx.stopPullDownRefresh()) },
  load(done) {
    this.setData({ error: '', meta: '请求中…' })
    const now = new Date()
    const month = this.data.month || (now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0'))
    app.request('/dashboard/company-performance/?month=' + month)
      .then(r => { const d = (r && r.month) ? r : ((r && r.data && r.data.month) ? r.data : {}); this.setData({ perf: d, meta: '✅ ' + month }) })
      .catch(err => this.setData({ error: (err && err.message) || '加载失败', meta: '❌ 失败' }))
    app.request('/dashboard/trend/?months=6')
      .then(r => { const d = Array.isArray(r) ? r : ((r && r.data) || []); this.setData({ trend: d }) })
      .catch(() => this.setData({ trend: [] }))
      .then(() => done && done())
  }
})
