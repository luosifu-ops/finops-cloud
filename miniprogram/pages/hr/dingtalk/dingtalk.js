const app = getApp()
Page({
  data: { status: {}, syncing: false, result: '', error: '' },
  onShow() { this.load() },
  load() {
    app.request('/integrations/dingtalk/status/')
      .then(r => this.setData({ status: r || {} }))
      .catch(err => this.setData({ error: (err && err.message) || '加载失败（仅老板/人事可查看）' }))
  },
  sync(e) {
    const dry = e.currentTarget.dataset.dry === '1'
    this.setData({ syncing: true, result: '' })
    app.request('/integrations/dingtalk/sync/', 'POST', { dry_run: dry })
      .then(r => this.setData({ result: JSON.stringify(r, null, 2) }))
      .catch(err => this.setData({ result: '', error: (err && err.message) || '同步失败' }))
      .then(() => this.setData({ syncing: false }))
  }
})
