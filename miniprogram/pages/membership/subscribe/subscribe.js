const app = getApp()
Page({
  data: { plans: [], subs: [], error: '', meta: '' },
  onShow() { this.load() },
  onPullDownRefresh() { this.load(() => wx.stopPullDownRefresh()) },
  load(done) {
    this.setData({ error: '', meta: '请求中…' })
    app.request('/membership/plans/?page_size=100')
      .then(r => { const { list } = app.parseList(r); this.setData({ plans: list }) })
      .catch(err => this.setData({ error: (err && err.message) || '套餐加载失败' }))
    app.request('/membership/subscriptions/?page_size=50')
      .then(r => { const { list } = app.parseList(r); this.setData({ subs: list.slice(0, 20), meta: '✅ 我的订阅 ' + list.length + ' 条' }) })
      .catch(() => {})
      .then(() => done && done())
  },
  buy(e) {
    const plan = this.data.plans.find(x => x.id === e.currentTarget.dataset.id)
    if (!plan) return
    const that = this
    wx.showModal({
      title: '订阅确认', content: '套餐：' + plan.name + '，确认创建订阅订单？', confirmColor: '#FF5C8A',
      success(r) {
        if (!r.confirm) return
        app.request('/membership/subscriptions/', 'POST', { plan: plan.id, cycle: 'MONTHLY' })
          .then(() => wx.showToast({ title: '订单已创建，请在网页端完成支付', icon: 'none' }))
          .catch(() => {})
          .then(() => that.load())
      }
    })
  }
})
