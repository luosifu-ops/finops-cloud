const app = getApp()
Page({
  data: { days: 30, sales: [], clients: [], error: '', meta: '' },
  onShow() { this.load() },
  onPullDownRefresh() { this.load(() => wx.stopPullDownRefresh()) },
  setDays(e) { this.setData({ days: Number(e.currentTarget.dataset.d) }, () => this.load()) },
  load(done) {
    this.setData({ error: '', meta: '请求中…' })
    let okCnt = 0, total = 0
    app.request('/sales/customers/expiring/?days=' + this.data.days)
      .then(r => { const { list } = app.parseList(r); okCnt++; total += list.length; this.setData({ sales: list }) })
      .catch(err => this.setData({ error: (err && err.message) || '合同到期加载失败' }))
      .then(() => {
        app.request('/accounting/clients/expiring/?days=' + this.data.days)
          .then(r => { const { list } = app.parseList(r); okCnt++; total += list.length; this.setData({ clients: list, meta: '✅ 到期客户 ' + total + ' 条' }) })
          .catch(err => this.setData({ error: this.data.error || (err && err.message) || '代账到期加载失败' }))
          .then(() => done && done())
      })
  },
  call(e) { wx.makePhoneCall({ phoneNumber: e.currentTarget.dataset.phone || '' }) }
})
