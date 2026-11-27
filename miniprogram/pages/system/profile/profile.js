const app = getApp()
Page({
  data: { me: {}, form: { old_password: '', new_password: '' }, saving: false },
  onShow() { this.load() },
  load() {
    app.request('/accounts/auth/me/')
      .then(r => { const d = (r && r.id) ? r : ((r && r.data && r.data.id) ? r.data : {}); this.setData({ me: d }) })
      .catch(() => {})
  },
  onInput(e) { this.setData({ ['form.' + e.currentTarget.dataset.k]: e.detail.value }) },
  save() {
    const f = this.data.form
    if (!f.old_password || !f.new_password) { wx.showToast({ title: '请填写完整', icon: 'none' }); return }
    if (f.new_password.length < 6) { wx.showToast({ title: '新密码至少 6 位', icon: 'none' }); return }
    this.setData({ saving: true })
    app.request('/accounts/auth/change-password/', 'POST', f)
      .then(() => { wx.showToast({ title: '密码修改成功', icon: 'success' }); this.setData({ form: { old_password: '', new_password: '' } }) })
      .catch(() => {})
      .then(() => this.setData({ saving: false }))
  }
})
