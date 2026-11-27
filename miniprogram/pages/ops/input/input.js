const app = getApp()
Page({
  data: { platforms: [], pIndex: -1, form: { date: '', account: '', campaign: '', cost: '', lead_count: '', valid_lead: '', phone_added: '', wechat_added: '', deal_count: '', deal_amount: '' }, saving: false },
  onShow() { this.load() },
  load() {
    app.request('/ops/platforms/')
      .then(r => { const { list } = app.parseList(r); this.setData({ platforms: list }) })
      .catch(() => this.setData({ platforms: [] }))
  },
  onInput(e) { this.setData({ ['form.' + e.currentTarget.dataset.k]: e.detail.value }) },
  onDate(e) { this.setData({ 'form.date': e.detail.value }) },
  onPick(e) { this.setData({ pIndex: Number(e.detail.value) }) },
  save() {
    if (this.data.pIndex < 0) { wx.showToast({ title: '请选择平台', icon: 'none' }); return }
    const f = this.data.form
    const payload = { platform: this.data.platforms[this.data.pIndex].id }
    Object.keys(f).forEach(k => { if (f[k] !== '') payload[k] = f[k] })
    this.setData({ saving: true })
    app.request('/ops/daily-stats/', 'POST', payload)
      .then(() => { wx.showToast({ title: '录入成功', icon: 'success' }); this.setData({ form: { date: '', account: '', campaign: '', cost: '', lead_count: '', valid_lead: '', phone_added: '', wechat_added: '', deal_count: '', deal_amount: '' }, pIndex: -1 }) })
      .catch(() => {})
      .then(() => this.setData({ saving: false }))
  }
})
