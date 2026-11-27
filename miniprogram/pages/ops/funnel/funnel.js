const app = getApp()
Page({
  data: { list: [], max: 1, error: '', meta: '' },
  onShow() { this.load() },
  onPullDownRefresh() { this.load(() => wx.stopPullDownRefresh()) },
  load(done) {
    this.setData({ error: '', meta: '请求中…' })
    app.request('/ops/daily-stats/funnel/')
      .then(r => {
        const { list } = app.parseList(r)
        const max = Math.max(1, ...list.map(x => Number(x.count || x.value || 0)))
        const bars = list.map(x => ({ name: x.name || x.stage, count: x.count || x.value || 0, pct: Math.round((Number(x.count || x.value || 0) / max) * 100) }))
        this.setData({ list: bars, max, meta: '✅ 漏斗 ' + bars.length + ' 层' })
      })
      .catch(err => this.setData({ error: (err && err.message) || '加载失败', meta: '❌ 失败' }))
      .then(() => done && done())
  }
})
