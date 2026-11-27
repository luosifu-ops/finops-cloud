const app = getApp()
Page({
  data: { month: '', blocks: [], role: '', error: '', meta: '' },
  onShow() { this.load() },
  onPullDownRefresh() { this.load(() => wx.stopPullDownRefresh()) },
  load(done) {
    this.setData({ error: '', meta: '请求中…' })
    const now = new Date()
    const month = this.data.month || (now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0'))
    app.request('/dashboard/data-wall/?month=' + month)
      .then(r => {
        const d = (r && r.month) ? r : ((r && r.data && r.data.month) ? r.data : {})
        this.setData({ blocks: d.blocks || [], role: d.effective_role || '', meta: '✅ 视角：' + (d.effective_role || '') + ' · ' + month })
      })
      .catch(err => this.setData({ error: (err && err.message) || '加载失败', meta: '❌ 失败' }))
      .then(() => done && done())
  }
})
