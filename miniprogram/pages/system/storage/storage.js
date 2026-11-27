const app = getApp()
Page({
  data: { resources: [], error: '', meta: '' },
  onShow() { this.load() },
  onPullDownRefresh() { this.load(() => wx.stopPullDownRefresh()) },
  load(done) {
    this.setData({ error: '', meta: '请求中…' })
    app.request('/integrations/resources/?page_size=100')
      .then(r => { const { list } = app.parseList(r); this.setData({ resources: list, meta: '✅ 云资源 ' + list.length + ' 项' }) })
      .catch(err => this.setData({ error: (err && err.message) || '加载失败（仅管理层可见）', meta: '❌ 失败' }))
      .then(() => done && done())
  }
})
