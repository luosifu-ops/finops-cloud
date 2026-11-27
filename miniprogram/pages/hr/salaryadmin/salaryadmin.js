const app = getApp()
Page({
  data: { month: '', list: [], total: 0, error: '', meta: '' },
  onShow() { this.load() },
  onPullDownRefresh() { this.load(() => wx.stopPullDownRefresh()) },
  onMonth(e) { this.setData({ month: e.detail.value }, () => this.load()) },
  load(done) {
    this.setData({ error: '', meta: '请求中…' })
    let url = '/hr/salaries/?page_size=100'
    if (this.data.month) url += '&month=' + this.data.month
    app.request(url)
      .then(r => { const { list } = app.parseList(r); this.setData({ list, total: list.length, meta: '✅ 工资记录 ' + list.length + ' 条' }) })
      .catch(err => this.setData({ list: [], error: (err && err.message) || '加载失败（仅主管及以上可见）', meta: '❌ 失败' }))
      .then(() => done && done())
  }
})
