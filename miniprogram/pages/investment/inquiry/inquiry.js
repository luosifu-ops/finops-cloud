const app = getApp()
Page({
  data: { list: [], form: { name: '', phone: '', company: '', city: '', message: '' }, saving: false, error: '', meta: '' },
  onShow() { this.load() },
  onPullDownRefresh() { this.load(() => wx.stopPullDownRefresh()) },
  onInput(e) { this.setData({ ['form.' + e.currentTarget.dataset.k]: e.detail.value }) },
  load(done) {
    app.request('/investment/inquiries/?page_size=50')
      .then(r => { const { list } = app.parseList(r); this.setData({ list: list.slice(0, 30), meta: '✅ 咨询 ' + list.length + ' 条' }) })
      .catch(err => this.setData({ error: (err && err.message) || '咨询列表加载失败（可正常提交）' }))
      .then(() => done && done())
  },
  submit() {
    const f = this.data.form
    if (!f.name || !f.phone) { wx.showToast({ title: '请填写姓名和电话', icon: 'none' }); return }
    this.setData({ saving: true })
    app.request('/investment/inquiries/', 'POST', f)
      .then(() => {
        wx.showToast({ title: '提交成功，我们会尽快联系您', icon: 'success' })
        this.setData({ form: { name: '', phone: '', company: '', city: '', message: '' } })
        this.load()
      })
      .catch(() => {})
      .then(() => this.setData({ saving: false }))
  }
})
