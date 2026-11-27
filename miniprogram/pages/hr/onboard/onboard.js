const app = getApp()
Page({
  data: { list: [], error: '', meta: '', onlyPending: False },
  onShow() { this.load() },
  onPullDownRefresh() { this.load(() => wx.stopPullDownRefresh()) },
  load(done) {
    this.setData({ error: '', meta: '请求中…' })
    let url = '/accounts/entries/?page_size=100'
    if (this.data.onlyPending) url += '&status=PENDING'
    app.request(url)
      .then(r => { const { list } = app.parseList(r); this.setData({ list, meta: '✅ 申请 ' + list.length + ' 条' }) })
      .catch(err => this.setData({ list: [], error: (err && err.message) || '加载失败（仅管理员可见）', meta: '❌ 失败' }))
      .then(() => done && done())
  },
  act(e) {
    const id = e.currentTarget.dataset.id
    const act = e.currentTarget.dataset.act
    const that = this
    wx.showModal({
      title: act === 'approve' ? '通过入职申请' : '驳回入职申请',
      content: act === 'approve' ? '通过后将创建正式员工账号' : '确认驳回该申请？',
      confirmColor: '#FF5C8A',
      success(r) {
        if (!r.confirm) return
        app.request('/accounts/entries/' + id + '/' + act + '/', 'POST', {})
          .then(() => { wx.showToast({ title: '已处理', icon: 'success' }); that.load() })
          .catch(() => {})
      }
    })
  }
})
