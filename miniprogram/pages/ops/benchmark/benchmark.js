const app = getApp()
Page({
  data: { kw: '', list: [], loading: false, searched: false, error: '' },
  onInput(e) { this.setData({ kw: e.detail.value }) },
  search() {
    if (!this.data.kw) { wx.showToast({ title: '请输入关键词', icon: 'none' }); return }
    this.setData({ loading: true, error: '', searched: true })
    app.request('/integrations/benchmark/search/?kw=' + encodeURIComponent(this.data.kw))
      .then(r => { const { list } = app.parseList(r); this.setData({ list, loading: false }) })
      .catch(err => this.setData({ list: [], loading: false, error: (err && err.message) || '搜索失败' }))
  }
})
