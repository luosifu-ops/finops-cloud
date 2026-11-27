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
        that.createOrder(plan)
      }
    })
  },

  createOrder(plan) {
    app.request('/membership/subscriptions/', 'POST', { plan: plan.id, cycle: 'MONTHLY' })
      .then(r => {
        // 兼容订阅对象 / 信封两种返回形态，取到 id 后直接拉起支付
        const sub = (r && r.id) ? r : ((r && r.data && r.data.id) ? r.data : null)
        if (sub && sub.id) this.requestPay(sub.id)
        else {
          wx.showToast({ title: '订单已创建', icon: 'success' })
          this.load()
        }
      })
      .catch(() => {})
  },

  requestPay(subId) {
    app.request('/membership/pay/', 'POST', { subscription_id: subId, method: 'WECHAT', jsapi: true })
      .then(r => {
        const d = (r && r.mode) ? r : ((r && r.data && r.data.mode) ? r.data : null)
        if (!d) { wx.showToast({ title: '支付参数获取失败', icon: 'none' }); this.load(); return }
        if (d.mode === 'jsapi' && d.pay_params) {
          wx.requestPayment({
            timeStamp: d.pay_params.timeStamp,
            nonceStr: d.pay_params.nonceStr,
            package: d.pay_params.package,
            signType: d.pay_params.signType,
            paySign: d.pay_params.paySign,
            success: () => {
              wx.showToast({ title: '支付成功，会员已开通', icon: 'success' })
              this.load()
            },
            fail: (err) => {
              if (err && err.errMsg && err.errMsg.indexOf('cancel') >= 0) {
                wx.showToast({ title: '已取消支付', icon: 'none' })
              } else {
                wx.showToast({ title: '支付未完成', icon: 'none' })
              }
              this.load()
            }
          })
        } else if (d.mode === 'real' && d.code_url) {
          wx.showModal({
            title: '微信支付', content: '金额 ¥' + d.amount + '。请复制支付链接后到浏览器打开完成扫码支付。',
            confirmText: '复制链接', cancelText: '稍后',
            success(mr) {
              if (mr.confirm) wx.setClipboardData({ data: d.code_url })
            }
          })
          this.load()
        } else {
          wx.showModal({
            title: '演示支付', content: (d.reason || '') + '\n可到网页端完成支付流程：' + (d.pay_url || ''),
            confirmText: '复制链接', cancelText: '知道了',
            success(mr) {
              if (mr.confirm && d.pay_url) wx.setClipboardData({ data: d.pay_url })
            }
          })
          this.load()
        }
      })
      .catch(() => {})
  }
})
