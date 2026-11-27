const app = getApp()
Page({
  data: { list: [], error: '', meta: '' },
  onShow() { this.load() },
  onPullDownRefresh() { this.load(() => wx.stopPullDownRefresh()) },
  load(done) {
    this.setData({ error: '', meta: '请求中…' })
    app.request('/integrations/training/videos/')
      .then(r => { const { list } = app.parseList(r); this.setData({ list, meta: '✅ 课程 ' + list.length + ' 门' }) })
      .catch(err => this.setData({ error: (err && err.message) || '加载失败', meta: '❌ 失败' }))
      .then(() => done && done())
  },
  play(e) {
    const v = this.data.list.find(x => x.id === e.currentTarget.dataset.id)
    if (!v) return
    if (v.src) wx.navigateTo({ url: '/pages/training/player?src=' + encodeURIComponent(v.src) + '&title=' + encodeURIComponent(v.title || '视频学习') })
    else wx.showToast({ title: '该课程暂无视频源', icon: 'none' })
  }
})
